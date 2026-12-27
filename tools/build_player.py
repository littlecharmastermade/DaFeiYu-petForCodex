"""Build dist/大肥鱼-1.2.html with the player, license and all GIF downloads."""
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


def build(root: Path) -> str:
    html = (root / "index.html").read_text(encoding="utf-8")
    css = (root / "player.css").read_text(encoding="utf-8")
    js = (root / "player.js").read_text(encoding="utf-8")
    license_text = (root / "LICENSE").read_text(encoding="utf-8")
    images = re.search(r"^const files = (\[.*\]);", js, re.MULTILINE)
    if not images or "const downloads = {};" not in js:
        raise ValueError("播放器的素材声明已变更，请同步更新打包脚本。")
    assets = [data_url(root / name) for name in json.loads(images[1])]
    gifs = {p.stem: data_url(p) for p in sorted((root / "previews").glob("*.gif"))}
    if not gifs:
        raise ValueError("没有找到可下载的 GIF。")
    js = js.replace(images[0], f"const files = {json.dumps(assets)};")
    js = js.replace("const downloads = {};", f"const downloads = {json.dumps(gifs)};")
    html = html.replace('<link rel="stylesheet" href="player.css">', f"<style>\n{css}\n</style>")
    html = html.replace('<script src="player.js" defer></script>', "")
    if "</script" in (js + license_text).lower():
        raise ValueError("嵌入内容中含有脚本结束标签。")
    code = f'<script type="text/plain" id="license">\n{license_text}</script>\n<script>\n{js}\n</script>'
    return html.replace("</body>", code + "\n</body>")


if __name__ == "__main__":
    target = ROOT / "dist" / "大肥鱼-1.2.html"
    target.parent.mkdir(exist_ok=True)
    target.write_text(build(ROOT), encoding="utf-8")
    print(target)
