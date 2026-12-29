"""Exercise Cursor's on-disk layout and Claude Code's native marketplace without touching the user's profile."""

import argparse
import json
import os
from pathlib import Path
import shutil
import tempfile
from unittest.mock import patch

import kishu


def check_install(source: Path, installed: Path):
    kishu.validate(installed)
    if kishu.tree_hashes(source) != kishu.tree_hashes(installed):
        raise RuntimeError(f"Installed plugin differs from source: {installed}")


def check_claude(root: Path):
    binary = shutil.which("claude")
    if not binary:
        raise SystemExit("Claude Code CLI is required for --harness claude.")
    kishu.install(root, "claude", None)
    listing = json.loads(kishu.run([binary, "plugin", "list", "--json"]).stdout)
    matches = [item for item in listing if item["id"] == "kishu@kishu-local" and item["enabled"]]
    if len(matches) != 1:
        raise RuntimeError("Expected one enabled Kishu plugin in Claude Code.")
    installed = Path(matches[0]["installPath"])
    if not installed.resolve().is_relative_to(Path(os.environ["CLAUDE_CONFIG_DIR"]).resolve()):
        raise RuntimeError("Expected an isolated Claude Code cache.")
    check_install(root / "plugin", installed)
    report = json.loads(kishu.run([binary, "plugin", "validate", "--strict", "--json", installed]).stdout)
    for kind, pattern in (("skills", "*/SKILL.md"), ("agents", "*.md")):
        expected = ["kishu:" + (p.parent.name if kind == "skills" else p.stem)
                    for p in (root / "plugin" / kind).glob(pattern)]
        if not report["success"] or sorted(report["provides"][kind]) != sorted(expected):
            raise RuntimeError(f"Claude Code {kind} discovery mismatch: {report['provides']}")
        print(f"Claude Code validated {len(expected)} {kind}.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--harness", choices=("cursor", "claude", "both"), default="both")
    args = parser.parse_args()
    root = kishu.ROOT
    (root / ".work").mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="hosts-", dir=root / ".work") as folder:
        home = Path(folder).resolve()
        env = {"HOME": str(home), "USERPROFILE": str(home), "CLAUDE_CONFIG_DIR": str(home / ".claude"),
               "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC": "1"}
        with patch.dict(os.environ, env):
            if Path.home().resolve() != home:
                raise RuntimeError("Temporary home not active.")
            if args.harness in {"cursor", "both"}:
                for _ in range(2):
                    kishu.install(root, "cursor", None)
                    check_install(root / "plugin", home / ".cursor/plugins/local/kishu")
                print("Cursor install and repeat install matched on disk. Editor discovery untested.")
            if args.harness in {"claude", "both"}:
                check_claude(root)


if __name__ == "__main__":
    main()
