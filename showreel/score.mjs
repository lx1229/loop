// score.mjs — 40s (20 bars @ 120 BPM) D Dorian custom soundtrack + synced SFX for LOOP Knowledge Showcase
import { DUR, BPM, CUES, b, bar } from './timeline.js';
export { DUR };

export default function score(S) {
  S.tempo(BPM);
  S.space({ room: 0.72, damp: 0.42, width: 0.9 });

  const drums = S.bus('drums', { gain: 0.88, highpass: 28 });
  const perc  = S.bus('perc',  { gain: 0.56, reverb: 0.14, highpass: 300 });
  const bass  = S.bus('bass',  { gain: 0.74, duck: 0.48, duckRelease: 0.18, lowpass: 950 });
  const keys  = S.bus('keys',  { gain: 0.50, reverb: 0.32, duck: 0.30, highpass: 140 });
  const pad   = S.bus('pad',   { gain: 0.34, reverb: 0.48, duck: 0.36, highpass: 180 });
  const lead  = S.bus('lead',  { gain: 0.42, reverb: 0.35, delay: 0.24, delayTime: b(0.75), highpass: 240 });
  const amb   = S.bus('amb',   { gain: 0.14, highpass: 250 });
  const sfx   = S.bus('sfx',   { gain: 0.68, reverb: 0.18 });

  // D Dorian 4-bar chord cycle: Dm9 -> G13 -> Bbmaj7 -> A7sus4
  const CHORDS = [
    ['D3', 'F3', 'A3', 'C4', 'E4'],
    ['G2', 'F3', 'A3', 'B3', 'E4'],
    ['Bb2', 'D3', 'F3', 'A3', 'C4'],
    ['A2', 'D3', 'E3', 'G3', 'C4'],
  ];
  const ROOTS = ['D2', 'G1', 'Bb1', 'A1'];

  // Subtle vinyl warmth during Hook & Vinyl Lyric section
  amb.add(S.ambience(bar(2), { kind: 'vinyl', amount: 0.35 }), bar(0));
  amb.add(S.ambience(bar(3), { kind: 'vinyl', amount: 0.50 }), bar(12));

  // Chord progression across 20 bars
  for (let m = 0; m < 20; m++) {
    const t0 = bar(m);
    const ch = CHORDS[m % 4];
    const root = ROOTS[m % 4];

    // Electric piano keys (warm Rhodes feel)
    if (m < 8 || (m >= 9 && m < 15) || m === 18) {
      const kDur = m === 18 ? bar(1.85) : bar(0.92);
      const kGain = m === 18 ? 0.85 : (m >= 12 && m < 15 ? 0.78 : 0.65);
      keys.add(S.keys(ch, kDur, { decay: m === 18 ? 2.4 : 1.1, index: 1.4 }), t0, { gain: kGain });
      // Syncopated chord stab on beat 2.5 in active grooves
      if ((m >= 2 && m < 8) || (m >= 9 && m < 12)) {
        keys.add(S.keys(ch.slice(1), b(1.2), { decay: 0.7, index: 1.2 }), t0 + b(2.5), { gain: 0.42 });
      }
    }

    // Lush Pad in climax (Bar 9-11) & Vinyl lyric (Bar 12-14) & Breath (Bar 8)
    if (m === 8) {
      // Bar 8 (16-18s): breath / tension before Drop at Bar 9 (18s)
      pad.add(S.pad(['D3', 'A3', 'E4'], bar(0.85), { cutoff: 1100, attack: 0.35, release: 0.3 }), t0, { gain: 0.55 });
    } else if (m >= 9 && m < 15) {
      pad.add(S.pad(ch.slice(0, 4), bar(1.02), { cutoff: m < 12 ? 2000 : 1300, attack: 0.25, release: 0.5 }), t0, { gain: m < 12 ? 0.85 : 0.65 });
    }

    // Bassline
    if ((m >= 2 && m < 8) || (m >= 9 && m < 12) || (m >= 15 && m < 18)) {
      const steps = [0, 1.5, 2.5, 3.5];
      for (const st of steps) {
        const note = st === 3.5 ? S.midi(root) + 7 : root;
        bass.add(S.bass(note, b(0.65), { wave: 'saw', cutoff: m >= 9 && m < 12 ? 780 : 540, sub: 0.75 }), t0 + b(st), { gain: 0.85 });
      }
    } else if (m >= 12 && m < 15) {
      // Warm sustained sub bass for Vinyl lyric section
      bass.add(S.sub(root, bar(0.95), { harm: 0.2 }), t0, { gain: 0.72 });
    }

    // Drums & Percussion
    if (m < 2) {
      // Hook: subtle precise ticks
      for (let i = 0; i < 4; i++) {
        perc.add(S.tick({ tone: 2200 + i * 180 }), t0 + b(i), { gain: 0.35 });
      }
    } else if ((m >= 2 && m < 8) || (m >= 9 && m < 12) || (m >= 15 && m < 18)) {
      // Kick pattern (punchy minimal house / tech groove)
      const kickBeats = m >= 15 ? [0, 1.5, 2, 3] : [0, 1, 2, 3];
      for (const kb of kickBeats) {
        const kt = t0 + b(kb);
        drums.add(S.kick({ tone: 50, start: 155, decay: 0.34, click: 0.45, drive: 0.25 }), kt, { gain: 0.92 });
        S.duck(kt, m >= 9 && m < 12 ? 0.65 : 0.45);
      }
      // Crisp wood rim on 2 & 4
      drums.add(S.rim({ tone: 760 }), t0 + b(1), { gain: 0.78 });
      drums.add(S.rim({ tone: 790 }), t0 + b(3), { gain: 0.82 });
      // Closed & open hats with subtle swing
      for (let s = 0; s < 8; s++) {
        const ht = t0 + S.swing(s * 0.5, 0.16, 0.5);
        const isOpen = s === 3 || s === 7;
        perc.add(S.hat({ open: isOpen, decay: isOpen ? 0.14 : 0.045 }), ht, { gain: isOpen ? 0.48 : 0.32, pan: (s % 2 ? 0.18 : -0.18) });
      }
      // Extra shaker in library (Bar 5-7) & climax (Bar 9-11)
      if ((m >= 5 && m < 8) || (m >= 9 && m < 12)) {
        for (let s = 0; s < 16; s += 2) {
          perc.add(S.shaker({ decay: 0.05 }), t0 + b(s * 0.25 + 0.25), { gain: 0.26, pan: 0.25 });
        }
      }
    } else if (m >= 12 && m < 15) {
      // Intimate half-time groove for Vinyl lyric mode
      drums.add(S.kick({ tone: 46, start: 120, decay: 0.38, click: 0.2 }), t0, { gain: 0.72 });
      S.duck(t0, 0.35);
      drums.add(S.rim({ tone: 620 }), t0 + b(2), { gain: 0.60 });
      perc.add(S.shaker({ decay: 0.07 }), t0 + b(1), { gain: 0.22 });
      perc.add(S.shaker({ decay: 0.07 }), t0 + b(3), { gain: 0.22 });
    }

    // Melodic Motif: Pluck in library (Bar 5-7) & install (Bar 15-17)
    if ((m >= 5 && m < 8) || (m >= 15 && m < 18)) {
      const notes = ['D4', 'F4', 'A4', 'C5', 'E5', 'A4', 'G4', 'F4'];
      const pat = [0, 0.75, 1.5, 2.25, 3, 3.5];
      pat.forEach((p, idx) => {
        const n = notes[(idx + m * 2) % notes.length];
        lead.add(S.pluck(n, b(0.45), { bright: 0.62, damp: 0.45 }), t0 + b(p), { gain: 0.52, pan: (idx % 2 ? -0.25 : 0.25) });
      });
    }

    // Climax Signature Motif (Bar 9-11, 18-24s): shimmering vibes mallet arpeggio
    if (m >= 9 && m < 12) {
      const arp = ['D5', 'A4', 'E5', 'F5', 'C5', 'G5', 'A5', 'E5'];
      for (let i = 0; i < 8; i++) {
        lead.add(S.mallet(arp[(i + m) % arp.length], b(0.42), { material: 'vibes', bright: 0.78 }), t0 + b(i * 0.5), {
          gain: 0.58,
          pan: -0.35 + (i / 7) * 0.7,
        });
      }
    }
  }

  // Final warm bell harmonic on Outro (36.0s)
  lead.add(S.bell('D5', bar(1.8), { ratio: 2.0, index: 1.6 }), bar(18), { gain: 0.42 });

  // Synced SFX strictly from timeline.js CUES
  for (const cue of CUES) {
    if (cue.sfx === 'pop')     sfx.add(S.pop('A4'), cue.t, { gain: 0.65 });
    if (cue.sfx === 'tick')    sfx.add(S.tick({ tone: 2800 }), cue.t, { gain: 0.60 });
    if (cue.sfx === 'click')   sfx.add(S.click({ tone: 1800 }), cue.t, { gain: 0.70 });
    if (cue.sfx === 'whoosh')  sfx.add(S.whoosh(0.42, { peak: 0.7 }), cue.t - 0.42 * 0.7, { gain: 0.65 });
    if (cue.sfx === 'riser')   sfx.add(S.riser(b(3.4), { from: 220, to: 1800 }), cue.t, { gain: 0.62 });
    if (cue.sfx === 'impact')  sfx.add(S.impact({ size: 0.85 }), cue.t, { gain: 0.88 });
    if (cue.sfx === 'shimmer') sfx.add(S.shimmer(1.5, { root: 'D5' }), cue.t, { gain: 0.55 });
  }
}
