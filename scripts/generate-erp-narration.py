"""Regenerate the static ERP demo voiceover and stage timing manifest.

Authoring only: install edge-tts==7.3.1 in a virtual environment and ensure
ffmpeg/ffprobe are on PATH, then run this script from any directory.
Uses Microsoft's Andrew Multilingual neural voice through edge-tts.
Only the fictional script is sent for synthesis; the website serves local MP3.
Edit narration text in src/data/erp-demo-narration.json before regenerating.
"""

import asyncio
import json
from pathlib import Path
import subprocess
import tempfile

import edge_tts

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / 'src/data/erp-demo-narration.json'
OUTPUT = ROOT / 'public/audio/erp-issue-narration.mp3'


async def main():
    cues = json.loads(MANIFEST.read_text())
    with tempfile.TemporaryDirectory(prefix='cv-narration-') as directory:
        work = Path(directory)
        start = 0.0
        tracks = []
        for index, cue in enumerate(cues):
            track = work / f'{index}.mp3'
            await edge_tts.Communicate(
                cue['text'], 'en-US-AndrewMultilingualNeural', rate='-6%'
            ).save(str(track))
            duration = float(subprocess.check_output([
                'ffprobe', '-v', 'quiet', '-show_entries', 'format=duration',
                '-of', 'csv=p=0', str(track),
            ]))
            cue.update(start=round(start, 3), end=round(start + duration, 3))
            start += duration
            tracks.append(track)
        concat = work / 'tracks.txt'
        concat.write_text(''.join(f"file '{track}'\n" for track in tracks))
        combined = work / 'combined.mp3'
        subprocess.run([
            'ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0',
            '-i', str(concat), '-c', 'copy', str(combined),
        ], check=True)
        OUTPUT.parent.mkdir(parents=True, exist_ok=True)
        OUTPUT.write_bytes(combined.read_bytes())
        MANIFEST.write_text(json.dumps(cues, indent=2) + '\n')
        print(f'Generated {start:.1f}s narration: {OUTPUT}')


if __name__ == '__main__':
    asyncio.run(main())
