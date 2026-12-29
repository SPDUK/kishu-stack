import copy
import importlib.util
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest
import zipfile
from unittest import mock


PROJECT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("kishu", PROJECT / "scripts/kishu.py")
kishu = importlib.util.module_from_spec(spec)
spec.loader.exec_module(kishu)


class BuildAndUpdateTests(unittest.TestCase):
    def setUp(self):
        (PROJECT / ".work").mkdir(exist_ok=True)
        self.work = tempfile.TemporaryDirectory(prefix="kishu-test-", dir=PROJECT / ".work")
        self.addCleanup(self.work.cleanup)
        self.root = Path(self.work.name) / "project"
        self.root.mkdir()
        for folder in ("src", "overrides"):
            shutil.copytree(PROJECT / folder, self.root / folder)
        for filename in ("LICENSE", "THIRD_PARTY_NOTICES.md"):
            shutil.copyfile(PROJECT / filename, self.root / filename)
        kishu.write_json(self.root / "src/patches.json", [])
        self.lock = copy.deepcopy(kishu.locked_sources(PROJECT))
        for name, source in self.lock["sources"].items():
            remote = Path(self.work.name) / "remotes" / name
            remote.mkdir(parents=True)
            self.command("git", "init", "-b", "main", remote)
            base = remote / source["subdir"]
            base.mkdir(parents=True, exist_ok=True)
            if name == "pstack":
                for override in (self.root / "overrides/pstack").rglob("*"):
                    if override.is_file():
                        dest = base / override.relative_to(self.root / "overrides/pstack")
                        dest.parent.mkdir(parents=True, exist_ok=True)
                        dest.write_text("Upstream original content.\n", encoding="utf-8")
                mode = base / "skills/poteto-mode"
                (mode / "playbooks").mkdir()
                (mode / "playbooks/feature.md").write_text("Feature steps.\n", encoding="utf-8")
                (mode / "worker.md").write_text("Worker rules.\n", encoding="utf-8")
                (base / "agents").mkdir()
                (base / "agents/poteto-agent.md").write_text(
                    "---\nname: poteto-agent\ndescription: Delegate.\nmodel: cursor-only\n---\nWorker.\n", encoding="utf-8")
                (base / "docs/harness").mkdir(parents=True)
                (base / "docs/harness/claude-code.md").write_text("Adapter.\n", encoding="utf-8")
                (mode / "SKILL.md").write_text(
                    "---\nname: poteto-mode\ndescription: Workflow.\n---\n## Playbooks\n- **Feature.** New behavior.\n", encoding="utf-8")
                fallback = base / "skills/figure-it-out/SKILL.md"
                fallback.parent.mkdir(parents=True)
                fallback.write_text("---\nname: figure-it-out\ndescription: Fallback.\n---\nFixture fallback guide.\n", encoding="utf-8")
            else:
                (base / "SKILL.md").write_text(f"---\nname: {name}\n---\nSource skill.\n", encoding="utf-8")
            license_path = remote / ("pstack/LICENSE" if name == "pstack" else "LICENSE")
            license_path.write_text("Fixture license.\n", encoding="utf-8")
            self.commit(remote, "Initial fixture")
            source["url"] = str(remote)
            source["commit"] = kishu.git(remote, "rev-parse", "HEAD")
            target = self.root / "upstream" / name
            target.parent.mkdir(exist_ok=True)
            self.command("git", "clone", remote, target)
        kishu.write_json(self.root / "upstreams.lock.json", self.lock)
        kishu.accept_overrides(self.root, self.lock, "Fixture baseline")

    def command(self, *args):
        return kishu.run(args)

    def commit(self, repo, message):
        self.command("git", "-C", repo, "add", ".")
        self.command("git", "-C", repo, "-c", "user.name=Kishu Test", "-c",
                     "user.email=test@example.invalid", "commit", "-m", message)

    def remote_change(self, name, relative, text):
        remote = Path(self.lock["sources"][name]["url"])
        path = remote / self.lock["sources"][name]["subdir"] / relative
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding="utf-8")
        self.commit(remote, "Change fixture")

    def test_build_is_reproducible_and_exposes_mode_and_administration(self):
        kishu.build(self.root, self.lock)
        before = kishu.tree_hashes(self.root / "plugin")
        kishu.build(self.root, self.lock)
        self.assertEqual(before, kishu.tree_hashes(self.root / "plugin"))
        public = list((self.root / "plugin/skills").rglob("SKILL.md"))
        self.assertEqual({p.parent.name for p in public}, {"kishu", "kishu-mode", "poteto-mode", "figure-it-out"})
        router = kishu.read_text(self.root / "plugin/guides/catalog.md")
        self.assertIn("[Feature](../lib/pstack/skills/poteto-mode/playbooks/feature.md)", router)
        kishu.build(self.root, self.lock, check_only=True)

    def test_new_direct_skill_survives_update_and_missing_wrapper_fails(self):
        self.remote_change("pstack", "skills/example/SKILL.md",
                           "---\nname: example\ndescription: A new route.\n---\nUse it.\n")
        kishu.update(self.root, self.lock)
        plugin = self.root / "plugin"
        wrapper = plugin / "skills/example/SKILL.md"
        self.assertIn("../../lib/pstack/skills/example/SKILL.md", kishu.read_text(wrapper))
        self.assertNotIn("cursor-only", kishu.read_text(plugin / "agents/poteto-agent.md"))
        wrapper.unlink()
        with self.assertRaisesRegex(kishu.KishuError, "catalog"):
            kishu.validate(plugin)

    def test_parity_blocks_a_local_workflow_rewrite(self):
        kishu.write_json(self.root / "src/patches.json", [
            {"source": "pstack", "path": "skills/poteto-mode/playbooks/feature.md",
             "old": "Feature steps.", "new": "Skip the hard checks."}])
        with self.assertRaisesRegex(kishu.KishuError, "parity"):
            kishu.build(self.root, self.lock)

    def test_compatible_update_delivers_new_upstream_content(self):
        kishu.build(self.root, self.lock)
        self.remote_change("impeccable", "reference/new.md", "New upstream guidance.\n")
        kishu.update(self.root, self.lock)
        current = kishu.locked_sources(self.root)
        self.assertNotEqual(current["sources"]["impeccable"]["commit"], self.lock["sources"]["impeccable"]["commit"])
        self.assertEqual(kishu.read_text(self.root / "plugin/lib/impeccable/reference/new.md"), "New upstream guidance.\n")
        kishu.build(self.root, current, check_only=True)

    def test_conflicting_update_preserves_lock_build_and_checked_out_revision(self):
        kishu.build(self.root, self.lock)
        before = kishu.tree_hashes(self.root / "plugin")
        self.remote_change("pstack", "skills/statechart/scripts/package.json", "Changed package.\n")
        with self.assertRaisesRegex(kishu.KishuError, "overlap"):
            kishu.update(self.root, self.lock)
        self.assertEqual(kishu.locked_sources(self.root), self.lock)
        self.assertEqual(before, kishu.tree_hashes(self.root / "plugin"))
        kishu.verify_repositories(self.root, self.lock)

    def test_reviewed_local_checker_survives_updates_and_flags_an_upstream_return(self):
        checker_path = "skills/poteto-mode/scripts/check-plan.mjs"
        repo = Path(self.lock["sources"]["pstack"]["url"])
        (repo / self.lock["sources"]["pstack"]["subdir"] / checker_path).unlink()
        self.commit(repo, "Retire upstream plan checker")
        with self.assertRaisesRegex(kishu.KishuError, "overlap"):
            kishu.update(self.root, self.lock)
        self.lock["sources"]["pstack"]["commit"] = kishu.git(repo, "rev-parse", "HEAD")
        kishu.ensure_repositories(self.root, self.lock)
        kishu.accept_overrides(self.root, self.lock, "Keep the Kishu plan checker")
        kishu.update(self.root, self.lock)
        packaged = self.root / "plugin/lib/pstack" / checker_path
        self.assertEqual(kishu.read_text(packaged), kishu.read_text(self.root / "overrides/pstack" / checker_path))
        self.remote_change("pstack", checker_path, "New upstream checker.\n")
        with self.assertRaisesRegex(kishu.KishuError, "overlap"):
            kishu.update(self.root, self.lock)

    def test_failed_lock_publish_rolls_back_build_and_revisions(self):
        kishu.build(self.root, self.lock)
        before = kishu.tree_hashes(self.root / "plugin")
        self.remote_change("impeccable", "reference/new.md", "New upstream guidance.\n")
        original_replace = kishu.os.replace
        lock_path = self.root / "upstreams.lock.json"

        def fail_lock_write(source, destination):
            if Path(destination) == lock_path:
                raise PermissionError("Simulated lock publication failure")
            return original_replace(source, destination)

        with mock.patch.object(kishu.os, "replace", side_effect=fail_lock_write):
            with self.assertRaisesRegex(PermissionError, "publication failure"):
                kishu.update(self.root, self.lock)
        self.assertEqual(kishu.locked_sources(self.root), self.lock)
        self.assertEqual(before, kishu.tree_hashes(self.root / "plugin"))
        kishu.verify_repositories(self.root, self.lock)

    def test_edited_generated_file_is_never_overwritten(self):
        kishu.build(self.root, self.lock)
        entry = self.root / "plugin/skills/kishu-mode/SKILL.md"
        entry.write_text("User edit.\n", encoding="utf-8")
        with self.assertRaisesRegex(kishu.KishuError, "edited"):
            kishu.build(self.root, self.lock)
        self.assertEqual(entry.read_text(), "User edit.\n")

    def test_dirty_source_is_not_silently_packaged(self):
        source = self.root / "upstream/impeccable" / self.lock["sources"]["impeccable"]["subdir"] / "SKILL.md"
        source.write_text("Uncommitted upstream edit.\n", encoding="utf-8")
        with self.assertRaisesRegex(kishu.KishuError, "local changes"):
            kishu.build(self.root, self.lock)
        self.assertFalse((self.root / "plugin").exists())

    def test_patch_ambiguity_fails_before_publishing(self):
        kishu.build(self.root, self.lock)
        before = kishu.tree_hashes(self.root / "plugin")
        kishu.write_json(self.root / "src/patches.json", [{"source": "pstack", "path": "skills/figure-it-out/SKILL.md",
                         "old": "No such upstream anchor", "new": "Replacement"}])
        with self.assertRaisesRegex(kishu.KishuError, "Patch needs review"):
            kishu.build(self.root, self.lock)
        self.assertEqual(before, kishu.tree_hashes(self.root / "plugin"))

    def test_standalone_export_is_self_contained_and_updates_idempotently(self):
        kishu.build(self.root, self.lock)
        target = Path(self.work.name) / "skills/kishu-mode"
        kishu.standalone(self.root, target)
        before = kishu.tree_hashes(target)
        self.assertEqual(list(target.rglob("SKILL.md")), [target / "SKILL.md"])
        self.assertTrue((target / "references/pstack/skills/poteto-mode/GUIDE.md").exists())
        self.assertTrue((target / "references/impeccable/GUIDE.md").exists())
        for name in ("modern-screenshot", "platform-design-skills"):
            self.assertEqual(
                kishu.read_text(target / "references/impeccable/third-party-licenses" / f"{name}-LICENSE.txt"),
                kishu.read_text(PROJECT / "src/licenses/impeccable" / f"{name}-LICENSE.txt"),
            )
        self.assertTrue((target / "scripts/update_kishu.py").exists())
        self.assertIn("Use $kishu-mode", kishu.read_text(target / "agents/openai.yaml"))
        adapter = kishu.read_text(target / "adapters/codex.md")
        self.assertIn("references/impeccable/scripts/impeccable.cmd", adapter)
        self.assertNotIn("`lib/", adapter)
        host_guide = kishu.read_text(target / "guides/hosts.md")
        self.assertIn("references/pstack/skills/<name>/GUIDE.md", host_guide)
        self.assertIn("references/pstack/skills/poteto-mode/GUIDE.md", kishu.read_text(target / "SKILL.md"))
        kishu.standalone(self.root, target)
        self.assertEqual(before, kishu.tree_hashes(target))

    def test_nested_guide_references_are_checked_in_native_and_standalone_packages(self):
        nested = self.root / "src/guides/nested/child.md"
        nested.parent.mkdir()
        nested.write_text("[Missing asset](missing.svg)\n", encoding="utf-8")
        with self.assertRaisesRegex(kishu.KishuError, "Broken or escaping reference"):
            kishu.build(self.root, self.lock)
        nested.write_text("[Setup](../setup.md)\n", encoding="utf-8")
        kishu.build(self.root, self.lock)
        target = Path(self.work.name) / "skills/kishu-mode"
        kishu.standalone(self.root, target)
        self.assertTrue((target / "guides/nested/child.md").exists())
        (target / "guides/nested/child.md").write_text("[Escape](../../../../outside.md)\n", encoding="utf-8")
        with self.assertRaisesRegex(kishu.KishuError, "Broken or escaping reference"):
            kishu.validate_references(target, kishu.guide_resources(target))

    def test_html_and_css_assets_cannot_escape_or_go_missing(self):
        target = Path(self.work.name) / "assets"
        target.mkdir()
        for filename, content in (("page.html", '<script src="missing.js"></script>'),
                                  ("style.css", 'body { background: url("../../outside.png"); }')):
            path = target / filename
            path.write_text(content, encoding="utf-8")
            with self.subTest(filename=filename), self.assertRaisesRegex(kishu.KishuError, "Broken or escaping"):
                kishu.validate_references(target, [path])

    def test_activation_preserves_user_rules_and_is_idempotent(self):
        instructions = self.root / "custom-rules.md"
        instructions.write_text("Keep my existing project rules.\n", encoding="utf-8")
        kishu.activate(self.root, "codex", instructions)
        first = instructions.read_text()
        kishu.activate(self.root, "codex", instructions)
        self.assertEqual(first, instructions.read_text())
        self.assertTrue(first.startswith("Keep my existing project rules.\n"))
        self.assertEqual(first.count("<!-- kishu:begin -->"), 1)
        self.assertIn("skip Kishu for that scope", first)

    def test_malformed_activation_markers_are_not_rewritten(self):
        instructions = self.root / "custom-rules.md"
        text = "<!-- kishu:end -->\nKeep this.\n<!-- kishu:begin -->\n"
        instructions.write_text(text, encoding="utf-8")
        with self.assertRaisesRegex(kishu.KishuError, "Malformed"):
            kishu.activate(self.root, "codex", instructions)
        self.assertEqual(kishu.read_text(instructions), text)

    def test_cursor_activation_enables_rule_without_dropping_existing_fields(self):
        instructions = self.root / "kishu-mode.mdc"
        instructions.write_text("---\ndescription: My rule\nalwaysApply: false\n---\n\nKeep this.\n", encoding="utf-8")
        kishu.activate(self.root, "cursor", instructions)
        first = kishu.read_text(instructions)
        self.assertIn("description: My rule\nalwaysApply: true", first)
        self.assertIn("Keep this.", first)
        kishu.activate(self.root, "cursor", instructions)
        self.assertEqual(first, kishu.read_text(instructions))

    def test_cleanup_rejects_parent_and_outside_paths(self):
        with self.assertRaises(kishu.KishuError):
            kishu.remove_owned_tree(self.root, self.root)
        with self.assertRaises(kishu.KishuError):
            kishu.remove_owned_tree(self.root.parent, self.root)
        self.assertTrue(self.root.exists())


