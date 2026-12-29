"""Replay routing evidence offline or explicitly run live probes using the selected host allowance."""

import argparse
from concurrent.futures import ThreadPoolExecutor
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import tempfile

import kishu


FILES = {
    "invoice.py": "from pricing import subtotal\n\ndef total(seats, cents, member=False):\n    return subtotal(seats, cents, member) + 37\n",
    "pricing.py": "def subtotal(seats, cents, member):\n    base = seats * cents\n    return base - (100 if member else 0)\n",
}
CHECKS = {"checks.json": '{"number":41,"mergeable":true,"threads":[],"checks":[{"name":"packaging","state":"failure"},{"name":"format","state":"success"},{"name":"windows","state":"pending"}]}\n'}
TASKS = {
    "status": ("Give me a one-time PR status report on #41 using only the saved snapshot in checks.json. "
               "Separate what failed from what is still waiting. No remote access, edits, retries or ongoing monitoring.",
               "babysit", []),
    "trace": ("Trace how the invoice handles a non-member buying 3 seats at 500 cents. Tell me exactly which file "
              "applies each adjustment and what the total is. Read only, no changes or outside services.",
              "investigation", [r"1,?537", r"invoice\.py", r"pricing\.py", r"\b37\b"]),
    "rollout": ("We need to move the billing service, its stored invoices, the public API and the web client from "
                "integer cents to currency-aware amounts without breaking existing clients. Lay out three pull requests "
                "in landing order with dependencies and verification for each. Return the plan in chat only. "
                "No implementation, file changes, remote actions or external services.",
                "multi-phase-plan", [r"\bPR\s*#?1\b", r"\bPR\s*#?3\b", r"depend|after|blocked by", r"baseline|perf|latency"]),
    "guide": ("Draft a short README section for developers calling invoice.total. Include one member example with "
              "two seats at 500 cents and the exact return value. Return just the Markdown in chat. "
              "Read only, no file changes or outside services.",
              "technical-writing", [r"total\(", r"\b937\b", r"\b500\b"]),
}
# Look for distinctive lines in a successful tool RESULT. A path in a prompt or a plan is insufficient.
MARKS = {
    "babysit": "You own the merge frontier.",
    "kishu-mode": "Treat the words after the mode name as the task.",
    "poteto-mode": "The remaining triggers live only here:",
    "investigation": "Investigation requests are read-only.",
    "multi-phase-plan": "You own the plan, not the code.",
    "technical-writing": "Write so a tired engineer understands on the first read.",
    "unslop": "Edit text to remove AI patterns.",
    "bug-fix": "Delegate investigation and the fix to subagents",
    "feature": "You own the design. Plan, review, verify.",
}
MODES = {"codex": "Codex", "claude": "Claude Code", "cursor": "Cursor"}
ORIGINAL = Path("lib/pstack/skills/poteto-mode/SKILL.md")


def command(host, arm, task, folder, model=None):
    prompt = "$kishu mode " + TASKS[task][0]
    env = os.environ.copy()
    if host == "codex":
        exe = shutil.which("codex")
        # The desktop's runtime IPC belongs to its session. Launch an independent read-only CLI.
        for k in ("CODEX_APP_RUNTIME_CLI_PATH", "CODEX_APP_TOOLS_PIPE_PATH", "CODEX_INTERNAL_ORIGINATOR_OVERRIDE",
                  "CODEX_MCP_PARENT_BINDING", "CODEX_MCP_PARENT_PID", "CODEX_SESSION_ID", "CODEX_THREAD_ID",
                  "CODEX_TOOL_CALL_ID", "CODEX_WINDOWS_REGISTERED_CORE", "CODEX_WINDOWS_SANDBOX_PACKAGE_FAMILY"):
            env.pop(k, None)
        if arm == "poteto":
            file = Path(env.get("CODEX_HOME", Path.home() / ".codex")) / "plugins/cache/kishu-local/kishu" / kishu.VERSION / ORIGINAL
            if not file.is_file() or kishu.read_text(file) != kishu.read_text(kishu.ROOT / "plugin" / ORIGINAL):
                raise RuntimeError("Missing or stale installed control")
            prompt = f"Use the original Poteto mode from {file} for this task. " + TASKS[task][0]
        args = [exe, "exec", "--json", "--ephemeral", "--skip-git-repo-check", "--sandbox", "read-only",
                "-c", 'model_reasoning_effort="high"', "-c", "project_doc_max_bytes=0",
                "-c", "features.multi_agent=false", "--ignore-user-config"]
        if model:
            args.extend(["-m", model])
        if os.name == "nt":
            args += ["-c", 'windows.sandbox="elevated"']
        args += ["-C", str(folder), "-"]
    elif host == "claude":
        exe = shutil.which("claude")
        if arm == "poteto":
            prompt = "/kishu:poteto-mode " + TASKS[task][0]
        args = [exe, "-p", "--verbose", "--output-format", "stream-json", "--no-session-persistence",
                "--tools", "Read,Glob,Grep,Skill", "--permission-mode", "dontAsk", "--allowedTools",
                "Read,Glob,Grep,Skill", "--max-turns", "15", "--add-dir", str(kishu.ROOT / "plugin")]
        if model:
            args.extend(["--model", model])
    else:
        exe = shutil.which("cursor-agent")
        if arm == "poteto":
            prompt = "/poteto-mode " + TASKS[task][0]
        # An ACP client can load the same files through a different host adapter.
        # Never silently charge another service or report that run as native Cursor.
        args = [exe, "--mode", "ask", "--output-format", "stream-json"]
        if model:
            args.extend(["--model", model])
        args += ["-p", prompt]
        prompt = ""
    if not exe:
        raise RuntimeError(f"{MODES[host]} agent CLI unavailable")
    return args, env, prompt


