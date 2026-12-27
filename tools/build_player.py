"""Build the self-contained player and validate its shared animation data."""
from __future__ import annotations

import base64
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MIME = {".png": "image/png", ".webp": "image/webp", ".gif": "image/gif"}


def data_url(path: Path) -> str:
    encoded = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"data:{MIME[path.suffix]};base64,{encoded}"


def catalog(root: Path) -> dict:
    source = (root / "motions.js").read_text(encoding="utf-8")
    match = re.search(r"^const motions = (\{.*\});\s*\Z", source, re.MULTILINE | re.DOTALL)
    if not match:
        raise ValueError("找不到 motions.js 的动作定义")
    data = json.loads(match[1])
    clips = data["clips"]
    if len(data["order"]) != len(clips) or set(data["order"]) != set(clips):
        raise ValueError("动作列表有重复或遗漏")
    if len(data["files"]) != len(data["scales"]):
        raise ValueError("图集倍率信息不完整")
    for path in data["files"]:
        if ".." in Path(path).parts or Path(path).is_absolute() or not (root / path).is_file():
            raise ValueError(f"素材路径无效 {path}")
    for name, clip in clips.items():
        if not 0 <= clip["poster"] < len(clip["frames"]):
            raise ValueError(f"无效封面帧 {name}")
        for sheet, row, col, ms in clip["frames"]:
            if not (0 <= sheet < len(data["files"]) and row >= 0 and col >= 0 and ms > 0):
                raise ValueError(f"帧参数无效 {name}")
    for group in data["groups"]:
        if not group["items"] or not set(group["items"]) <= set(clips):
            raise ValueError(f"动作分组无效 {group['title']}")
    if not set(data["freeTime"]) <= set(clips):
        raise ValueError("自己玩列表有无效动作")
    return data


def build(root: Path) -> str:
    html = (root / "index.html").read_text(encoding="utf-8")
    css = (root / "player.css").read_text(encoding="utf-8")
    js = (root / "player.js").read_text(encoding="utf-8")
    license_text = (root / "LICENSE").read_text(encoding="utf-8")
    data = catalog(root)
    if "const downloads = {};" not in js:
        raise ValueError("请检查播放器的下载链接声明")
    data["files"] = [data_url(root / name) for name in data["files"]]
    gifs = {p.stem: data_url(p) for p in sorted((root / "previews").glob("*.gif"))}
    if gifs.keys() != data["clips"].keys():
        raise ValueError("GIF 与动作清单不一致")
    js = f"const motions = {json.dumps(data, ensure_ascii=False)};\n" + js
    js = js.replace("const downloads = {};", f"const downloads = {json.dumps(gifs)};")
    html = html.replace('<link rel="stylesheet" href="player.css">', f"<style>\n{css}\n</style>")
    for script in ("motions.js", "player.js"):
        tag = f'<script src="{script}" defer></script>'
        if tag not in html:
            raise ValueError(f"缺少播放器脚本 {script}")
        html = html.replace(tag, "")
    if "</script" in (js + license_text).lower():
        raise ValueError("嵌入内容中含有脚本结束标签")
    code = f'<script type="text/plain" id="license">\n{license_text}</script>\n<script>\n"use strict";\n{js}\n</script>'
    return html.replace("</body>", code + "\n</body>")


if __name__ == "__main__":
    target = ROOT / "dist" / "大肥鱼-1.3.html"
    target.parent.mkdir(exist_ok=True)
    target.write_text(build(ROOT), encoding="utf-8")
    print(target)
