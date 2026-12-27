"""Generate a sound-design track for a story JSON. Usage: python3 sfx.py story.json out.wav"""
import sys, json
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile

S = json.load(open(sys.argv[1]))
SR = 48000
DUR = sum(s['dur'] for s in S['segments'])
N = int(SR * DUR)
rng = np.random.default_rng(abs(hash(S.get('id', 'x'))) % 2**32)
out = np.zeros((N, 2))
T = np.arange(N) / SR

def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], btype='band', fs=SR, output='sos'), x)
def lp(x, f): return sosfilt(butter(2, f, btype='low', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, btype='high', fs=SR, output='sos'), x)
def env(n, a, d):
    t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)
def put(sig, t0, gain=1.0, pan=0.0):
    i = int(t0 * SR); n = min(len(sig), N - i)
    if n <= 0 or i < 0: return
    out[i:i + n, 0] += sig[:n] * gain * np.sqrt(0.5 * (1 - pan)); out[i:i + n, 1] += sig[:n] * gain * np.sqrt(0.5 * (1 + pan))
def win(t0, t1, fi=0.4, fo=0.4): return np.clip(np.minimum((T - t0) / fi, (t1 - T) / fo), 0, 1)
def brown(n):
    x = np.cumsum(rng.normal(0, 1, n)); x = hp(x, 20); return x / (np.abs(x).max() + 1e-9)
def pink(n):
    w = rng.normal(0, 1, n); f = np.fft.rfft(w); k = np.arange(len(f)); k[0] = 1; f /= np.sqrt(k); x = np.fft.irfft(f, n); return x / np.abs(x).max()
IR = rng.normal(0, 1, int(SR * 1.6)) * np.exp(-np.arange(int(SR * 1.6)) / SR / 0.35); IR /= np.abs(IR).sum() ** 0.5 * 6
def verb(x, wet=0.35): return x + fftconvolve(x, IR)[:len(x)] * wet
def bell(f, d):
    n = int(SR * d * 3); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t) + 0.12 * np.sin(2 * np.pi * 3.01 * f * t)) * env(n, 0.004, d)
def boom(d=3.0, f=42, g=1.0):
    n = int(SR * d); tt = np.arange(n) / SR
    s = np.sin(2 * np.pi * (f + 10 * np.exp(-tt * 6)) * tt) * env(n, 0.01, d / 4) + lp(rng.normal(0, 1, n), 140) * env(n, 0.01, 0.5) * 0.6
    return verb(s, 0.4) * g