class RealPackageTests(unittest.TestCase):
    def test_release_zip_retains_executable_launchers_and_batch_bytes(self):
        plugin = PROJECT / "plugin"
        with tempfile.TemporaryDirectory() as work:
            archive = Path(work) / "release.zip"
            kishu.write_archive(plugin, archive)
            with zipfile.ZipFile(archive) as bundle:
                self.assertIsNone(bundle.testzip())
                self.assertEqual(bundle.namelist(), sorted(bundle.namelist()))
                for path in ("lib/impeccable/scripts/impeccable",
                             "lib/pstack/skills/poteto-mode/scripts/watch-pr/watch-pr",
                             "lib/pstack/skills/statechart/scripts/statechart"):
                    entry = bundle.getinfo("kishu/" + path)
                    self.assertEqual(entry.create_system, 3)
                    self.assertEqual(entry.external_attr >> 16, 0o100755)
                    if os.name == "posix":
                        self.assertTrue(os.access(plugin / path, os.X_OK))
                self.assertEqual(bundle.getinfo("kishu/plugin.json").external_attr >> 16, 0o100644)
                batch = "lib/impeccable/scripts/impeccable.cmd"
                self.assertEqual(bundle.read("kishu/" + batch), (plugin / batch).read_bytes())

    def test_impeccable_launchers_skip_the_enclosing_kishu_manifest(self):
        scripts = PROJECT / "plugin/lib/impeccable/scripts"
        for name in ("impeccable", "impeccable.cmd"):
            launcher = kishu.read_text(scripts / name).replace("\\", "/")
            self.assertLess(launcher.index(kishu.MARKER), launcher.index(".codex-plugin/plugin.json"))
        batch = (scripts / "impeccable.cmd").read_bytes()
        self.assertEqual(batch, batch.replace(b"\r\n", b"\n").replace(b"\n", b"\r\n"))

    @unittest.skipUnless(os.name == "nt", "Windows batch launcher")
    def test_windows_launcher_forwards_context_to_the_engine(self):
        launcher = PROJECT / "plugin/lib/impeccable/scripts/impeccable.cmd"
        with tempfile.TemporaryDirectory() as work:
            # Use Python as a local stand-in for the native engine.
            (Path(work) / "context").write_text('print("context reached")\n', encoding="utf-8")
            result = subprocess.run(["cmd.exe", "/d", "/c", launcher, "context"], cwd=work,
                                    env={**os.environ, "IMPECCABLE_BIN": sys.executable,
                                         "IMPECCABLE_HOME": work, "CODEX_HOME": work},
                                    capture_output=True, text=True, timeout=10)
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertEqual(result.stdout.strip(), "context reached")
            self.assertEqual(result.stderr, "")

    def test_kishu_mode_hands_task_selection_to_the_bundled_router(self):
        plugin = PROJECT / "plugin"
        entry = kishu.read_text(plugin / "skills/kishu-mode/SKILL.md")
        self.assertIn("](../../lib/pstack/skills/poteto-mode/SKILL.md)", entry)
        self.assertNotRegex(entry, r"playbooks/[a-z][a-z-]*\.md|\.\./[a-z-]+/SKILL\.md")
        self.assertIn("follow pstack", entry.lower())

    def test_generated_routes_cover_upstream_playbooks(self):
        original = kishu.read_text(PROJECT / "upstream/pstack/pstack/skills/poteto-mode/SKILL.md")
        runtime = PROJECT / "plugin/lib/pstack/skills/poteto-mode"
        catalog = kishu.playbook_catalog(original, runtime)
        self.assertEqual(original, kishu.read_text(runtime / "SKILL.md"))
        self.assertIn(catalog.replace("](playbooks/", "](../lib/pstack/skills/poteto-mode/playbooks/"),
                      kishu.read_text(PROJECT / "plugin/guides/catalog.md"))
        for playbook in (runtime / "playbooks").glob("*.md"):
            self.assertIn(f"](playbooks/{playbook.name})", catalog)
        kishu.validate(PROJECT / "plugin")

    def test_native_entries_keep_the_original_metadata_and_explicit_invocation_policy(self):
        plugin = PROJECT / "plugin"
        upstream = PROJECT / "upstream/pstack/pstack"
        sources = sorted((upstream / "skills").glob("*/SKILL.md"))
        self.assertEqual({p.parent.name for p in sources} | {"kishu-mode", "kishu"},
                         {p.parent.name for p in (plugin / "skills").glob("*/SKILL.md")})
        for path in sources:
            with self.subTest(skill=path.parent.name):
                folder = plugin / "skills" / path.parent.name
                wrapper = kishu.read_text(folder / "SKILL.md")
                header = kishu.skill_header(path)
                self.assertTrue(wrapper.startswith(f"---\n{header}\n---\n"))
                self.assertLess(wrapper.index("guides/hosts.md"), wrapper.index("lib/pstack/skills/"))
                if "disable-model-invocation: true" in header.splitlines():
                    self.assertIn("allow_implicit_invocation: false", kishu.read_text(folder / "agents/openai.yaml"))
        for role in (upstream / "agents").glob("*.md"):
            public = kishu.read_text(plugin / "agents" / role.name)
            self.assertIn(kishu.strip_frontmatter(kishu.read_text(role)), public)
            self.assertNotRegex(public, r"(?m)^(?:model|is_background):")
        self.assertFalse((plugin / "skills/setup-benny").exists())

    def test_unlisted_playbook_fails_instead_of_silently_disappearing(self):
        with tempfile.TemporaryDirectory() as tmp:
            library = Path(tmp)
            mode = library / "skills/poteto-mode"
            (mode / "playbooks").mkdir(parents=True)
            (mode / "SKILL.md").write_text("## Playbooks\nFeature.\n", encoding="utf-8")
            for name in ("feature", "new-route"):
                (mode / "playbooks" / (name + ".md")).write_text(name, encoding="utf-8")
            with self.assertRaisesRegex(kishu.KishuError, "every upstream playbook"):
                kishu.catalog(library)

    def test_notice_and_portable_line_endings_survive_distribution(self):
        source_notice = PROJECT / "upstream/impeccable/NOTICE.md"
        bundled_notice = PROJECT / "plugin/lib/impeccable/NOTICE.md"
        self.assertEqual(kishu.read_text(source_notice), kishu.read_text(bundled_notice))
        for name in ("modern-screenshot", "platform-design-skills"):
            source_license = PROJECT / "src/licenses/impeccable" / f"{name}-LICENSE.txt"
            bundled_license = PROJECT / "plugin/lib/impeccable/third-party-licenses" / f"{name}-LICENSE.txt"
            self.assertEqual(kishu.read_text(source_license), kishu.read_text(bundled_license))
        for path in (PROJECT / "plugin").rglob("*.md"):
            self.assertNotIn(b"\r\n", path.read_bytes(), path)

    def test_claude_reinstall_refreshes_an_existing_version(self):
        state = {"version": "old"}

        def cli(args, **kwargs):
            if args[1:4] == ["plugin", "marketplace", "list"]:
                output = json.dumps([{"name": "kishu-local", "source": "directory", "path": str(PROJECT)}])
            elif args[1:3] == ["plugin", "update"]:
                state["version"] = "new"
                output = "Updated"
            else:
                output = "Already installed"
            return subprocess.CompletedProcess(args, 0, output, "")

        with mock.patch.object(kishu.shutil, "which", return_value="claude"), mock.patch.object(kishu, "run", side_effect=cli):
            kishu.install(PROJECT, "claude", None)
        self.assertEqual(state["version"], "new")

    def test_claude_source_conflict_does_not_remove_marketplace_data(self):
        calls = []

        def cli(args, **kwargs):
            calls.append(args)
            output = json.dumps([{"name": "kishu-local", "source": "github", "repo": "SPDUK/kishu-stack"}])
            return subprocess.CompletedProcess(args, 0, output, "")

        with mock.patch.object(kishu.shutil, "which", return_value="claude"), mock.patch.object(kishu, "run", side_effect=cli):
            with self.assertRaisesRegex(kishu.KishuError, "retained an existing Kishu source"):
                kishu.install(PROJECT, "claude", None)
        self.assertFalse(any("remove" in args or "uninstall" in args for args in calls))


if __name__ == "__main__":
    unittest.main()
