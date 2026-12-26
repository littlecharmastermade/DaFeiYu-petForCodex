"""Install the local v2 pet files. Requires Python 3.9 or newer."""
from __future__ import annotations

import argparse
import json
import os
import struct
import sys
import zlib
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FOLDER = "DaFeiYu-petForCodex"
FILES = ("spritesheet.png", "LICENSE", "pet.json")


def check_png(data: bytes) -> None:
    if not data.startswith(b"\x89PNG\r\n\x1a\n"):
        raise ValueError("spritesheet.png 不是 PNG 图片")
    pos = 8
    has_image = False
    while pos + 12 <= len(data):
        size, kind = struct.unpack_from(">I4s", data, pos)
        end = pos + 8 + size
        if end + 4 > len(data):
            break
        crc = struct.unpack_from(">I", data, end)[0]
        if zlib.crc32(data[pos + 4:end]) != crc:
            raise ValueError("PNG 校验失败，请重新下载")
        if pos == 8:
            if kind != b"IHDR" or size != 13 or struct.unpack_from(">II", data, 16) != (1536, 2288):
                raise ValueError("需要 1536 × 2288 的 v2 精灵图")
        has_image |= kind == b"IDAT" and size > 0
        pos = end + 4
        if kind == b"IEND":
            if has_image and size == 0 and pos == len(data):
                return
            break
    raise ValueError("PNG 数据不完整")


def read_package(root: Path) -> dict[str, bytes]:
    content = {name: (root / name).read_bytes() for name in FILES}
    pet = json.loads(content["pet.json"])
    if (not isinstance(pet, dict) or pet.get("spriteVersionNumber") != 2
            or pet.get("spritesheetPath") != "spritesheet.png" or not pet.get("displayName")):
        raise ValueError("pet.json 的版本、文件名或显示名不正确")
    if b"LicenseRef-MITNC-1.1" not in content["LICENSE"]:
        raise ValueError("缺少 MITNC-1.1 许可声明")
    check_png(content["spritesheet.png"])
    return content


def install(content: dict[str, bytes], home: Path) -> str:
    dest = home / "pets" / FOLDER
    if dest.is_symlink():
        raise FileExistsError(f"已存在同名链接，未写入 {dest}")
    if dest.is_dir() and all(
        (dest / name).is_file() and not (dest / name).is_symlink()
        and (dest / name).read_bytes() == data for name, data in content.items()
    ):
        return f"已经安装相同版本，未改动 {dest}"
    if dest.exists():
        raise FileExistsError(f"同名位置已有其他内容，未覆盖 {dest}")

    dest.mkdir(parents=True, exist_ok=False)
    created = []
    try:
        # Write the descriptor last so the app only discovers a complete pet.
        for name in FILES:
            path = dest / name
            with path.open("xb") as out:
                created.append(path)
                out.write(content[name])
        if read_package(dest) != content:
            raise OSError("安装后文件校验失败")
    except Exception:
        for path in reversed(created):
            path.unlink(missing_ok=True)
        dest.rmdir()
        raise
    return f"已安装到 {dest}\n请在支持本地桌宠的客户端打开宠物设置，选择「大肥鱼」。"


def main() -> int:
    parser = argparse.ArgumentParser(description="安装大肥鱼桌宠的本地文件")
    parser.add_argument("--check", action="store_true", help="仅检查文件，不安装")
    args = parser.parse_args()
    try:
        content = read_package(ROOT)
        if args.check:
            print("大肥鱼 · v2 精灵图、配置及许可检查通过")
        else:
            home = Path(os.environ.get("CODEX_HOME") or "~/.codex").expanduser()
            print(install(content, home))
    except (OSError, ValueError) as error:
        print(f"未完成安装。{error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
