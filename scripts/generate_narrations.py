#!/usr/bin/env python3
import ast
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
APP_JS = ROOT / "app.js"
OUTPUT_DIR = ROOT / "assets" / "audio"
VOICE = "zh-CN-XiaoxiaoNeural"
RATE = "+4%"
VOLUME = "+0%"


def load_narrations():
    source = APP_JS.read_text(encoding="utf-8")
    match = re.search(r"const topicNarrations = \{(.*?)\n\};", source, re.S)
    if not match:
        raise RuntimeError("topicNarrations was not found in app.js")

    narrations = {}
    for topic_id, text in re.findall(r"^\s*([a-z]+):('(?:[^'\\]|\\.)*')\s*,?\s*$", match.group(1), re.M):
        narrations[topic_id] = ast.literal_eval(text)
    return narrations


def main():
    narrations = load_narrations()
    if len(narrations) != 27:
        raise RuntimeError(f"Expected 27 narrations, found {len(narrations)}")

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    for index, (topic_id, text) in enumerate(narrations.items(), 1):
        output = OUTPUT_DIR / f"{topic_id}.mp3"
        print(f"[{index:02d}/27] {topic_id} -> {output.relative_to(ROOT)}")
        subprocess.run(
            [
                "edge-tts",
                "--voice",
                VOICE,
                "--rate",
                RATE,
                "--volume",
                VOLUME,
                "--text",
                text,
                "--write-media",
                str(output),
            ],
            check=True,
        )


if __name__ == "__main__":
    main()
