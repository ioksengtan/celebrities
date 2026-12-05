#!/usr/bin/env python3
"""由 people/<id>/raw/ 原圖產生圖資庫正式檔案（可重跑，不修改 raw/）。

產出（每位人物）：
  sheet.png、base.png、expressions/{smile,thinking,surprised,serious}.png、
  gestures/{wave,presenting}.png  —— 2048×2048 RGBA
  avatar.png                      —— 1024×1024 RGBA（從 base 裁胸上構圖）
  thumb/<同名>.png                —— 512×512 RGBA（縮小後再做一次 alpha 清理）
另產根目錄 preview-contact-sheet.png（淺灰底、每人一列 9 格、每格 400×400、無文字）。

用法：python3 tools/build_library.py [人物 id ...]（不給參數則處理全部已畫人物）
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PEOPLE = ["jensen-huang", "elizabeth-warren", "satya-nadella", "reid-hoffman",
          "alan-kay", "lisa-su", "sam-altman", "tim-cook",
          "elon-musk", "mark-zuckerberg", "jeff-bezos", "lip-bu-tan",
          "sundar-pichai"]

MAIN_SIZE = 2048
THUMB_SIZE = 512
AVATAR_SIZE = 1024
CELL = 400
BACKGROUND = (0xF2, 0xF2, 0xF2)

# 變體名稱 -> 輸出相對路徑
VARIANTS = {
    "sheet": "sheet.png",
    "base": "base.png",
    "smile": "expressions/smile.png",
    "thinking": "expressions/thinking.png",
    "surprised": "expressions/surprised.png",
    "serious": "expressions/serious.png",
    "wave": "gestures/wave.png",
    "presenting": "gestures/presenting.png",
}
CONTACT_ORDER = ["avatar", "sheet", "base", "smile", "thinking",
                 "surprised", "serious", "wave", "presenting"]

# avatar 裁切參數（胸上構圖，給內切圓框使用）
BBOX_ALPHA_THRESHOLD = 16   # 計算人物邊界框時忽略 alpha<16 的去背殘留雜訊
HEAD_TO_CHEST_RATIO = 0.57  # 下緣到人物高度 57% 處（含肩膀、上衣領口，約到胸口）
AVATAR_TOP_MARGIN = 0.07    # 頭頂上方留白（相對於正方形邊長）


def normalize_alpha(im: Image.Image) -> Image.Image:
    """alpha>=240 設為 255；alpha<16 設為 0；其餘（邊緣抗鋸齒）保持不變。"""
    arr = np.array(im.convert("RGBA"))
    a = arr[:, :, 3]
    a[a >= 240] = 255
    a[a < 16] = 0
    arr[:, :, 3] = a
    return Image.fromarray(arr, "RGBA")


def upscale(raw_path: Path) -> Image.Image:
    im = Image.open(raw_path).convert("RGBA")
    if im.size != (MAIN_SIZE, MAIN_SIZE):
        im = im.resize((MAIN_SIZE, MAIN_SIZE), Image.LANCZOS)
    return normalize_alpha(im)


def alpha_bbox(im: Image.Image, threshold: int = BBOX_ALPHA_THRESHOLD):
    a = np.array(im.getchannel("A"))
    ys, xs = np.where(a >= threshold)
    return xs.min(), ys.min(), xs.max() + 1, ys.max() + 1


def make_avatar(base: Image.Image) -> Image.Image:
    """胸上構圖：頭頂上方留 AVATAR_TOP_MARGIN，下緣到人物高度 HEAD_TO_CHEST_RATIO 處，
    以頭到胸口區段的水平範圍置中，裁成正方形後縮成 AVATAR_SIZE。"""
    x0, y0, x1, y1 = alpha_bbox(base)
    band_bottom = y0 + (y1 - y0) * HEAD_TO_CHEST_RATIO
    side = (band_bottom - y0) / (1 - AVATAR_TOP_MARGIN)
    top = y0 - side * AVATAR_TOP_MARGIN
    bx0, _, bx1, _ = alpha_bbox(base.crop((0, y0, base.width, int(round(band_bottom)))))
    left = (bx0 + bx1) / 2 - side / 2
    box = tuple(int(round(v)) for v in (left, top, left + side, top + side))
    # 超出 base 範圍的部分由 crop 自動補透明
    out = base.crop(box).resize((AVATAR_SIZE, AVATAR_SIZE), Image.LANCZOS)
    return normalize_alpha(out)


def save_with_thumb(im: Image.Image, person_dir: Path, rel: str):
    out = person_dir / rel
    out.parent.mkdir(parents=True, exist_ok=True)
    im.save(out, optimize=True)
    thumb = person_dir / "thumb" / Path(rel).name
    thumb.parent.mkdir(parents=True, exist_ok=True)
    # 縮小後 LANCZOS 會在邊緣產生新的低 alpha 殘值，縮完再清理一次
    small = normalize_alpha(im.resize((THUMB_SIZE, THUMB_SIZE), Image.LANCZOS))
    small.save(thumb, optimize=True)
    print(f"  {out.relative_to(ROOT)} {im.size}  thumb {THUMB_SIZE}×{THUMB_SIZE}")


def build_person(pid: str) -> dict:
    person_dir = ROOT / "people" / pid
    raw_dir = person_dir / "raw"
    print(pid)
    images = {}
    for name, rel in VARIANTS.items():
        im = upscale(raw_dir / f"{name}.png")
        save_with_thumb(im, person_dir, rel)
        images[name] = im
    avatar = make_avatar(images["base"])
    save_with_thumb(avatar, person_dir, "avatar.png")
    images["avatar"] = avatar
    return images


def build_contact_sheet(all_images: dict):
    rows = len(all_images)
    sheet = Image.new("RGB", (CELL * len(CONTACT_ORDER), CELL * rows), BACKGROUND)
    for r, (pid, images) in enumerate(all_images.items()):
        for c, name in enumerate(CONTACT_ORDER):
            tile = images[name].resize((CELL, CELL), Image.LANCZOS)
            sheet.paste(tile, (c * CELL, r * CELL), tile)
    out = ROOT / "preview-contact-sheet.png"
    sheet.save(out, optimize=True)
    print(f"{out.relative_to(ROOT)} {sheet.size}")


def main():
    ids = sys.argv[1:] or PEOPLE
    all_images = {pid: build_person(pid) for pid in ids}
    if set(ids) == set(PEOPLE):
        build_contact_sheet({pid: all_images[pid] for pid in PEOPLE})


if __name__ == "__main__":
    main()