BROWN, PINK = brown(N), pink(N)
a = 0.0
for sg in S['segments']:
    sc, d, o = sg['scene'], sg['dur'], sg.get('opts', {})
    b = a + d
    w = win(a, b)
    if sc == 'bed_dawn':
        out[:] += (lp(BROWN, 300) * 0.02 * w)[:, None]
        if o.get('phone') == 'alarm':
            stop = a + o.get('snoozeAt', d)
            t = a + 0.6
            while t < stop - 0.3:
                for k, f in enumerate([659.25, 783.99, 987.77, 1318.5, 987.77, 783.99]):
                    put(verb(bell(f, 0.5), 0.25), t + k * 0.16, 0.06)
                t += 1.3
            t = a + 0.5
            while t < stop - 0.4:
                n = int(SR * 0.45); tt = np.arange(n) / SR
                s = np.sign(np.sin(2 * np.pi * 155 * tt)) * np.minimum(1, tt / 0.02) * np.minimum(1, (0.45 - tt) / 0.02)
                put(lp(s, 600) * 0.05, t); t += 1.0
            if 'snoozeAt' in o:
                n = int(SR * 0.05); put(hp(rng.normal(0, 1, n), 2000) * env(n, 0.001, 0.008) * 0.12, stop)
    elif sc == 'street':
        out[:] += ((bp(PINK, 150, 3000) * 0.11 + lp(BROWN, 200) * 0.06) * w)[:, None]
        t = a + 0.2
        k = 0
        while t < b - 0.2:
            n = int(SR * 0.12)
            s = lp(rng.normal(0, 1, n), 900) * env(n, 0.002, 0.03) + np.sin(2 * np.pi * 80 * np.arange(n) / SR) * env(n, 0.002, 0.04) * 0.6
            put(s * 0.09, t, pan=(-0.15 if k % 2 else 0.15)); t += 0.56; k += 1
        for i in range(int(d // 3.5)):
            n = int(SR * 3.0); tt = np.arange(n) / SR
            put(bp(rng.normal(0, 1, n), 80, 1200) * np.exp(-((tt - 1.5) / 0.7) ** 2) * 0.07, a + 1 + i * 3.4, pan=rng.uniform(-0.7, 0.7))
        if o.get('phone', True):
            for i in range(int(d // 2.5)):
                n = int(SR * 0.6); tt = np.arange(n) / SR
                s = (np.sin(2 * np.pi * 1318.5 * tt) * (tt < 0.1) + np.sin(2 * np.pi * 1760 * tt) * (tt >= 0.1)) * env(n, 0.003, 0.12)
                put(verb(s, 0.2) * 0.05, a + 1.5 + i * 2.4 + rng.uniform(0, 0.8), pan=0.3)
    elif sc == 'living':
        ca = o.get('collapseAt')
        lw = win(a, a + ca + 2.3 if ca is not None else b, 0.4, 0.25)
        am = lp(np.abs(rng.normal(0, 1, N)), 5); am /= am.max()
        out[:] += ((bp(rng.normal(0, 1, N), 250, 2600) * am * 0.07 + lp(BROWN, 250) * 0.025) * lw)[:, None]
        if ca is not None:
            t = a + ca - 1.6; ibi = 0.86; i = 0
            while t < a + ca + 2.2:
                for off, g in [(0, 1.0), (0.17, 0.7)]:
                    n = int(SR * 0.25); tt = np.arange(n) / SR
                    put(np.sin(2 * np.pi * (52 - 20 * tt) * tt) * env(n, 0.005, 0.07) * g * 0.5 * min(1, 0.35 + i * 0.15), t + off)
                t += ibi; ibi *= 1.07; i += 1
            out[:] += (win(a + ca + 2.1, a + ca + 5.6, 0.3, 2.5) * np.sin(2 * np.pi * 3600 * T) * 0.012)[:, None]
    elif sc == 'grave':
        out[:] += (lp(BROWN, 160) * 0.10 * win(a, b, 2.5, 0.2))[:, None]
        for k in range(int(d * 2)):
            n = int(SR * 0.4)
            s = bp(rng.normal(0, 1, n), 1500, 6000) * env(n, 0.005, 0.06) * (rng.random(n) > 0.92)
            put(s * 0.03, a + 0.6 + rng.random() * (d - 1), pan=rng.uniform(-0.6, 0.6))
        for q in o.get('pulses', []): put(boom(3.5, 48, 0.5), a + q)
        if o.get('flashEnd'):
            n = int(SR * 1.3); tt = np.arange(n) / SR
            put(bp(rng.normal(0, 1, n), 300, 8000) * (tt / 1.3) ** 3 * 0.25, b - 1.3)
    elif sc == 'bed_morning':
        out[:] += ((lp(BROWN, 300) * 0.02 + bp(PINK, 400, 4000) * 0.012) * win(a, b, 0.8, 0.8))[:, None]
        for k in range(int(d * 2.6)):
            f0 = rng.uniform(2600, 4600); n = int(SR * rng.uniform(0.06, 0.16)); tt = np.arange(n) / SR
            t0 = a + 0.6 + rng.random() * (d - 1)
            for rep in range(rng.integers(1, 4)):
                s = np.sin(2 * np.pi * (f0 + rng.uniform(-1500, 1500) * tt / tt[-1]) * tt) * np.sin(np.pi * tt / tt[-1]) ** 2
                put(verb(s, 0.3) * 0.02, t0 + rep * 0.13, pan=rng.uniform(-0.8, 0.8))
    elif sc == 'office':  # fridge/AC hum, keyboard clicks, distant city
        out[:] += ((lp(BROWN, 200) * 0.03 + bp(PINK, 100, 140) * 0.02) * w)[:, None]
        if o.get('typing', True):
            tt = a + 0.5
            while tt < b - 0.3:
                put(hp(burst := rng.normal(0, 1, int(SR * 0.025)), 1500) * env(int(SR * 0.025), 0.001, 0.006) * 0.05, tt, pan=rng.uniform(-0.3, 0.3))
                tt += rng.uniform(0.08, 0.22) + (0.6 if rng.random() < 0.08 else 0)
    elif sc == 'train':  # rumble + rail clacks + air
        out[:] += ((lp(BROWN, 160) * 0.09 + bp(PINK, 300, 1500) * 0.03) * w)[:, None]
        tt = a + 0.3
        while tt < b - 0.2:
            for dt in (0, 0.12):
                n = int(SR * 0.08); put(lp(rng.normal(0, 1, n), 900) * env(n, 0.002, 0.03) * 0.12, tt + dt)
            tt += 1.15
    elif sc == 'kitchen':  # room tone, kettle hiss rising, cup clink, faint birds at dawn
        n = int(SR * d); k = np.clip(np.arange(n) / n, 0, 1)
        put(bp(rng.normal(0, 1, n), 2500, 7000) * (0.004 + 0.02 * k) * win(0, d, 0.8, 0.8)[:n], a)
        out[:] += (lp(BROWN, 250) * 0.02 * w)[:, None]
        put(verb(bell(2600, 0.15), 0.3) * 0.02, a + d * 0.6); put(verb(bell(3900, 0.1), 0.3) * 0.01, a + d * 0.6)
        if o.get('time') != 'night':
            for kk in range(int(d * 1.2)):
                f0 = rng.uniform(2800, 4400); m = int(SR * 0.1); u = np.arange(m) / SR
                put(verb(np.sin(2 * np.pi * (f0 + 900 * u / u[-1]) * u) * np.sin(np.pi * u / u[-1]) ** 2, 0.4) * 0.008, a + 0.5 + rng.random() * (d - 1), pan=rng.uniform(-0.8, 0.8))
    elif sc == 'park':  # wind in trees, leaves rustle, footsteps on leaves, birds
        out[:] += ((bp(PINK, 1500, 7000) * 0.025 * (0.6 + 0.4 * np.sin(T * 0.7)) + lp(BROWN, 300) * 0.02) * w)[:, None]
        if o.get('walk', True):
            tt = a + 0.3
            while tt < b - 0.2:
                n = int(SR * 0.12); put(bp(rng.normal(0, 1, n), 800, 6000) * env(n, 0.003, 0.04) * 0.06, tt, pan=0.2 if int(tt * 2) % 2 else -0.2); tt += 0.6
        for kk in range(int(d * 1.5)):
            f0 = rng.uniform(2600, 4600); m = int(SR * rng.uniform(0.06, 0.14)); u = np.arange(m) / SR
            put(verb(np.sin(2 * np.pi * (f0 + rng.uniform(-1500, 1500) * u / u[-1]) * u) * np.sin(np.pi * u / u[-1]) ** 2, 0.3) * 0.015, a + 0.5 + rng.random() * (d - 1), pan=rng.uniform(-0.8, 0.8))
    elif sc == 'hospital':  # ventilation hum + heart monitor beeps
        out[:] += ((lp(BROWN, 180) * 0.03 + bp(PINK, 2000, 5000) * 0.004) * w)[:, None]
        tt = a + 0.4
        while tt < b - 0.2:
            m = int(SR * 0.12); u = np.arange(m) / SR; put(np.sin(2 * np.pi * 1046 * u) * env(m, 0.003, 0.05) * 0.06, tt); tt += 1.1
    elif sc == 'wudu':  # running tap water
        n = int(SR * d)
        if o.get('water', True): put((bp(rng.normal(0, 1, n), 600, 9000) * 0.05 + bp(rng.normal(0, 1, n), 200, 900) * 0.02) * win(0, d, 0.4, 0.6)[:n], a)
        out[:] += (lp(BROWN, 200) * 0.015 * w)[:, None]
    elif sc == 'desert':  # soft wind + crackling fire
        out[:] += ((bp(PINK, 200, 1500) * 0.02 * (0.6 + 0.4 * np.sin(T * 0.4)) + lp(BROWN, 120) * 0.03) * w)[:, None]
        for kk in range(int(d * 9)):
            m = int(SR * rng.uniform(0.004, 0.02)); put(hp(rng.normal(0, 1, m), 1200) * env(m, 0.0005, 0.004) * rng.uniform(0.03, 0.12), a + 0.2 + rng.random() * (d - 0.4), pan=rng.uniform(-0.2, 0.2))
    elif sc == 'study':  # quiet room, clock ticking
        out[:] += (lp(BROWN, 200) * 0.02 * w)[:, None]
        tt = a + 0.3
        while tt < b - 0.1:
            m = int(SR * 0.02); put(hp(rng.normal(0, 1, m), 2500) * env(m, 0.0005, 0.004) * 0.05, tt, pan=-0.5); tt += 1.0
    elif sc == 'airport':  # big hall air, distant announcements chime, rolling suitcase, jet whine outside
        out[:] += ((lp(BROWN, 220) * 0.035 + bp(PINK, 300, 2500) * 0.015) * w)[:, None]
        for kk in range(max(1, int(d // 7))):
            t0 = a + 1.0 + kk * 7
            for j, f in enumerate([587.33, 739.99, 880.0]): put(verb(bell(f, 0.6), 0.6) * 0.03, t0 + j * 0.35)
        n = int(SR * d); u = np.arange(n) / SR
        put(bp(rng.normal(0, 1, n), 2500, 5000) * 0.006 * np.sin(np.pi * u / d), a)
        tt = a + 1.5
        while tt < b - 2:
            m = int(SR * 1.6); put(bp(rng.normal(0, 1, m), 100, 900) * env(m, 0.3, 0.8) * 0.03, tt, pan=rng.uniform(-0.6, 0.6)); tt += rng.uniform(3, 5)
    elif sc == 'bus_stop':  # rain on the shelter roof, tyres on wet road, bus brakes + door
        if o.get('rain', True):
            out[:] += ((bp(PINK, 800, 9000) * 0.06 + lp(BROWN, 200) * 0.03) * w)[:, None]
            for kk in range(int(d * 25)):
                m = int(SR * 0.006); put(hp(rng.normal(0, 1, m), 3000) * env(m, 0.0005, 0.002) * rng.uniform(0.02, 0.06), a + rng.random() * d, pan=rng.uniform(-0.8, 0.8))
        else: out[:] += (lp(BROWN, 200) * 0.03 * w)[:, None]
        for kk in range(int(d // 4)):
            m = int(SR * 3.0); u = np.arange(m) / SR
            put(bp(rng.normal(0, 1, m), 300, 4000) * np.exp(-((u - 1.5) / 0.6) ** 2) * 0.08, a + 0.5 + kk * 4 + rng.uniform(0, 1), pan=-0.4)
        if o.get('bus') is not None:
            bt = a + o['bus']; m = int(SR * 6); u = np.arange(m) / SR
            put(lp(rng.normal(0, 1, m), 180) * (u / 6) ** 2 * 0.25 + np.sin(2 * np.pi * 55 * u) * (u / 6) ** 2 * 0.05, bt - 6, pan=-0.3)
            m = int(SR * 0.9); put(bp(rng.normal(0, 1, m), 2500, 7000) * env(m, 0.01, 0.25) * 0.08, bt - 0.2, pan=-0.3)
            m = int(SR * 0.7); put(bp(rng.normal(0, 1, m), 300, 3000) * env(m, 0.05, 0.2) * 0.07, bt + 0.8, pan=-0.3)
    elif sc == 'library':  # deep quiet, page turns, a soft cough far away
        out[:] += (lp(BROWN, 150) * 0.015 * w)[:, None]
        if o.get('turn', True):
            tt = a + 2.75
            while tt < b - 0.3:
                m = int(SR * 0.35); put(bp(rng.normal(0, 1, m), 1500, 8000) * env(m, 0.04, 0.09) * 0.05, tt); tt += 5
        put(verb(bp(rng.normal(0, 1, int(SR * 0.25)), 300, 2000) * env(int(SR * 0.25), 0.01, 0.06), 0.6) * 0.015, a + d * 0.45, pan=0.5)
    elif sc == 'gym':  # treadmill motor + belt, footfalls, air con
        out[:] += ((bp(PINK, 90, 400) * 0.04 + bp(PINK, 2000, 6000) * 0.006) * w)[:, None]
        out[:] += (np.sin(2 * np.pi * 120 * T) * 0.006 * w)[:, None]
        if o.get('run', True):
            tt = a + 0.3; k = 0
            while tt < b - 0.2:
                m = int(SR * 0.08); put(lp(rng.normal(0, 1, m), 500) * env(m, 0.002, 0.03) * 0.12, tt, pan=0.15 if k % 2 else -0.15); tt += 0.35; k += 1
    elif sc == 'checkout':  # store hum, scanner beeps, belt motor, murmurs
        out[:] += ((bp(PINK, 60, 200) * 0.03 + bp(PINK, 300, 2500) * 0.02) * w)[:, None]
        tt = a + 1.0
        while tt < b - 0.5:
            m = int(SR * 0.12); u = np.arange(m) / SR; put(np.sin(2 * np.pi * 2400 * u) * env(m, 0.003, 0.05) * 0.05, tt, pan=0.2); tt += rng.uniform(1.0, 2.0)
        pay = a + d * o.get('pay', 0.6) + d * 0.2
        if pay < b:
            m = int(SR * 0.4); u = np.arange(m) / SR; put((np.sin(2 * np.pi * 1760 * u) * (u < 0.15) + np.sin(2 * np.pi * 2200 * u) * (u > 0.2)) * 0.05, pay)
    elif sc == 'classroom':  # silence, wall clock ticking, pen scratching
        out[:] += (lp(BROWN, 180) * 0.015 * w)[:, None]
        tt = a + 0.4
        while tt < b - 0.1:
            m = int(SR * 0.02); put(hp(rng.normal(0, 1, m), 2500) * env(m, 0.0005, 0.004) * 0.07, tt, pan=0.5); tt += 1.0
        if o.get('write', True):
            n = int(SR * d * 0.6); am = np.clip(np.sin(2 * np.pi * 1.1 * np.arange(n) / SR), 0, 1)
            put(bp(rng.normal(0, 1, n), 2500, 8000) * am * 0.02, a)
    elif sc == 'snow_street':  # muffled silence, soft wind, crunching steps in snow
        out[:] += ((lp(BROWN, 120) * 0.03 + bp(PINK, 300, 1200) * 0.012 * (0.6 + 0.4 * np.sin(T * 0.3))) * w)[:, None]
        if o.get('walk', True):
            tt = a + 0.3; k = 0
            while tt < b - 0.2:
                m = int(SR * 0.22); put(bp(rng.normal(0, 1, m), 400, 4000) * env(m, 0.01, 0.06) * (rng.random(m) > 0.4) * 0.09, tt, pan=0.15 if k % 2 else -0.15); tt += 0.65; k += 1
    elif sc == 'souk':  # crowd murmur, footsteps, a few hand claps/metal clinks of stalls
        am = lp(np.abs(rng.normal(0, 1, N)), 4); am /= am.max()
        out[:] += ((bp(PINK, 200, 2500) * 0.05 * (0.5 + am) + lp(BROWN, 200) * 0.03) * w)[:, None]
        for kk in range(int(d * 1.2)):
            put(verb(bell(rng.uniform(1800, 3200), 0.25), 0.4) * 0.012, a + 0.3 + rng.random() * (d - 0.6), pan=rng.uniform(-0.8, 0.8))
        if o.get('walk', True):
            tt = a + 0.3
            while tt < b - 0.2:
                m = int(SR * 0.1); put(lp(rng.normal(0, 1, m), 1200) * env(m, 0.002, 0.03) * 0.06, tt); tt += 0.6
    elif sc == 'courtyard':  # fountain splashing, pigeons cooing, soft steps on marble
        out[:] += ((bp(PINK, 600, 7000) * 0.05 + lp(BROWN, 200) * 0.02) * w)[:, None]
        for kk in range(int(d * 0.6)):
            m = int(SR * 0.9); u = np.arange(m) / SR; f0 = rng.uniform(280, 360)
            s = np.sin(2 * np.pi * (f0 + 40 * np.sin(2 * np.pi * 3 * u)) * u) * np.sin(np.pi * u / u[-1]) ** 2 * (0.5 + 0.5 * np.sin(2 * np.pi * 7 * u))
            put(lp(s, 900) * 0.025, a + 0.3 + rng.random() * (d - 1.2), pan=rng.uniform(-0.7, 0.7))
        if o.get('walk', True):
            tt = a + 0.4
            while tt < b - 0.2:
                m = int(SR * 0.08); put(bp(rng.normal(0, 1, m), 300, 2500) * env(m, 0.002, 0.025) * 0.05, tt); tt += 0.7
    elif sc == 'mountain':  # gusting wind, a far bird call
        gust = 0.5 + 0.5 * np.sin(T * 0.35) * np.sin(T * 0.13 + 1)
        out[:] += ((bp(PINK, 150, 1800) * 0.07 * (0.4 + gust) + lp(BROWN, 90) * 0.04) * w)[:, None]
        for kk in range(max(1, int(d // 6))):
            m = int(SR * 0.5); u = np.arange(m) / SR
            put(verb(np.sin(2 * np.pi * (2200 - 900 * u / u[-1]) * u) * np.sin(np.pi * u / u[-1]) ** 2, 0.6) * 0.012, a + 1 + kk * 6 + rng.random() * 2, pan=rng.uniform(-0.8, 0.8))
    elif sc == 'cemetery':  # soft breeze in leaves, sparse birds, deep quiet
        out[:] += ((bp(PINK, 1500, 7000) * 0.015 * (0.5 + 0.5 * np.sin(T * 0.5)) + lp(BROWN, 150) * 0.02) * w)[:, None]
        for kk in range(int(d * 0.8)):
            f0 = rng.uniform(3000, 4800); m = int(SR * rng.uniform(0.06, 0.14)); u = np.arange(m) / SR
            put(verb(np.sin(2 * np.pi * (f0 + rng.uniform(-800, 800) * u / u[-1]) * u) * np.sin(np.pi * u / u[-1]) ** 2, 0.4) * 0.012, a + 0.5 + rng.random() * (d - 1), pan=rng.uniform(-0.9, 0.9))
    elif sc == 'waiting_room':  # ventilation, murmurs, paper, call chime when the number changes
        out[:] += ((bp(PINK, 80, 300) * 0.03 + bp(PINK, 400, 2000) * 0.012) * w)[:, None]
        for kk in range(int(d // 3)):
            m = int(SR * 0.3); put(bp(rng.normal(0, 1, m), 2000, 8000) * env(m, 0.02, 0.06) * 0.02, a + 0.5 + rng.random() * (d - 1), pan=rng.uniform(-0.5, 0.5))
        ct = a + d * o.get('call', 0.7)
        if ct < b:
            for j, f in enumerate([880.0, 698.46]): put(verb(bell(f, 0.7), 0.5) * 0.05, ct + j * 0.45)
    elif sc == 'kids_room':  # very quiet room, slow child breathing
        out[:] += (lp(BROWN, 120) * 0.015 * w)[:, None]
        tt = a + 0.6
        while tt < b - 1.5:
            m = int(SR * 1.4); u = np.arange(m) / SR
            put(bp(rng.normal(0, 1, m), 300, 1800) * np.sin(np.pi * u / u[-1]) ** 2 * 0.018, tt); tt += 3.5
    elif sc == 'football':  # stadium crowd swell, ball kicks, a referee whistle
        am = lp(np.abs(rng.normal(0, 1, N)), 0.6); am /= am.max()
        out[:] += ((bp(PINK, 250, 3000) * 0.06 * (0.4 + am) + lp(BROWN, 150) * 0.03) * w)[:, None]
        if o.get('play', True):
            for kk in range(int(d // 2)):
                m = int(SR * 0.15); u = np.arange(m) / SR
                put(lp(np.sin(2 * np.pi * 90 * u) * env(m, 0.001, 0.03) + rng.normal(0, 1, m) * env(m, 0.001, 0.01), 1500) * 0.1, a + 0.8 + kk * 2 + rng.random(), pan=rng.uniform(-0.4, 0.4))
            m = int(SR * 0.6); u = np.arange(m) / SR
            put(np.sin(2 * np.pi * (2900 + 120 * np.sin(2 * np.pi * 30 * u)) * u) * env(m, 0.01, 0.25) * 0.03, a + d * 0.55, pan=0.3)
    elif sc == 'river':  # flowing water with gurgles, birds, oar dips
        out[:] += ((bp(PINK, 300, 3500) * 0.05 * (0.7 + 0.3 * np.sin(T * 0.8)) + lp(BROWN, 150) * 0.03) * w)[:, None]
        for kk in range(int(d * 3)):
            m = int(SR * 0.08); u = np.arange(m) / SR
            put(np.sin(2 * np.pi * rng.uniform(300, 900) * (1 + 2 * u) * u) * env(m, 0.005, 0.03) * 0.015, a + rng.random() * d, pan=rng.uniform(0.1, 0.9))
        if o.get('boat', True):
            tt = a + 1.0
            while tt < b - 0.5:
                m = int(SR * 0.4); put(bp(rng.normal(0, 1, m), 400, 3000) * env(m, 0.01, 0.12) * 0.03, tt, pan=0.6); tt += 3.9
    elif sc == 'construction':  # machinery hum, hammer clangs, crane motor, far traffic
        out[:] += ((bp(PINK, 60, 250) * 0.05 + bp(PINK, 300, 2000) * 0.02) * w)[:, None]
        for kk in range(int(d * 0.8)):
            for rep in range(3):
                m = int(SR * 0.3); u = np.arange(m) / SR
                put((np.sin(2 * np.pi * 1250 * u) + 0.5 * np.sin(2 * np.pi * 2710 * u)) * env(m, 0.001, 0.05) * 0.025, a + 0.5 + kk * 1.25 + rep * 0.38, pan=0.5)
        if o.get('crane', True):
            m = int(SR * d); u = np.arange(m) / SR
            put(np.sin(2 * np.pi * (180 + 10 * np.sin(u * 0.4)) * u) * 0.006 * np.sin(np.pi * u / d), a, pan=-0.5)
    elif sc == 'bakery':  # oven fire roar + crackles, dough slaps, quiet early room
        out[:] += ((lp(BROWN, 180) * 0.05 + bp(PINK, 200, 1200) * 0.02) * w)[:, None]
        for kk in range(int(d * 4)):
            m = int(SR * 0.03); put(hp(rng.normal(0, 1, m), 1500) * env(m, 0.001, 0.006) * rng.uniform(0.02, 0.06), a + rng.random() * d, pan=-0.3)
        if o.get('knead', True):
            tt = a + 0.4
            while tt < b - 0.3:
                m = int(SR * 0.12); put(lp(rng.normal(0, 1, m), 700) * env(m, 0.003, 0.03) * 0.05, tt); tt += 1.21
    elif sc == 'cafe':  # crowd chatter, spoon on tea glass, a scooter passing
        am = lp(np.abs(rng.normal(0, 1, N)), 2); am /= am.max()
        out[:] += ((bp(PINK, 250, 2500) * 0.045 * (0.6 + 0.6 * am) + lp(BROWN, 120) * 0.02) * w)[:, None]
        for kk in range(int(d // 1.6)):
            put(verb(bell(rng.uniform(2800, 3600), 0.08), 0.3) * 0.03, a + 0.3 + rng.random() * (d - 0.6), pan=rng.uniform(-0.6, 0.6))
        for kk in range(int(d // 5.6) + 1):
            m = int(SR * 3); u = np.arange(m) / SR
            put(bp(np.sign(np.sin(2 * np.pi * (70 + 8 * u) * u)) * 1.0, 80, 900) * np.exp(-((u - 1.5) / 0.6) ** 2) * 0.03, a + 0.2 + kk * 5.6, pan=0.4)
    elif sc == 'ferry':  # engine rumble, sea wash, wind, gull cries
        am = lp(np.abs(rng.normal(0, 1, N)), 0.4); am /= am.max()
        out[:] += ((lp(BROWN, 90) * 0.07 + bp(PINK, 200, 2500) * 0.05 * (0.5 + am) + bp(PINK, 1500, 6000) * 0.012) * w)[:, None]
        if o.get('gulls', True):
            for kk in range(int(d // 3)):
                m = int(SR * 0.35); u = np.arange(m) / SR
                put(verb(np.sin(2 * np.pi * (1400 - 500 * u / u[-1]) * u + 3 * np.sin(2 * np.pi * 40 * u)) * env(m, 0.02, 0.12), 0.4) * 0.02, a + 0.8 + kk * 3 + rng.random(), pan=rng.uniform(0.2, 0.9))
    elif sc == 'orchard':  # breeze in leaves, olives pattering on nets, birds
        out[:] += ((bp(PINK, 1200, 6000) * 0.02 * (0.6 + 0.4 * np.sin(T * 0.6)) + lp(BROWN, 150) * 0.02) * w)[:, None]
        for kk in range(int(d * 5)):
            m = int(SR * 0.02); put(bp(rng.normal(0, 1, m), 800, 4000) * env(m, 0.001, 0.005) * 0.04, a + rng.random() * d, pan=rng.uniform(0.1, 0.6))
        for kk in range(int(d * 0.6)):
            f0 = rng.uniform(2500, 4200); m = int(SR * rng.uniform(0.06, 0.12)); u = np.arange(m) / SR
            put(verb(np.sin(2 * np.pi * (f0 + rng.uniform(-600, 600) * u / u[-1]) * u) * np.sin(np.pi * u / u[-1]) ** 2, 0.4) * 0.012, a + 0.5 + rng.random() * (d - 1), pan=rng.uniform(-0.9, 0.9))
    elif sc == 'laundromat':  # washer drums churning, fluorescent hum, rain on the glass
        churn = 0.6 + 0.4 * np.sin(2 * np.pi * T * 0.8) ** 2 if o.get('spin', True) else 0.5
        out[:] += ((lp(BROWN, 140) * 0.06 * churn + bp(PINK, 400, 2000) * 0.015 * churn + bp(PINK, 2000, 8000) * 0.01) * w)[:, None]
        out[:] += ((np.sin(2 * np.pi * 100 * T) * 0.004) * w)[:, None]
        for kk in range(int(d * 0.7)):
            m = int(SR * 0.15); put(lp(rng.normal(0, 1, m), 400) * env(m, 0.005, 0.04) * 0.04, a + rng.random() * d, pan=-0.6)
    elif sc == 'mina':  # soft crowd murmur, footsteps on asphalt, wind
        out[:] += ((bp(PINK, 200, 1800) * 0.035 + bp(PINK, 800, 5000) * 0.012 * (0.6 + 0.4 * np.sin(T * 0.4)) + lp(BROWN, 120) * 0.02) * w)[:, None]
        for kk in range(int(d * 2.5)):
            m = int(SR * 0.08); put(lp(rng.normal(0, 1, m), 1200) * env(m, 0.002, 0.02) * 0.03, a + rng.random() * d, pan=rng.uniform(-0.6, 0.6))
    elif sc == 'balcony':  # evening city: distant traffic, swifts screaming, a far dog, breeze
        out[:] += ((lp(BROWN, 200) * 0.04 + bp(PINK, 300, 2500) * 0.025) * w)[:, None]
        for kk in range(int(d * 0.5)):
            for rep in range(3):
                m = int(SR * 0.09); u = np.arange(m) / SR
                put(np.sin(2 * np.pi * (6000 + 800 * np.sin(2 * np.pi * 60 * u)) * u) * np.sin(np.pi * u / u[-1]) ** 2 * 0.006, a + 0.5 + kk * 2 + rep * 0.12 + rng.random() * 0.5, pan=rng.uniform(-0.8, 0.8))
    elif sc == 'gaming':  # PC fan hum, rapid controller/keyboard clicks, muffled game impacts (no music)
        out[:] += ((bp(PINK, 150, 600) * 0.02 + np.sin(2 * np.pi * 120 * T) * 0.003 + lp(BROWN, 100) * 0.015) * w)[:, None]
        if o.get('controller', True):
            for kk in range(int(d * 5)):
                m = int(SR * 0.015); put(hp(rng.normal(0, 1, m), 2500) * env(m, 0.0005, 0.003) * rng.uniform(0.03, 0.07), a + 0.2 + rng.random() * (d - 0.4), pan=rng.uniform(-0.2, 0.2))
        for kk in range(int(d * 0.8)):
            m = int(SR * 0.4); put(lp(rng.normal(0, 1, m), 300) * env(m, 0.002, 0.08) * 0.05, a + 0.3 + rng.random() * (d - 0.6))
    elif sc == 'highway':  # tyre roar, wind on the windscreen, trucks/cars swishing past
        out[:] += ((lp(BROWN, 160) * 0.04 + bp(PINK, 300, 1500) * 0.02 + bp(PINK, 2000, 6000) * 0.008) * w)[:, None]
        if o.get('traffic', True):
            for kk in range(int(d // 7) + 1):
                m = int(SR * 2.5); u = np.arange(m) / SR
                put(bp(rng.normal(0, 1, m), 120, 2500) * np.exp(-((u - 1.25) / 0.45) ** 2) * 0.09, a + 0.4 + kk * 7 + rng.random() * 2, pan=-0.6)
    elif sc == 'attic':  # wind over the roof, creaking beams, trunk lid creak, paper rustle
        out[:] += ((bp(PINK, 200, 1200) * 0.02 * (0.5 + 0.5 * np.sin(T * 0.5) ** 2) + lp(BROWN, 90) * 0.02) * w)[:, None]
        for kk in range(int(d // 4)):
            m = int(SR * 0.7); u = np.arange(m) / SR
            put(verb(bp(np.sign(np.sin(2 * np.pi * (90 + 40 * u) * u)) * 1.0, 100, 900) * np.sin(np.pi * u / u[-1]) * 0.012, 0.4), a + 1 + kk * 4 + rng.random() * 2, pan=rng.uniform(-0.7, 0.7))
        op = o.get('open', 0.3); m = int(SR * 1.2); u = np.arange(m) / SR
        put(verb(bp(np.sign(np.sin(2 * np.pi * (60 + 160 * u) * u)) * 1.0, 150, 1500) * np.sin(np.pi * u / u[-1]) * 0.03, 0.3), a + op * d)
        m = int(SR * 0.6); put(bp(rng.normal(0, 1, m), 2000, 7000) * env(m, 0.05, 0.2) * 0.03, a + (op + 0.2) * d)
    elif sc == 'garden':  # birdsong, breeze, hoe scraping, bees
        out[:] += ((bp(PINK, 1200, 6000) * 0.015 * (0.6 + 0.4 * np.sin(T * 0.5)) + lp(BROWN, 150) * 0.015) * w)[:, None]
        for kk in range(int(d * 0.9)):
            f0 = rng.uniform(2600, 4500); m = int(SR * rng.uniform(0.05, 0.12)); u = np.arange(m) / SR
            put(verb(np.sin(2 * np.pi * (f0 + rng.uniform(-700, 700) * u / u[-1]) * u) * np.sin(np.pi * u / u[-1]) ** 2, 0.4) * 0.013, a + 0.3 + rng.random() * (d - 0.6), pan=rng.uniform(-0.9, 0.9))
        tt = a + 0.5
        while tt < b - 0.5:
            m = int(SR * 0.25); put(bp(rng.normal(0, 1, m), 800, 4000) * env(m, 0.01, 0.07) * 0.03, tt, pan=0.4); tt += 3.93
        m = int(SR * d); u = np.arange(m) / SR
        put(bp(((u * 230) % 1 - 0.5), 200, 1200) * (0.4 + 0.6 * np.sin(u * 1.3) ** 2) * 0.004, a, pan=-0.4)
    elif sc == 'farm':  # wind on the meadow, birds, sheep bleating, gate creak
        out[:] += ((bp(PINK, 400, 3000) * 0.018 * (0.6 + 0.4 * np.sin(T * 0.3)) + lp(BROWN, 120) * 0.015) * w)[:, None]
        for kk in range(int(d * 0.5)):
            f0 = rng.uniform(2800, 4200); m = int(SR * 0.08); u = np.arange(m) / SR
            put(verb(np.sin(2 * np.pi * f0 * u) * np.sin(np.pi * u / u[-1]) ** 2, 0.4) * 0.01, a + rng.random() * d, pan=rng.uniform(-0.9, 0.9))
        for kk in range(int(d // 3.5)):
            m = int(SR * 0.9); u = np.arange(m) / SR; f = rng.uniform(170, 260) * (1 + 0.04 * np.sin(2 * np.pi * 7 * u))
            s = bp(((np.cumsum(f) / SR) % 1 - 0.5), 400, 2600) * np.sin(np.pi * u / u[-1]) ** 0.7
            put(verb(s, 0.3) * 0.035, a + 0.8 + kk * 3.5 + rng.random() * 1.5, pan=rng.uniform(-0.6, 0.6))
        g = o.get('gate', 0.35)
        if g is not False:
            m = int(SR * 1.4); u = np.arange(m) / SR
            put(verb(bp(np.sign(np.sin(2 * np.pi * (80 + 120 * u) * u)) * 1.0, 200, 2000) * np.sin(np.pi * u / u[-1]) * 0.025, 0.3), a + g * d, pan=0.2)
    elif sc == 'moving':  # empty room reverb, tape rips, footsteps, cardboard thumps
        out[:] += ((lp(BROWN, 120) * 0.015 + bp(PINK, 300, 2000) * 0.006) * w)[:, None]
        if not o.get('keys') and o.get('tape', True):
            for t0 in (0.12, 0.6):
                m = int(SR * 1.2); put(verb(bp(rng.normal(0, 1, m), 1500, 7000) * np.abs(np.sin(2 * np.pi * 9 * np.arange(m) / SR)) * env(m, 0.01, 0.6) * 0.05, 0.3), a + t0 * d)
        if o.get('keys'):
            for kk in range(int(d // 1.5)):
                put(bell(rng.uniform(3500, 5000), 0.05) * 0.015, a + 0.3 + kk * 1.5 + rng.random() * 0.4, pan=0.3)
        if o.get('mover', True):
            for kk in range(int(d * 1.1)):
                m = int(SR * 0.1); put(verb(lp(rng.normal(0, 1, m), 700) * env(m, 0.002, 0.03) * 0.05, 0.4), a + kk / 1.1 + rng.random() * 0.1, pan=rng.uniform(-0.3, 0.6))
    elif sc == 'gas_station':  # fluorescent hum, pump motor + fuel flow, rain, passing cars
        out[:] += ((np.sin(2 * np.pi * 100 * T) * 0.004 + lp(BROWN, 120) * 0.02) * w)[:, None]
        if o.get('fill', True):
            fw = win(a + 0.8, b, 0.3, 0.3)
            out[:] += ((bp(PINK, 250, 900) * 0.025 + bp(PINK, 1500, 5000) * 0.012 + np.sin(2 * np.pi * 140 * T) * 0.003) * fw)[:, None]
        if o.get('rain', True):
            out[:] += ((bp(PINK, 1500, 9000) * 0.03 + bp(PINK, 300, 1500) * 0.01) * w)[:, None]
        for kk in range(int(d // 5) + 1):
            m = int(SR * 3); u = np.arange(m) / SR
            put(bp(rng.normal(0, 1, m), 100, 2000) * np.exp(-((u - 1.5) / 0.6) ** 2) * 0.05, a + 0.5 + kk * 5 + rng.random(), pan=rng.uniform(-0.8, 0.8))
    elif sc == 'cinema':  # hall air, soft film rumble (no score), rustle, popcorn crunch
        out[:] += ((lp(BROWN, 70) * 0.05 * (0.6 + 0.4 * np.sin(T * 0.3) ** 2) + bp(PINK, 300, 1500) * 0.006) * w)[:, None]
        for kk in range(int(d * 0.6)):
            m = int(SR * 0.3); put(bp(rng.normal(0, 1, m), 1500, 6000) * env(m, 0.02, 0.08) * 0.015, a + rng.random() * d, pan=rng.uniform(-0.8, 0.8))
        if o.get('popcorn', True):
            for kk in range(int(d // 3)):
                for c in range(3):
                    m = int(SR * 0.04); put(bp(rng.normal(0, 1, m), 1000, 5000) * env(m, 0.001, 0.012) * 0.03, a + 1 + kk * 3 + c * 0.12, pan=-0.3)
        if o.get('lights') not in (None, False):
            put(verb(bp(rng.normal(0, 1, int(SR * 0.08)), 200, 2000) * 0.06, 0.5), a + o['lights'] * d)
    elif sc == 'barbershop':  # clippers buzzing, scissors snipping, room murmur, door street noise
        out[:] += ((bp(PINK, 200, 1500) * 0.012 + lp(BROWN, 150) * 0.015) * w)[:, None]
        if o.get('busy', True):
            bz = win(a + 0.5, b - 1, 0.1, 0.1) * (np.sin(2 * np.pi * T / 7) > -0.2)
            out[:] += ((bp(np.sign(np.sin(2 * np.pi * 120 * T)) * 1.0, 100, 3000) * 0.006 * bz * w))[:, None] * np.array([0.6, 1.0])
            tt = a + 0.4
            while tt < b - 0.3:
                m = int(SR * 0.03); put(hp(rng.normal(0, 1, m), 3000) * env(m, 0.001, 0.006) * 0.05, tt, pan=0.5); tt += 0.18 + rng.random() * 0.25
        if o.get('hold') == 'tasbih':
            for kk in range(int(d * 1.2)):
                m = int(SR * 0.02); put(bp(rng.normal(0, 1, m), 2000, 6000) * env(m, 0.001, 0.004) * 0.03, a + kk / 1.2)
    elif sc == 'elevator':  # cabin hum, cable whine rising/falling, wind on the glass, ding
        k = np.clip((T - a) / d, 0, 1)
        f = 90 + 40 * k if not o.get('down') else 130 - 40 * k
        out[:] += ((np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.006 + lp(BROWN, 100) * 0.035 + bp(PINK, 800, 3000) * 0.006) * w)[:, None]
        put(verb(bell(1318.5, 0.6), 0.4) * 0.05, a + 0.05 * d)
        m = int(SR * 0.05); put(bp(rng.normal(0, 1, m), 1500, 5000) * env(m, 0.001, 0.01) * 0.05, a + 0.05 * d, pan=0.4)
    elif sc == 'scooter':  # small engine buzz, tyres on wet asphalt, rain, passing cars
        out[:] += ((bp(np.sign(np.sin(2 * np.pi * (52 + 3 * np.sin(T * 0.5)) * T)) * 1.0, 60, 900) * 0.012 + lp(BROWN, 200) * 0.03 + bp(PINK, 800, 4000) * 0.012) * w)[:, None]
        if o.get('rain', True):
            out[:] += ((bp(PINK, 1500, 9000) * 0.03) * w)[:, None]
        for kk in range(int(d // 4) + 1):
            m = int(SR * 2.4); u = np.arange(m) / SR
            put(bp(rng.normal(0, 1, m), 150, 3000) * np.exp(-((u - 1.2) / 0.4) ** 2) * 0.07, a + 0.5 + kk * 4 + rng.random(), pan=-0.6)
    elif sc == 'waterfall':  # waterfall roar, splashing, birds, leaves
        out[:] += ((bp(PINK, 150, 6000) * 0.07 + lp(BROWN, 100) * 0.03) * w)[:, None]
        for kk in range(int(d * 0.7)):
            f0 = rng.uniform(2600, 4500); m = int(SR * rng.uniform(0.06, 0.12)); u = np.arange(m) / SR
            put(verb(np.sin(2 * np.pi * (f0 + rng.uniform(-700, 700) * u / u[-1]) * u) * np.sin(np.pi * u / u[-1]) ** 2, 0.4) * 0.01, a + 0.3 + rng.random() * (d - 0.6), pan=rng.uniform(-0.9, 0.9))
        hk = o.get('hands', 0.6)
        if hk is not False:
            m = int(SR * 0.6); put(bp(rng.normal(0, 1, m), 400, 4000) * env(m, 0.01, 0.15) * 0.05, a + (hk + 0.12) * d)
    elif sc == 'harbor':  # water lapping on the quay, gulls, creaking ropes, distant engine
        out[:] += ((bp(PINK, 150, 1200) * 0.03 * (0.6 + 0.4 * np.sin(T * 0.9) ** 2) + lp(BROWN, 80) * 0.025) * w)[:, None]
        for kk in range(int(d // 2.5)):
            m = int(SR * 0.35); u = np.arange(m) / SR
            put(verb(np.sin(2 * np.pi * (1400 - 500 * u / u[-1]) * u + 3 * np.sin(2 * np.pi * 40 * u)) * env(m, 0.02, 0.12), 0.4) * 0.02, a + 0.6 + kk * 2.5 + rng.random(), pan=rng.uniform(-0.2, 0.9))
        for kk in range(int(d // 3.5)):
            m = int(SR * 0.6); u = np.arange(m) / SR
            put(bp(np.sign(np.sin(2 * np.pi * (70 + 30 * u) * u)) * 1.0, 150, 1200) * np.sin(np.pi * u / u[-1]) * 0.01, a + 1 + kk * 3.5 + rng.random(), pan=0.5)
        if o.get('walk', True):
            for kk in range(int(d * 1.6)):
                m = int(SR * 0.08); put(lp(rng.normal(0, 1, m), 900) * env(m, 0.002, 0.02) * 0.03, a + kk / 1.6)
    elif sc == 'wedding':  # crowd chatter + laughter, cutlery and glasses (no music)
        out[:] += ((bp(PINK, 250, 2500) * 0.05 * (0.7 + 0.3 * np.sin(T * 0.4)) + lp(BROWN, 120) * 0.015) * w)[:, None]
        for kk in range(int(d * 1.5)):
            put(bell(rng.uniform(2500, 4200), 0.04) * 0.012, a + rng.random() * d, pan=rng.uniform(-0.8, 0.8))
        for kk in range(int(d // 4)):
            m = int(SR * 0.8); u = np.arange(m) / SR
            put(bp(np.sin(2 * np.pi * 240 * u) * (np.sin(2 * np.pi * 6 * u) > 0), 300, 2000) * np.sin(np.pi * u / u[-1]) * 0.006, a + 1 + kk * 4 + rng.random(), pan=rng.uniform(-0.7, 0.7))
    elif sc == 'newyear':  # big crowd murmur rising to the countdown, cheer at midnight, firework bangs + crackle
        tm = a + o.get('midnight', 0.35) * d
        rise = np.clip((T - a) / max(tm - a, 0.1), 0, 1)
        cheer = win(tm, b, 0.15, 0.8) * np.clip(1 - (T - tm) / 6, 0.35, 1)
        out[:] += ((bp(PINK, 200, 2500) * (0.03 + 0.03 * rise) + bp(PINK, 400, 4000) * 0.09 * cheer + lp(BROWN, 120) * 0.02) * w)[:, None]
        for kk in range(int(max(0, b - tm) / 0.42)):
            t0 = tm + 0.25 + kk * 0.42 + rng.random() * 0.3
            if t0 > b - 0.2: break
            put(boom(1.6, 55 + rng.random() * 20, 0.09), t0, pan=rng.uniform(-0.6, 0.6))
            m = int(SR * 1.2); u = np.arange(m) / SR
            put(hp(rng.normal(0, 1, m), 2500) * (rng.random(m) < 0.02) * np.exp(-u / 0.5) * 0.08, t0 + 0.1, pan=rng.uniform(-0.6, 0.6))
    elif sc == 'mall':  # large reverberant crowd murmur, escalator hum, footsteps, soft announcement chime
        out[:] += ((bp(PINK, 250, 3000) * 0.04 + np.sin(2 * np.pi * 50 * T) * 0.004 + lp(BROWN, 90) * 0.02) * w)[:, None]
        for kk in range(int(d * 2)):
            m = int(SR * 0.09); put(verb(lp(rng.normal(0, 1, m), 2000) * env(m, 0.002, 0.025) * 0.03, 0.5), a + rng.random() * d, pan=rng.uniform(-0.8, 0.8))
        for k2, f in enumerate([659.25, 523.25, 783.99]):
            put(verb(bell(f, 0.8), 0.6) * 0.03, a + 0.25 * d + k2 * 0.35)
    elif sc == 'playground':  # distant kids playing, swing chain creak, birds, breeze
        out[:] += ((bp(PINK, 300, 3000) * 0.02 * (0.6 + 0.4 * np.sin(T * 0.7) ** 2) + lp(BROWN, 150) * 0.02) * w)[:, None]
        per = 2 * np.pi / 1.9
        tt = a + (0.6 / 1.9 * 0)
        for kk in range(int(d / per * 2) + 1):
            m = int(SR * 0.35); u = np.arange(m) / SR
            put(bp(np.sin(2 * np.pi * (900 + 300 * u / u[-1]) * u) * (np.sin(2 * np.pi * 30 * u) > 0), 600, 3000) * np.sin(np.pi * u / u[-1]) * 0.006, a + 0.3 + kk * per / 2, pan=-0.2)
        for kk in range(int(d * 0.8)):
            f0 = rng.uniform(2800, 4500); m = int(SR * 0.1); u = np.arange(m) / SR
            put(np.sin(2 * np.pi * (f0 + 800 * u / u[-1]) * u) * np.sin(np.pi * u / u[-1]) ** 2 * 0.008, a + rng.random() * d, pan=rng.uniform(-0.9, 0.9))
        if o.get('push', True):
            for kk in range(int(d / per) + 1):
                m = int(SR * 0.12); put(lp(rng.normal(0, 1, m), 500) * env(m, 0.005, 0.04) * 0.04, a + 0.9 + kk * per)
    elif sc == 'pier':  # very soft lapping, morning birds, distant loon-like call, plop at the bite
        out[:] += ((bp(PINK, 200, 1000) * 0.015 * (0.6 + 0.4 * np.sin(T * 0.6) ** 2) + lp(BROWN, 80) * 0.015) * w)[:, None]
        for kk in range(int(d * 0.5)):
            f0 = rng.uniform(2500, 4000); m = int(SR * 0.15); u = np.arange(m) / SR
            put(verb(np.sin(2 * np.pi * (f0 - 600 * u / u[-1]) * u) * np.sin(np.pi * u / u[-1]) ** 2, 0.5) * 0.008, a + rng.random() * d, pan=rng.uniform(-0.9, 0.9))
        m = int(SR * 1.6); u = np.arange(m) / SR
        put(verb(np.sin(2 * np.pi * (700 + 200 * np.sin(np.pi * u / u[-1])) * u) * np.sin(np.pi * u / u[-1]) ** 2, 0.7) * 0.012, a + 0.3 * d, pan=0.6)
        bt = o.get('bite', 0.65)
        if bt is not False:
            m = int(SR * 0.25); put(verb(bp(rng.normal(0, 1, m), 300, 2500) * env(m, 0.002, 0.05) * 0.08, 0.4), a + bt * d)
            for c in range(10):
                m = int(SR * 0.015); put(hp(rng.normal(0, 1, m), 3000) * env(m, 0.001, 0.004) * 0.04, a + bt * d + 0.3 + c * 0.06, pan=0.3)
    elif sc == 'halaqa':  # room tone, soft indistinct voices of children reading (no melody), page turns
        out[:] += ((lp(BROWN, 100) * 0.015 + bp(PINK, 250, 1200) * 0.012 * (0.7 + 0.3 * np.sin(T * 2.4) ** 2)) * w)[:, None]
        for kk in range(int(d // 3.2) + 1):
            m = int(SR * 0.35); put(bp(rng.normal(0, 1, m), 1500, 7000) * env(m, 0.02, 0.1) * 0.012, a + 3.1 + kk * 3.2, pan=0.2)
        for kk in range(int(d * 0.4)):
            m = int(SR * 0.4); put(verb(bp(rng.normal(0, 1, m), 2000, 6000) * env(m, 0.03, 0.12) * 0.01, 0.4), a + rng.random() * d, pan=rng.uniform(-0.8, 0.8))
    elif sc == 'janaza':  # quiet open air, wind, distant pigeons cooing, cloth rustle at each takbir
        out[:] += ((bp(PINK, 150, 1200) * 0.018 * (0.5 + 0.5 * np.sin(T * 0.3) ** 2) + lp(BROWN, 80) * 0.02) * w)[:, None]
        for kk in range(int(d // 3)):
            m = int(SR * 0.7); u = np.arange(m) / SR
            put(verb(lp(np.sin(2 * np.pi * 320 * u) * (0.5 + 0.5 * np.sin(2 * np.pi * 3 * u)), 600) * np.sin(np.pi * u / u[-1]) ** 2, 0.4) * 0.006, a + 1 + kk * 3 + rng.random(), pan=rng.uniform(-0.6, 0.6))
        tk = o.get('takbir', [0.12, 0.36, 0.6, 0.84])
        if tk is not False:
            for f in tk:
                m = int(SR * 0.6); put(verb(bp(rng.normal(0, 1, m), 800, 6000) * env(m, 0.1, 0.2) * 0.04, 0.3), a + f * d)
    elif sc == 'factory':  # machine hum, conveyor rattle, pneumatic hiss, beeps, forklift
        out[:] += ((np.sin(2 * np.pi * 60 * T) * 0.008 + np.sin(2 * np.pi * 120 * T) * 0.004 + lp(BROWN, 150) * 0.04 + bp(PINK, 400, 3000) * 0.015) * w)[:, None]
        tt = a + 0.2
        while tt < b - 0.1:
            m = int(SR * 0.03); put(bp(rng.normal(0, 1, m), 800, 4000) * env(m, 0.001, 0.01) * 0.02, tt, pan=rng.uniform(-0.5, 0.5)); tt += 0.11
        for kk in range(int(d // 3.5) + 1):
            m = int(SR * 0.5); put(hp(rng.normal(0, 1, m), 3000) * env(m, 0.01, 0.15) * 0.03, a + 1 + kk * 3.5, pan=-0.5)
        for kk in range(int(d // 6) + 1):
            for c in range(3):
                n2 = int(SR * 0.12); put(np.sin(2 * np.pi * 1800 * np.arange(n2) / SR) * env(n2, 0.002, 0.05) * 0.015, a + 2 + kk * 6 + c * 0.5, pan=0.5)
        if o.get('hands', True):
            for kk in range(int(d // 4.5) + 1):
                m = int(SR * 0.15); put(lp(rng.normal(0, 1, m), 800) * env(m, 0.002, 0.04) * 0.05, a + kk * 4.5 + 0.2 * 4.5)
    elif sc == 'plane_cabin':  # steady jet roar, air vent hiss, occasional seatbelt chime
        out[:] += ((lp(BROWN, 250) * 0.06 + bp(PINK, 300, 1200) * 0.012 + hp(PINK, 5000) * 0.004) * w)[:, None]
        for kk in range(int(d // 14) + 1):
            for c, f in enumerate([880.0, 698.5]):
                put(verb(bell(f, 0.9), 0.4) * 0.035, a + 3 + kk * 14 + c * 0.45)
        if o.get('shade', 0.15) is not False:
            m = int(SR * 0.5); put(bp(rng.normal(0, 1, m), 600, 3000) * env(m, 0.05, 0.2) * 0.03, a + o.get('shade', 0.15) * d)
    elif sc == 'car_wash':  # muffled spray jets, brush thumps, motor hum, drips
        k = np.clip((T - a) / d, 0, 1)
        spray = np.clip((k - 0.12) / 0.08, 0, 1) * np.clip((0.42 - k) / 0.08, 0, 1) + np.clip((k - 0.62) / 0.08, 0, 1) * np.clip((0.9 - k) / 0.06, 0, 1)
        brush = np.clip((k - 0.36) / 0.1, 0, 1) * np.clip((0.8 - k) / 0.1, 0, 1)
        out[:] += ((lp(BROWN, 120) * 0.03 + np.sin(2 * np.pi * 50 * T) * 0.006 + bp(PINK, 800, 6000) * 0.06 * spray
                    + lp(BROWN, 300) * 0.08 * brush * (0.6 + 0.4 * np.sin(2 * np.pi * 1.9 * T) ** 2)) * w)[:, None]
        for kk in range(int(d * 3)):
            m = int(SR * 0.04); put(bp(rng.normal(0, 1, m), 1500, 5000) * env(m, 0.001, 0.015) * 0.012, a + rng.random() * d, pan=rng.uniform(-0.6, 0.6))
    elif sc == 'atm':  # night street hum, passing cars, keypad beeps, bill counter whirr
        out[:] += ((lp(BROWN, 200) * 0.03 + bp(PINK, 200, 1500) * 0.008) * w)[:, None]
        for kk in range(int(d // 5) + 1):
            m = int(SR * 3); put(lp(rng.normal(0, 1, m), 700) * np.sin(np.pi * np.arange(m) / m) ** 2 * 0.05, a + kk * 5 + rng.random(), pan=rng.uniform(-0.8, 0.8))
        tk = a + 0.4 * d
        for c in range(6):
            n2 = int(SR * 0.1); put(np.sin(2 * np.pi * 1400 * np.arange(n2) / SR) * env(n2, 0.002, 0.04) * 0.03, a + 0.6 + c * 0.45)
        m = int(SR * 1.2); put(bp(rng.normal(0, 1, m), 500, 3000) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 18 * np.arange(m) / SR))) * env(m, 0.05, 0.2) * 0.04, tk)
    elif sc == 'maternity':  # ventilation hum, quiet room, soft newborn coos, faint monitor beep
        out[:] += ((lp(BROWN, 180) * 0.02 + np.sin(2 * np.pi * 60 * T) * 0.003) * w)[:, None]
        for kk in range(int(d // 3) + 1):
            m = int(SR * 0.5); u = np.arange(m) / SR; f0 = rng.uniform(380, 520)
            put(verb(np.sin(2 * np.pi * (f0 + 40 * np.sin(2 * np.pi * 6 * u)) * u) * np.sin(np.pi * u / u[-1]) ** 2, 0.4) * 0.006, a + rng.random() * d, pan=rng.uniform(-0.6, 0.6))
        for kk in range(int(d // 2.5) + 1):
            n2 = int(SR * 0.08); put(np.sin(2 * np.pi * 1000 * np.arange(n2) / SR) * env(n2, 0.002, 0.03) * 0.008, a + 1 + kk * 2.5, pan=0.6)
    elif sc == 'iftar':  # street murmur, clinks, hush before Maghrib, cannon boom at the adhan, swallows
        ad = a + (1.0 if o.get('time') == 'night' else o.get('adhan', 0.5)) * d
        hush = 1 - 0.6 * np.clip((T - (ad - 3)) / 2.5, 0, 1) * np.clip((ad + 1.5 - T) / 0.5, 0, 1)
        out[:] += ((bp(PINK, 250, 2500) * 0.03 * hush + lp(BROWN, 150) * 0.015) * w)[:, None]
        for kk in range(int(d * 1.5)):
            tt = a + rng.random() * d; m = int(SR * 0.2); u = np.arange(m) / SR
            put(np.sin(2 * np.pi * rng.uniform(2500, 4200) * u) * np.exp(-u * 30) * 0.012, tt, pan=rng.uniform(-0.8, 0.8))
        if o.get('time') != 'night':
            put(boom(3.0, 50, 0.35), ad)
    elif sc == 'stairwell':  # reverberant footsteps on stone, timer switch clicks, muffled TV behind a door
        out[:] += ((lp(BROWN, 150) * 0.015 + bp(PINK, 300, 900) * 0.004) * w)[:, None]
        if o.get('climb', True) is not False:
            tt = a + 0.3
            while tt < a + 0.82 * d:
                m = int(SR * 0.12); put(verb(lp(rng.normal(0, 1, m), 1500) * env(m, 0.002, 0.03) * 0.08, 0.6), tt, pan=rng.uniform(-0.2, 0.2)); tt += 0.57
        lt = o.get('light', 0.6)
        if lt is not False and o.get('time') != 'day':
            for tc in (a + lt * d, a + lt * d + 1.4):
                m = int(SR * 0.03); put(verb(hp(rng.normal(0, 1, m), 2000) * env(m, 0.001, 0.006) * 0.08, 0.4), tc)
    elif sc == 'village':  # mountain wind, goat bells and bleats, crickets at dusk/night, a far dog
        out[:] += ((lp(PINK, 400) * 0.03 * (0.6 + 0.4 * np.sin(T * 0.3) ** 2)) * w)[:, None]
        if o.get('time') != 'day':
            out[:] += ((bp(rng.normal(0, 1, N), 4200, 4800) * 0.006 * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 7 * T)))) * w)[:, None]
        for kk in range(int(d * 0.8)):
            put(verb(bell(rng.choice([1320.0, 1480.0, 1760.0]), 0.4), 0.3) * 0.02, a + rng.random() * d, pan=rng.uniform(0.2, 0.9))
        for kk in range(int(d // 6) + 1):
            m = int(SR * 0.6); u = np.arange(m) / SR
            put(verb(np.sin(2 * np.pi * (420 + 60 * np.sin(2 * np.pi * 9 * u)) * u) * np.sin(np.pi * u / u[-1]) * 0.012, 0.5), a + 2 + kk * 6 + rng.random(), pan=0.6)
    elif sc == 'taxi':  # engine hum, tyres on (wet) asphalt, rain on the roof, indicator ticks
        rain = o.get('rain', True) is not False
        out[:] += ((lp(BROWN, 140) * 0.05 + bp(PINK, 200, 900) * (0.02 if rain else 0.012) + (hp(PINK, 3000) * 0.012 if rain else 0)) * w)[:, None]
        if rain:
            for kk in range(int(d * 25)):
                m = int(SR * 0.01); put(hp(rng.normal(0, 1, m), 2500) * env(m, 0.0005, 0.003) * 0.02, a + rng.random() * d, pan=rng.uniform(-0.7, 0.7))
        for kk in range(int(d // 5) + 1):
            m = int(SR * 2.5); put(lp(rng.normal(0, 1, m), 600) * np.sin(np.pi * np.arange(m) / m) ** 2 * 0.05, a + kk * 5 + rng.random() * 2, pan=-0.7)
        t0 = a + d * 0.6
        for c in range(8):
            for f in (1200.0, 900.0):
                n2 = int(SR * 0.03); put(hp(rng.normal(0, 1, n2), 1500) * env(n2, 0.001, 0.008) * 0.03, t0 + c * 0.8 + (0 if f > 1000 else 0.4))
    elif sc == 'clock_shop':  # many clocks ticking out of phase, a soft strike every so often, stops at 'stop'
        st = a + (o['stop'] * d if o.get('stop') not in (None, False) else d)
        out[:] += (lp(BROWN, 120) * 0.012 * w)[:, None]
        for c, (rate, f, g, pn) in enumerate([(1.0, 3200, 0.05, -0.3), (1.0, 2400, 0.04, 0.4), (2.0, 4200, 0.02, 0.7), (0.5, 1600, 0.05, -0.6), (1.33, 2800, 0.025, 0.1)]):
            tt = a + rng.random() / rate
            while tt < min(st, b):
                m = int(SR * 0.02); put(verb(bp(rng.normal(0, 1, m), f * 0.7, f * 1.3) * env(m, 0.0005, 0.004), 0.3) * g, tt, pan=pn); tt += 1 / rate
        for kk in range(int(d // 15) + 1):
            tc = a + 4 + kk * 15
            if tc < st:
                for c in range(3): put(verb(bell(392.0, 1.4), 0.5) * 0.04, tc + c * 1.4, pan=0.5)
    elif sc == 'tent':  # wind on the canvas, dawn birds (or crickets at night), zip at the opening, rain patter
        out[:] += ((lp(PINK, 300) * 0.03 * (0.6 + 0.4 * np.sin(T * 0.7) ** 2)) * w)[:, None]
        if o.get('rain'):
            out[:] += ((hp(PINK, 1500) * 0.03) * w)[:, None]
            for kk in range(int(d * 30)):
                m = int(SR * 0.015); put(lp(rng.normal(0, 1, m), 2500) * env(m, 0.0005, 0.004) * 0.03, a + rng.random() * d, pan=rng.uniform(-0.8, 0.8))
        elif o.get('time') == 'night':
            out[:] += ((bp(rng.normal(0, 1, N), 4200, 4800) * 0.006 * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 7 * T)))) * w)[:, None]
        else:
            for kk in range(int(d * 0.7)):
                m = int(SR * 0.25); u = np.arange(m) / SR; f0 = rng.uniform(2800, 4200)
                put(np.sin(2 * np.pi * (f0 + 600 * np.sin(2 * np.pi * 14 * u)) * u) * np.sin(np.pi * u / u[-1]) * 0.012, a + rng.random() * d, pan=rng.uniform(-0.9, 0.9))
        if o.get('open', 0.35) is not False:
            m = int(SR * 1.8); u = np.arange(m) / SR
            put(bp(rng.normal(0, 1, m), 1500, 6000) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 45 * u))) * np.sin(np.pi * u / u[-1]) * 0.04, a + o.get('open', 0.35) * d)
    elif sc == 'metro_platform':  # big tiled hall, murmurs, distant rumble, train arriving + brakes + door chime
        out[:] += ((lp(BROWN, 100) * 0.03 + bp(PINK, 300, 1500) * 0.012) * w)[:, None]
        tr = o.get('train', 0.55)
        if tr is not False:
            ta = a + tr * d; ramp = np.clip((T - (ta - 7)) / 6, 0, 1) * np.clip((ta + 2 - T) / 1.5, 0, 1)
            out[:] += ((lp(BROWN, 200) * 0.12 * ramp ** 2 + bp(PINK, 400, 2000) * 0.03 * ramp ** 2) * w)[:, None]
            m = int(SR * 2.0); u = np.arange(m) / SR; put(verb(np.sin(2 * np.pi * (2400 - 300 * u) * u) * np.sin(np.pi * u / u[-1]) * 0.012, 0.5), ta - 1.8)
            for c, f in enumerate([659.25, 523.25]): put(verb(bell(f, 0.6), 0.5) * 0.04, ta + 1.0 + c * 0.35)
            m = int(SR * 0.6); put(verb(bp(rng.normal(0, 1, m), 300, 3000) * env(m, 0.01, 0.15) * 0.06, 0.4), ta + 1.3)
    elif sc == 'window_rain':  # rain on the glass, gutter drips, distant traffic, thunder at 'thunder'
        out[:] += ((bp(PINK, 800, 8000) * 0.035 + lp(BROWN, 150) * 0.02) * w)[:, None]
        for kk in range(int(d * 2)):
            m = int(SR * 0.08); u = np.arange(m) / SR; put(np.sin(2 * np.pi * rng.uniform(900, 1600) * u) * np.exp(-u * 60) * 0.02, a + rng.random() * d, pan=rng.uniform(-0.5, 0.5))
        if o.get('thunder') not in (None, False):
            m = int(SR * 5); u = np.arange(m) / SR
            put(verb(lp(rng.normal(0, 1, m), 180) * (np.exp(-u * 0.9) * (1 + 0.6 * np.sin(2 * np.pi * 1.3 * u))) * np.minimum(1, u / 0.05), 0.6) * 0.25, a + o['thunder'] * d + 0.3)
        if o.get('mug', True) is not False:
            for kk in range(int(d // 9) + 1):
                m = int(SR * 0.05); put(np.sin(2 * np.pi * 2600 * np.arange(m) / SR) * env(m, 0.001, 0.02) * 0.02, a + kk * 9 + 0.72 * 9)
    elif sc == 'oasis':  # warm breeze, palm fronds rustling, water trickle, well rope creak, birds, a camel grunt
        out[:] += ((lp(PINK, 500) * 0.025 + hp(PINK, 2500) * 0.008 * (0.5 + 0.5 * np.sin(T * 0.8) ** 2) + bp(PINK, 1000, 5000) * 0.006) * w)[:, None]
        for kk in range(int(d // 4) + 1):
            m = int(SR * 0.6); u = np.arange(m) / SR; put(bp(rng.normal(0, 1, m), 300, 900) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * u)) * np.sin(np.pi * u / u[-1]) * 0.02, a + kk * 4 + 1, pan=0.6)
        for kk in range(int(d * 0.5)):
            m = int(SR * 0.2); u = np.arange(m) / SR; put(np.sin(2 * np.pi * (rng.uniform(2500, 3500) + 800 * u) * u) * np.sin(np.pi * u / u[-1]) * 0.01, a + rng.random() * d, pan=rng.uniform(-0.8, 0.8))
        m = int(SR * 1.0); u = np.arange(m) / SR; put(verb(lp(np.sign(np.sin(2 * np.pi * 70 * u)) * (1 + 0.5 * rng.normal(0, 1, m)), 500) * np.sin(np.pi * u / u[-1]) * 0.02, 0.3), a + d * 0.45, pan=-0.6)
    elif sc == 'parking':  # concrete reverb, ventilation hum, fluorescent buzz, footsteps, unlock chirp
        out[:] += ((lp(BROWN, 90) * 0.035 + np.sin(2 * np.pi * 100 * T) * 0.004 + bp(PINK, 2000, 4000) * 0.002) * w)[:, None]
        if o.get('walk', True) is not False:
            tt = a + 0.3
            while tt < a + 0.85 * d:
                m = int(SR * 0.1); put(verb(lp(rng.normal(0, 1, m), 2000) * env(m, 0.001, 0.025) * 0.09, 0.8), tt, pan=rng.uniform(-0.15, 0.15)); tt += 0.6
        un = o.get('unlock', 0.7)
        if un is not False:
            for c in range(2):
                n2 = int(SR * 0.12); u = np.arange(n2) / SR; put(verb(np.sin(2 * np.pi * (2000 + 1500 * u / u[-1]) * u) * env(n2, 0.003, 0.05) * 0.05, 0.6), a + un * d + c * 0.18, pan=0.4)
            m = int(SR * 0.08); put(verb(lp(rng.normal(0, 1, m), 900) * env(m, 0.001, 0.02) * 0.08, 0.6), a + un * d + 0.5, pan=0.4)
    elif sc == 'black':
        out[:] += (lp(BROWN, 120) * 0.04 * win(a, b, 1.0, 1.0))[:, None]
    a = b

for v in S.get('verses', []): put(boom(4, 40, 0.55), v['t0'])
for bg in S.get('big', []): put(boom(3.5, 48, 0.4), bg[0])
if S.get('end'):
    put(boom(4, 44, 0.4), S['end']['t0'])
    if S['end'].get('gold'):
        n = int(SR * 3); tt = np.arange(n) / SR
        put(verb(np.sin(2 * np.pi * 523.25 * tt) * env(n, 0.01, 0.9) * 0.5 + np.sin(2 * np.pi * 784 * tt) * env(n, 0.01, 0.7) * 0.25, 0.5) * 0.08, S['end']['goldT0'])

out = np.tanh(out * 1.6) / 1.6
out = out / (np.abs(out).max() + 1e-9) * 0.89
wavfile.write(sys.argv[2], SR, (out * 32767).astype(np.int16))
print('sfx ok', round(DUR, 2), 's')
