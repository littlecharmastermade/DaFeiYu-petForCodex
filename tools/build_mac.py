"""Build and locally sign the native Mac companion. No installation or startup changes."""
from __future__ import annotations

import argparse
import json
import platform
import plistlib
import shutil
import subprocess
import tempfile
import zipfile
from pathlib import Path

from build_player import ROOT, catalog

APP_NAME = "大肥鱼-1.3.app"
BUNDLE_ID = "io.github.littlecharmastermade.dafeiyu.pet"


def run(*args) -> None:
    subprocess.run([str(arg) for arg in args], check=True, cwd=ROOT)


def bundle(app: Path) -> Path:
    contents = app / "Contents"
    resources = contents / "Resources"
    (contents / "MacOS").mkdir(parents=True)
    resources.mkdir()
    info = {
        "CFBundleIdentifier": BUNDLE_ID,
        "CFBundleDisplayName": "大肥鱼",
        "CFBundleName": "大肥鱼",
        "CFBundleIconFile": "AppIcon",
        "CFBundleExecutable": "DaFeiYu",
        "CFBundleInfoDictionaryVersion": "6.0",
        "CFBundlePackageType": "APPL",
        "CFBundleShortVersionString": "1.3.0",
        "CFBundleVersion": "13",
        "LSMinimumSystemVersion": "13.0",
        "LSUIElement": True,
        "NSHighResolutionCapable": True,
    }
    (contents / "Info.plist").write_bytes(plistlib.dumps(info))
    data = catalog(ROOT)
    for relative in data["files"] + ["LICENSE"]:
        output = resources / relative
        output.parent.mkdir(exist_ok=True)
        shutil.copyfile(ROOT / relative, output)
    (resources / "motions.json").write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
    return resources


def build(check_only: bool = False) -> None:
    if platform.system() != "Darwin" or platform.machine() not in ("arm64", "x86_64"):
        raise SystemExit("需要一台安装了 Swift 编译工具的 Mac。")
    arch = platform.machine()
    output = ROOT / "dist"
    output.mkdir(exist_ok=True)
    archive = output / "大肥鱼-1.3-macOS.zip"
    swift = ["xcrun", "swiftc", "-swift-version", "5", "-target", f"{arch}-apple-macosx13.0"]
    sources = sorted((ROOT / "mac").glob("*.swift"))
    with tempfile.TemporaryDirectory() as tempdir:
        temp = Path(tempdir)
        app = temp / APP_NAME
        resources = bundle(app)
        icons = temp / "AppIcon.iconset"
        icons.mkdir()
        check = temp / "Check"
        run(*swift, "-D", "CHECK_PLAYER", *sources, "-o", check)
        run(check, resources, icons)
        if check_only:
            return
        run("iconutil", "-c", "icns", icons, "-o", resources / "AppIcon.icns")
        binary = app / "Contents" / "MacOS" / "DaFeiYu"
        run(*swift, "-O", "-whole-module-optimization", *sources, "-o", binary)
        run("codesign", "--force", "--sign", "-", "--timestamp=none", app)
        run("codesign", "--verify", "--strict", "--verbose=2", app)
        zipped = temp / archive.name
        # Keep the UTF-8 filename flag as well as the Mach-O executable bit.
        with zipfile.ZipFile(zipped, "w", compression=zipfile.ZIP_DEFLATED) as bundle_zip:
            for path in sorted(app.rglob("*")):
                if path.is_file():
                    bundle_zip.write(path, path.relative_to(temp))
        with zipfile.ZipFile(zipped) as check_zip:
            executable = check_zip.getinfo(f"{APP_NAME}/Contents/MacOS/DaFeiYu")
            if check_zip.testzip() or not (executable.external_attr >> 16 & 0o111):
                raise RuntimeError("应用包检查失败")
        run("ditto", "-x", "-k", zipped, temp / "verify")
        run("codesign", "--verify", "--strict", temp / "verify" / APP_NAME)
        # Deliver the verified archive, so sync tools cannot change the app bundle.
        if archive.is_symlink():
            raise SystemExit("已有 ZIP 是符号链接，请另存后重试。")
        with tempfile.TemporaryDirectory(dir=output) as stage:
            staged = Path(stage) / archive.name
            shutil.copyfile(zipped, staged)
            if staged.read_bytes() != zipped.read_bytes():
                raise OSError("本地副本和验证过的 ZIP 不一致")
            staged.replace(archive)
    print(f"{arch}  {archive}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--test", action="store_true", help="只做隐藏窗口测试")
    build(check_only=parser.parse_args().test)
