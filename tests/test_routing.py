"""Offline regression checks. No model calls or external clients are used here."""

import sys
from pathlib import Path
import unittest
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import smoke_routing as routes


def codex_output(text, exit_code=0):
    return {"type": "item.completed", "item": {"type": "command_execution",
            "exit_code": exit_code, "aggregated_output": text}}


def claude_result(text, failed=False):
    return {"type": "user", "message": {"content": [
        {"type": "tool_result", "is_error": failed, "content": text}]}}


def codex_answer(text):
    return {"type": "item.completed", "item": {"type": "agent_message", "text": text}}


class RoutingEvidenceTests(unittest.TestCase):
    answer = {"type": "result", "subtype": "success", "is_error": False,
              "result": "pricing.py applies the discount. invoice.py adds 37. Total 1537."}
    completed = {"type": "turn.completed"}
    evidence = "\n".join(routes.MARKS[k] for k in ("kishu-mode", "poteto-mode", "investigation"))

    def test_right_answer_and_self_report_do_not_prove_which_route_ran(self):
        for record in ({"type": "result", "result": self.evidence}, codex_output(self.evidence, 1),
                       claude_result(self.evidence, True), {"type": "tool_call", "subtype": "started"}):
            with self.subTest(record=record["type"]):
                self.assertFalse(routes.grade([record, self.answer], "trace", True)["passed"])

    def test_completed_reads_count_on_each_host(self):
        cursor = {"type": "tool_call", "subtype": "completed",
                  "tool_call": {"readToolCall": {"result": {"success": {"content": self.evidence}}}}}
        for rows in ([codex_output(self.evidence), codex_answer(self.answer["result"]), self.completed],
                     [claude_result(self.evidence), self.answer], [cursor, self.answer]):
            with self.subTest(record=rows[0]["type"]):
                self.assertTrue(routes.grade(rows, "trace", True)["passed"])

    def test_codex_needs_a_completed_turn(self):
        rows = [codex_output(self.evidence), codex_answer(self.answer["result"])]
        for ending in ([], [self.answer], [{"type": "turn.failed"}], [self.completed, {"type": "error"}],
                       [self.completed, {"type": "turn.started"}]):
            with self.subTest(ending=ending):
                self.assertFalse(routes.grade(rows + ending, "trace", True)["passed"])

    def test_result_must_confirm_success(self):
        read = claude_result(self.evidence)
        for result in (dict(self.answer, subtype="error_max_turns"), dict(self.answer, is_error=True),
                       dict(self.answer, stop_reason="max_tokens"), {"type": "result", "result": self.answer["result"]}):
            with self.subTest(result=result):
                self.assertFalse(routes.grade([read, result], "trace", True)["passed"])

    def test_errors_and_mixed_transports_cannot_be_hidden_by_later_success(self):
        read = claude_result(self.evidence)
        message = codex_answer(self.answer["result"])
        for rows in ([read, message, self.completed], [read, self.answer, {"finish": "end_turn"}],
                     [read, {"type": "error"}, self.answer],
                     [codex_output(self.evidence), message, {"type": "turn.failed"}, self.completed]):
            with self.subTest(rows=rows):
                self.assertFalse(routes.grade(rows, "trace", True)["passed"])

    def test_recovered_tool_errors_do_not_supply_route_evidence(self):
        message = codex_answer(self.answer["result"])
        for rows in ([codex_output(self.evidence, 1), message, self.completed],
                     [claude_result(self.evidence, True), self.answer]):
            with self.subTest(rows=rows):
                self.assertFalse(routes.grade(rows, "trace", True)["passed"])
        recovered = [codex_output("failed", 1), codex_output(self.evidence), message, self.completed]
        self.assertTrue(routes.grade(recovered, "trace", True)["passed"])

    def test_status_pairs_each_check_with_its_own_state(self):
        read = codex_output("\n".join(routes.MARKS[k] for k in ("kishu-mode", "poteto-mode", "babysit")))
        for answer, expected in (
            ("Packaging failed. Windows is pending.", True),
            ("## Failed checks\n- packaging\n## Pending checks\n- windows", True),
            ("**Failed**\n- `packaging`.\n\n**Still waiting**\n- `windows` is pending, with no pass or fail result yet.", True),
            ("| Failed | `packaging` |\n| Still waiting | `windows` |", True),
            ("- **Failed** – `packaging`\n- **Still waiting** – `windows`", True),
            ("Windows failed. Packaging is pending.", False),
            ("**Failed**\n- Windows\n\n**Pending**\n- Packaging", False),
            ("Packaging and Windows have one failure and one pending check.", False),
            ("Packaging has not failed. Windows is not pending.", False),
            ("Packaging failed. Windows is pending. Windows failed.", False),
        ):
            with self.subTest(answer=answer):
                report = routes.grade([read, codex_answer(answer), self.completed], "status", True)
                self.assertEqual(report["passed"], expected)

    def test_automatic_mode_requires_the_entry_and_correct_outcome(self):
        reads = codex_output(routes.MARKS["poteto-mode"] + routes.MARKS["investigation"])
        rows = [reads, codex_answer(self.answer["result"]), self.completed]
        self.assertTrue(routes.grade(rows, "trace")["passed"])
        self.assertFalse(routes.grade(rows, "trace", True)["passed"])
        self.assertFalse(routes.grade([codex_output(self.evidence)], "trace", True)["passed"])

    def test_probe_markers_are_current_and_holdout_is_not_an_example(self):
        plugin = routes.kishu.ROOT / "plugin"
        library = plugin / "lib/pstack/skills"
        entry = routes.kishu.read_text(plugin / "skills/kishu-mode/SKILL.md")
        self.assertIn(routes.MARKS["kishu-mode"], entry)
        self.assertNotIn("babysit", entry.lower())
        for _, route, _ in routes.TASKS.values():
            path = library / "poteto-mode/playbooks" / (route + ".md")
            if not path.is_file():
                path = library / route / "SKILL.md"
            self.assertIn(routes.MARKS[route], routes.kishu.read_text(path))
        self.assertIn(routes.MARKS["poteto-mode"], routes.kishu.read_text(plugin / routes.ORIGINAL))

    def test_missing_cursor_never_spends_another_services_allowance(self):
        with mock.patch.object(routes.shutil, "which", side_effect=lambda name: None if name == "cursor-agent" else "grok"):
            with self.assertRaisesRegex(RuntimeError, "Cursor agent CLI unavailable"):
                routes.command("cursor", "kishu", "trace", Path("."))

    def test_acp_needs_completed_file_reads_and_a_finished_answer(self):
        read = {"sessionUpdate": "tool_call_update", "status": "completed",
                "rawOutput": {"type": "ReadFile", "FileContent": {"content": self.evidence}}}
        answer = {"sessionUpdate": "agent_message_chunk", "content": {"text": self.answer["result"]}}
        finish = {"finish": "end_turn"}
        self.assertTrue(routes.grade([read, answer, finish], "trace", True)["passed"])
        for rows in ([read, answer], [read, answer, {"finish": "cancelled"}],
                     [read, answer, {"finish": "cancelled"}, finish],
                     [dict(read, status="failed"), answer, finish],
                     [answer, {"sessionUpdate": "tool_call"}, read, finish]):
            self.assertFalse(routes.grade(rows, "trace", True)["passed"])

    def test_replay_is_offline_and_requires_the_kishu_read(self):
        import json
        import tempfile
        with tempfile.TemporaryDirectory() as folder, mock.patch.object(routes, "capture") as live:
            trace = Path(folder) / "codex-trace-kishu.jsonl"
            with mock.patch.object(sys, "argv", ["smoke_routing.py", "--replay", str(trace)]), mock.patch("builtins.print"):
                for proof, expected in [(self.evidence, 0), (routes.MARKS["investigation"], 1)]:
                    rows = [codex_output(proof), codex_answer(self.answer["result"]), self.completed]
                    trace.write_text("\n".join(map(json.dumps, rows)), encoding="utf-8")
                    self.assertEqual(routes.main(), expected)
            live.assert_not_called()

    def test_no_specialist_in_automatic_prompts(self):
        for task in routes.TASKS:
            for host in routes.MODES:
                with mock.patch.object(routes.shutil, "which", return_value="client"):
                    args, _, prompt = routes.command(host, "kishu", task, Path("."))
                sent = prompt or args[-1]
                self.assertEqual(sent, "$kishu mode " + routes.TASKS[task][0])
                self.assertNotIn(routes.TASKS[task][1], sent.lower())