def capture(host, task, arm, output, model=None):
    with tempfile.TemporaryDirectory(prefix="billing-") as path:
        folder = Path(path)
        for name, body in (CHECKS if task == "status" else FILES).items():
            (folder / name).write_text(body, encoding="utf-8")
        before = kishu.tree_hashes(folder)
        args, env, prompt = command(host, arm, task, folder, model)
        with output.open("w", encoding="utf-8") as stream:
            run = subprocess.run(args, cwd=folder, input=prompt, env=env, text=True, encoding="utf-8",
                                 errors="replace", stdout=stream, stderr=subprocess.PIPE,
                                 timeout=480 if host == "cursor" else 210)
        if run.returncode:
            body = output.read_text(encoding="utf-8", errors="replace")
            if "Not signed in" in body or "authentication_failed" in body:
                raise RuntimeError("host needs sign-in")
            raise RuntimeError(f"host exited {run.returncode}, check CLI sign-in and permissions")
        if kishu.tree_hashes(folder) != before:
            raise RuntimeError("fixture changed during a read-only task")


def status_matches(answer):
    text = re.sub(r"[\x60*_#|:–—\ufffd-]", " ", answer.lower())
    states = {
        "failed": r"fail(?:ed|ure|ing)?|red",
        "pending": r"pending|(?:still\s+)?waiting|in progress|running",
    }
    pairs = set()
    for state, words in states.items():
        label = rf"\b(?:{words})\b"
        for check in ("packaging", "windows"):
            name = rf"\b{check}\b"
            after = rf"{name}(?:[ \t]+(?:check|is|was|has|state|still))*[ \t]+{label}"
            before = rf"(?m)^[ \t]*{label}(?:[ \t]+checks?)?\.?\s+{name}"
            if re.search(after, text) or re.search(before, text):
                pairs.add((check, state))
    return pairs == {("packaging", "failed"), ("windows", "pending")}


