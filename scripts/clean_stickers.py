from __future__ import annotations

from collections import Counter, deque
from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
JOBS = [
    (
        ROOT / "assets" / "user-stickers" / "growth_app_sticker_assets",
        ROOT / "assets" / "user-stickers" / "clean",
        24,
    ),
    (
        ROOT / "assets" / "ui-extra" / "growth_app_ui_extra_assets",
        ROOT / "assets" / "ui-extra" / "clean",
        0,
    ),
]


def color_distance(a: tuple[int, int, int], b: tuple[int, int, int]) -> int:
    return sum((a[i] - b[i]) ** 2 for i in range(3))


def is_neutral_light(color: tuple[int, int, int]) -> bool:
    r, g, b = color
    return max(color) - min(color) < 18 and sum(color) / 3 > 205


def background_palette(image: Image.Image) -> list[tuple[int, int, int]]:
    width, height = image.size
    pixels = image.load()
    border: list[tuple[int, int, int]] = []

    for x in range(width):
      border.append(pixels[x, 0][:3])
      border.append(pixels[x, height - 1][:3])
    for y in range(height):
      border.append(pixels[0, y][:3])
      border.append(pixels[width - 1, y][:3])

    counts: Counter[tuple[int, int, int]] = Counter()
    for color in border:
        if is_neutral_light(color):
            quantized = tuple(round(channel / 8) * 8 for channel in color)
            counts[quantized] += 1

    return [color for color, _ in counts.most_common(8)]


def is_background(color: tuple[int, int, int], palette: list[tuple[int, int, int]]) -> bool:
    if not is_neutral_light(color):
        return False
    return any(color_distance(color, bg) < 30**2 for bg in palette)


def clean_one(path: Path, dest: Path, padding: int) -> None:
    source = Image.open(path).convert("RGBA")
    width, height = source.size
    pixels = source.load()
    palette = background_palette(source)
    visited = bytearray(width * height)
    queue: deque[tuple[int, int]] = deque()

    def push(x: int, y: int) -> None:
        if x < 0 or y < 0 or x >= width or y >= height:
            return
        index = y * width + x
        if visited[index]:
            return
        if not is_background(pixels[x, y][:3], palette):
            return
        visited[index] = 1
        queue.append((x, y))

    for x in range(width):
        push(x, 0)
        push(x, height - 1)
    for y in range(height):
        push(0, y)
        push(width - 1, y)

    while queue:
        x, y = queue.popleft()
        push(x + 1, y)
        push(x - 1, y)
        push(x, y + 1)
        push(x, y - 1)

    for y in range(height):
        for x in range(width):
            if visited[y * width + x]:
                r, g, b, _ = pixels[x, y]
                pixels[x, y] = (r, g, b, 0)

    alpha_bbox = source.getchannel("A").getbbox()
    if alpha_bbox:
        left, top, right, bottom = alpha_bbox
        left = max(0, left - padding)
        top = max(0, top - padding)
        right = min(width, right + padding)
        bottom = min(height, bottom + padding)
        source = source.crop((left, top, right, bottom))

    dest.mkdir(parents=True, exist_ok=True)
    source.save(dest / path.name)


def main() -> None:
    for src, dest, padding in JOBS:
        if not src.exists():
            continue
        for path in sorted(src.glob("*.png")):
            clean_one(path, dest, padding)
            print(f"cleaned {path.name}")


if __name__ == "__main__":
    main()
