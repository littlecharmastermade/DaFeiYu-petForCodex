"""Run with python3 tools/test_install.py. No real user settings are touched."""
import json
import tempfile
import unittest
from pathlib import Path

import install


class InstallTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.home = Path(tmp.name) / "custom-home"
        self.dest = self.home / "pets" / install.FOLDER
        self.content = install.read_package(install.ROOT)

    def test_first_run_then_repeat(self):
        install.install(self.content, self.home)
        self.assertEqual(set(p.name for p in self.dest.iterdir()), set(install.FILES))
        self.assertEqual(install.read_package(self.dest), self.content)
        before = (self.dest / "pet.json").stat().st_mtime_ns
        install.install(self.content, self.home)
        self.assertEqual((self.dest / "pet.json").stat().st_mtime_ns, before)

    def test_no_overwrite(self):
        self.dest.mkdir(parents=True)
        original = self.dest / "pet.json"
        original.write_bytes(b"existing pet")
        with self.assertRaises(FileExistsError):
            install.install(self.content, self.home)
        self.assertEqual(original.read_bytes(), b"existing pet")

    def test_reject_corrupted_atlas(self):
        data = self.content["spritesheet.png"]
        for broken in (b"", data[:80], data[:-5], data[:99] + b"bad crc" + data[106:]):
            with self.assertRaises(ValueError):
                install.check_png(broken)

    def test_invalid_metadata(self):
        install.install(self.content, self.home)
        pet = json.loads(self.content["pet.json"])
        pet["spritesheetPath"] = "../spritesheet.png"
        (self.dest / "pet.json").write_text(json.dumps(pet), encoding="utf-8")
        with self.assertRaises(ValueError):
            install.read_package(self.dest)


if __name__ == "__main__":
    unittest.main()