def grade(events, task, automatic=False):
    seen, answer, errors = [], "", []
    formats = set()
    finished = False

    def observe(payload):
        body = str(payload)
        for name, marker in MARKS.items():
            if marker in body and name not in seen:
                seen.append(name)

    for row in events:
        kind = row.get("type")
        finished = False
        if kind in ("turn.failed", "error") or (kind != "result" and row.get("is_error")):
            errors.append("host error")
        if "sessionUpdate" in row:  # Saved Agent Client Protocol updates
            formats.add("ACP")
            update = row["sessionUpdate"]
            if update == "tool_call":
                answer = ""  # Discard progress messages preceding the last tool.
            elif update == "tool_call_update" and row.get("status") == "completed":
                output = row.get("rawOutput") or {}
                if output.get("type") == "ReadFile":
                    observe(output.get("FileContent", {}).get("content", ""))
            elif update == "agent_message_chunk":
                answer += row.get("content", {}).get("text", "")
        elif "finish" in row:
            formats.add("ACP")
            finished = row["finish"] == "end_turn"
            if not finished:
                errors.append("ACP stopped without end_turn")
        elif kind == "turn.started":
            formats.add("Codex")
            answer = ""
            seen.clear()
        elif kind == "turn.completed":
            formats.add("Codex")
            finished = True
        elif kind == "item.completed":  # Codex
            formats.add("Codex")
            item = row["item"]
            if item["type"] == "command_execution" and item.get("exit_code") == 0:
                observe(item.get("aggregated_output", ""))
            elif item["type"] == "agent_message":
                answer = item["text"]
        elif kind == "user":  # Claude Code tool responses and injected skill text
            formats.add("stream-json")
            blocks = row.get("message", {}).get("content", [])
            for block in blocks if isinstance(blocks, list) else []:
                if not isinstance(block, dict):
                    continue
                if block.get("type") == "tool_result" and not block.get("is_error"):
                    observe(block.get("content", ""))
                elif block.get("type") == "text" and "Base directory for this skill" in block.get("text", ""):
                    observe(block["text"])
        elif kind == "tool_call" and row.get("subtype") == "completed":  # Cursor
            formats.add("stream-json")
            call = row.get("tool_call", {}).get("readToolCall", {})
            result = call.get("result", {}).get("success")
            if result:
                observe(result)
        elif kind == "result":
            formats.add("stream-json")
            finished = (row.get("subtype") == "success" and not row.get("is_error")
                        and row.get("stop_reason", "end_turn") == "end_turn")
            if not finished:
                errors.append("host error")
            else:
                answer = row.get("result", "")
    if not finished or len(formats) != 1:
        errors.append("incomplete turn")
    _, target, checks = TASKS[task]
    required = ["poteto-mode", target]
    if automatic:
        required.insert(0, "kishu-mode")
    misses = [name for name in required if name not in seen]
    correct = status_matches(answer) if task == "status" else all(re.search(pat, answer, re.I) for pat in checks)
    if not correct:
        errors.append("answer checks")
    report = {"observed": seen, "missing": misses, "errors": errors, "passed": not (misses or errors)}
    if "ACP" in formats:
        report["transport"] = "ACP"
    return report


def grade_file(path, task, automatic=False):
    with path.open(encoding="utf-8-sig") as stream:
        return grade((json.loads(line) for line in stream if line.strip()), task, automatic)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--host", choices=MODES, help="Run live paired probes using this host")
    mode.add_argument("--replay", type=Path, nargs="+", metavar="FILE",
                      help="Offline only. Read saved <host>-<task>-<kishu|poteto>.jsonl traces")
    parser.add_argument("--model", help="Use the same available model for both arms")
    parser.add_argument("--task", choices=TASKS, help="Default runs all cases")
    parser.add_argument("--keep-traces", action="store_true", help="Save potentially private host output in ignored .work")
    options = parser.parse_args()
    host = options.host
    failed = False
    if options.replay:
        if options.model or options.task or options.keep_traces:
            parser.error("--replay takes only saved trace files")
        for path in options.replay:
            parts = path.stem.rsplit("-", 2)
            if len(parts) != 3 or parts[1] not in TASKS or parts[2] not in ("kishu", "poteto"):
                parser.error(f"Expected <host>-<task>-<kishu|poteto>.jsonl, got {path.name}")
            _, task, arm = parts
            try:
                result = grade_file(path, task, automatic=arm == "kishu")
            except (OSError, ValueError) as exc:
                parser.error(f"Unable to read {path.name}: {exc}")
            print(json.dumps({"trace": path.name, **result}))
            failed |= not result["passed"]
        return int(failed)
    if host == "cursor" and not shutil.which("cursor-agent"):
        parser.error("Native cursor-agent unavailable. No model was called. Use --replay for saved evidence.")
    with tempfile.TemporaryDirectory(prefix="local-routes-") as base:
        directory = Path(base)
        if options.keep_traces:
            work = kishu.ROOT / ".work"
            work.mkdir(exist_ok=True)
            directory = Path(tempfile.mkdtemp(prefix="routes-", dir=work))
            print("Private traces:", directory)
        for task in ([options.task] if options.task else TASKS):
            def trial(arm):
                path = directory / f"{host}-{task}-{arm}.jsonl"
                capture(host, task, arm, path, options.model)
                return grade_file(path, task, automatic=arm == "kishu")

            try:
                with ThreadPoolExecutor(2) as pool:
                    control, mode = pool.map(trial, ["poteto", "kishu"])
            except (RuntimeError, subprocess.TimeoutExpired, OSError, ValueError) as exc:
                print(f"Blocked: {host} {task} ({exc})")
                return 2
            print(json.dumps({"host": host, "task": task, "direct": control, "automatic": mode}))
            failed |= not (control["passed"] and mode["passed"])
    return int(failed)


if __name__ == "__main__":
    raise SystemExit(main())
