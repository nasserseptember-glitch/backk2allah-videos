"""No-narration mix: places the Alafasy recitation (engine/recit) on each Arabic verse, ducks the sound design under it."""
import sys, os, json, subprocess, tempfile
import numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly
sp, vin, vout = sys.argv[1:4]
S = json.load(open(sp)); dur = sum(s['dur'] for s in S['segments']); OSR = 48000
vo = np.zeros(int(OSR * dur) + OSR); n_rec = 0
for v in S.get('verses', []):
    rsr, r = wavfile.read(os.path.join('engine', 'recit', v['audio'])); r = r.astype(np.float32) / 32768
    if r.ndim > 1: r = r.mean(1)
    r = resample_poly(r, OSR, rsr); rv = np.abs(r) > 0.02; r = r / (np.sqrt((r[rv] ** 2).mean()) + 1e-9) * 0.12
    r0 = v['t0'] + 0.9; i0 = int(r0 * OSR); n = min(len(r), len(vo) - i0); vo[i0:i0 + n] += r[:n]; n_rec += 1
    print(f'{r0:6.2f}s  recitation {v["audio"]} {len(r)/OSR:4.1f}s (verse shown until {v["t1"]}s, ends {r0+len(r)/OSR:.2f}s)')
    if r0 + len(r) / OSR > v['t1'] + 0.5: sys.exit('recitation longer than verse segment')
if not n_rec: sys.exit('no recitation placed')
tmp = tempfile.mkdtemp(); wavfile.write(f'{tmp}/r.wav', OSR, (np.clip(vo, -1, 1) * 32767).astype(np.int16))
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', vin, '-i', f'{tmp}/r.wav', '-filter_complex',
  '[1:a]aformat=channel_layouts=stereo,volume=2.2,asplit[v1][v2];[0:a]volume=0.5[bg];'
  '[bg][v1]sidechaincompress=threshold=0.02:ratio=10:attack=15:release=600[duck];'
  '[duck][v2]amix=inputs=2:normalize=0,loudnorm=I=-16:TP=-1.5[a]',
  '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', vout], check=True)
print('mixed ->', vout)
