(() => {
  "use strict";

  // ====== Full Chromatic Note Frequencies (C2 - F6) ======
  const NOTE = {
    C2: 65.41, Cs2: 69.30, D2: 73.42, Eb2: 77.78, E2: 82.41, F2: 87.31, Fs2: 92.50, G2: 98.0, Ab2: 103.83, A2: 110.0, Bb2: 116.54, B2: 123.47,
    C3: 130.81, Cs3: 138.59, D3: 146.83, Eb3: 155.56, E3: 164.81, F3: 174.61, Fs3: 185.0, G3: 196.0, Ab3: 207.65, A3: 220.0, Bb3: 233.08, B3: 246.94,
    C4: 261.63, Cs4: 277.18, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.0, Ab4: 415.3, A4: 440.0, Bb4: 466.16, B4: 493.88,
    C5: 523.25, Cs5: 554.37, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, Ab5: 830.61, A5: 880.0, Bb5: 932.33, B5: 987.77,
    C6: 1046.5, D6: 1174.66, E6: 1318.51, F6: 1396.91,
  };

  // Helper to build rich 45-60s multi-section tracks cleanly
  function buildTrack(title, beatSeconds, rawMeasures) {
    const measures = rawMeasures.map(([pad, arp, melody]) => {
      const totalBeats = melody.reduce((s, [, b]) => s + b, 0);
      return { pad, arp, melody, totalBeats };
    });
    return { title, beatSeconds, measures };
  }

  // ====== 8 Lush 45-60s Multi-Instrument Tracks ======
  const TRACK_BIRTHDAY = buildTrack("祝你生日快乐 · 星空圆舞曲", 0.48, [
    // Intro (4 bars, 3/4)
    [["F3", "C4", "A4"], ["F3", "C4", "A4", "C5", "A4", "C4"], [["A4", 1.5, 0.7], ["C5", 1.5, 0.75]]],
    [["Bb2", "F3", "D4"], ["Bb2", "F3", "D4", "F4", "D4", "F3"], [["D5", 1.5, 0.75], ["C5", 1.5, 0.7]]],
    [["C3", "G3", "E4"], ["C3", "G3", "C4", "E4", "G4", "C4"], [["G4", 2.0, 0.68], ["C4", 0.75, 0.65], ["C4", 0.25, 0.6]]],
    // Section A: Gentle Happy Birthday Verse
    [["F3", "A3", "C4"], ["F3", "C4", "F4", "A4", "C4", "F4"], [["D4", 1.0, 0.8], ["C4", 1.0, 0.75], ["F4", 1.0, 0.85]]],
    [["C3", "G3", "E4"], ["C3", "G3", "C4", "E4", "G4", "C4"], [["E4", 2.0, 0.8], ["C4", 0.75, 0.7], ["C4", 0.25, 0.65]]],
    [["C3", "G3", "Bb3"], ["C3", "G3", "Bb3", "E4", "G4", "Bb3"], [["D4", 1.0, 0.8], ["C4", 1.0, 0.76], ["G4", 1.0, 0.86]]],
    [["F3", "A3", "C4"], ["F3", "C4", "F4", "A4", "F4", "C4"], [["F4", 2.0, 0.84], ["C4", 0.75, 0.72], ["C4", 0.25, 0.68]]],
    [["F3", "A3", "C4"], ["F3", "C4", "A4", "C5", "A4", "F4"], [["C5", 1.0, 0.9], ["A4", 1.0, 0.82], ["F4", 1.0, 0.8]]],
    [["Bb2", "F3", "D4"], ["Bb2", "F3", "Bb3", "D4", "F4", "D4"], [["E4", 1.0, 0.78], ["D4", 1.0, 0.75], ["Bb4", 0.75, 0.85], ["Bb4", 0.25, 0.78]]],
    [["F3", "C4", "A4"], ["C3", "G3", "Bb3", "E4", "G4", "C4"], [["A4", 1.0, 0.84], ["F4", 1.0, 0.78], ["G4", 1.0, 0.82]]],
    [["F3", "A3", "C4"], ["F3", "C4", "F4", "A4", "C5", "A4"], [["F4", 2.5, 0.86], ["C4", 0.5, 0.6]]],
    // Interlude Bridge (4 bars)
    [["D3", "A3", "F4"], ["D3", "A3", "D4", "F4", "A4", "D4"], [["A4", 1.5, 0.76], ["G4", 0.75, 0.72], ["F4", 0.75, 0.72]]],
    [["Bb2", "F3", "D4"], ["Bb2", "F3", "Bb3", "D4", "F4", "D4"], [["G4", 1.5, 0.78], ["A4", 1.5, 0.8]]],
    [["G3", "D4", "Bb4"], ["G3", "Bb3", "D4", "G4", "Bb4", "D4"], [["Bb4", 1.5, 0.82], ["A4", 0.75, 0.78], ["G4", 0.75, 0.76]]],
    [["C3", "G3", "E4"], ["C3", "G3", "C4", "E4", "G4", "C5"], [["G4", 2.0, 0.8], ["C5", 0.75, 0.78], ["C5", 0.25, 0.72]]],
    // Section A': Grand High-Octave Celebration Chorus
    [["F3", "A3", "C4"], ["F3", "C4", "F4", "A4", "C5", "F5"], [["D5", 1.0, 0.88], ["C5", 1.0, 0.84], ["F5", 1.0, 0.94]]],
    [["C3", "G3", "E4"], ["C3", "G3", "C4", "E4", "G4", "C5"], [["E5", 2.0, 0.88], ["C5", 0.75, 0.78], ["C5", 0.25, 0.72]]],
    [["C3", "G3", "Bb3"], ["C3", "G3", "Bb3", "E4", "G4", "Bb4"], [["D5", 1.0, 0.86], ["C5", 1.0, 0.82], ["G5", 1.0, 0.92]]],
    [["F3", "A3", "C4"], ["F3", "C4", "F4", "A4", "C5", "F5"], [["F5", 2.0, 0.9], ["C5", 0.75, 0.78], ["C5", 0.25, 0.74]]],
    [["F3", "A3", "C4"], ["F3", "C4", "A4", "C5", "F5", "C5"], [["C6", 1.0, 0.95], ["A5", 1.0, 0.88], ["F5", 1.0, 0.84]]],
    [["Bb2", "F3", "D4"], ["Bb2", "F3", "D4", "F4", "Bb4", "D5"], [["E5", 1.0, 0.82], ["D5", 1.0, 0.8], ["Bb5", 0.75, 0.9], ["Bb5", 0.25, 0.84]]],
    [["F3", "C4", "A4"], ["C3", "G3", "Bb3", "E4", "G4", "C5"], [["A5", 1.0, 0.88], ["F5", 1.0, 0.84], ["G5", 1.0, 0.86]]],
    // Coda
    [["F3", "A3", "C4"], ["F3", "C4", "A4", "C5", "F5", "A5"], [["F5", 2.0, 0.86], ["A4", 1.0, 0.72]]],
    [["Bb2", "F3", "D4"], ["Bb2", "F3", "D4", "F4", "Bb4", "D5"], [["G4", 1.5, 0.74], ["A4", 1.5, 0.72]]],
    [["F3", "C4", "A4"], ["F3", "C4", "F4", "A4", "C5", "F5"], [["F5", 3.0, 0.82]]],
  ]);

  const CAKE_TRACKS = {
    // c1: Canon-style Patisserie Joy (~52s, 4/4)
    c1: buildTrack("帕赫贝尔甜品卡农", 0.44, [
      [["C3", "G3", "E4"], ["C3", "G3", "C4", "E4", "G4", "E4", "C4", "G3"], [["E5", 2.0, 0.76], ["D5", 2.0, 0.74]]],
      [["A2", "E3", "C4"], ["A2", "E3", "A3", "C4", "E4", "C4", "A3", "E3"], [["C5", 2.0, 0.76], ["B4", 2.0, 0.72]]],
      [["F2", "C3", "A3"], ["F2", "C3", "F3", "A3", "C4", "A3", "F3", "C3"], [["A4", 2.0, 0.75], ["G4", 2.0, 0.72]]],
      [["F2", "C3", "A3"], ["G2", "D3", "G3", "B3", "D4", "B3", "G3", "D3"], [["A4", 2.0, 0.76], ["B4", 2.0, 0.78]]],
      // B: Flowing 8th-note melody
      [["C3", "G3", "E4"], ["C3", "G3", "C4", "E4", "G4", "C5", "G4", "E4"], [["C5", 1.0, 0.8], ["E5", 1.0, 0.84], ["G5", 1.0, 0.88], ["E5", 1.0, 0.82]]],
      [["A2", "E3", "C4"], ["A2", "E3", "A3", "C4", "E4", "A4", "E4", "C4"], [["A4", 1.0, 0.8], ["C5", 1.0, 0.82], ["E5", 1.0, 0.86], ["C5", 1.0, 0.8]]],
      [["F2", "C3", "A3"], ["F2", "C3", "F3", "A3", "C4", "F4", "C4", "A3"], [["F4", 1.0, 0.78], ["A4", 1.0, 0.8], ["C5", 1.0, 0.84], ["A4", 1.0, 0.78]]],
      [["G2", "D3", "B3"], ["G2", "D3", "G3", "B3", "D4", "G4", "D4", "B3"], [["G4", 1.5, 0.78], ["B4", 0.5, 0.75], ["D5", 1.5, 0.84], ["G5", 0.5, 0.82]]],
      // C: Bright variation
      [["C3", "G3", "E4"], ["C3", "E3", "G3", "C4", "E4", "G4", "C5", "G4"], [["E5", 0.5, 0.82], ["F5", 0.5, 0.84], ["G5", 1.0, 0.88], ["E5", 0.5, 0.8], ["D5", 0.5, 0.78], ["C5", 1.0, 0.82]]],
      [["A2", "E3", "C4"], ["A2", "C3", "E3", "A3", "C4", "E4", "A4", "E4"], [["C5", 0.5, 0.8], ["D5", 0.5, 0.82], ["E5", 1.0, 0.86], ["C5", 0.5, 0.8], ["B4", 0.5, 0.76], ["A4", 1.0, 0.78]]],
      [["F2", "C3", "A3"], ["F2", "A2", "C3", "F3", "A3", "C4", "F4", "C4"], [["A4", 0.5, 0.78], ["B4", 0.5, 0.8], ["C5", 1.0, 0.84], ["F5", 1.0, 0.88], ["E5", 1.0, 0.84]]],
      [["G2", "D3", "B3"], ["G2", "B2", "D3", "G3", "B3", "D4", "G4", "D4"], [["D5", 1.5, 0.82], ["C5", 0.5, 0.78], ["B4", 1.0, 0.76], ["G4", 1.0, 0.75]]],
      // D: Grand reprise
      [["C3", "G3", "E4"], ["C3", "G3", "C4", "E4", "G4", "C5", "E5", "C5"], [["C6", 1.0, 0.9], ["B5", 0.5, 0.84], ["A5", 0.5, 0.82], ["G5", 1.0, 0.86], ["E5", 1.0, 0.82]]],
      [["F2", "C3", "A3"], ["F2", "C3", "A3", "C4", "F4", "A4", "C5", "A4"], [["F5", 1.0, 0.86], ["E5", 0.5, 0.82], ["D5", 0.5, 0.8], ["C5", 1.0, 0.82], ["A4", 1.0, 0.76]]],
      [["G2", "D3", "B3"], ["G2", "D3", "B3", "D4", "G4", "B4", "D5", "B4"], [["D5", 1.5, 0.82], ["E5", 0.5, 0.8], ["D5", 1.0, 0.78], ["B4", 1.0, 0.74]]],
      [["C3", "G3", "E4"], ["C3", "G3", "E4", "G4", "C5", "E5", "G5", "C6"], [["C5", 4.0, 0.84]]],
    ]),

    // c2: Paris Rose Romantic Waltz (~50s, 3/4)
    c2: buildTrack("巴黎玫瑰浪漫圆舞曲", 0.45, [
      [["A2", "E3", "C4"], ["A2", "E3", "A3", "C4", "E4", "C4"], [["E5", 2.0, 0.82], ["D5", 1.0, 0.76]]],
      [["D3", "A3", "F4"], ["D3", "A3", "D4", "F4", "A4", "F4"], [["C5", 1.5, 0.8], ["B4", 0.5, 0.75], ["A4", 1.0, 0.74]]],
      [["G2", "D3", "B3"], ["G2", "D3", "G3", "B3", "D4", "B3"], [["B4", 2.0, 0.78], ["G4", 1.0, 0.72]]],
      [["C3", "G3", "E4"], ["C3", "G3", "C4", "E4", "G4", "E4"], [["C5", 2.5, 0.8], ["E4", 0.5, 0.68]]],
      [["F2", "C3", "A3"], ["F2", "C3", "F3", "A3", "C4", "A3"], [["A4", 1.0, 0.78], ["B4", 1.0, 0.8], ["C5", 1.0, 0.84]]],
      [["B2", "F3", "D4"], ["B2", "F3", "A3", "D4", "F4", "D4"], [["D5", 1.5, 0.82], ["C5", 0.5, 0.78], ["B4", 1.0, 0.76]]],
      [["E3", "B3", "Ab4"], ["E3", "B3", "E4", "Ab4", "B4", "E4"], [["B4", 2.0, 0.8], ["E4", 1.0, 0.72]]],
      [["A2", "E3", "C4"], ["A2", "E3", "C4", "E4", "A4", "E4"], [["A4", 2.5, 0.78], ["E5", 0.5, 0.76]]],
      // Chorus
      [["F2", "C3", "A3"], ["F2", "C3", "A3", "C4", "F4", "A4"], [["F5", 1.5, 0.88], ["E5", 0.5, 0.82], ["D5", 1.0, 0.8]]],
      [["C3", "G3", "E4"], ["C3", "G3", "E4", "G4", "C5", "E5"], [["E5", 1.5, 0.86], ["D5", 0.5, 0.8], ["C5", 1.0, 0.78]]],
      [["D3", "A3", "F4"], ["D3", "A3", "F4", "A4", "D5", "A4"], [["D5", 1.5, 0.84], ["C5", 0.5, 0.8], ["B4", 1.0, 0.78]]],
      [["E3", "B3", "Ab4"], ["E3", "B3", "E4", "Ab4", "B4", "E5"], [["C5", 1.0, 0.8], ["B4", 1.0, 0.78], ["Ab4", 1.0, 0.76]]],
      [["A2", "E3", "C4"], ["A2", "E3", "A3", "C4", "E4", "A4"], [["A4", 1.0, 0.78], ["C5", 1.0, 0.82], ["E5", 1.0, 0.86]]],
      [["D3", "A3", "F4"], ["D3", "A3", "D4", "F4", "A4", "D5"], [["F5", 1.5, 0.88], ["E5", 0.5, 0.82], ["D5", 1.0, 0.8]]],
      [["E3", "B3", "Ab4"], ["E3", "B3", "E4", "Ab4", "B4", "E4"], [["E5", 1.0, 0.84], ["D5", 1.0, 0.8], ["B4", 1.0, 0.76]]],
      [["A2", "E3", "C4"], ["A2", "E3", "A3", "C4", "E4", "A4"], [["A4", 3.0, 0.82]]],
      // Reprise fade
      [["F2", "C3", "A3"], ["F2", "C3", "F3", "A3", "C4", "A3"], [["C5", 1.5, 0.78], ["D5", 1.5, 0.8]]],
      [["G2", "D3", "B3"], ["G2", "D3", "G3", "B3", "D4", "B3"], [["B4", 1.5, 0.76], ["G4", 1.5, 0.72]]],
      [["C3", "G3", "E4"], ["C3", "G3", "C4", "E4", "G4", "C5"], [["E5", 2.0, 0.82], ["C5", 1.0, 0.76]]],
      [["A2", "E3", "C4"], ["A2", "E3", "A3", "C4", "E4", "A4"], [["A4", 3.0, 0.78]]],
    ]),

    // c3: Midnight Cocoa Lounge Jazz (~50s, 4/4)
    c3: buildTrack("午夜可可慵懒爵士", 0.5, [
      [["D3", "F3", "A3", "C4"], ["D3", "A3", "C4", "F4", "E4", "C4", "A3", "F3"], [["A4", 1.5, 0.76], ["G4", 0.5, 0.72], ["F4", 1.0, 0.74], ["E4", 1.0, 0.7]]],
      [["G2", "F3", "B3", "D4"], ["G2", "D3", "F3", "B3", "D4", "B3", "F3", "D3"], [["G4", 1.5, 0.78], ["A4", 0.5, 0.74], ["B4", 1.0, 0.78], ["D5", 1.0, 0.8]]],
      [["C3", "E3", "G3", "B3"], ["C3", "G3", "B3", "E4", "G4", "E4", "B3", "G3"], [["C5", 2.0, 0.82], ["B4", 1.0, 0.76], ["G4", 1.0, 0.72]]],
      [["A2", "G3", "Cs4", "E4"], ["A2", "E3", "G3", "Cs4", "E4", "Cs4", "G3", "E3"], [["E4", 1.5, 0.72], ["G4", 1.0, 0.74], ["A4", 1.5, 0.78]]],
      [["D3", "F3", "A3", "C4"], ["D3", "A3", "C4", "F4", "A4", "F4", "C4", "A3"], [["C5", 1.0, 0.8], ["D5", 1.0, 0.82], ["F5", 1.0, 0.84], ["E5", 1.0, 0.8]]],
      [["G2", "F3", "B3", "D4"], ["G2", "D3", "F3", "B3", "E4", "D4", "B3", "F3"], [["D5", 1.5, 0.8], ["C5", 0.5, 0.76], ["B4", 1.0, 0.74], ["G4", 1.0, 0.72]]],
      [["E3", "G3", "B3", "D4"], ["E3", "B3", "D4", "G4", "B4", "G4", "D4", "B3"], [["B4", 1.5, 0.78], ["A4", 0.5, 0.74], ["G4", 1.0, 0.74], ["E4", 1.0, 0.7]]],
      [["A2", "E3", "G3", "C4"], ["A2", "E3", "G3", "C4", "E4", "G4", "E4", "C4"], [["A4", 3.0, 0.78], ["G4", 1.0, 0.72]]],
      // B Section
      [["F2", "C3", "E3", "A3"], ["F2", "C3", "E3", "A3", "C4", "E4", "C4", "A3"], [["A4", 1.0, 0.78], ["C5", 1.0, 0.82], ["E5", 1.0, 0.85], ["G5", 1.0, 0.86]]],
      [["Bb2", "F3", "A3", "D4"], ["Bb2", "F3", "A3", "D4", "F4", "A4", "F4", "D4"], [["F5", 1.5, 0.84], ["E5", 0.5, 0.8], ["D5", 1.0, 0.78], ["C5", 1.0, 0.76]]],
      [["E3", "G3", "B3", "D4"], ["E3", "B3", "D4", "G4", "B4", "G4", "D4", "B3"], [["D5", 1.5, 0.8], ["C5", 0.5, 0.76], ["B4", 1.0, 0.75], ["A4", 1.0, 0.72]]],
      [["A2", "G3", "Cs4", "E4"], ["A2", "E3", "G3", "Cs4", "E4", "G4", "E4", "Cs4"], [["G4", 1.5, 0.76], ["A4", 1.0, 0.78], ["E4", 1.5, 0.72]]],
      [["D3", "F3", "A3", "C4"], ["D3", "A3", "C4", "F4", "A4", "F4", "C4", "A3"], [["F4", 1.0, 0.76], ["A4", 1.0, 0.8], ["C5", 1.5, 0.82], ["D5", 0.5, 0.78]]],
      [["G2", "F3", "B3", "D4"], ["G2", "D3", "F3", "B3", "D4", "F4", "D4", "B3"], [["E5", 1.0, 0.84], ["D5", 1.0, 0.8], ["B4", 1.0, 0.76], ["G4", 1.0, 0.72]]],
      [["C3", "E3", "G3", "B3"], ["C3", "G3", "B3", "E4", "G4", "B4", "E5", "B4"], [["C5", 4.0, 0.82]]],
    ]),

    // c4: Kyoto Tea Garden Pentatonic Nocturne (~52s, 4/4)
    c4: buildTrack("京都茶庭五声夜曲", 0.48, [
      [["G2", "D3", "B3"], ["G2", "D3", "G3", "A3", "B3", "D4", "B3", "A3"], [["D5", 1.5, 0.78], ["E5", 0.5, 0.76], ["D5", 1.0, 0.76], ["B4", 1.0, 0.72]]],
      [["E2", "B2", "G3"], ["E2", "B2", "E3", "G3", "A3", "B3", "A3", "G3"], [["A4", 1.5, 0.74], ["B4", 0.5, 0.74], ["G4", 2.0, 0.72]]],
      [["C3", "G3", "E4"], ["C3", "G3", "C4", "D4", "E4", "G4", "E4", "D4"], [["E4", 1.0, 0.72], ["G4", 1.0, 0.76], ["A4", 1.0, 0.78], ["B4", 1.0, 0.8]]],
      [["D3", "A3", "Fs4"], ["D3", "A3", "D4", "E4", "Fs4", "A4", "Fs4", "E4"], [["A4", 3.0, 0.78], ["G4", 1.0, 0.72]]],
      [["G2", "D3", "B3"], ["G2", "D3", "B3", "D4", "G4", "A4", "G4", "D4"], [["B4", 1.0, 0.78], ["D5", 1.0, 0.82], ["E5", 1.0, 0.84], ["G5", 1.0, 0.86]]],
      [["E2", "B2", "G3"], ["E2", "B2", "G3", "B3", "E4", "G4", "E4", "B3"], [["E5", 1.5, 0.82], ["D5", 0.5, 0.78], ["B4", 1.0, 0.76], ["A4", 1.0, 0.74]]],
      [["C3", "G3", "E4"], ["C3", "G3", "D4", "E4", "G4", "B4", "G4", "E4"], [["G4", 1.0, 0.74], ["A4", 1.0, 0.76], ["B4", 1.0, 0.78], ["D5", 1.0, 0.8]]],
      [["D3", "A3", "G4"], ["D3", "A3", "D4", "E4", "G4", "A4", "D5", "A4"], [["D5", 3.0, 0.8], ["B4", 1.0, 0.72]]],
      // B Section (High Guzheng-like shimmer)
      [["C3", "G3", "E4"], ["C3", "E3", "G3", "A3", "C4", "E4", "G4", "E4"], [["G5", 1.5, 0.86], ["E5", 0.5, 0.82], ["D5", 1.0, 0.8], ["E5", 1.0, 0.82]]],
      [["G2", "D3", "B3"], ["G2", "B2", "D3", "G3", "A3", "B3", "D4", "B3"], [["D5", 1.5, 0.82], ["B4", 0.5, 0.78], ["A4", 1.0, 0.76], ["G4", 1.0, 0.74]]],
      [["A2", "E3", "C4"], ["A2", "C3", "E3", "G3", "A3", "C4", "E4", "C4"], [["A4", 1.0, 0.76], ["B4", 1.0, 0.78], ["D5", 1.0, 0.82], ["E5", 1.0, 0.84]]],
      [["D3", "A3", "Fs4"], ["D3", "Fs3", "A3", "D4", "E4", "Fs4", "A4", "Fs4"], [["D5", 2.5, 0.82], ["E5", 0.5, 0.78], ["G5", 1.0, 0.84]]],
      [["G2", "D3", "B3"], ["G2", "D3", "G3", "A3", "B3", "D4", "G4", "D4"], [["A5", 1.0, 0.86], ["G5", 1.0, 0.84], ["E5", 1.0, 0.8], ["D5", 1.0, 0.78]]],
      [["C3", "G3", "E4"], ["C3", "G3", "D4", "E4", "G4", "A4", "G4", "E4"], [["E5", 1.5, 0.8], ["D5", 0.5, 0.76], ["B4", 1.0, 0.74], ["A4", 1.0, 0.72]]],
      [["D3", "A3", "G4"], ["D3", "A3", "D4", "E4", "G4", "A4", "D5", "A4"], [["B4", 2.0, 0.78], ["A4", 2.0, 0.74]]],
      [["G2", "D3", "B3"], ["G2", "D3", "B3", "D4", "G4", "B4", "D5", "G5"], [["G4", 4.0, 0.8]]],
    ]),

    // r1: Spring Sakura Celesta Poem (~54s, 3/4)
    r1: buildTrack("春日樱吹雪钢片琴诗", 0.43, [
      [["D3", "A3", "Fs4"], ["D3", "A3", "D4", "Fs4", "A4", "Fs4"], [["A4", 1.0, 0.76], ["D5", 1.0, 0.8], ["Fs5", 1.0, 0.86]]],
      [["A2", "E3", "Cs4"], ["A2", "E3", "A3", "Cs4", "E4", "Cs4"], [["E5", 1.5, 0.82], ["D5", 0.5, 0.78], ["Cs5", 1.0, 0.76]]],
      [["B2", "Fs3", "D4"], ["B2", "Fs3", "B3", "D4", "Fs4", "D4"], [["D5", 1.5, 0.8], ["B4", 0.5, 0.76], ["A4", 1.0, 0.74]]],
      [["Fs2", "Cs3", "A3"], ["Fs2", "Cs3", "Fs3", "A3", "Cs4", "A3"], [["A4", 2.5, 0.76], ["Fs4", 0.5, 0.7]]],
      [["G2", "D3", "B3"], ["G2", "D3", "G3", "B3", "D4", "B3"], [["G4", 1.0, 0.76], ["A4", 1.0, 0.78], ["B4", 1.0, 0.82]]],
      [["D3", "A3", "Fs4"], ["D3", "A3", "D4", "Fs4", "A4", "Fs4"], [["D5", 1.5, 0.84], ["Cs5", 0.5, 0.78], ["A4", 1.0, 0.76]]],
      [["E3", "B3", "G4"], ["E3", "B3", "E4", "G4", "B4", "G4"], [["B4", 1.5, 0.8], ["E5", 1.5, 0.84]]],
      [["A2", "E3", "Cs4"], ["A2", "E3", "A3", "Cs4", "E4", "A4"], [["Cs5", 2.0, 0.8], ["A4", 1.0, 0.74]]],
      // B Section (Shimmering Sakura Drift)
      [["G2", "D3", "B3"], ["G2", "D3", "B3", "D4", "G4", "B4"], [["G5", 1.5, 0.88], ["Fs5", 0.5, 0.84], ["E5", 1.0, 0.82]]],
      [["A2", "E3", "Cs4"], ["A2", "E3", "Cs4", "E4", "A4", "Cs5"], [["Fs5", 1.0, 0.86], ["E5", 1.0, 0.82], ["Cs5", 1.0, 0.8]]],
      [["B2", "Fs3", "D4"], ["B2", "Fs3", "D4", "Fs4", "B4", "D5"], [["D5", 1.5, 0.84], ["E5", 0.5, 0.82], ["Fs5", 1.0, 0.86]]],
      [["Fs2", "Cs3", "A3"], ["Fs2", "Cs3", "A3", "Cs4", "Fs4", "A4"], [["Cs5", 2.0, 0.8], ["A4", 1.0, 0.76]]],
      [["G2", "D3", "B3"], ["G2", "D3", "G3", "B3", "D4", "G4"], [["B4", 1.0, 0.8], ["D5", 1.0, 0.84], ["G5", 1.0, 0.88]]],
      [["D3", "A3", "Fs4"], ["D3", "A3", "Fs4", "A4", "D5", "Fs5"], [["A5", 1.5, 0.9], ["Fs5", 0.5, 0.84], ["D5", 1.0, 0.82]]],
      [["E3", "B3", "G4"], ["E3", "B3", "G4", "B4", "E5", "B4"], [["E5", 1.5, 0.84], ["D5", 0.5, 0.8], ["B4", 1.0, 0.78]]],
      [["A2", "E3", "Cs4"], ["A2", "E3", "A3", "Cs4", "E4", "A4"], [["Cs5", 1.5, 0.8], ["E5", 1.5, 0.84]]],
      // A' Return
      [["D3", "A3", "Fs4"], ["D3", "A3", "D4", "Fs4", "A4", "D5"], [["Fs5", 1.5, 0.88], ["E5", 0.5, 0.82], ["D5", 1.0, 0.8]]],
      [["A2", "E3", "Cs4"], ["A2", "E3", "Cs4", "E4", "A4", "Cs5"], [["E5", 1.5, 0.84], ["Cs5", 0.5, 0.8], ["A4", 1.0, 0.76]]],
      [["G2", "D3", "B3"], ["G2", "D3", "B3", "D4", "G4", "B4"], [["B4", 1.5, 0.8], ["A4", 1.5, 0.76]]],
      [["D3", "A3", "Fs4"], ["D3", "A3", "D4", "Fs4", "A4", "D5"], [["D5", 3.0, 0.84]]],
    ]),

    // r2: Moonlight Impressionist Piano Piece (~56s, 4/4)
    r2: buildTrack("月光印象派钢琴小品", 0.49, [
      [["Cs3", "Ab3", "E4"], ["Cs3", "Ab3", "Cs4", "E4", "Ab4", "E4", "Cs4", "Ab3"], [["Ab4", 2.0, 0.76], ["B4", 1.0, 0.78], ["Cs5", 1.0, 0.82]]],
      [["A2", "E3", "Cs4"], ["A2", "E3", "A3", "Cs4", "E4", "Cs4", "A3", "E3"], [["E5", 2.0, 0.84], ["Eb5", 1.0, 0.78], ["Cs5", 1.0, 0.76]]],
      [["E2", "B2", "Ab3"], ["E2", "B2", "E3", "Ab3", "B3", "Ab3", "E3", "B2"], [["B4", 2.5, 0.78], ["Ab4", 1.5, 0.74]]],
      [["B2", "Fs3", "Eb4"], ["B2", "Fs3", "B3", "Eb4", "Fs4", "Eb4", "B3", "Fs3"], [["Fs4", 2.0, 0.74], ["Ab4", 1.0, 0.76], ["B4", 1.0, 0.78]]],
      [["Cs3", "Ab3", "E4"], ["Cs3", "Ab3", "Cs4", "E4", "Ab4", "Cs5", "Ab4", "E4"], [["Eb5", 1.5, 0.82], ["E5", 0.5, 0.84], ["Fs5", 1.0, 0.86], ["Eb5", 1.0, 0.82]]],
      [["A2", "E3", "Cs4"], ["A2", "E3", "Cs4", "E4", "A4", "Cs5", "A4", "E4"], [["Cs5", 1.5, 0.8], ["B4", 0.5, 0.76], ["A4", 1.0, 0.76], ["Ab4", 1.0, 0.74]]],
      [["Fs2", "Cs3", "A3"], ["Fs2", "Cs3", "Fs3", "A3", "Cs4", "Fs4", "Cs4", "A3"], [["A4", 1.5, 0.76], ["B4", 0.5, 0.78], ["Cs5", 1.0, 0.8], ["Eb5", 1.0, 0.82]]],
      [["Ab2", "Eb3", "C4"], ["Ab2", "Eb3", "Ab3", "C4", "Eb4", "Ab4", "Eb4", "C4"], [["Eb5", 3.0, 0.82], ["Ab4", 1.0, 0.72]]],
      // B Section (Clair de Lune shimmering cascade)
      [["E2", "B2", "Ab3"], ["E2", "B2", "Ab3", "B3", "E4", "Ab4", "B4", "E5"], [["Ab5", 1.5, 0.88], ["Fs5", 0.5, 0.84], ["E5", 1.0, 0.82], ["Eb5", 1.0, 0.8]]],
      [["B2", "Fs3", "Eb4"], ["B2", "Fs3", "Eb4", "Fs4", "B4", "Eb5", "B4", "Fs4"], [["Fs5", 1.5, 0.86], ["Eb5", 0.5, 0.82], ["Cs5", 1.0, 0.8], ["B4", 1.0, 0.78]]],
      [["Cs3", "Ab3", "E4"], ["Cs3", "Ab3", "E4", "Ab4", "Cs5", "E5", "Cs5", "Ab4"], [["E5", 1.5, 0.84], ["Eb5", 0.5, 0.8], ["Cs5", 1.0, 0.78], ["B4", 1.0, 0.76]]],
      [["A2", "E3", "Cs4"], ["A2", "E3", "Cs4", "E4", "A4", "Cs5", "A4", "E4"], [["Cs5", 2.0, 0.82], ["Ab4", 2.0, 0.76]]],
      [["Fs2", "Cs3", "A3"], ["Fs2", "Cs3", "A3", "Cs4", "Fs4", "A4", "Cs5", "A4"], [["A4", 1.0, 0.78], ["B4", 1.0, 0.8], ["Cs5", 1.0, 0.84], ["E5", 1.0, 0.86]]],
      [["B2", "Fs3", "Eb4"], ["B2", "Fs3", "Eb4", "Fs4", "B4", "Eb5", "Fs5", "Eb5"], [["Eb5", 2.0, 0.84], ["B4", 1.0, 0.78], ["Ab4", 1.0, 0.74]]],
      [["Cs3", "Ab3", "E4"], ["Cs3", "Ab3", "Cs4", "E4", "Ab4", "Cs5", "E5", "Ab5"], [["Cs5", 4.0, 0.84]]],
    ]),

    // l1: Celestial Galaxy Symphonic Overture (~60s, 4/4)
    l1: buildTrack("星穹银河璀璨协奏曲", 0.46, [
      // Overture Opening
      [["F2", "C3", "A3"], ["F2", "C3", "F3", "A3", "C4", "F4", "A4", "C5"], [["C5", 1.5, 0.82], ["F5", 0.5, 0.84], ["A5", 1.5, 0.9], ["G5", 0.5, 0.84]]],
      [["C3", "G3", "E4"], ["C3", "G3", "C4", "E4", "G4", "C5", "E5", "C5"], [["G5", 2.0, 0.88], ["E5", 1.0, 0.82], ["C5", 1.0, 0.78]]],
      [["Bb2", "F3", "D4"], ["Bb2", "F3", "Bb3", "D4", "F4", "Bb4", "D5", "Bb4"], [["D5", 1.5, 0.84], ["F5", 0.5, 0.86], ["Bb5", 1.5, 0.92], ["A5", 0.5, 0.86]]],
      [["C3", "G3", "Bb3"], ["C3", "G3", "Bb3", "E4", "G4", "C5", "G4", "E4"], [["G5", 3.0, 0.88], ["C5", 1.0, 0.78]]],
      // A: Starlight Theme
      [["D3", "A3", "F4"], ["D3", "A3", "D4", "F4", "A4", "D5", "A4", "F4"], [["A5", 1.0, 0.88], ["G5", 0.5, 0.84], ["F5", 0.5, 0.82], ["E5", 1.0, 0.82], ["D5", 1.0, 0.8]]],
      [["Bb2", "F3", "D4"], ["Bb2", "F3", "Bb3", "D4", "F4", "Bb4", "F4", "D4"], [["F5", 1.0, 0.86], ["E5", 0.5, 0.82], ["D5", 0.5, 0.8], ["C5", 1.0, 0.8], ["Bb4", 1.0, 0.76]]],
      [["G2", "D3", "Bb3"], ["G2", "D3", "G3", "Bb3", "D4", "G4", "D4", "Bb3"], [["D5", 1.0, 0.82], ["E5", 0.5, 0.82], ["F5", 0.5, 0.84], ["G5", 1.0, 0.88], ["A5", 1.0, 0.9]]],
      [["C3", "G3", "E4"], ["C3", "G3", "C4", "E4", "G4", "C5", "E5", "G5"], [["G5", 2.5, 0.88], ["C5", 0.5, 0.78], ["D5", 0.5, 0.8], ["E5", 0.5, 0.82]]],
      // B: Galactic Climax
      [["F2", "C3", "A3"], ["F2", "C3", "A3", "C4", "F4", "A4", "C5", "F5"], [["F5", 1.0, 0.9], ["G5", 0.5, 0.88], ["A5", 0.5, 0.9], ["C6", 1.5, 0.96], ["A5", 0.5, 0.88]]],
      [["Eb3", "Bb3", "G4"], ["Eb3", "Bb3", "Eb4", "G4", "Bb4", "Eb5", "Bb4", "G4"], [["Bb5", 1.0, 0.92], ["A5", 0.5, 0.88], ["G5", 0.5, 0.86], ["F5", 1.0, 0.86], ["Eb5", 1.0, 0.84]]],
      [["Bb2", "F3", "D4"], ["Bb2", "F3", "D4", "F4", "Bb4", "D5", "F5", "D5"], [["D5", 1.0, 0.86], ["F5", 0.5, 0.86], ["Bb5", 0.5, 0.9], ["D6", 1.5, 0.96], ["C6", 0.5, 0.9]]],
      [["C3", "G3", "E4"], ["C3", "G3", "C4", "E4", "G4", "C5", "E5", "G5"], [["C6", 2.0, 0.94], ["G5", 1.0, 0.86], ["E5", 1.0, 0.82]]],
      // A' Celestial Finale
      [["D3", "A3", "F4"], ["D3", "A3", "F4", "A4", "D5", "F5", "A5", "F5"], [["A5", 1.0, 0.9], ["F5", 1.0, 0.86], ["D5", 1.0, 0.84], ["A4", 1.0, 0.8]]],
      [["Bb2", "F3", "D4"], ["Bb2", "F3", "D4", "F4", "Bb4", "D5", "F5", "D5"], [["Bb5", 1.0, 0.9], ["A5", 0.5, 0.86], ["G5", 0.5, 0.84], ["F5", 1.0, 0.86], ["D5", 1.0, 0.82]]],
      [["G2", "D3", "Bb3"], ["G2", "D3", "Bb3", "D4", "G4", "Bb4", "D5", "G5"], [["G5", 1.5, 0.88], ["A5", 0.5, 0.88], ["Bb5", 1.0, 0.9], ["C6", 1.0, 0.94]]],
      [["C3", "G3", "E4"], ["C3", "G3", "E4", "G4", "C5", "E5", "G5", "C6"], [["A5", 2.0, 0.9], ["G5", 2.0, 0.86]]],
      // Grand Ending
      [["F2", "C3", "A3"], ["F2", "C3", "F3", "A3", "C4", "F4", "A4", "C5"], [["F5", 2.0, 0.88], ["C5", 1.0, 0.82], ["A4", 1.0, 0.78]]],
      [["F2", "C3", "A3"], ["F2", "C3", "A3", "C4", "F4", "A4", "C5", "F5"], [["F5", 4.0, 0.86]]],
    ]),
  };

  // ====== 7 Packaging Colors (Purely Cosmetic, No Rarity Hint) ======
  const BOX_COLORS = [
    { id: "pink", name: "樱花粉", body: "#ff75a0", lid: "#ff92b5", ribbon: "#ffe3ee", tail: "#ffd1e3" },
    { id: "purple", name: "星夜紫", body: "#8c61d8", lid: "#a47ee8", ribbon: "#f1e6ff", tail: "#e2ccff" },
    { id: "gold", name: "香槟金", body: "#e6ad45", lid: "#f5c76b", ribbon: "#fff7dc", tail: "#ffedb8" },
    { id: "mint", name: "薄荷青", body: "#3eb8a0", lid: "#5fd3bc", ribbon: "#e4fff9", tail: "#c9f9ef" },
    { id: "blue", name: "宝石蓝", body: "#4b83e6", lid: "#6ca0f8", ribbon: "#e5f0ff", tail: "#cde1ff" },
    { id: "coral", name: "珊瑚橘", body: "#ff7e67", lid: "#ff9c8a", ribbon: "#fff0ec", tail: "#ffd6cc" },
    { id: "emerald", name: "翡翠绿", body: "#46a678", lid: "#62c494", ribbon: "#e8fff3", tail: "#c7f5dd" },
  ];

  const RARITY_META = {
    common: { label: "普通款", badgeClass: "rarity-common", icon: "🍰" },
    rare: { label: "稀有款", badgeClass: "rarity-rare", icon: "✨" },
    legendary: { label: "传说款", badgeClass: "rarity-legendary", icon: "👑" },
  };

  // ====== Dynamic Animated Background Themes Per Cake ======
  const BG_THEMES = {
    blindbox: { bgDeep: "#0b0c1e", bgMid: "#1a153a", bgGlow: "#321d54", mode: "stars" },
    c1: { bgDeep: "#140b18", bgMid: "#29142c", bgGlow: "#4f2144", mode: "bokeh", colors: ["#ffb3ca", "#ffd166", "#f9c5a2"] },
    c2: { bgDeep: "#180a16", bgMid: "#361229", bgGlow: "#611b40", mode: "petals", colors: ["#ff7597", "#ff9ebb", "#ffe3ec"] },
    c3: { bgDeep: "#120c08", bgMid: "#281810", bgGlow: "#4d2b18", mode: "embers", colors: ["#ffd166", "#e09f3e", "#d4a373"] },
    c4: { bgDeep: "#08140f", bgMid: "#122b21", bgGlow: "#1f4d3a", mode: "matcha", colors: ["#95d5b2", "#d9ed92", "#74c69d"] },
    r1: { bgDeep: "#160a22", bgMid: "#331444", bgGlow: "#631e64", mode: "sakura_aurora", colors: ["#ff9ebb", "#ffd6e8", "#bde0fe"] },
    r2: { bgDeep: "#071411", bgMid: "#0f2d26", bgGlow: "#194d3f", mode: "emerald_palace", colors: ["#ffd166", "#80ed99", "#ffe8a3"] },
    l1: { bgDeep: "#09061b", bgMid: "#200f4a", bgGlow: "#4a1c7a", mode: "celestial_galaxy", colors: ["#ffd166", "#c77dff", "#ff8fb1", "#72efdd"] },
  };

  // ====== 7 Unique Cake Models (1 Legendary : 2 Rare : 4 Common) ======
  const CAKE_MODELS = [
    {
      id: "c1", serial: 1, rarity: "common", name: "招牌双拼惊喜",
      colorName: "草莓可可", primaryColor: "#ff8fb1", emblem: "🍓",
      desc: "上层鲜草莓奶油、下层黑巧流心冻，经典双拼口味。",
      blessing: "愿 skc 的每一天都像双拼蛋糕一样，一口甜在心头，一口惊喜满分！",
      topExterior: { bodyLight: "#ffb3ca", bodyDark: "#e86490", topColor: "#fff8ef", dripColor: "#fff5e6", pipingColor: "#fff8f0", accentColor: "#ff4d79", garnish: "berry" },
      bottomExterior: { bodyLight: "#f9c5a2", bodyDark: "#e07a5f", topColor: "#6e382b", dripColor: "#57291e", pipingColor: "#fff6ea", accentColor: "#ffd166", plaqueBg: "#fff8e8", plaqueText: "#6f253c" },
      topLayers: [
        { name: "白巧香草镜面", tag: "顶层", color: "#fff8ef", ratio: 0.14 },
        { name: "香草戚风胚", tag: "松软", color: "#f9d59b", ratio: 0.24 },
        { name: "鲜草莓果茸", tag: "果粒", color: "#e63956", ratio: 0.18, texture: "seeds" },
        { name: "马斯卡彭奶油", tag: "丝滑", color: "#fff4e0", ratio: 0.20 },
        { name: "香草戚风胚", tag: "打底", color: "#f4c886", ratio: 0.24 },
      ],
      bottomLayers: [
        { name: "黑巧甘纳许", tag: "醇厚", color: "#4e261c", ratio: 0.14 },
        { name: "法芙娜可可胚", tag: "微苦", color: "#6f3a2a", ratio: 0.22 },
        { name: "芒果百香流心", tag: "爆浆", color: "#ffb703", ratio: 0.18, texture: "molten" },
        { name: "焦糖榛果脆脆", tag: "酥脆", color: "#c98441", ratio: 0.20, texture: "crunch" },
        { name: "法芙娜可可胚", tag: "打底", color: "#5e2f21", ratio: 0.26 },
      ],
    },
    {
      id: "c2", serial: 2, rarity: "common", name: "法式莓果玫瑰",
      colorName: "玫瑰绯粉", primaryColor: "#fb6f92", emblem: "🌹",
      desc: "玫瑰荔枝慕斯邂逅覆盆子果酱，浪漫花果香扑面而来。",
      blessing: "愿 skc 永远被鲜花与温柔偏爱，眼中有星光，心中有玫瑰！",
      topExterior: { bodyLight: "#ffc8dd", bodyDark: "#f27aa8", topColor: "#fff4f7", dripColor: "#ff9ebb", pipingColor: "#fff4f7", accentColor: "#d90429", garnish: "berry" },
      bottomExterior: { bodyLight: "#ffb3c6", bodyDark: "#e05780", topColor: "#ffe5ec", dripColor: "#fb6f92", pipingColor: "#fff4f7", accentColor: "#ffccd5", plaqueBg: "#fff5f8", plaqueText: "#800f2f" },
      topLayers: [
        { name: "玫瑰白巧淋面", tag: "花香", color: "#ffe3ec", ratio: 0.15 },
        { name: "原味海绵胚", tag: "绵密", color: "#fae0ad", ratio: 0.22 },
        { name: "覆盆子果酱", tag: "酸甜", color: "#c9184a", ratio: 0.21, texture: "seeds" },
        { name: "荔枝玫瑰奶油", tag: "清甜", color: "#fff0f3", ratio: 0.20 },
        { name: "原味海绵胚", tag: "打底", color: "#f6d294", ratio: 0.22 },
      ],
      bottomLayers: [
        { name: "草莓镜面酱", tag: "果香", color: "#fb6f92", ratio: 0.14 },
        { name: "红丝绒蛋糕胚", tag: "丝绒", color: "#a4133c", ratio: 0.23 },
        { name: "草莓果肉冻", tag: "鲜果", color: "#ff4d6d", ratio: 0.20, texture: "seeds" },
        { name: "轻乳酪慕斯", tag: "绵滑", color: "#fff6e9", ratio: 0.21 },
        { name: "红丝绒蛋糕胚", tag: "打底", color: "#800f2f", ratio: 0.22 },
      ],
    },
    {
      id: "c3", serial: 3, rarity: "common", name: "熔岩榛果生巧",
      colorName: "浓醇琥珀棕", primaryColor: "#8d5542", emblem: "🍫",
      desc: "三重黑巧暴击，切开可见温润流心与香脆巴旦木颗粒。",
      blessing: "愿 skc 的日子浓醇滚烫，烦恼统统像黑巧一样入口即化！",
      topExterior: { bodyLight: "#8d5542", bodyDark: "#4a251a", topColor: "#3a1b12", dripColor: "#26100a", pipingColor: "#e6ccb2", accentColor: "#ffd166", garnish: "choco" },
      bottomExterior: { bodyLight: "#6f3f30", bodyDark: "#381b12", topColor: "#2b120b", dripColor: "#1d0b06", pipingColor: "#ddb892", accentColor: "#ffd166", plaqueBg: "#fdf3e1", plaqueText: "#3d1c12" },
      topLayers: [
        { name: "法式黑巧镜面", tag: "亮泽", color: "#2b120b", ratio: 0.15 },
        { name: "咖啡海绵胚", tag: "醇香", color: "#7f4f24", ratio: 0.23 },
        { name: "提拉米苏奶油", tag: "绵软", color: "#f5ebe0", ratio: 0.22 },
        { name: "海盐焦糖酱", tag: "微咸", color: "#bc6c25", ratio: 0.17, texture: "molten" },
        { name: "咖啡海绵胚", tag: "打底", color: "#6c3f1d", ratio: 0.23 },
      ],
      bottomLayers: [
        { name: "生巧厚切层", tag: "丝滑", color: "#3d1c12", ratio: 0.16 },
        { name: "黑巧布朗尼胚", tag: "扎实", color: "#582f0e", ratio: 0.22 },
        { name: "爆浆熔岩黑巧", tag: "流心", color: "#220c06", ratio: 0.20, texture: "molten" },
        { name: "榛果巴旦木碎", tag: "坚果脆", color: "#d4a373", ratio: 0.18, texture: "crunch" },
        { name: "黑巧布朗尼胚", tag: "打底", color: "#4a2414", ratio: 0.24 },
      ],
    },
    {
      id: "c4", serial: 4, rarity: "common", name: "宇治抹茶麻薯",
      colorName: "翡翠茶绿", primaryColor: "#52b788", emblem: "🍵",
      desc: "回甘抹茶搭配软糯白玉麻薯与蜜渍红豆，清新雅致。",
      blessing: "愿 skc 岁岁清欢常伴，如一盏回甘的清茶，惬意又从容！",
      topExterior: { bodyLight: "#b5e48c", bodyDark: "#52b788", topColor: "#f3fae8", dripColor: "#74c69d", pipingColor: "#f8f9fa", accentColor: "#ffcad4", garnish: "matcha" },
      bottomExterior: { bodyLight: "#95d5b2", bodyDark: "#40916c", topColor: "#2d6a4f", dripColor: "#1b4332", pipingColor: "#f3fae8", accentColor: "#ffd166", plaqueBg: "#f6fff0", plaqueText: "#1b4332" },
      topLayers: [
        { name: "宇治抹茶淋面", tag: "回甘", color: "#74c69d", ratio: 0.15 },
        { name: "抹茶戚风胚", tag: "清香", color: "#95d5b2", ratio: 0.22 },
        { name: "白玉麻薯夹层", tag: "软糯", color: "#fffdf9", ratio: 0.21 },
        { name: "玄米茶香奶油", tag: "温润", color: "#e9edc9", ratio: 0.19 },
        { name: "抹茶戚风胚", tag: "打底", color: "#74c69d", ratio: 0.23 },
      ],
      bottomLayers: [
        { name: "浓抹茶甘纳许", tag: "茶韵", color: "#2d6a4f", ratio: 0.14 },
        { name: "焙茶海绵胚", tag: "焙香", color: "#a48660", ratio: 0.22 },
        { name: "蜜渍红豆沙", tag: "绵沙", color: "#7f2b38", ratio: 0.22, texture: "crunch" },
        { name: "青柠柚子冻", tag: "解腻", color: "#d9ed92", ratio: 0.18, texture: "molten" },
        { name: "焙茶海绵胚", tag: "打底", color: "#8c6f4b", ratio: 0.24 },
      ],
    },
    {
      id: "r1", serial: 5, rarity: "rare", name: "樱花荔枝气泡",
      colorName: "流光樱粉金", primaryColor: "#ff85b3", emblem: "🌸",
      desc: "【稀有款】6层樱花冻与荔枝气泡慕斯交织，镶嵌粉钻胸针与悬浮樱花晶石！",
      blessing: "【稀有祝福】愿 skc 如春日繁樱般绚烂，每一步都踩在浪漫与幸运的节拍上！",
      charmIcon: "🌸",
      charmHint: "✨ 稀有互动：点击悬浮樱花晶石或蛋糕上的粉钻胸针，触发樱花星光！",
      topExterior: { bodyLight: "#ffd6e8", bodyDark: "#f26ca7", topColor: "#fff7fa", dripColor: "#ff9ec7", pipingColor: "#fff8fb", accentColor: "#ff477e", garnish: "berry" },
      bottomExterior: { bodyLight: "#ffc2dd", bodyDark: "#de5290", topColor: "#ffe8f2", dripColor: "#ff70ab", pipingColor: "#fff7fa", accentColor: "#ffd166", plaqueBg: "#fff6fa", plaqueText: "#8f194b" },
      topLayers: [
        { name: "樱花盐渍镜面", tag: "晶莹", color: "#ffd6e8", ratio: 0.12 },
        { name: "樱花杏仁海绵", tag: "松软", color: "#f9dcb2", ratio: 0.18 },
        { name: "荔枝气泡慕斯", tag: "轻盈", color: "#fff8fc", ratio: 0.18 },
        { name: "粉红西柚果冻", tag: "果粒", color: "#ff5c8a", ratio: 0.17, texture: "seeds" },
        { name: "玫瑰白巧脆珠", tag: "酥脆", color: "#ffccd5", ratio: 0.15, texture: "crunch" },
        { name: "樱花杏仁海绵", tag: "打底", color: "#f2cf9e", ratio: 0.20 },
      ],
      bottomLayers: [
        { name: "金箔草莓甘纳许", tag: "奢华", color: "#ff75a0", ratio: 0.12 },
        { name: "红丝绒海绵胚", tag: "丝绒", color: "#b51748", ratio: 0.18 },
        { name: "白桃荔枝爆浆心", tag: "流心", color: "#ff4d6d", ratio: 0.17, texture: "molten" },
        { name: "马斯卡彭樱花乳", tag: "香醇", color: "#fff2f6", ratio: 0.18 },
        { name: "跳跳糖白巧脆", tag: "气泡", color: "#ffe5ec", ratio: 0.15, texture: "crunch" },
        { name: "红丝绒海绵胚", tag: "打底", color: "#911239", ratio: 0.20 },
      ],
    },
    {
      id: "r2", serial: 6, rarity: "rare", name: "黑松露开心果",
      colorName: "翡翠鎏金绿", primaryColor: "#70a288", emblem: "💚",
      desc: "【稀有款】6层西西里开心果酱与黑松露巧克力碰撞，点缀祖母绿珠宝胸针与金箔。",
      blessing: "【稀有祝福】愿 skc 新的一岁贵气满满、灵感不断，生活精致又高光！",
      charmIcon: "💎",
      charmHint: "✨ 稀有互动：点击悬浮翡翠宝石或蛋糕金箔胸针，可触发金色星光礼赞！",
      topExterior: { bodyLight: "#b7e4c7", bodyDark: "#4e8c6f", topColor: "#f7fff9", dripColor: "#2b1d18", pipingColor: "#f4f9f4", accentColor: "#ffd166", garnish: "choco" },
      bottomExterior: { bodyLight: "#95d5b2", bodyDark: "#3a7358", topColor: "#331e18", dripColor: "#1f100c", pipingColor: "#e9f5ec", accentColor: "#ffd166", plaqueBg: "#f4fff7", plaqueText: "#1e4733" },
      topLayers: [
        { name: "金箔开心果镜面", tag: "浓香", color: "#74c69d", ratio: 0.12 },
        { name: "开心果杏仁胚", tag: "坚果", color: "#b5e48c", ratio: 0.18 },
        { name: "黑松露生巧酱", tag: "醇厚", color: "#2e1914", ratio: 0.17, texture: "molten" },
        { name: "轻盈香草奶油", tag: "平衡", color: "#fffcf2", ratio: 0.18 },
        { name: "烤开心果碎脆", tag: "酥脆", color: "#52b788", ratio: 0.15, texture: "crunch" },
        { name: "开心果杏仁胚", tag: "打底", color: "#99d98c", ratio: 0.20 },
      ],
      bottomLayers: [
        { name: "法式黑金甘纳许", tag: "丝滑", color: "#24110c", ratio: 0.12 },
        { name: "可可达克瓦兹", tag: "松润", color: "#6c3f28", ratio: 0.18 },
        { name: "西西里开心果心", tag: "爆浆", color: "#80ed99", ratio: 0.18, texture: "molten" },
        { name: "榛果法式薄脆", tag: "咔嚓", color: "#d4a373", ratio: 0.16, texture: "crunch" },
        { name: "盐之花焦糖乳", tag: "咸甜", color: "#f3e5d0", ratio: 0.16 },
        { name: "可可达克瓦兹", tag: "打底", color: "#522d1c", ratio: 0.20 },
      ],
    },
    {
      id: "l1", serial: 7, rarity: "legendary", name: "星穹银河·紫金皇冠",
      colorName: "星空紫金", primaryColor: "#ffd166", emblem: "👑",
      desc: "【传说款】7层奢华星辰夹心，缀有24K金珠垂边、钻石红蓝宝石徽章、立体皇冠与5颗星愿晶石！",
      blessing: "【传说终极礼赞】skc，生日快乐！愿整片星河为你点亮，未来璀璨无限、万事胜意！",
      charmIcon: "🌟",
      charmHint: "👑 传说特权：点击蛋糕上珠宝徽章、3D皇冠、5颗星愿晶石或「🌠 召唤星辰烟花」！",
      topExterior: { bodyLight: "#d8a8ff", bodyDark: "#6930c3", topColor: "#fff8e8", dripColor: "#ffd166", pipingColor: "#fff5d6", accentColor: "#ffd166", garnish: "choco" },
      bottomExterior: { bodyLight: "#b484f2", bodyDark: "#4c1d95", topColor: "#240046", dripColor: "#ffd166", pipingColor: "#ffe8a3", accentColor: "#ff8fb1", plaqueBg: "#240f3b", plaqueText: "#ffd166" },
      topLayers: [
        { name: "24K金箔星空镜面", tag: "传说", color: "#ffd166", ratio: 0.11 },
        { name: "紫薯丝绒戚风", tag: "绵软", color: "#c77dff", ratio: 0.15 },
        { name: "香槟玫瑰果冻", tag: "晶莹", color: "#ff758f", ratio: 0.15, texture: "seeds" },
        { name: "马斯卡彭云顶霜", tag: "丝滑", color: "#fffaf0", ratio: 0.15 },
        { name: "金色榛果脆珠", tag: "星脆", color: "#e09f3e", ratio: 0.14, texture: "crunch" },
        { name: "蓝莓星空流心", tag: "秘境", color: "#5a189a", ratio: 0.14, texture: "molten" },
        { name: "紫薯丝绒戚风", tag: "打底", color: "#9d4edd", ratio: 0.16 },
      ],
      bottomLayers: [
        { name: "皇室黑金甘纳许", tag: "奢醇", color: "#240046", ratio: 0.11 },
        { name: "法芙娜可可金胚", tag: "浓郁", color: "#5e2f21", ratio: 0.15 },
        { name: "金桔百香果流心", tag: "璀璨", color: "#ffb703", ratio: 0.15, texture: "molten" },
        { name: "开心果帕林内脆", tag: "酥脆", color: "#80ed99", ratio: 0.14, texture: "crunch" },
        { name: "大溪地香草慕斯", tag: "云端", color: "#fff8e7", ratio: 0.15 },
        { name: "覆盆子宝石果粒", tag: "鲜果", color: "#e63956", ratio: 0.14, texture: "seeds" },
        { name: "法芙娜可可金胚", tag: "打底", color: "#431f16", ratio: 0.16 },
      ],
    },
  ];

  const GUIDE_STEPS = [
    {
      icon: "🎁",
      title: "1. 挑一个礼盒，用同色剪刀剪开",
      body: `
        <ul>
          <li>桌面陈列着 7 个不同配色的精美礼盒，点击任意未拆礼盒即可选中它</li>
          <li>再用下方<strong>相同颜色的剪刀</strong>剪断蝴蝶结，拆开过的礼盒会保持打开状态哦！</li>
        </ul>
      `,
    },
    {
      icon: "🍰",
      title: "2. 旋转欣赏 & 切开听专属音乐",
      body: `
        <ul>
          <li><strong>未切开时自动旋转</strong>：你可以先欣赏蛋糕四周的装饰与珠宝，点蜡烛或对着麦克风吹灭许愿</li>
          <li><strong>切开换专属旋律</strong>：直接点击蛋糕就能切出一块到右侧甜品盘，音乐会立刻切为<strong>这款蛋糕的专属长乐曲</strong>；主蛋糕也会随着切吃<strong>逐块减少（共 6 块）</strong>！</li>
        </ul>
      `,
    },
    {
      icon: "📖",
      title: "3. 解锁全套问号图鉴 & 随时重看祝福",
      body: `
        <ul>
          <li>点击蛋糕切面里的每一层馅料、右侧甜品盘切块、铭牌与高阶宝石都能触发互动惊喜</li>
          <li>左上角 <strong>「📖 图鉴」</strong> 会记录你解锁的每一款蛋糕；右上角 <strong>「💌 祝福卡」</strong> 随时可以重读 yddxh 写给你的信。祝 skc 生日快乐！</li>
        </ul>
      `,
    },
  ];

  const FORTUNES = [
    "✨ 好运暴富果冻：愿 skc 新的一岁钱包鼓鼓、惊喜连连！",
    "💖 幸福满溢草莓心：愿 skc 每天都有小确幸，被温柔与爱意环绕！",
    "🌟 闪耀星光脆脆珠：愿 skc 的每一个愿望都能如期开花结果！",
    "🍀 顺遂安康麻薯夹心：愿 skc 身体健康、烦恼清零、快乐翻倍！",
    "🚀 灵感满分流心酱：愿 skc 所行皆坦途，闪闪发光做自己！",
  ];

  const DEFAULT_WISH_TEXT = "愿 skc 岁岁常欢愉，万事皆胜意，天天开心！—— yddxh";

  // ====== DOM References ======
  const introOverlay = document.getElementById("intro-overlay");
  const startBtn = document.getElementById("start-btn");
  const openingCinematic = document.getElementById("opening-cinematic");

  const codexBtn = document.getElementById("codex-btn");
  const codexCountEl = document.getElementById("codex-count");
  const musicToggleBtn = document.getElementById("music-toggle-btn");
  const musicIcon = document.getElementById("music-icon");
  const musicLabel = document.getElementById("music-label");
  const toneToggleBtn = document.getElementById("tone-toggle-btn");
  const toneLabel = document.getElementById("tone-label");
  const guideBtn = document.getElementById("guide-btn");
  const cardBtn = document.getElementById("card-btn");

  const statusMessage = document.getElementById("status-message");
  const completeBanner = document.getElementById("complete-banner");
  const bannerResetBtn = document.getElementById("banner-reset-btn");

  const blindboxStage = document.getElementById("blindbox-stage");
  const roundPill = document.getElementById("round-pill");
  const giftboxShelf = document.getElementById("giftbox-shelf");
  const scissorTray = document.getElementById("scissor-tray");
  const scissorFeedback = document.getElementById("scissor-feedback");
  const blindboxRoundAction = document.getElementById("blindbox-round-action");

  const cakeStage = document.getElementById("cake-stage");
  const cakeRarityBadge = document.getElementById("cake-rarity-badge");
  const cakeModelName = document.getElementById("cake-model-name");
  const cakeSerialTag = document.getElementById("cake-serial-tag");
  const cakeSliceStatus = document.getElementById("cake-slice-status");
  const cakeSvg = document.getElementById("cake-svg");
  const cakeAuraGroup = document.getElementById("cake-aura-group");
  const cakeMainGroup = document.getElementById("cake-main-group");
  const cakeCandlesGroup = document.getElementById("cake-candles-group");
  const cakeCharmsGroup = document.getElementById("cake-charms-group");
  const cakeSliceGroup = document.getElementById("cake-slice-group");
  const sliceFork = document.getElementById("slice-fork");
  const sliceAssembly = document.getElementById("slice-assembly");
  const cakeKnife = document.getElementById("cake-knife");
  const cutHotspot = document.getElementById("cut-hotspot");
  const cakeBubbleLayer = document.getElementById("cake-bubble-layer");

  const panelTitle = document.getElementById("panel-title");
  const panelDesc = document.getElementById("panel-desc");
  const topFillingList = document.getElementById("top-filling-list");
  const bottomFillingList = document.getElementById("bottom-filling-list");
  const charmHintBox = document.getElementById("charm-hint-box");
  const fortuneBox = document.getElementById("fortune-box");
  const fortuneText = document.getElementById("fortune-text");

  const nextBoxBtn = document.getElementById("next-box-btn");
  const nextBoxLabel = document.getElementById("next-box-label");
  const cutBtn = document.getElementById("cut-btn");
  const cutBtnLabel = document.getElementById("cut-btn-label");
  const viewMinicardBtn = document.getElementById("view-minicard-btn");
  const blowBtn = document.getElementById("blow-btn");
  const micBtn = document.getElementById("mic-btn");
  const micLabel = document.getElementById("mic-label");
  const relightBtn = document.getElementById("relight-btn");
  const legendMeteorBtn = document.getElementById("legend-meteor-btn");
  const cakeResetBtn = document.getElementById("cake-reset-btn");

  const nowPlaying = document.getElementById("now-playing");
  const equalizer = document.getElementById("equalizer");
  const ambientGlow = document.getElementById("ambient-glow");
  const notesLayer = document.getElementById("notes-layer");

  const minicardModal = document.getElementById("minicard-modal");
  const minicardShell = document.getElementById("minicard-shell");
  const minicardRarity = document.getElementById("minicard-rarity");
  const minicardSerial = document.getElementById("minicard-serial");
  const minicardEmblem = document.getElementById("minicard-emblem");
  const minicardTitle = document.getElementById("minicard-title");
  const minicardSub = document.getElementById("minicard-sub");
  const minicardNotes = document.getElementById("minicard-notes");
  const minicardBlessing = document.getElementById("minicard-blessing");
  const closeMinicardBtn = document.getElementById("close-minicard-btn");
  const minicardToCakeBtn = document.getElementById("minicard-to-cake-btn");

  const codexModal = document.getElementById("codex-modal");
  const closeCodexBtn = document.getElementById("close-codex-btn");
  const codexResetBtn = document.getElementById("codex-reset-btn");
  const codexCompleteResetBtn = document.getElementById("codex-complete-reset-btn");
  const codexProgressText = document.getElementById("codex-progress-text");
  const codexProgressFill = document.getElementById("codex-progress-fill");
  const codexStats = document.getElementById("codex-stats");
  const codexCompleteMsg = document.getElementById("codex-complete-msg");
  const codexGrid = document.getElementById("codex-grid");

  const guideModal = document.getElementById("guide-modal");
  const closeGuideBtn = document.getElementById("close-guide-btn");
  const guideStepBadge = document.getElementById("guide-step-badge");
  const guideStepIcon = document.getElementById("guide-step-icon");
  const guideStepTitle = document.getElementById("guide-step-title");
  const guideStepBody = document.getElementById("guide-step-body");
  const guideDots = document.getElementById("guide-dots");
  const guideSkipBtn = document.getElementById("guide-skip-btn");
  const guidePrevBtn = document.getElementById("guide-prev-btn");
  const guideNextBtn = document.getElementById("guide-next-btn");

  const cardModal = document.getElementById("card-modal");
  const closeCardBtn = document.getElementById("close-card-btn");
  const cardAcceptBtn = document.getElementById("card-accept-btn");
  const customWishInput = document.getElementById("custom-wish-input");
  const saveWishBtn = document.getElementById("save-wish-btn");

  const bgCanvas = document.getElementById("bg-canvas");
  const fxCanvas = document.getElementById("fx-canvas");
  const bgCtx = bgCanvas.getContext("2d");
  const fxCtx = fxCanvas.getContext("2d");

  // ====== Persistent State ======
  const STORAGE_KEYS = {
    wish: "skc_birthday_wish_v1",
    progress: "skc_blindbox_progress_v3",
  };

  const state = {
    started: false,
    onboardingDone: false,
    onboardingPhase: null, // null | "opening" | "card" | "guide"
    forcedGuide: false,

    musicPlaying: false,
    toneMode: "musicbox",
    currentTrackKey: "birthday",
    measureIndex: 0,
    measureTimerId: null,
    scheduledNoteTimers: [],
    audioCtx: null,
    masterGain: null,
    reverbNode: null,
    activeVoices: new Set(),

    micActive: false,
    micStream: null,
    micRafId: null,
    savedWish: "",

    // 7-Box Blind Box & Collection
    openedBoxes: Array(7).fill(null),
    selectedBoxIndex: 0,
    isUnboxing: false,
    roundDrawnIds: [],
    unlockedIds: [],
    cutCakeIds: [],
    cakeSlicesMap: {}, // cakeId -> 0..6 (default 6)
    plateHasSlice: false,
    sliceBites: 0,

    currentCakeId: "c1",
    slicingAnim: false,
    sliceTimerId: null,
    pointerDownOnCake: false,
    cutCount: 0,
    candlesLit: [true, true, true, true, true],
    fireworkTimerId: null,
    pendingMiniCardTimer: null,
    cinematicTimers: [],
    guideStep: 0,

    // Turntable & Dynamic Background
    turntableAngle: 0,
    turntableRafId: null,
    lastTurntableTs: 0,
    lastTurntableRenderTs: 0,
    currentBgTheme: "blindbox",
  };

  const SVG_NS = "http://www.w3.org/2000/svg";

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.progress);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.onboardingDone === "boolean") {
          state.onboardingDone = parsed.onboardingDone;
        }
        if (Array.isArray(parsed.openedBoxes) && parsed.openedBoxes.length === 7) {
          state.openedBoxes = parsed.openedBoxes.map((id) => (CAKE_MODELS.some((m) => m.id === id) ? id : null));
        }
        if (Array.isArray(parsed.roundDrawnIds)) {
          state.roundDrawnIds = parsed.roundDrawnIds.filter((id) => CAKE_MODELS.some((m) => m.id === id));
        }
        if (Array.isArray(parsed.unlockedIds)) {
          state.unlockedIds = parsed.unlockedIds.filter((id) => CAKE_MODELS.some((m) => m.id === id));
        }
        if (Array.isArray(parsed.cutCakeIds)) {
          state.cutCakeIds = parsed.cutCakeIds.filter((id) => CAKE_MODELS.some((m) => m.id === id));
        }
        if (parsed.cakeSlicesMap && typeof parsed.cakeSlicesMap === "object") {
          CAKE_MODELS.forEach((m) => {
            const val = parsed.cakeSlicesMap[m.id];
            if (typeof val === "number" && val >= 0 && val <= 6) {
              state.cakeSlicesMap[m.id] = val;
            }
          });
        }
        if (parsed.currentCakeId && CAKE_MODELS.some((m) => m.id === parsed.currentCakeId)) {
          state.currentCakeId = parsed.currentCakeId;
        }
      }
    } catch (_) {}
    reconcileProgress();
    ensureValidSelectedBox();
  }

  function reconcileProgress() {
    const validId = (id) => CAKE_MODELS.some((m) => m.id === id);
    const dedupeValid = (arr) => [...new Set((Array.isArray(arr) ? arr : []).filter(validId))];

    state.roundDrawnIds = dedupeValid(state.roundDrawnIds);
    state.unlockedIds = dedupeValid(state.unlockedIds);
    state.cutCakeIds = dedupeValid(state.cutCakeIds);

    state.openedBoxes.forEach((id) => {
      if (id && validId(id)) {
        if (!state.unlockedIds.includes(id)) state.unlockedIds.push(id);
        if (!state.roundDrawnIds.includes(id)) state.roundDrawnIds.push(id);
      }
    });

    CAKE_MODELS.forEach((m) => {
      const left = state.cakeSlicesMap[m.id];
      if (typeof left === "number" && left < 6) {
        if (!state.unlockedIds.includes(m.id)) state.unlockedIds.push(m.id);
        if (!state.cutCakeIds.includes(m.id)) state.cutCakeIds.push(m.id);
      }
    });
  }

  function saveProgress() {
    try {
      localStorage.setItem(
        STORAGE_KEYS.progress,
        JSON.stringify({
          onboardingDone: state.onboardingDone,
          openedBoxes: state.openedBoxes,
          roundDrawnIds: state.roundDrawnIds,
          unlockedIds: state.unlockedIds,
          cutCakeIds: state.cutCakeIds,
          cakeSlicesMap: state.cakeSlicesMap,
          currentCakeId: state.currentCakeId,
        })
      );
    } catch (_) {}
  }

  function getCakeById(id) {
    return CAKE_MODELS.find((m) => m.id === id) || CAKE_MODELS[0];
  }

  function getCakeSlicesLeft(cakeId) {
    const val = state.cakeSlicesMap[cakeId];
    return typeof val === "number" ? val : 6;
  }

  function isRoundFullyCompleted() {
    return CAKE_MODELS.every((m) => state.unlockedIds.includes(m.id) && state.cutCakeIds.includes(m.id));
  }

  function getUncutUnlockedCakes() {
    return CAKE_MODELS.filter((m) => state.unlockedIds.includes(m.id) && !state.cutCakeIds.includes(m.id));
  }

  function ensureValidSelectedBox() {
    if (state.selectedBoxIndex >= 0 && state.selectedBoxIndex < 7 && state.openedBoxes[state.selectedBoxIndex] === null) {
      return;
    }
    const firstOpenable = state.openedBoxes.findIndex((x) => x === null);
    state.selectedBoxIndex = firstOpenable === -1 ? 0 : firstOpenable;
  }

  // ====== Blind Box Draw Logic (7 non-repeating per round, 7th = Legendary) ======
  function drawNextCakeFromRound() {
    const total = CAKE_MODELS.length;
    if (state.roundDrawnIds.length >= total) {
      state.roundDrawnIds = [];
    }

    const drawnSet = new Set(state.roundDrawnIds);
    const nonLegendaryPool = CAKE_MODELS.filter((m) => m.rarity !== "legendary" && !drawnSet.has(m.id));

    let picked;
    if (state.roundDrawnIds.length < total - 1 && nonLegendaryPool.length > 0) {
      const randIdx = Math.floor(Math.random() * nonLegendaryPool.length);
      picked = nonLegendaryPool[randIdx];
    } else {
      picked = CAKE_MODELS.find((m) => m.rarity === "legendary");
    }

    state.roundDrawnIds.push(picked.id);
    if (!state.unlockedIds.includes(picked.id)) {
      state.unlockedIds.push(picked.id);
    }
    state.currentCakeId = picked.id;
    state.cakeSlicesMap[picked.id] = 6;
    state.plateHasSlice = false;
    state.sliceBites = 0;
    state.candlesLit = [true, true, true, true, true];
    saveProgress();
    return picked;
  }

  // ====== Opening Cinematic -> Wish Card -> Forced Guide Sequence ======
  function openWishCard(onboardingMode = false) {
    if (onboardingMode) {
      state.onboardingPhase = "card";
      closeCardBtn.classList.add("hidden");
      cardAcceptBtn.textContent = "收下祝福，看看怎么玩 →";
    } else {
      closeCardBtn.classList.remove("hidden");
      cardAcceptBtn.textContent = "收起信件";
    }
    cardModal.classList.remove("hidden");
  }

  function handleCardAccept() {
    closeModal(cardModal);
    if (state.onboardingPhase === "card") {
      openGuideModal(0, true);
    }
  }

  function clearCinematicTimers() {
    while (state.cinematicTimers.length) {
      clearTimeout(state.cinematicTimers.pop());
    }
  }

  function playOpeningCinematic() {
    clearCinematicTimers();
    state.onboardingPhase = "opening";
    openingCinematic.classList.remove("hidden", "fade-out");
    openingCinematic.querySelectorAll(".cine-curtain, .cine-ring, .cine-crest").forEach((el) => {
      el.style.animation = "none";
      void el.offsetWidth;
      el.style.animation = "";
    });

    // Launch gentle celebratory starlight sparks during curtain reveal
    spawnFireworkBurst(fxCanvas.width * 0.3, fxCanvas.height * 0.32, 34);
    state.cinematicTimers.push(
      window.setTimeout(() => spawnFireworkBurst(fxCanvas.width * 0.7, fxCanvas.height * 0.32, 34), 380),
      window.setTimeout(() => spawnConfettiCannon(46, "rich", "center"), 850),
      window.setTimeout(() => {
        openingCinematic.classList.add("fade-out");
        state.cinematicTimers.push(
          window.setTimeout(() => {
            openingCinematic.classList.add("hidden");
            openWishCard(true);
          }, 520)
        );
      }, 2600)
    );
  }

  // ====== SVG Helper ======
  function svgEl(tag, attrs = {}, children = []) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    for (const child of children) {
      if (typeof child === "string") el.appendChild(document.createTextNode(child));
      else if (child) el.appendChild(child);
    }
    return el;
  }

  function ptOnEllipse(cx, cy, rx, ry, deg) {
    const rad = (deg * Math.PI) / 180;
    return { x: cx + rx * Math.cos(rad), y: cy + ry * Math.sin(rad) };
  }

  function normDeg(d) {
    return ((d % 360) + 360) % 360;
  }

  function shadeHex(hex, amount) {
    const clean = hex.replace("#", "");
    if (clean.length !== 6) return hex;
    const num = parseInt(clean, 16);
    const clamp = (v) => Math.max(0, Math.min(255, v));
    const r = clamp(((num >> 16) & 255) + amount);
    const g = clamp(((num >> 8) & 255) + amount);
    const b = clamp((num & 255) + amount);
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
  }

  // ====== 7-Box Shelf & Pure-Graphic Colored Scissors ======
  function buildGiftBoxSvg(colorObj, isOpened, openedCake) {
    const svg = svgEl("svg", { viewBox: "0 0 120 110", "aria-hidden": "true" });
    svg.appendChild(svgEl("ellipse", { cx: 60, cy: 100, rx: 40, ry: 7, fill: "rgba(4,4,14,0.48)" }));

    // Box base
    svg.appendChild(svgEl("rect", { x: 24, y: 46, width: 72, height: 50, rx: 8, fill: colorObj.body }));
    svg.appendChild(svgEl("rect", { x: 24, y: 46, width: 18, height: 50, rx: 6, fill: "rgba(255,255,255,0.14)" }));
    svg.appendChild(svgEl("rect", { x: 78, y: 46, width: 18, height: 50, rx: 6, fill: "rgba(0,0,0,0.16)" }));
    svg.appendChild(svgEl("rect", { x: 53, y: 46, width: 14, height: 50, fill: colorObj.ribbon }));

    if (isOpened) {
      // Dark open interior rim
      svg.appendChild(svgEl("ellipse", { cx: 60, cy: 46, rx: 34, ry: 7, fill: "#1a1130", stroke: "rgba(255,255,255,0.22)", "stroke-width": 1 }));
      // Untied loose ribbon tails drooping
      svg.appendChild(svgEl("path", { d: "M53,48 Q42,60 36,68", stroke: colorObj.tail, "stroke-width": 3, fill: "none", "stroke-linecap": "round" }));
      svg.appendChild(svgEl("path", { d: "M67,48 Q78,60 84,68", stroke: colorObj.tail, "stroke-width": 3, fill: "none", "stroke-linecap": "round" }));
      // Lifted tilted open lid behind box
      const lid = svgEl("g", { transform: "translate(20, 12) rotate(-24 12 22)" });
      lid.appendChild(svgEl("rect", { x: 0, y: 10, width: 78, height: 15, rx: 5, fill: colorObj.lid, stroke: "rgba(255,255,255,0.3)", "stroke-width": 0.9 }));
      lid.appendChild(svgEl("rect", { x: 32, y: 10, width: 14, height: 15, fill: colorObj.ribbon }));
      svg.appendChild(lid);
      // Peeking emblem of opened cake
      if (openedCake) {
        svg.appendChild(svgEl("text", { x: 60, y: 44, "text-anchor": "middle", "font-size": 22 }, [openedCake.emblem]));
      }
    } else {
      // Closed lid + crisp tied bow
      svg.appendChild(svgEl("rect", { x: 19, y: 34, width: 82, height: 16, rx: 5, fill: colorObj.lid, stroke: "rgba(255,255,255,0.32)", "stroke-width": 0.9 }));
      svg.appendChild(svgEl("rect", { x: 53, y: 34, width: 14, height: 16, fill: colorObj.ribbon }));
      // Bow loops & tails
      const bow = svgEl("g", { transform: "translate(60, 32)" });
      bow.appendChild(svgEl("path", { d: "M-2,2 C-24,-14 -30,6 -4,6 Z", fill: colorObj.ribbon, stroke: "rgba(0,0,0,0.1)", "stroke-width": 0.7 }));
      bow.appendChild(svgEl("path", { d: "M2,2 C24,-14 30,6 4,6 Z", fill: colorObj.ribbon, stroke: "rgba(0,0,0,0.1)", "stroke-width": 0.7 }));
      bow.appendChild(svgEl("path", { d: "M-2,4 L-14,17 L-7,17 L0,6 Z", fill: colorObj.tail }));
      bow.appendChild(svgEl("path", { d: "M2,4 L14,17 L7,17 L0,6 Z", fill: colorObj.tail }));
      bow.appendChild(svgEl("circle", { cx: 0, cy: 3, r: 5, fill: "#fff8fc", stroke: "rgba(0,0,0,0.1)", "stroke-width": 0.7 }));
      svg.appendChild(bow);
      // Mini tag
      svg.appendChild(svgEl("rect", { x: 70, y: 66, width: 20, height: 12, rx: 4, fill: "#fffaf0", stroke: "#ffd166", "stroke-width": 0.9 }));
      svg.appendChild(svgEl("text", { x: 80, y: 75, "text-anchor": "middle", fill: "#462038", "font-size": 7.5, "font-weight": 800 }, ["skc"]));
    }

    return svg;
  }

  function buildScissorSvg(colorObj) {
    const svg = svgEl("svg", { viewBox: "0 0 64 64", "aria-hidden": "true" });
    // Metallic blades crossing cleanly
    svg.appendChild(svgEl("path", { d: "M30,30 L56,12 Q58,15 53,21 L33,34 Z", fill: "#eef3fb", stroke: "#b8c4d8", "stroke-width": 1 }));
    svg.appendChild(svgEl("path", { d: "M30,34 L56,52 Q58,49 53,43 L33,30 Z", fill: "#dde5f2", stroke: "#9aa8c0", "stroke-width": 1 }));
    // Colored handle shanks & finger rings (pure graphic, zero text!)
    svg.appendChild(svgEl("path", { d: "M32,31 L20,21", stroke: colorObj.body, "stroke-width": 4.2, "stroke-linecap": "round" }));
    svg.appendChild(svgEl("path", { d: "M32,33 L20,43", stroke: colorObj.body, "stroke-width": 4.2, "stroke-linecap": "round" }));
    svg.appendChild(svgEl("circle", { cx: 15, cy: 18, r: 8.5, fill: "none", stroke: colorObj.body, "stroke-width": 4.8 }));
    svg.appendChild(svgEl("circle", { cx: 15, cy: 18, r: 8.5, fill: "none", stroke: colorObj.ribbon, "stroke-width": 1.2, opacity: 0.75 }));
    svg.appendChild(svgEl("circle", { cx: 15, cy: 46, r: 8.5, fill: "none", stroke: colorObj.body, "stroke-width": 4.8 }));
    svg.appendChild(svgEl("circle", { cx: 15, cy: 46, r: 8.5, fill: "none", stroke: colorObj.ribbon, "stroke-width": 1.2, opacity: 0.75 }));
    // Pivot screw
    svg.appendChild(svgEl("circle", { cx: 33, cy: 32, r: 3.2, fill: "#ffd166", stroke: "#5c4215", "stroke-width": 0.9 }));
    return svg;
  }

  function renderBlindBoxControls() {
    ensureValidSelectedBox();
    giftboxShelf.innerHTML = "";
    scissorTray.innerHTML = "";

    const openedCount = state.openedBoxes.filter((x) => x !== null).length;
    roundPill.textContent = `已拆 ${openedCount} / ${CAKE_MODELS.length} 盒`;

    BOX_COLORS.forEach((c, idx) => {
      const openedId = state.openedBoxes[idx];
      const isOpened = openedId !== null;
      const openedCake = isOpened ? getCakeById(openedId) : null;
      const isSelected = !isOpened && idx === state.selectedBoxIndex;

      const slot = document.createElement("button");
      slot.type = "button";
      slot.className = `giftbox-slot${isOpened ? " is-opened" : ""}${isSelected ? " is-selected" : ""}`;
      slot.disabled = isOpened;
      slot.setAttribute("role", "listitem");
      slot.setAttribute("aria-label", isOpened ? `${openedCake.name}（已打开）` : `第 ${idx + 1} 号${c.name}礼盒`);

      slot.appendChild(buildGiftBoxSvg(c, isOpened, openedCake));
      const tag = document.createElement("span");
      tag.className = "giftbox-slot-tag";
      tag.textContent = isOpened ? `已开 · ${openedCake.name}` : isSelected ? "待剪开 ✂️" : `礼盒 #${idx + 1}`;
      slot.appendChild(tag);

      if (!isOpened) {
        slot.addEventListener("click", () => {
          if (state.isUnboxing) return;
          state.selectedBoxIndex = idx;
          renderBlindBoxControls();
          scissorFeedback.textContent = `已选中 #${idx + 1} 礼盒，请点下方同色剪刀剪开蝴蝶结！`;
        });
      }

      giftboxShelf.appendChild(slot);
    });

    const activeBoxColor = BOX_COLORS[state.selectedBoxIndex] || BOX_COLORS[0];
    const allOpened = openedCount >= BOX_COLORS.length;

    // Pure-graphic colored scissors (zero visible text!)
    BOX_COLORS.forEach((c) => {
      const sBtn = document.createElement("button");
      sBtn.type = "button";
      const isMatch = !allOpened && c.id === activeBoxColor.id;
      sBtn.className = `scissor-icon-btn${isMatch ? " is-match" : ""}`;
      sBtn.style.borderColor = isMatch ? c.body : "rgba(255,255,255,0.2)";
      sBtn.setAttribute("aria-label", `${c.name}剪刀`);
      sBtn.appendChild(buildScissorSvg(c));
      sBtn.addEventListener("click", () => handleScissorClick(c, sBtn));
      scissorTray.appendChild(sBtn);
    });

    if (allOpened) {
      updateBlindboxRoundAction();
    } else {
      blindboxRoundAction.classList.add("hidden");
      blindboxRoundAction.innerHTML = "";
    }
  }

  function updateBlindboxRoundAction() {
    const openedCount = state.openedBoxes.filter((x) => x !== null).length;
    const allOpened = openedCount >= BOX_COLORS.length;
    if (!allOpened) {
      blindboxRoundAction.classList.add("hidden");
      blindboxRoundAction.innerHTML = "";
      return;
    }

    const allCompleted = isRoundFullyCompleted();
    blindboxRoundAction.innerHTML = "";
    if (allCompleted) {
      scissorFeedback.textContent = "🏆 7 款蛋糕已全部拆开并切开品尝啦！点击下方按钮即可开启新一轮 ✨";
      const resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "btn btn-legend btn-sm";
      resetBtn.textContent = "🔄 开启新一轮盲盒（重置本轮）";
      resetBtn.addEventListener("click", resetRound);
      blindboxRoundAction.appendChild(resetBtn);
      blindboxRoundAction.classList.remove("hidden");
    } else {
      const uncut = getUncutUnlockedCakes();
      scissorFeedback.textContent = `7 个礼盒都拆完啦！还有 ${uncut.length} 款蛋糕还没切开品尝，切完即可解锁重置本轮 ✨`;
      if (uncut.length > 0) {
        const jumpBtn = document.createElement("button");
        jumpBtn.type = "button";
        jumpBtn.className = "btn btn-accent btn-sm";
        jumpBtn.textContent = `🔪 去切下一款未切蛋糕（还差 ${uncut.length} 款）`;
        jumpBtn.addEventListener("click", () => showCakeStage(uncut[0]));
        blindboxRoundAction.appendChild(jumpBtn);
        blindboxRoundAction.classList.remove("hidden");
      } else {
        blindboxRoundAction.classList.add("hidden");
      }
    }
  }

  function handleScissorClick(scissorColor, btnEl) {
    if (state.isUnboxing) return;
    const targetIdx = state.selectedBoxIndex;
    if (state.openedBoxes[targetIdx] !== null) {
      scissorFeedback.textContent = "这个礼盒已经拆开过啦，请点选其他未拆开的礼盒 ✨";
      return;
    }

    const boxColor = BOX_COLORS[targetIdx];
    if (scissorColor.id !== boxColor.id) {
      btnEl.classList.remove("shake");
      void btnEl.offsetWidth;
      btnEl.classList.add("shake");
      const targetSlot = giftboxShelf.children[targetIdx];
      if (targetSlot) {
        targetSlot.classList.remove("hint-pulse");
        void targetSlot.offsetWidth;
        targetSlot.classList.add("hint-pulse");
      }
      scissorFeedback.textContent = "颜色不对哦～ 请挑选与当前选中礼盒蝴蝶结同色的剪刀！";
      playErrorTick();
      return;
    }

    // Matching pure-graphic scissor!
    state.isUnboxing = true;
    scissorFeedback.textContent = "✂️ 正在剪开蝴蝶结…";
    playSnipSound();

    const targetSlot = giftboxShelf.children[targetIdx];
    if (targetSlot) {
      const snipOverlay = document.createElement("div");
      snipOverlay.className = "box-snip-overlay";
      snipOverlay.appendChild(buildScissorSvg(scissorColor));
      targetSlot.appendChild(snipOverlay);
    }

    window.setTimeout(() => {
      const cake = drawNextCakeFromRound();
      state.openedBoxes[targetIdx] = cake.id;
      ensureValidSelectedBox();
      saveProgress();
      updateCollectionUI();
      renderBlindBoxControls();

      fireUnboxingCelebration(cake.rarity);
      playRevealChime(cake.rarity);

      window.setTimeout(() => {
        showCakeStage(cake);
        state.isUnboxing = false;

        clearPendingMiniCardTimer();
        state.pendingMiniCardTimer = window.setTimeout(() => {
          state.pendingMiniCardTimer = null;
          if (!cakeStage.classList.contains("hidden")) {
            openMiniCard(cake, true);
          }
        }, 1850);
      }, 540);
    }, 620);
  }

  function clearPendingMiniCardTimer() {
    if (state.pendingMiniCardTimer !== null) {
      clearTimeout(state.pendingMiniCardTimer);
      state.pendingMiniCardTimer = null;
    }
  }

  function showBlindBoxStage() {
    clearPendingMiniCardTimer();
    stopTurntable();
    cakeStage.classList.add("hidden");
    blindboxStage.classList.remove("hidden");
    setBgTheme("blindbox");
    switchMusicTrack("birthday");
    scissorFeedback.textContent = "选好礼盒后，点击对应颜色的剪刀即可剪开丝带！";
    renderBlindBoxControls();
    statusMessage.textContent = "点选一个心仪的礼盒，再用同色剪刀剪开蝴蝶结 ✨";
  }

  function showCakeStage(cake) {
    const total = CAKE_MODELS.length;
    state.currentCakeId = cake.id;
    state.plateHasSlice = false;
    state.sliceBites = 0;
    blindboxStage.classList.add("hidden");
    cakeStage.classList.remove("hidden");

    setBgTheme(cake.id);

    const slicesLeft = getCakeSlicesLeft(cake.id);
    if (slicesLeft < 6) {
      switchMusicTrack(cake.id);
    } else {
      switchMusicTrack("birthday");
    }

    const rMeta = RARITY_META[cake.rarity];
    cakeRarityBadge.className = `rarity-badge ${rMeta.badgeClass}`;
    cakeRarityBadge.textContent = `${rMeta.icon} ${rMeta.label}`;
    cakeModelName.textContent = cake.name;
    cakeSerialTag.textContent = `#${String(cake.serial).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

    legendMeteorBtn.classList.toggle("hidden", cake.rarity !== "legendary");
    const openedCount = state.openedBoxes.filter((x) => x !== null).length;
    nextBoxLabel.textContent = openedCount >= total ? "查看礼盒台" : `继续开盒 (${openedCount}/${total})`;

    renderCakeScene();
    refreshCandleButtons();
    syncTurntableState();

    statusMessage.textContent =
      slicesLeft === 6
        ? cake.rarity === "legendary"
          ? "👑 传说款旋转展示中！直接点蛋糕切开听星河交响，或点击皇冠与宝石！"
          : `🎉 开出【${rMeta.label}】${cake.name}！旋转欣赏后直接点击蛋糕切开品尝 🍰`
        : slicesLeft === 0
          ? `🎂 这款「${cake.name}」已经吃光光啦！点击蛋糕台可再端一个完整蛋糕`
          : `🍰 「${cake.name}」还剩 ${slicesLeft}/6 块，继续点击蛋糕切下一块吧！`;
  }

  // ====== Uncut Turntable Rotation ======
  function syncTurntableState() {
    const cake = getCakeById(state.currentCakeId);
    const slicesLeft = getCakeSlicesLeft(cake.id);
    const shouldSpin = !cakeStage.classList.contains("hidden") && slicesLeft === 6 && !state.slicingAnim;
    if (shouldSpin) {
      startTurntable();
    } else {
      stopTurntable();
    }
  }

  function startTurntable() {
    if (state.turntableRafId !== null) return;
    state.lastTurntableTs = performance.now();
    state.lastTurntableRenderTs = 0;

    const tick = (now) => {
      if (state.turntableRafId === null) return;
      const dt = Math.min(0.1, (now - state.lastTurntableTs) / 1000);
      state.lastTurntableTs = now;
      state.turntableAngle = normDeg(state.turntableAngle + dt * 15);

      if (now - state.lastTurntableRenderTs >= 34 && !state.pointerDownOnCake) {
        state.lastTurntableRenderTs = now;
        renderCakeScene();
      }
      state.turntableRafId = requestAnimationFrame(tick);
    };

    state.turntableRafId = requestAnimationFrame(tick);
  }

  function stopTurntable() {
    if (state.turntableRafId !== null) {
      cancelAnimationFrame(state.turntableRafId);
      state.turntableRafId = null;
    }
  }

  // ====== On-Cake Bubble & Inspector Highlight ======
  function showCakeBubble(xPct, yPct, text, accentColor = "#ffd166") {
    if (!cakeBubbleLayer) return;
    while (cakeBubbleLayer.children.length >= 2) {
      cakeBubbleLayer.firstElementChild.remove();
    }
    const el = document.createElement("div");
    el.className = "cake-bubble";
    el.style.left = `${xPct}%`;
    el.style.top = `${yPct}%`;
    el.style.setProperty("--bubble-accent", accentColor);
    el.textContent = text;
    cakeBubbleLayer.appendChild(el);
    window.setTimeout(() => el.remove(), 2250);
  }

  function highlightFillingPanelItem(tierName, layerIdx) {
    const list = tierName === "top" ? topFillingList : bottomFillingList;
    if (!list) return;
    document.querySelectorAll(".filling-item.active-highlight").forEach((n) => n.classList.remove("active-highlight"));
    const target = list.children[layerIdx];
    if (target) {
      target.classList.add("active-highlight");
      window.setTimeout(() => target.classList.remove("active-highlight"), 1900);
    }
  }

  // ====== Cake Geometry & 6-Slice Reduction Helpers ======
  function isAngleInRemaining(deg, cutA1, cutA2, missingSpan) {
    if (missingSpan <= 0) return true;
    const offset = normDeg(deg - cutA1);
    return offset === 0 || offset >= missingSpan;
  }

  function getFrontVisibleArcIntervals(missingSpan, cutA1, cutA2) {
    if (missingSpan <= 0) return [[0, 180]];
    // Cut starts at cutA1=44 and grows clockwise by missingSpan (60..300)
    const intervals = [[0, cutA1]];
    if (cutA1 + missingSpan < 180) {
      intervals.push([cutA1 + missingSpan, 180]);
    }
    return intervals;
  }

  function buildCrossSectionGroup(pStart, pEnd, yTop, height, layers, clipId, brightnessShift = 0, tierName = "top", interactive = true) {
    const defs = svgEl("defs");
    const clip = svgEl("clipPath", { id: clipId });
    clip.appendChild(
      svgEl("polygon", {
        points: `${pStart.x},${yTop + pStart.yOffset} ${pEnd.x},${yTop + pEnd.yOffset} ${pEnd.x},${yTop + height + pEnd.yOffset} ${pStart.x},${yTop + height + pStart.yOffset}`,
      })
    );
    defs.appendChild(clip);

    const group = svgEl("g");
    group.appendChild(defs);
    const inner = svgEl("g", { "clip-path": `url(#${clipId})` });
    let acc = 0;

    layers.forEach((layer, idx) => {
      const t0 = acc;
      const t1 = idx === layers.length - 1 ? 1 : acc + layer.ratio;
      acc = t1;

      const y0S = yTop + pStart.yOffset + t0 * height;
      const y1S = yTop + pStart.yOffset + t1 * height;
      const y0E = yTop + pEnd.yOffset + t0 * height;
      const y1E = yTop + pEnd.yOffset + t1 * height;
      const fill = brightnessShift === 0 ? layer.color : shadeHex(layer.color, brightnessShift);

      const layerPoly = svgEl("polygon", {
        class: interactive ? "cross-layer-hit" : "",
        points: `${pStart.x},${y0S} ${pEnd.x},${y0E} ${pEnd.x},${y1E} ${pStart.x},${y1S}`,
        fill,
      });

      if (interactive) {
        layerPoly.addEventListener("click", (e) => {
          e.stopPropagation();
          layerPoly.classList.remove("layer-flash");
          void layerPoly.getBoundingClientRect();
          layerPoly.classList.add("layer-flash");
          window.setTimeout(() => layerPoly.classList.remove("layer-flash"), 900);

          highlightFillingPanelItem(tierName, idx);
          const ctx = ensureAudioContext();
          if (ctx) {
            const notes = [NOTE.C5, NOTE.D5, NOTE.E5, NOTE.F5, NOTE.G5, NOTE.A5, NOTE.C5];
            playLeadVoice(notes[idx % notes.length], ctx.currentTime + 0.01, 0.3, 0.16);
          }
          showCakeBubble(47, tierName === "top" ? 38 : 60, `${layer.name} · ${layer.tag}`, layer.color);
          statusMessage.textContent = `🍰 尝到${tierName === "top" ? "上层" : "下层"}内馅：「${layer.name}」（${layer.tag}）`;
        });
      }

      inner.appendChild(layerPoly);
      inner.appendChild(
        svgEl("line", {
          x1: pStart.x, y1: y0S, x2: pEnd.x, y2: y0E,
          stroke: "rgba(30, 12, 18, 0.14)", "stroke-width": 0.9,
          "pointer-events": "none",
        })
      );

      const count = 7;
      for (let i = 1; i <= count; i++) {
        const u = i / (count + 1);
        const cx = pStart.x + (pEnd.x - pStart.x) * u;
        const cyMid = (y0S + y1S) * 0.5 + ((y0E + y1E) * 0.5 - (y0S + y1S) * 0.5) * u;
        const bandH = Math.abs(y1S - y0S);

        if (layer.texture === "seeds") {
          inner.appendChild(
            svgEl("ellipse", {
              cx: cx + (i % 2 === 0 ? 1.5 : -1.5),
              cy: cyMid + (i % 2 === 0 ? -bandH * 0.14 : bandH * 0.16),
              rx: 2.2, ry: 1.4,
              fill: i % 3 === 0 ? "#fff0f3" : "#7b0d26", opacity: 0.78,
              "pointer-events": "none",
            })
          );
        } else if (layer.texture === "crunch") {
          inner.appendChild(
            svgEl("circle", {
              cx, cy: cyMid + (i % 2 === 0 ? -1.8 : 1.8),
              r: i % 2 === 0 ? 2.1 : 1.5,
              fill: i % 2 === 0 ? "#ffe3b3" : "#6f3c11", opacity: 0.85,
              "pointer-events": "none",
            })
          );
        } else if (layer.texture === "molten" && i % 2 === 0) {
          inner.appendChild(
            svgEl("path", {
              d: `M${cx - 5},${cyMid - bandH * 0.25} Q${cx},${cyMid + bandH * 0.9} ${cx + 5},${cyMid - bandH * 0.25}`,
              fill: shadeHex(fill, -18), opacity: 0.85,
              "pointer-events": "none",
            })
          );
        }
      }
    });

    group.appendChild(inner);
    return group;
  }

  function buildRimPearlsForIntervals(cx, cy, rx, ry, intervals, stepDeg, color, goldAccent = false, offsetDeg = 0) {
    const g = svgEl("g");
    let count = 0;
    intervals.forEach(([startDeg, endDeg]) => {
      for (let deg = startDeg + 6; deg <= endDeg - 4; deg += stepDeg) {
        const a = deg + (offsetDeg % stepDeg);
        if (a < startDeg + 2 || a > endDeg - 2) continue;
        const p = ptOnEllipse(cx, cy, rx, ry, a);
        const isGold = goldAccent && count % 3 === 0;
        g.appendChild(
          svgEl("circle", {
            cx: p.x.toFixed(1),
            cy: p.y.toFixed(1),
            r: isGold ? 5.6 : 5.0,
            fill: isGold ? "#ffd166" : color,
            stroke: "rgba(0,0,0,0.09)",
            "stroke-width": 0.8,
          })
        );
        count += 1;
      }
    });
    return g;
  }

  function buildArcDripsForIntervals(cx, yTop, rx, ry, intervals, color, glossy = false, rotShift = 0) {
    const g = svgEl("g");
    const step = 16;
    intervals.forEach(([startDeg, endDeg]) => {
      if (endDeg - startDeg < 14) return;
      for (let k = 0; k < 12; k++) {
        const baseA = normDeg(10 + k * step + rotShift);
        if (baseA < startDeg + 6 || baseA > endDeg - 6) continue;
        const p1 = ptOnEllipse(cx, yTop, rx, ry, baseA - 5);
        const p2 = ptOnEllipse(cx, yTop, rx, ry, baseA + 5);
        const midX = (p1.x + p2.x) * 0.5;
        const midY = (p1.y + p2.y) * 0.5;
        const dropLen = 14 + ((k * 13) % 18);
        const botY = midY + dropLen + 5;
        g.appendChild(
          svgEl("path", {
            d: `M${p1.x.toFixed(1)},${p1.y.toFixed(1)} L${p1.x.toFixed(1)},${(p1.y + dropLen - 5).toFixed(1)} Q${midX.toFixed(1)},${botY.toFixed(1)} ${p2.x.toFixed(1)},${(p2.y + dropLen - 5).toFixed(1)} L${p2.x.toFixed(1)},${p2.y.toFixed(1)} Z`,
            fill: color,
          })
        );
        if (glossy) {
          const shineX = p1.x + (p2.x - p1.x) * 0.34;
          g.appendChild(
            svgEl("path", {
              d: `M${shineX.toFixed(1)},${(p1.y + 3).toFixed(1)} L${shineX.toFixed(1)},${(p1.y + dropLen - 4).toFixed(1)}`,
              stroke: "rgba(255, 255, 255, 0.55)",
              "stroke-width": 1.6,
              "stroke-linecap": "round",
              fill: "none",
            })
          );
        }
      }
    });
    return g;
  }

  function buildCreamRosettes(cx, yTop, rx, ry, angles, creamColor, accentColor, withGold = false) {
    const g = svgEl("g");
    angles.forEach((deg, idx) => {
      const p = ptOnEllipse(cx, yTop, rx * 0.88, ry * 0.86, deg);
      const rg = svgEl("g", { transform: `translate(${p.x.toFixed(1)}, ${(p.y - 2).toFixed(1)})` });
      rg.appendChild(svgEl("ellipse", { cx: 0, cy: 2.2, rx: 9.5, ry: 5.5, fill: "rgba(0,0,0,0.12)" }));
      rg.appendChild(
        svgEl("path", {
          d: "M-8,1 C-10,-5 -4,-9 0,-8 C4,-9 10,-5 8,1 C9,5 4,7 0,6 C-4,7 -9,5 -8,1 Z",
          fill: creamColor,
          stroke: "rgba(255,255,255,0.65)",
          "stroke-width": 0.7,
        })
      );
      rg.appendChild(
        svgEl("circle", {
          cx: 0, cy: -1.5, r: 2.2,
          fill: withGold && idx % 2 === 0 ? "#ffd166" : accentColor,
        })
      );
      g.appendChild(rg);
    });
    return g;
  }

  function buildJewelOrnaments(cx, yTop, rx, ry, height, intervals, rotDeg, rarity, tierName) {
    const g = svgEl("g");
    if (rarity === "common") return g;

    const isVisibleFront = (deg) => intervals.some(([s, e]) => deg >= s + 5 && deg <= e - 5);

    // 1. Gold leaf flecks & twinkling 4-point star sparkles
    const baseFlecks = [164, 142, 114, 82, 54, 24];
    baseFlecks.forEach((bDeg, idx) => {
      const a = normDeg(bDeg + rotDeg);
      if (!isVisibleFront(a)) return;
      const yFrac = 0.28 + ((idx * 19) % 42) / 100;
      const fp = ptOnEllipse(cx, yTop + height * yFrac, rx - 4, ry * 0.9, a);
      const size = rarity === "legendary" ? 3.8 : 2.6;
      g.appendChild(
        svgEl("polygon", {
          points: `${(fp.x - size).toFixed(1)},${fp.y.toFixed(1)} ${(fp.x + size * 0.4).toFixed(1)},${(fp.y - size).toFixed(1)} ${(fp.x + size).toFixed(1)},${(fp.y + size * 0.3).toFixed(1)} ${(fp.x - size * 0.3).toFixed(1)},${(fp.y + size).toFixed(1)}`,
          fill: idx % 2 === 0 ? "#ffe58f" : "#ffd166",
          opacity: rarity === "legendary" ? 0.94 : 0.8,
          "pointer-events": "none",
        })
      );

      if (idx % 2 === 0) {
        const star = svgEl("path", {
          class: "cake-sparkle-star",
          style: `animation-delay: ${idx * 0.35}s`,
          d: `M${fp.x.toFixed(1)},${(fp.y - 6).toFixed(1)} L${(fp.x + 1.5).toFixed(1)},${(fp.y - 1.5).toFixed(1)} L${(fp.x + 6).toFixed(1)},${fp.y.toFixed(1)} L${(fp.x + 1.5).toFixed(1)},${(fp.y + 1.5).toFixed(1)} L${fp.x.toFixed(1)},${(fp.y + 6).toFixed(1)} L${(fp.x - 1.5).toFixed(1)},${(fp.y + 1.5).toFixed(1)} L${(fp.x - 6).toFixed(1)},${fp.y.toFixed(1)} L${(fp.x - 1.5).toFixed(1)},${(fp.y - 1.5).toFixed(1)} Z`,
          fill: "#fff9e6",
          opacity: 0.88,
        });
        g.appendChild(star);
      }
    });

    // 2. Draped golden/pearl swags across each remaining front arc
    intervals.forEach(([s, e]) => {
      if (e - s < 22) return;
      const segs = Math.max(1, Math.floor((e - s) / 38));
      const span = (e - s) / segs;
      for (let i = 0; i < segs; i++) {
        const aStart = s + i * span + 3;
        const aEnd = s + (i + 1) * span - 3;
        const pStart = ptOnEllipse(cx, yTop + height * 0.26, rx - 1, ry * 0.96, aStart);
        const pEnd = ptOnEllipse(cx, yTop + height * 0.26, rx - 1, ry * 0.96, aEnd);
        const pMid = ptOnEllipse(cx, yTop + height * (rarity === "legendary" ? 0.56 : 0.45), rx - 1, ry * 0.98, (aStart + aEnd) * 0.5);

        g.appendChild(
          svgEl("path", {
            d: `M${pStart.x.toFixed(1)},${pStart.y.toFixed(1)} Q${pMid.x.toFixed(1)},${pMid.y.toFixed(1)} ${pEnd.x.toFixed(1)},${pEnd.y.toFixed(1)}`,
            fill: "none",
            stroke: rarity === "legendary" ? "#ffd166" : "rgba(255, 248, 240, 0.72)",
            "stroke-width": rarity === "legendary" ? 1.8 : 1.2,
            "stroke-dasharray": rarity === "legendary" ? "none" : "2 3",
            "pointer-events": "none",
          })
        );
      }
    });

    // 3. Faceted Jewelry Brooches (Rare & Legendary clickable gems on the cake body!)
    const jewelSpecs =
      rarity === "legendary"
        ? [
            { deg: 158, color: "#ff4d79", name: "红宝石星徽" },
            { deg: 120, color: "#72efdd", name: "海蓝宝星徽" },
            { deg: 32, color: "#e0aaff", name: "紫水晶星徽" },
          ]
        : [
            { deg: 156, color: tierName === "top" ? "#ff85b3" : "#80ed99", name: "璀璨宝石胸针" },
            { deg: 28, color: "#ffd166", name: "鎏金星芒胸针" },
          ];

    jewelSpecs.forEach(({ deg, color, name }) => {
      const a = normDeg(deg + rotDeg);
      if (!isVisibleFront(a)) return;
      const jp = ptOnEllipse(cx, yTop + height * 0.54, rx - 2, ry * 0.96, a);
      const jg = svgEl("g", { class: "cake-jewel", transform: `translate(${jp.x.toFixed(1)}, ${jp.y.toFixed(1)})` });
      // Gold bezel
      jg.appendChild(svgEl("circle", { cx: 0, cy: 0, r: rarity === "legendary" ? 7.2 : 5.8, fill: "#ffd166", stroke: "#fff5d6", "stroke-width": 0.9 }));
      // Faceted gem cut
      jg.appendChild(svgEl("polygon", { points: "0,-5 4.6,-1 3,4.5 -3,4.5 -4.6,-1", fill: color, stroke: "rgba(255,255,255,0.7)", "stroke-width": 0.6 }));
      jg.appendChild(svgEl("circle", { cx: -1.3, cy: -1.6, r: 1.2, fill: "#ffffff", opacity: 0.85 }));
      jg.addEventListener("click", (e) => {
        e.stopPropagation();
        playSparkleChime();
        spawnFireworkBurst(fxCanvas.width * (jp.x / 600), fxCanvas.height * 0.45, 22);
        showCakeBubble(46, tierName === "top" ? 36 : 56, `💎 触碰「${name}」，星光闪耀！`, color);
      });
      g.appendChild(jg);
    });

    return g;
  }

  function buildCakeTier({
    idPrefix, cx, yTop, yBot, rx, ry, ext, layers, slicesLeft, rarity,
    rotDeg = 0, withPlaque = false, tierName = "top",
  }) {
    const g = svgEl("g");
    const isCut = slicesLeft < 6;
    const slicesCut = 6 - slicesLeft;
    const missingSpan = slicesCut * 60;
    const cutA1 = 44;
    const cutA2 = normDeg(cutA1 + missingSpan);
    const height = yBot - yTop;
    const goldPearls = rarity !== "common";
    const isGlossy = rarity !== "common";

    const frontIntervals = isCut ? getFrontVisibleArcIntervals(missingSpan, cutA1, cutA2) : [[0, 180]];

    const defs = svgEl("defs");
    const bodyGrad = svgEl("linearGradient", { id: `${idPrefix}-bodyGrad`, x1: "0%", y1: "0%", x2: "100%", y2: "0%" });
    bodyGrad.appendChild(svgEl("stop", { offset: "0%", "stop-color": shadeHex(ext.bodyLight, -12) }));
    bodyGrad.appendChild(svgEl("stop", { offset: "26%", "stop-color": ext.bodyLight }));
    bodyGrad.appendChild(svgEl("stop", { offset: "42%", "stop-color": isGlossy ? shadeHex(ext.bodyLight, 16) : ext.bodyLight }));
    bodyGrad.appendChild(svgEl("stop", { offset: "72%", "stop-color": ext.bodyDark }));
    bodyGrad.appendChild(svgEl("stop", { offset: "100%", "stop-color": shadeHex(ext.bodyDark, -24) }));
    defs.appendChild(bodyGrad);

    if (isGlossy) {
      const sheenGrad = svgEl("linearGradient", { id: `${idPrefix}-sheenGrad`, x1: "0%", y1: "0%", x2: "100%", y2: "0%" });
      sheenGrad.appendChild(svgEl("stop", { offset: "0%", "stop-color": "rgba(255,255,255,0)" }));
      sheenGrad.appendChild(svgEl("stop", { offset: "28%", "stop-color": rarity === "legendary" ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.18)" }));
      sheenGrad.appendChild(svgEl("stop", { offset: "46%", "stop-color": "rgba(255,255,255,0)" }));
      defs.appendChild(sheenGrad);
    }
    g.appendChild(defs);

    const bodyClickGroup = svgEl("g", { class: "cake-clickable-body" });

    if (!isCut) {
      const leftX = cx - rx;
      const rightX = cx + rx;
      const bodyPath = `M${leftX},${yTop} L${leftX},${yBot} A${rx},${ry} 0 0,0 ${rightX},${yBot} L${rightX},${yTop} Z`;
      bodyClickGroup.appendChild(svgEl("path", { d: bodyPath, fill: `url(#${idPrefix}-bodyGrad)` }));
      if (isGlossy) bodyClickGroup.appendChild(svgEl("path", { d: bodyPath, fill: `url(#${idPrefix}-sheenGrad)` }));

      bodyClickGroup.appendChild(buildArcDripsForIntervals(cx, yTop, rx, ry, frontIntervals, ext.dripColor, isGlossy, rotDeg));
      bodyClickGroup.appendChild(
        svgEl("ellipse", {
          cx, cy: yTop, rx, ry, fill: ext.topColor,
          stroke: rarity === "legendary" ? "#ffd166" : "rgba(255,255,255,0.45)",
          "stroke-width": rarity === "legendary" ? 1.8 : 1,
        })
      );
      if (isGlossy) {
        bodyClickGroup.appendChild(
          svgEl("ellipse", {
            cx, cy: yTop, rx: rx * 0.86, ry: ry * 0.82, fill: "none",
            stroke: rarity === "legendary" ? "rgba(255, 209, 102, 0.55)" : "rgba(255, 255, 255, 0.5)",
            "stroke-width": 1,
            "stroke-dasharray": rarity === "legendary" ? "4 3" : "none",
          })
        );
      }
      bodyClickGroup.appendChild(buildRimPearlsForIntervals(cx, yBot, rx, ry, frontIntervals, isGlossy ? 10 : 13, ext.pipingColor, goldPearls, rotDeg));
      if (isGlossy) {
        const rosAngles = [154, 102, 26].map((a) => normDeg(a + rotDeg));
        bodyClickGroup.appendChild(buildCreamRosettes(cx, yTop, rx, ry, rosAngles, ext.pipingColor, ext.accentColor, rarity === "legendary"));
      }

      // Dashed golden cut guide directly on the uncut cake
      const p1Top = ptOnEllipse(cx, yTop, rx, ry, cutA1);
      const p1Bot = ptOnEllipse(cx, yBot, rx, ry, cutA1);
      const p2Top = ptOnEllipse(cx, yTop, rx, ry, 104);
      const p2Bot = ptOnEllipse(cx, yBot, rx, ry, 104);
      const guideG = svgEl("g", { class: "cake-cut-guide" });
      guideG.appendChild(
        svgEl("path", {
          d: `M${p2Top.x.toFixed(1)},${p2Top.y.toFixed(1)} L${cx},${yTop} L${p1Top.x.toFixed(1)},${p1Top.y.toFixed(1)} M${p2Top.x.toFixed(1)},${p2Top.y.toFixed(1)} L${p2Bot.x.toFixed(1)},${p2Bot.y.toFixed(1)} M${p1Top.x.toFixed(1)},${p1Top.y.toFixed(1)} L${p1Bot.x.toFixed(1)},${p1Bot.y.toFixed(1)}`,
          fill: "none", stroke: "#ffe8a3", "stroke-width": 1.5, "stroke-dasharray": "4 4", "stroke-linecap": "round",
        })
      );
      bodyClickGroup.appendChild(guideG);
      g.appendChild(bodyClickGroup);
    } else {
      // Progressive remaining cylinder skirts in [0, 180]
      frontIntervals.forEach(([s, e]) => {
        if (e - s < 1) return;
        const pS_top = ptOnEllipse(cx, yTop, rx, ry, s);
        const pS_bot = ptOnEllipse(cx, yBot, rx, ry, s);
        const pE_top = ptOnEllipse(cx, yTop, rx, ry, e);
        const pE_bot = ptOnEllipse(cx, yBot, rx, ry, e);
        const skirtD = `M${pE_top.x.toFixed(1)},${pE_top.y.toFixed(1)} L${pE_bot.x.toFixed(1)},${pE_bot.y.toFixed(1)} A${rx},${ry} 0 0,0 ${pS_bot.x.toFixed(1)},${pS_bot.y.toFixed(1)} L${pS_top.x.toFixed(1)},${pS_top.y.toFixed(1)} Z`;
        bodyClickGroup.appendChild(svgEl("path", { d: skirtD, fill: `url(#${idPrefix}-bodyGrad)` }));
        if (isGlossy) {
          bodyClickGroup.appendChild(svgEl("path", { d: skirtD, fill: `url(#${idPrefix}-sheenGrad)` }));
        }
      });

      bodyClickGroup.appendChild(buildArcDripsForIntervals(cx, yTop, rx, ry, frontIntervals, ext.dripColor, isGlossy, 0));

      const p1Top = ptOnEllipse(cx, yTop, rx, ry, cutA1);
      const p2Top = ptOnEllipse(cx, yTop, rx, ry, cutA2);
      const pCenter = { x: cx, yOffset: 0 };
      const p1Rel = { x: p1Top.x, yOffset: p1Top.y - yTop };
      const p2Rel = { x: p2Top.x, yOffset: p2Top.y - yTop };

      // Analytical normal visibility check for each cut wall
      const wall2Visible = Math.cos((cutA2 * Math.PI) / 180) < -0.02;
      const wall1Visible = Math.cos((cutA1 * Math.PI) / 180) > 0.02;

      if (wall2Visible) {
        g.appendChild(buildCrossSectionGroup(pCenter, p2Rel, yTop, height, layers, `${idPrefix}-wall-left`, 6, tierName, true));
      }
      if (wall1Visible) {
        g.appendChild(buildCrossSectionGroup(pCenter, p1Rel, yTop, height, layers, `${idPrefix}-wall-right`, -10, tierName, true));
      }
      if (wall1Visible && wall2Visible) {
        g.appendChild(svgEl("line", { x1: cx, y1: yTop, x2: cx, y2: yBot, stroke: "rgba(25,10,16,0.28)", "stroke-width": 1.4 }));
      }

      const remainingSpan = 360 - missingSpan;
      const largeArc = remainingSpan > 180 ? 1 : 0;
      bodyClickGroup.appendChild(
        svgEl("path", {
          d: `M${cx},${yTop} L${p2Top.x.toFixed(1)},${p2Top.y.toFixed(1)} A${rx},${ry} 0 ${largeArc},1 ${p1Top.x.toFixed(1)},${p1Top.y.toFixed(1)} Z`,
          fill: ext.topColor,
          stroke: rarity === "legendary" ? "#ffd166" : "rgba(255,255,255,0.4)",
          "stroke-width": rarity === "legendary" ? 1.6 : 1,
        })
      );

      bodyClickGroup.appendChild(buildRimPearlsForIntervals(cx, yBot, rx, ry, frontIntervals, isGlossy ? 10 : 13, ext.pipingColor, goldPearls, 0));
      if (isGlossy) {
        const remRos = [154, 24, 240, 310].filter((a) => isAngleInRemaining(a, cutA1, cutA2, missingSpan));
        bodyClickGroup.appendChild(buildCreamRosettes(cx, yTop, rx, ry, remRos, ext.pipingColor, ext.accentColor, rarity === "legendary"));
      }
      g.appendChild(bodyClickGroup);
    }

    // Tiered Jewels, Gold Leaf & Swags
    g.appendChild(buildJewelOrnaments(cx, yTop, rx, ry, height, frontIntervals, isCut ? 0 : rotDeg, rarity, tierName));

    // Plaque (orbits smoothly while rotating; remains when on front-left arc)
    if (withPlaque) {
      const basePlaqueDeg = isCut ? 136 : normDeg(104 + rotDeg);
      const showPlaque = isCut ? isAngleInRemaining(basePlaqueDeg, cutA1, cutA2, missingSpan) : basePlaqueDeg >= 16 && basePlaqueDeg <= 164;
      if (showPlaque) {
        const p = ptOnEllipse(cx, yTop + height * 0.56, rx - 6, ry * 0.9, basePlaqueDeg);
        const plaqueG = svgEl("g", { class: "cake-plaque-hit", transform: `translate(${p.x.toFixed(1)}, ${p.y.toFixed(1)})` });
        if (rarity === "legendary") {
          plaqueG.appendChild(svgEl("rect", { x: -48, y: -16, width: 96, height: 32, rx: 16, fill: "none", stroke: "rgba(255, 232, 163, 0.55)", "stroke-width": 1.2 }));
        }
        plaqueG.appendChild(svgEl("rect", { x: -44, y: -14, width: 88, height: 28, rx: 14, fill: ext.plaqueBg, stroke: "#ffd166", "stroke-width": rarity === "legendary" ? 2.4 : 2, filter: "url(#softShadow)" }));
        plaqueG.appendChild(
          svgEl("text", { x: 0, y: 5, "text-anchor": "middle", fill: ext.plaqueText, "font-size": 14, "font-weight": 800, "letter-spacing": 1 }, [
            rarity === "legendary" ? "👑 skc 👑" : "★ skc ★",
          ])
        );
        plaqueG.addEventListener("click", (e) => {
          e.stopPropagation();
          playSparkleChime();
          showCakeBubble(36, 62, "💛 yddxh：skc 永远是最闪亮的主角！", "#ffd166");
        });
        g.appendChild(plaqueG);
      }
    }

    return g;
  }

  function buildGarnish(cx, yTop, rx, ry, garnishType, slicesLeft, rarity, rotDeg = 0) {
    const g = svgEl("g");
    const isCut = slicesLeft < 6;
    const missingSpan = (6 - slicesLeft) * 60;
    const cutA1 = 44;
    const cutA2 = normDeg(cutA1 + missingSpan);

    const spots = [
      { deg: 152, kind: "main" },
      { deg: 196, kind: "sub" },
      { deg: 344, kind: "main" },
      { deg: 16, kind: "sub" },
      { deg: 68, kind: "main" },
      { deg: 108, kind: "sub" },
    ];

    const bindGarnishClick = (el, deg, label, color) => {
      el.classList.add("cake-garnish-hit");
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        playSparkleChime();
        const xPct = Math.max(24, Math.min(68, 45 + Math.cos((deg * Math.PI) / 180) * 16));
        showCakeBubble(xPct, 33, label, color);
      });
    };

    spots.forEach(({ deg: rawDeg, kind }) => {
      const deg = isCut ? rawDeg : normDeg(rawDeg + rotDeg);
      if (isCut && !isAngleInRemaining(deg, cutA1, cutA2, missingSpan)) return;

      const p = ptOnEllipse(cx, yTop, rx * 0.72, ry * 0.72, deg);
      if (garnishType === "berry" || garnishType === "mango") {
        if (kind === "main") {
          const berryColor = garnishType === "mango" ? "#ffb703" : "#e63946";
          const berryG = svgEl("g", { transform: `translate(${p.x.toFixed(1)}, ${p.y.toFixed(1)})` });
          berryG.appendChild(svgEl("path", { d: "M-8,2 Q-9,-10 0,-13 Q9,-10 8,2 Q0,8 -8,2 Z", fill: berryColor }));
          berryG.appendChild(svgEl("path", { d: "M-5,-11 L0,-15 L5,-11 L2,-9 L-2,-9 Z", fill: "#2d6a4f" }));
          bindGarnishClick(berryG, deg, garnishType === "mango" ? "🥭 鲜甜芒果装饰！" : "🍓 脆甜新鲜大草莓！", berryColor);
          g.appendChild(berryG);
        } else {
          const subG = svgEl("g");
          subG.appendChild(svgEl("circle", { cx: p.x.toFixed(1), cy: (p.y - 2).toFixed(1), r: 5.5, fill: garnishType === "mango" ? "#ff595e" : "#4361ee" }));
          subG.appendChild(svgEl("circle", { cx: (p.x - 1.5).toFixed(1), cy: (p.y - 3.5).toFixed(1), r: 1.6, fill: "rgba(255,255,255,0.65)" }));
          bindGarnishClick(subG, deg, garnishType === "mango" ? "🍊 爆汁红西柚果珠！" : "🫐 酸甜野生蓝莓！", "#93c5fd");
          g.appendChild(subG);
        }
      } else if (garnishType === "choco") {
        const chG = svgEl("g", { transform: `translate(${p.x.toFixed(1)}, ${p.y.toFixed(1)})` });
        if (kind === "main") {
          chG.appendChild(svgEl("circle", { cx: 0, cy: -3, r: 7.5, fill: "#3d1c12", stroke: "#ffd166", "stroke-width": 1 }));
          chG.appendChild(svgEl("circle", { cx: -2, cy: -5, r: 2, fill: "#b08968" }));
          bindGarnishClick(chG, deg, "🍫 丝滑松露巧克力球！", "#ffd166");
        } else {
          chG.appendChild(svgEl("polygon", { points: "-6,2 0,-9 6,2", fill: "#ffd166", opacity: 0.9 }));
          bindGarnishClick(chG, deg, "✨ 食用金箔脆片！", "#ffd166");
        }
        g.appendChild(chG);
      } else {
        const mG = svgEl("g", { transform: `translate(${p.x.toFixed(1)}, ${p.y.toFixed(1)})` });
        mG.appendChild(svgEl("circle", { cx: 0, cy: -3, r: kind === "main" ? 7 : 5, fill: kind === "main" ? "#fff5f7" : "#95d5b2", stroke: "rgba(0,0,0,0.08)" }));
        bindGarnishClick(mG, deg, kind === "main" ? "🍡 软糯白玉麻薯团子！" : "🍵 宇治抹茶生巧球！", "#95d5b2");
        g.appendChild(mG);
      }
    });

    if (rarity !== "common") {
      [178, 326, 86].forEach((rawDeg) => {
        const deg = isCut ? rawDeg : normDeg(rawDeg + rotDeg);
        if (isCut && !isAngleInRemaining(deg, cutA1, cutA2, missingSpan)) return;
        const mp = ptOnEllipse(cx, yTop, rx * 0.84, ry * 0.82, deg);
        const shellColor = rarity === "legendary" ? "#c77dff" : "#ff9ebb";
        const mac = svgEl("g", { transform: `translate(${mp.x.toFixed(1)}, ${(mp.y - 4).toFixed(1)})` });
        mac.appendChild(svgEl("ellipse", { cx: 0, cy: 3.5, rx: 9.5, ry: 4.2, fill: "rgba(0,0,0,0.16)" }));
        mac.appendChild(svgEl("ellipse", { cx: 0, cy: 2.2, rx: 8.8, ry: 4.0, fill: shadeHex(shellColor, -24) }));
        mac.appendChild(svgEl("rect", { x: -8.6, y: 0.4, width: 17.2, height: 2.2, rx: 1, fill: shadeHex(shellColor, 18), "stroke-dasharray": "1.5 1" }));
        mac.appendChild(svgEl("rect", { x: -8.2, y: -1.6, width: 16.4, height: 2.4, rx: 1.2, fill: "#fff8eb" }));
        mac.appendChild(svgEl("ellipse", { cx: 0, cy: -3.2, rx: 8.8, ry: 4.2, fill: shellColor }));
        mac.appendChild(svgEl("ellipse", { cx: -2.4, cy: -4.4, rx: 3.4, ry: 1.2, fill: "rgba(255,255,255,0.52)" }));
        bindGarnishClick(mac, deg, "🍬 法式马卡龙外酥里糯！", shellColor);
        g.appendChild(mac);
      });
    }

    if (rarity === "legendary") {
      [196, 344, 62].forEach((rawDeg, idx) => {
        const deg = isCut ? rawDeg : normDeg(rawDeg + rotDeg);
        if (isCut && !isAngleInRemaining(deg, cutA1, cutA2, missingSpan)) return;
        const sp = ptOnEllipse(cx, yTop, rx * 0.62, ry * 0.6, deg);
        const sg = svgEl("g", { transform: `translate(${sp.x.toFixed(1)}, ${(sp.y - 6).toFixed(1)}) rotate(${idx % 2 === 0 ? -12 : 14})` });
        sg.appendChild(svgEl("polygon", { points: "-6,6 -2,-12 5,-4 7,6", fill: "rgba(216, 168, 255, 0.58)", stroke: "#ffe8a3", "stroke-width": 1.1 }));
        sg.appendChild(svgEl("line", { x1: -2, y1: -11, x2: 1, y2: 5, stroke: "rgba(255,255,255,0.7)", "stroke-width": 0.9 }));
        bindGarnishClick(sg, deg, "💎 水晶琥珀糖片闪烁微光！", "#e0aaff");
        g.appendChild(sg);
      });
    }

    return g;
  }

  function buildPlatedSlice(flavor) {
    cakeSliceGroup.innerHTML = "";
    if (!state.plateHasSlice) return;

    const g = svgEl("g", { filter: "url(#softShadow)" });
    const bites = state.sliceBites || 0;

    function addWedgeTier({ tipX, tipYTop, height, length, backSpreadX, backSpreadY, ext, layers, clipId, tierName }) {
      const frontX = tipX + length;
      const frontYTop = tipYTop + 14;
      const backX = tipX + length * 0.88 + backSpreadX;
      const backYTop = tipYTop - backSpreadY;
      const frontYBot = frontYTop + height;
      const backYBot = backYTop + height;

      const crustClipId = `${clipId}-crust-clip`;
      const crustPathD = `M${frontX},${frontYTop} Q${frontX + 18},${(frontYTop + backYTop) * 0.5} ${backX},${backYTop} L${backX},${backYBot} Q${frontX + 18},${(frontYBot + backYBot) * 0.5} ${frontX},${frontYBot} Z`;
      const crustGradId = `${clipId}-crust`;

      const defs = svgEl("defs");
      const grad = svgEl("linearGradient", { id: crustGradId, x1: "0%", y1: "0%", x2: "100%", y2: "0%" });
      grad.appendChild(svgEl("stop", { offset: "0%", "stop-color": ext.bodyLight }));
      grad.appendChild(svgEl("stop", { offset: "100%", "stop-color": ext.bodyDark }));
      defs.appendChild(grad);

      const crustClip = svgEl("clipPath", { id: crustClipId });
      crustClip.appendChild(svgEl("path", { d: crustPathD }));
      defs.appendChild(crustClip);
      g.appendChild(defs);

      g.appendChild(svgEl("path", { d: crustPathD, fill: `url(#${crustGradId})` }));

      const dripGroup = svgEl("g", { "clip-path": `url(#${crustClipId})` });
      dripGroup.appendChild(
        svgEl("path", {
          d: `M${frontX - 2},${frontYTop - 2} L${backX + 4},${backYTop - 2} L${backX + 4},${backYTop + 14} Q${(frontX + backX) * 0.5 + 8},${frontYTop + 26} ${frontX + 10},${frontYTop + 10} Q${frontX + 5},${frontYTop + 22} ${frontX - 2},${frontYTop + 14} Z`,
          fill: ext.dripColor,
        })
      );
      g.appendChild(dripGroup);

      g.appendChild(
        svgEl("path", {
          d: `M${tipX},${tipYTop} L${frontX},${frontYTop} Q${frontX + 18},${(frontYTop + backYTop) * 0.5} ${backX},${backYTop} Z`,
          fill: ext.topColor,
          stroke: "rgba(255,255,255,0.45)",
          "stroke-width": 0.9,
        })
      );

      const pTip = { x: tipX, yOffset: 0 };
      const pFront = { x: frontX, yOffset: frontYTop - tipYTop };
      g.appendChild(buildCrossSectionGroup(pTip, pFront, tipYTop, height, layers, clipId, 4, tierName, false));
      g.appendChild(svgEl("circle", { cx: frontX + 6, cy: frontYBot - 1, r: 4.5, fill: ext.pipingColor }));
    }

    if (bites < 3) {
      addWedgeTier({
        tipX: bites === 2 ? 444 : 416, tipYTop: 314, height: 68, length: bites === 2 ? 64 : 92,
        backSpreadX: 8, backSpreadY: 16, ext: flavor.bottomExterior, layers: flavor.bottomLayers, clipId: "slice-bot-clip", tierName: "bottom",
      });
    }

    if (bites === 0) {
      addWedgeTier({
        tipX: 428, tipYTop: 256, height: 58, length: 66, backSpreadX: 6, backSpreadY: 12,
        ext: flavor.topExterior, layers: flavor.topLayers, clipId: "slice-top-clip", tierName: "top",
      });
      const sliceTopGar = svgEl("g", { transform: "translate(476, 258)" });
      sliceTopGar.appendChild(svgEl("path", { d: "M-7,2 Q-8,-9 0,-11 Q8,-9 7,2 Q0,7 -7,2 Z", fill: flavor.topExterior.accentColor }));
      sliceTopGar.appendChild(svgEl("path", { d: "M-4,-9 L0,-13 L4,-9 Z", fill: "#2d6a4f" }));
      g.appendChild(sliceTopGar);
    } else if (bites === 1) {
      addWedgeTier({
        tipX: 448, tipYTop: 258, height: 56, length: 46, backSpreadX: 5, backSpreadY: 10,
        ext: flavor.topExterior, layers: flavor.topLayers, clipId: "slice-top-clip", tierName: "top",
      });
    }

    if (bites >= 1) {
      const crumbSpots = [
        [434, 386, flavor.topLayers[1]?.color || "#f6d294"],
        [446, 391, flavor.topLayers[2]?.color || "#ff6b9d"],
        [462, 388, flavor.bottomLayers[2]?.color || "#ffd166"],
        [488, 393, flavor.bottomLayers[1]?.color || "#6f3a2a"],
        [454, 384, "#fff6ea"],
      ];
      crumbSpots.forEach(([cx, cy, color], idx) => {
        if (bites === 1 && idx > 2) return;
        g.appendChild(svgEl("circle", { cx, cy, r: idx % 2 === 0 ? 2.6 : 1.9, fill: color, opacity: 0.92 }));
      });
    }

    g.appendChild(
      svgEl("ellipse", {
        cx: 474, cy: bites < 2 ? 330 : 374, rx: 68, ry: bites < 2 ? 66 : 32, fill: "transparent",
      })
    );

    cakeSliceGroup.appendChild(g);
  }

  // ====== Render Aura & Interactive Charms (Rare / Legendary) ======
  function renderRarityExtras(cake) {
    cakeAuraGroup.innerHTML = "";
    cakeCharmsGroup.innerHTML = "";

    if (cake.rarity === "rare") {
      cakeAuraGroup.appendChild(
        svgEl("circle", {
          class: "aura-ring", cx: 268, cy: 230, r: 158,
          fill: "none", stroke: cake.primaryColor, "stroke-width": 1.6, "stroke-dasharray": "8 10", opacity: 0.48,
        })
      );
    } else if (cake.rarity === "legendary") {
      cakeAuraGroup.appendChild(
        svgEl("circle", {
          class: "aura-ring", cx: 268, cy: 224, r: 176,
          fill: "none", stroke: "#ffd166", "stroke-width": 2.2, "stroke-dasharray": "12 8 3 8", opacity: 0.72,
        })
      );
      cakeAuraGroup.appendChild(
        svgEl("circle", { cx: 268, cy: 224, r: 152, fill: "none", stroke: "#c77dff", "stroke-width": 1.4, opacity: 0.45 })
      );
    }

    if (cake.rarity !== "common") {
      const charmPositions =
        cake.rarity === "legendary"
          ? [
              { x: 112, y: 184, freq: NOTE.C5 },
              { x: 102, y: 274, freq: NOTE.E5 },
              { x: 422, y: 176, freq: NOTE.G5 },
              { x: 432, y: 264, freq: NOTE.A5 },
              { x: 268, y: 36, freq: NOTE.F5 },
            ]
          : [
              { x: 116, y: 204, freq: NOTE.C5 },
              { x: 418, y: 196, freq: NOTE.F5 },
              { x: 122, y: 294, freq: NOTE.A4 },
            ];

      charmPositions.forEach((pos, idx) => {
        const cg = svgEl("g", {
          class: "cake-charm",
          style: `animation-delay: ${idx * 0.45}s`,
          transform: `translate(${pos.x}, ${pos.y})`,
        });
        cg.appendChild(
          svgEl("polygon", {
            points: "0,-20 17,-7 11,16 -11,16 -17,-7",
            fill: cake.rarity === "legendary" ? "rgba(255, 209, 102, 0.28)" : "rgba(179, 136, 255, 0.24)",
            stroke: cake.rarity === "legendary" ? "#ffd166" : cake.primaryColor,
            "stroke-width": 1.6,
          })
        );
        cg.appendChild(svgEl("polygon", { points: "0,-14 11,-4 7,10 -7,10 -11,-4", fill: "none", stroke: "rgba(255,255,255,0.45)", "stroke-width": 0.8 }));
        cg.appendChild(svgEl("text", { x: 0, y: 6, "text-anchor": "middle", "font-size": 15 }, [cake.charmIcon || "✨"]));
        cg.addEventListener("click", (e) => {
          e.stopPropagation();
          const ctx = ensureAudioContext();
          if (ctx) playLeadVoice(pos.freq, ctx.currentTime + 0.01, 0.5, 0.24);
          spawnFireworkBurst(fxCanvas.width * (pos.x / 600), fxCanvas.height * 0.42, 22);
          statusMessage.textContent =
            cake.rarity === "legendary"
              ? "🌟 星愿宝石闪烁共鸣！把宇宙的星光祝福送给 skc ✨"
              : `✨ 点击了${cake.name}专属饰物，触发幸运小烟花！`;
        });
        cakeCharmsGroup.appendChild(cg);
      });
    }
  }

  // ====== Render Candles & Topper ======
  const CANDLE_COLORS = [
    ["#ff7eb3", "#fff4f8"],
    ["#ffd166", "#fff9e6"],
    ["#64dfdf", "#ecffff"],
    ["#b388ff", "#f6f0ff"],
    ["#ff9770", "#fff2ec"],
  ];
  const CANDLE_ANGLES = [165, 205, 250, 295, 338];
  const CANDLE_HEIGHTS = [42, 46, 50, 46, 42];

  function renderCandlesAndTopper(cake, slicesLeft, rotDeg = 0) {
    cakeCandlesGroup.innerHTML = "";
    if (slicesLeft === 0) return;

    const isCut = slicesLeft < 6;
    const missingSpan = (6 - slicesLeft) * 60;
    const cutA1 = 44;
    const cutA2 = normDeg(cutA1 + missingSpan);

    // Topper stays centered only if center sector isn't totally empty
    if (slicesLeft >= 2) {
      const topper = svgEl("g", { transform: "translate(268, 76)" });
      topper.appendChild(svgEl("line", { x1: -18, y1: -2, x2: -18, y2: 64, stroke: "#d49b35", "stroke-width": 2 }));
      topper.appendChild(svgEl("line", { x1: 18, y1: -2, x2: 18, y2: 64, stroke: "#d49b35", "stroke-width": 2 }));

      if (cake.rarity === "legendary") {
        const crown = svgEl("g", { class: "cake-crown-hit", transform: "translate(0, -46)" });
        // Radiant starburst behind crown
        crown.appendChild(svgEl("circle", { cx: 0, cy: 0, r: 22, fill: "rgba(255, 209, 102, 0.16)" }));
        crown.appendChild(
          svgEl("path", {
            d: "M-18,8 L-22,-10 L-9,-2 L0,-16 L9,-2 L22,-10 L18,8 Z",
            fill: "url(#goldRimGrad)", stroke: "#fff3b0", "stroke-width": 1.2, filter: "url(#softShadow)",
          })
        );
        crown.appendChild(svgEl("rect", { x: -18, y: 6, width: 36, height: 5, rx: 2.5, fill: "#d49b35" }));
        crown.appendChild(svgEl("circle", { cx: 0, cy: -16, r: 2.6, fill: "#fff8e8" }));
        crown.appendChild(svgEl("circle", { cx: -22, cy: -10, r: 2.1, fill: "#ffe8a3" }));
        crown.appendChild(svgEl("circle", { cx: 22, cy: -10, r: 2.1, fill: "#ffe8a3" }));
        crown.appendChild(svgEl("circle", { cx: 0, cy: 1, r: 3.2, fill: "#ff4d79", stroke: "#fff5d6", "stroke-width": 0.7 }));
        crown.appendChild(svgEl("circle", { cx: -10, cy: 2, r: 2.2, fill: "#72efdd" }));
        crown.appendChild(svgEl("circle", { cx: 10, cy: 2, r: 2.2, fill: "#72efdd" }));
        crown.addEventListener("click", (e) => {
          e.stopPropagation();
          startTenSecondFireworks();
          playRevealChime("legendary");
          showCakeBubble(45, 16, "👑 皇冠星光全开！整片星河为你闪耀！", "#ffd166");
        });
        topper.appendChild(crown);
      }

      topper.appendChild(
        svgEl("text", {
          x: 0, y: -26, "text-anchor": "middle", fill: "#ffe8a3",
          "font-family": "Georgia, serif", "font-style": "italic", "font-size": 15,
        }, ["Happy Birthday"])
      );
      topper.appendChild(svgEl("rect", { x: -36, y: -21, width: 72, height: 24, rx: 12, fill: "url(#goldRimGrad)" }));
      topper.appendChild(svgEl("text", { x: 0, y: -4, "text-anchor": "middle", fill: "#2f1433", "font-size": 16, "font-weight": 800, "letter-spacing": 1.5 }, ["skc"]));
      cakeCandlesGroup.appendChild(topper);
    }

    CANDLE_ANGLES.forEach((rawDeg, idx) => {
      const deg = isCut ? rawDeg : normDeg(rawDeg + rotDeg);
      if (isCut && !isAngleInRemaining(deg, cutA1, cutA2, missingSpan)) return;

      const p = ptOnEllipse(268, 148, 66, 11, deg);
      const h = CANDLE_HEIGHTS[idx];
      const [cMain, cStripe] = CANDLE_COLORS[idx];
      const isLit = state.candlesLit[idx];

      const cg = svgEl("g", {
        class: `svg-candle${isLit ? " lit" : ""}`,
        "data-index": idx,
        transform: `translate(${p.x.toFixed(1)}, ${p.y.toFixed(1)})`,
      });

      cg.appendChild(svgEl("rect", { x: -5.5, y: -h, width: 11, height: h, rx: 3, fill: cMain, stroke: "rgba(0,0,0,0.12)", "stroke-width": 0.6 }));
      for (let sy = -h + 8; sy < -4; sy += 11) {
        cg.appendChild(svgEl("path", { d: `M-5.5,${sy} L5.5,${sy - 4} L5.5,${sy - 0.5} L-5.5,${sy + 3.5} Z`, fill: cStripe, opacity: 0.85 }));
      }
      cg.appendChild(svgEl("line", { x1: 0, y1: -h, x2: 0, y2: -h - 6, stroke: "#2b1d1d", "stroke-width": 1.8 }));
      cg.appendChild(svgEl("circle", { class: "svg-smoke", cx: 0, cy: -h - 12, r: 5, fill: "rgba(235, 235, 245, 0.6)" }));

      const flameG = svgEl("g", { class: "svg-flame-group", filter: "url(#flameGlow)" });
      flameG.appendChild(svgEl("circle", { cx: 0, cy: -h - 14, r: 12, fill: "rgba(255, 195, 70, 0.35)" }));
      flameG.appendChild(svgEl("path", { class: "svg-flame", d: `M0,${-h - 27} C6,${-h - 17} 6,${-h - 8} 0,${-h - 6} C-6,${-h - 8} -6,${-h - 17} 0,${-h - 27} Z`, fill: "#ff9f1c" }));
      flameG.appendChild(svgEl("path", { class: "svg-flame", d: `M0,${-h - 21} C3.2,${-h - 15} 3.2,${-h - 9} 0,${-h - 7} C-3.2,${-h - 9} -3.2,${-h - 15} 0,${-h - 21} Z`, fill: "#fff9cc" }));
      cg.appendChild(flameG);

      cg.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleSingleCandle(idx, cg);
      });
      cakeCandlesGroup.appendChild(cg);
    });
  }

  function renderCakeScene() {
    const cake = getCakeById(state.currentCakeId);
    const slicesLeft = getCakeSlicesLeft(cake.id);
    const rotDeg = slicesLeft === 6 ? state.turntableAngle : 0;

    cakeMainGroup.innerHTML = "";
    cakeSliceStatus.textContent = slicesLeft === 0 ? "已全部吃光光" : `剩余 ${slicesLeft} / 6 块`;

    if (slicesLeft === 0) {
      // Empty cake stand with sweet crumbs + click to bring a fresh cake!
      const emptyG = svgEl("g", { class: "cake-clickable-body cake-empty-reset", style: "cursor:pointer" });
      [
        [210, 336, cake.primaryColor],
        [246, 344, cake.topLayers[2]?.color || "#ff8fb1"],
        [292, 340, cake.bottomLayers[2]?.color || "#ffd166"],
        [318, 334, "#fff6ea"],
        [264, 332, cake.bottomLayers[1]?.color || "#6f3a2a"],
      ].forEach(([cx, cy, col], idx) => {
        emptyG.appendChild(svgEl("circle", { cx, cy, r: idx % 2 === 0 ? 3.2 : 2.2, fill: col, opacity: 0.88 }));
      });
      emptyG.appendChild(
        svgEl("rect", {
          x: 184, y: 274, width: 168, height: 36, rx: 18,
          fill: "rgba(24, 18, 52, 0.85)", stroke: "#ffd166", "stroke-width": 1.6,
        })
      );
      emptyG.appendChild(
        svgEl("text", { x: 268, y: 297, "text-anchor": "middle", fill: "#ffe8a3", "font-size": 14, "font-weight": 700 }, [
          "🎂 这款蛋糕已经吃光啦！",
        ])
      );
      cakeMainGroup.appendChild(emptyG);
    } else {
      cakeMainGroup.appendChild(
        buildCakeTier({
          idPrefix: "bot", cx: 268, yTop: 228, yBot: 328, rx: 126, ry: 24,
          ext: cake.bottomExterior, layers: cake.bottomLayers, slicesLeft, rarity: cake.rarity,
          rotDeg, withPlaque: true, tierName: "bottom",
        })
      );
      cakeMainGroup.appendChild(
        buildCakeTier({
          idPrefix: "top", cx: 268, yTop: 148, yBot: 226, rx: 86, ry: 17,
          ext: cake.topExterior, layers: cake.topLayers, slicesLeft, rarity: cake.rarity,
          rotDeg, withPlaque: false, tierName: "top",
        })
      );
      cakeMainGroup.appendChild(buildGarnish(268, 148, 86, 17, cake.topExterior.garnish, slicesLeft, cake.rarity, rotDeg));
    }

    buildPlatedSlice(cake);
    sliceAssembly.classList.toggle("is-cut", state.plateHasSlice);
    cakeSliceGroup.classList.toggle("bite-ready", state.plateHasSlice);

    renderRarityExtras(cake);
    renderCandlesAndTopper(cake, slicesLeft, rotDeg);

    panelTitle.textContent = cake.name;
    panelDesc.textContent =
      slicesLeft === 6
        ? `${cake.desc} 直接点击旋转中的蛋糕即可切开！`
        : slicesLeft === 0
          ? `你已经吃完了全部 6 块「${cake.name}」！点击主盘可再端上一个完整蛋糕。`
          : `已切开！主蛋糕还剩 ${slicesLeft}/6 块——可点击切面馅料或右侧小盘蛋糕块尝一口！`;

    renderFillingList(topFillingList, cake.topLayers);
    renderFillingList(bottomFillingList, cake.bottomLayers);

    if (cake.charmHint) {
      charmHintBox.textContent = cake.charmHint;
      charmHintBox.classList.remove("hidden");
    } else {
      charmHintBox.classList.add("hidden");
    }

    if (slicesLeft === 0) {
      cutBtnLabel.textContent = "再端一个完整蛋糕";
      cutHotspot.classList.remove("hidden");
      cutHotspot.innerHTML = "<span>🍰 再端一个完整蛋糕</span>";
    } else if (slicesLeft === 6) {
      cutBtnLabel.textContent = "切开蛋糕看夹心";
      cutHotspot.classList.remove("hidden");
      cutHotspot.innerHTML = "<span>🔪 点蛋糕切开品尝</span>";
      fortuneBox.classList.add("hidden");
    } else {
      cutBtnLabel.textContent = `再切一块 (${slicesLeft}/6)`;
      cutHotspot.classList.add("hidden");
    }
  }

  function renderFillingList(ul, layers) {
    ul.innerHTML = "";
    layers.forEach((layer) => {
      const li = document.createElement("li");
      li.className = "filling-item";
      li.innerHTML = `
        <span class="filling-swatch" style="background:${layer.color}"></span>
        <span>${layer.name}</span>
        <span class="filling-tag">${layer.tag}</span>
      `;
      ul.appendChild(li);
    });
  }

  function cutNextSlice() {
    if (state.slicingAnim) return;
    const cake = getCakeById(state.currentCakeId);
    const slicesLeft = getCakeSlicesLeft(cake.id);

    if (slicesLeft <= 0) {
      // Restore fresh full 6/6 cake and switch back to birthday waltz + turntable
      state.cakeSlicesMap[cake.id] = 6;
      state.plateHasSlice = false;
      state.sliceBites = 0;
      saveProgress();
      renderCakeScene();
      syncTurntableState();
      switchMusicTrack("birthday");
      statusMessage.textContent = `🎂 又端上一颗完整的「${cake.name}」，音乐切回《祝你生日快乐》✨`;
      return;
    }

    stopTurntable();
    state.turntableAngle = 0;
    state.slicingAnim = true;
    state.pointerDownOnCake = false;
    const wasCompleted = isRoundFullyCompleted();
    if (!state.cutCakeIds.includes(cake.id)) {
      state.cutCakeIds.push(cake.id);
      saveProgress();
      updateCollectionUI();
    }

    cakeKnife.classList.remove("slicing");
    void cakeKnife.offsetWidth;
    cakeKnife.classList.add("slicing");
    playSliceSound();

    if (state.sliceTimerId !== null) {
      clearTimeout(state.sliceTimerId);
      state.sliceTimerId = null;
    }

    state.sliceTimerId = window.setTimeout(() => {
      state.sliceTimerId = null;
      const nextLeft = slicesLeft - 1;
      state.cakeSlicesMap[cake.id] = nextLeft;
      state.plateHasSlice = true;
      state.sliceBites = 0;
      state.cutCount += 1;
      state.slicingAnim = false;

      if (!state.cutCakeIds.includes(cake.id)) {
        state.cutCakeIds.push(cake.id);
      }
      saveProgress();
      updateCollectionUI();

      if (cakeStage.classList.contains("hidden") || state.currentCakeId !== cake.id) {
        return;
      }

      renderCakeScene();
      switchMusicTrack(cake.id);

      fortuneText.textContent = FORTUNES[(state.cutCount - 1) % FORTUNES.length];
      fortuneBox.classList.remove("hidden");

      cakeSvg.classList.remove("celebrate-bounce");
      void cakeSvg.offsetWidth;
      cakeSvg.classList.add("celebrate-bounce");

      spawnConfettiCannon(cake.rarity === "legendary" ? 70 : 34, "simple");
      const trackTitle = CAKE_TRACKS[cake.id]?.title || cake.name;
      const justUnlockedAll = !wasCompleted && isRoundFullyCompleted();
      if (justUnlockedAll) {
        showCakeBubble(50, 26, "🏆 7 款全部切完！已解锁「开启新一轮 / 重置本轮」🎉", "#ffd166");
        statusMessage.textContent = `🏆 全部 7 款蛋糕都已切开品尝！现在可以点击「🔄 开启新一轮」或打开「📖 图鉴」重置本轮 ✨`;
      } else {
        showCakeBubble(78, 62, "🍴 点切块可以尝一口哦！", cake.primaryColor);
        statusMessage.textContent =
          nextLeft === 0
            ? `🍰 切下最后一块「${cake.name}」！专属曲目《${trackTitle}》演奏中 🎵`
            : `🍰 已切下第 ${6 - nextLeft} 块「${cake.name}」（主蛋糕还剩 ${nextLeft}/6 块），正在演奏《${trackTitle}》🎵`;
      }
    }, 480);
  }

  function handleSliceBiteClick(e) {
    if (!state.plateHasSlice || state.slicingAnim) return;
    e.stopPropagation();

    const cake = getCakeById(state.currentCakeId);
    const slicesLeft = getCakeSlicesLeft(cake.id);

    if (state.sliceBites >= 3) {
      if (slicesLeft > 0) {
        showCakeBubble(76, 68, "😋 光盘啦！点左边主蛋糕再切一块吧～", "#ffd166");
        statusMessage.textContent = `😋 盘子已经空啦！点击主蛋糕还可以再切 1 块（还剩 ${slicesLeft}/6 块）`;
      } else {
        showCakeBubble(76, 68, "🎂 整颗都吃光啦！点蛋糕台再端一个～", "#ffd166");
        statusMessage.textContent = "🎂 整颗蛋糕都吃光啦！点击蛋糕台可以再端上一个完整的";
      }
      return;
    }

    state.sliceBites += 1;
    buildPlatedSlice(cake);

    if (sliceFork) {
      sliceFork.classList.remove("fork-dip");
      void sliceFork.getBoundingClientRect();
      sliceFork.classList.add("fork-dip");
    }

    playBiteSound(state.sliceBites);
    spawnCrumbBurst(cake);

    if (state.sliceBites === 1) {
      const topMain = cake.topLayers[2] || cake.topLayers[1];
      showCakeBubble(78, 60, `🍴 第一口：${topMain.name}太绵密啦！`, topMain.color);
      statusMessage.textContent = `🍴 尝到上层「${topMain.name}」，甜度刚刚好～`;
    } else if (state.sliceBites === 2) {
      const botMain = cake.bottomLayers[2] || cake.bottomLayers[1];
      showCakeBubble(78, 66, `😋 第二口：${botMain.name}超惊喜！`, botMain.color);
      statusMessage.textContent = `😋 尝到下层「${botMain.name}」，层次超丰富！`;
    } else {
      showCakeBubble(78, 72, slicesLeft > 0 ? "✨ 吃光光！点主蛋糕再切下一块～" : "🎂 整颗吃光光啦！", "#ffd166");
      statusMessage.textContent =
        slicesLeft > 0
          ? `✨ 这块吃光光啦！点主蛋糕再切下一块（主蛋糕还剩 ${slicesLeft}/6 块）`
          : "🎂 6 块蛋糕全部吃光光啦！点击蛋糕台可再端一个完整蛋糕";
    }
  }

  // ====== Mini-Card & Mystery `?` Codex (with Gated Reset) ======
  function openMiniCard(cake, fromUnboxing = false) {
    const rMeta = RARITY_META[cake.rarity];
    minicardShell.className = `minicard-shell tier-${cake.rarity}`;
    minicardRarity.className = `rarity-badge ${rMeta.badgeClass}`;
    minicardRarity.textContent = `${rMeta.icon} ${rMeta.label}`;
    const total = CAKE_MODELS.length;
    minicardSerial.textContent = `#${String(cake.serial).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    minicardEmblem.textContent = cake.emblem;
    minicardEmblem.style.borderColor = cake.primaryColor;
    minicardEmblem.style.boxShadow = `0 0 24px ${cake.primaryColor}66`;
    minicardTitle.textContent = cake.name;
    minicardSub.textContent = `专属主色：${cake.colorName} · 双层共 ${cake.topLayers.length + cake.bottomLayers.length} 层夹心`;

    minicardNotes.innerHTML = "";
    [...cake.topLayers.slice(1, 4), ...cake.bottomLayers.slice(2, 4)].forEach((l) => {
      const span = document.createElement("span");
      span.className = "minicard-note-tag";
      span.textContent = l.name;
      minicardNotes.appendChild(span);
    });

    minicardBlessing.textContent = cake.blessing;
    minicardToCakeBtn.textContent = fromUnboxing ? "收下小卡并去切蛋糕 🍰" : "展示并品尝这款蛋糕 🍰";
    minicardToCakeBtn.onclick = () => {
      closeModal(minicardModal);
      showCakeStage(cake);
    };

    minicardModal.classList.remove("hidden");
  }

  function updateCollectionUI() {
    const total = CAKE_MODELS.length;
    const unlockedCount = state.unlockedIds.length;
    const cutCount = state.cutCakeIds.length;
    const allCompleted = isRoundFullyCompleted();

    codexCountEl.textContent = `${unlockedCount}/${total}`;
    codexProgressText.textContent = `${unlockedCount} / ${total}`;
    codexProgressFill.style.width = `${Math.round((unlockedCount / total) * 100)}%`;

    codexStats.classList.toggle("needs-cut-hint", unlockedCount >= total && !allCompleted);
    codexStats.textContent = allCompleted
      ? `🎉 已集齐全部 ${total} 款蛋糕，且每款都已切开品尝！现在可以点击「🔄 重置本轮」`
      : unlockedCount >= total
        ? `已拆开 ${unlockedCount}/${total} 款 · 已切开 ${cutCount}/${total} 款（还差 ${total - cutCount} 款未切，点击下方高亮「🔪 去切开」即可解锁重置！）`
        : `已拆开 ${unlockedCount}/${total} 款 · 已切开品尝 ${cutCount}/${total} 款`;

    // User Experience Mode: Reset button ONLY unlocks when all 7 are unpacked AND cut!
    codexResetBtn.classList.toggle("hidden", !allCompleted);
    completeBanner.classList.toggle("hidden", !allCompleted);
    codexCompleteMsg.classList.toggle("hidden", !allCompleted);
    if (cakeResetBtn) {
      cakeResetBtn.classList.toggle("hidden", !allCompleted);
    }

    codexGrid.innerHTML = "";
    CAKE_MODELS.forEach((cake) => {
      const unlocked = state.unlockedIds.includes(cake.id);
      const hasBeenCut = state.cutCakeIds.includes(cake.id);
      const card = document.createElement("div");

      if (unlocked) {
        const rMeta = RARITY_META[cake.rarity];
        card.className = `codex-item unlocked-${cake.rarity}${!hasBeenCut ? " needs-cut" : ""}`;
        card.innerHTML = `
          <span class="rarity-badge ${rMeta.badgeClass}">${rMeta.label}</span>
          <div class="codex-icon" style="border-color:${cake.primaryColor}">${cake.emblem}</div>
          <div class="codex-name">${cake.name}</div>
          <div class="codex-tasted-tag">${hasBeenCut ? "🍰 已切开品尝" : "✨ 待切开品尝（解锁重置必切）"}</div>
          <div class="codex-item-actions">
            <button class="codex-mini-btn js-view-card" type="button">看小卡</button>
            <button class="codex-mini-btn${!hasBeenCut ? " btn-need-cut" : ""} js-show-cake" type="button">${hasBeenCut ? "切蛋糕" : "🔪 去切开"}</button>
          </div>
        `;
        card.querySelector(".js-view-card").addEventListener("click", () => {
          closeModal(codexModal);
          openMiniCard(cake, false);
        });
        card.querySelector(".js-show-cake").addEventListener("click", () => {
          closeModal(codexModal);
          showCakeStage(cake);
        });
      } else {
        // Mystery `?` card without spoiling name or rarity
        card.className = "codex-item locked";
        card.innerHTML = `
          <div class="codex-icon codex-icon-mystery">?</div>
          <div class="codex-name">神秘蛋糕 #${String(cake.serial).padStart(2, "0")}</div>
          <div class="codex-tasted-tag">拆开礼盒后揭晓</div>
        `;
      }
      codexGrid.appendChild(card);
    });
    updateBlindboxRoundAction();
  }

  function resetRound() {
    if (!isRoundFullyCompleted()) return;
    if (state.sliceTimerId !== null) {
      clearTimeout(state.sliceTimerId);
      state.sliceTimerId = null;
    }
    clearCinematicTimers();
    clearPendingMiniCardTimer();
    stopTenSecondFireworks();
    stopTurntable();
    state.isUnboxing = false;
    state.slicingAnim = false;
    state.pointerDownOnCake = false;
    state.cutCount = 0;
    state.openedBoxes = Array(7).fill(null);
    state.selectedBoxIndex = 0;
    state.roundDrawnIds = [];
    state.unlockedIds = [];
    state.cutCakeIds = [];
    state.cakeSlicesMap = {};
    state.plateHasSlice = false;
    state.sliceBites = 0;
    state.candlesLit = [true, true, true, true, true];
    state.onboardingDone = false;
    state.onboardingPhase = null;
    state.forcedGuide = false;
    state.guideStep = 0;
    saveProgress();
    updateCollectionUI();
    closeModal(codexModal);
    closeModal(minicardModal);
    closeModal(cardModal);
    closeModal(guideModal);
    showBlindBoxStage();
    statusMessage.textContent = "🎉 本轮已重置！正在重映专属开场仪式与玩法指引 ✨";
    window.scrollTo({ top: 0, behavior: "smooth" });
    playOpeningCinematic();
  }

  function closeModal(modalEl) {
    modalEl.classList.add("hidden");
  }

  // ====== Pre-Use Onboarding Guide (Forced on first visit) ======
  function renderGuideStep() {
    const step = GUIDE_STEPS[state.guideStep] || GUIDE_STEPS[0];
    guideStepBadge.textContent = `${state.guideStep + 1} / ${GUIDE_STEPS.length}`;
    guideStepIcon.textContent = step.icon;
    guideStepTitle.textContent = step.title;
    guideStepBody.innerHTML = step.body;

    guideDots.innerHTML = "";
    GUIDE_STEPS.forEach((_, idx) => {
      const dot = document.createElement("span");
      dot.className = `guide-dot${idx === state.guideStep ? " active" : ""}`;
      guideDots.appendChild(dot);
    });

    const isForced = state.forcedGuide;
    closeGuideBtn.classList.toggle("hidden", isForced);
    guideSkipBtn.classList.toggle("hidden", isForced);
    guidePrevBtn.classList.toggle("hidden", state.guideStep === 0);
    guideNextBtn.textContent = state.guideStep === GUIDE_STEPS.length - 1 ? "开始拆礼盒 🎁" : "下一步 →";
  }

  function openGuideModal(startStep = 0, forced = false) {
    state.guideStep = startStep;
    state.forcedGuide = forced;
    if (forced) state.onboardingPhase = "guide";
    renderGuideStep();
    guideModal.classList.remove("hidden");
  }

  function closeGuideModal(forceFinish = false) {
    if (state.forcedGuide && !forceFinish) return;
    closeModal(guideModal);
    state.forcedGuide = false;
    if (state.onboardingPhase === "guide") {
      state.onboardingPhase = null;
      state.onboardingDone = true;
      saveProgress();
      showBlindBoxStage();
    }
  }

  // ====== Lush Multi-Instrument Web Audio Engine (Stereo Hall Reverb + Lead + Arp + Pad) ======
  function createReverbImpulse(ctx, seconds = 2.1, decay = 2.5) {
    const rate = ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const impulse = ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        const env = Math.pow(1 - i / len, decay);
        data[i] = (Math.random() * 2 - 1) * env;
      }
    }
    return impulse;
  }

  function ensureAudioContext() {
    if (!state.audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0.54;

      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 3;

      const reverb = ctx.createConvolver();
      reverb.buffer = createReverbImpulse(ctx, 2.2, 2.6);
      const reverbFilter = ctx.createBiquadFilter();
      reverbFilter.type = "lowpass";
      reverbFilter.frequency.value = 3400;
      const reverbGain = ctx.createGain();
      reverbGain.gain.value = 0.34;

      reverb.connect(reverbFilter);
      reverbFilter.connect(reverbGain);
      reverbGain.connect(comp);
      master.connect(comp);
      comp.connect(ctx.destination);

      state.audioCtx = ctx;
      state.masterGain = master;
      state.reverbNode = reverb;
    }
    if (state.audioCtx.state === "suspended") {
      state.audioCtx.resume();
    }
    return state.audioCtx;
  }

  function registerVoice(nodes, stopAt) {
    const record = { nodes };
    state.activeVoices.add(record);
    const firstOsc = nodes.find((n) => typeof n.stop === "function");
    if (firstOsc) {
      firstOsc.onended = () => state.activeVoices.delete(record);
    }
    nodes.forEach((n) => {
      if (typeof n.start === "function" && typeof n.stop === "function") {
        n.stop(stopAt);
      }
    });
  }

  function playLeadVoice(freq, startTime, duration, volume = 0.24) {
    const ctx = state.audioCtx;
    if (!ctx || !state.masterGain || !freq) return;

    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const osc3 = ctx.createOscillator();

    if (state.toneMode === "musicbox") {
      // Celesta / Crystal Bell feel
      osc1.type = "sine";
      osc2.type = "triangle";
      osc3.type = "sine";
      osc1.frequency.setValueAtTime(freq, startTime);
      osc2.frequency.setValueAtTime(freq * 2, startTime);
      osc3.frequency.setValueAtTime(freq * 1.002, startTime);
      filter.frequency.setValueAtTime(4800, startTime);
      filter.frequency.exponentialRampToValueAtTime(2200, startTime + duration);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(volume * 0.42, startTime + duration * 0.45);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 1.25);

      const g2 = ctx.createGain();
      g2.gain.value = 0.14;
      const g3 = ctx.createGain();
      g3.gain.value = 0.45;
      osc1.connect(filter);
      osc2.connect(g2);
      g2.connect(filter);
      osc3.connect(g3);
      g3.connect(filter);
    } else {
      // Warm Rhodes / Felt Piano feel
      osc1.type = "triangle";
      osc2.type = "sine";
      osc3.type = "sine";
      osc1.frequency.setValueAtTime(freq, startTime);
      osc2.frequency.setValueAtTime(freq * 1.0025, startTime);
      osc3.frequency.setValueAtTime(freq * 2, startTime);
      filter.frequency.setValueAtTime(2900, startTime);
      filter.frequency.exponentialRampToValueAtTime(1100, startTime + duration * 0.9);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(volume * 0.95, startTime + 0.025);
      gain.gain.exponentialRampToValueAtTime(volume * 0.48, startTime + duration * 0.55);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 1.2);

      const g3 = ctx.createGain();
      g3.gain.value = 0.12;
      osc1.connect(filter);
      osc2.connect(filter);
      osc3.connect(g3);
      g3.connect(filter);
    }

    filter.connect(gain);
    gain.connect(state.masterGain);
    if (state.reverbNode) {
      const wet = ctx.createGain();
      wet.gain.value = 0.42;
      gain.connect(wet);
      wet.connect(state.reverbNode);
    }

    const stopAt = startTime + duration * 1.32;
    osc1.start(startTime);
    osc2.start(startTime);
    osc3.start(startTime);
    registerVoice([osc1, osc2, osc3, gain], stopAt);
  }

  function playArpVoice(freq, startTime, duration, volume = 0.095) {
    const ctx = state.audioCtx;
    if (!ctx || !state.masterGain || !freq) return;

    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2400, startTime);

    const osc = ctx.createOscillator();
    osc.type = state.toneMode === "musicbox" ? "sine" : "triangle";
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(0.45, duration * 1.35));

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(state.masterGain);
    if (state.reverbNode) {
      const wet = ctx.createGain();
      wet.gain.value = 0.36;
      gain.connect(wet);
      wet.connect(state.reverbNode);
    }

    const stopAt = startTime + Math.max(0.5, duration * 1.45);
    osc.start(startTime);
    registerVoice([osc, gain], stopAt);
  }

  function playPadVoice(freq, startTime, duration, volume = 0.052) {
    const ctx = state.audioCtx;
    if (!ctx || !state.masterGain || !freq) return;

    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(880, startTime);

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = "sine";
    osc2.type = "triangle";
    osc1.frequency.setValueAtTime(freq, startTime);
    osc2.frequency.setValueAtTime(freq * 1.004, startTime);

    const g2 = ctx.createGain();
    g2.gain.value = 0.32;

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + Math.min(0.45, duration * 0.25));
    gain.gain.setValueAtTime(volume * 0.85, startTime + duration * 0.72);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 1.08);

    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    filter.connect(gain);
    gain.connect(state.masterGain);

    const stopAt = startTime + duration * 1.12;
    osc1.start(startTime);
    osc2.start(startTime);
    registerVoice([osc1, osc2, gain], stopAt);
  }

  function playSnipSound() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.01;
    playLeadVoice(NOTE.G5, now, 0.14, 0.16);
    playLeadVoice(NOTE.C5, now + 0.08, 0.16, 0.14);
  }

  function playErrorTick() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    playLeadVoice(NOTE.C4, ctx.currentTime + 0.01, 0.16, 0.12);
  }

  function playRevealChime(rarity) {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.02;
    const seq =
      rarity === "legendary"
        ? [NOTE.C4, NOTE.F4, NOTE.A4, NOTE.C5, NOTE.F5, NOTE.A5, NOTE.C6]
        : rarity === "rare"
          ? [NOTE.F4, NOTE.A4, NOTE.C5, NOTE.F5]
          : [NOTE.C4, NOTE.F4, NOTE.A4];
    seq.forEach((f, idx) => playLeadVoice(f, now + idx * 0.075, 0.55, 0.2));
  }

  function playSparkleChime() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    [NOTE.F4, NOTE.A4, NOTE.C5, NOTE.F5].forEach((freq, idx) => {
      playLeadVoice(freq, ctx.currentTime + 0.02 + idx * 0.08, 0.55, 0.2);
    });
  }

  function playSliceSound() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.02;
    playLeadVoice(NOTE.C5, now, 0.22, 0.14);
    playLeadVoice(NOTE.F5, now + 0.38, 0.35, 0.18);
  }

  function playBiteSound(biteIndex) {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.01;
    const pitches = [NOTE.E5, NOTE.G5, NOTE.A5];
    const f = pitches[(biteIndex - 1) % pitches.length] || NOTE.E5;
    playLeadVoice(f, now, 0.18, 0.16);
    playLeadVoice(f * 1.25, now + 0.07, 0.24, 0.12);
  }

  function getActiveTrack() {
    if (state.currentTrackKey && state.currentTrackKey !== "birthday" && CAKE_TRACKS[state.currentTrackKey]) {
      return CAKE_TRACKS[state.currentTrackKey];
    }
    return TRACK_BIRTHDAY;
  }

  function fadeActiveVoices() {
    if (state.measureTimerId !== null) {
      clearTimeout(state.measureTimerId);
      state.measureTimerId = null;
    }
    state.scheduledNoteTimers.forEach((id) => clearTimeout(id));
    state.scheduledNoteTimers = [];

    if (state.audioCtx) {
      const now = state.audioCtx.currentTime;
      state.activeVoices.forEach(({ nodes }) => {
        nodes.forEach((n) => {
          try {
            if (n.gain) {
              n.gain.cancelScheduledValues(now);
              n.gain.setTargetAtTime(0.0001, now, 0.03);
            } else if (typeof n.stop === "function") {
              n.stop(now + 0.09);
            }
          } catch (_) {}
        });
      });
      state.activeVoices.clear();
    }
  }

  function switchMusicTrack(trackKey) {
    const targetKey = trackKey && CAKE_TRACKS[trackKey] ? trackKey : "birthday";
    if (state.currentTrackKey === targetKey) {
      updateMusicUI();
      return;
    }
    state.currentTrackKey = targetKey;
    state.measureIndex = 0;
    fadeActiveVoices();
    updateMusicUI();
    if (state.musicPlaying) {
      scheduleNextMeasure();
    }
  }

  function scheduleNextMeasure() {
    if (!state.musicPlaying) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const track = getActiveTrack();
    const m = track.measures[state.measureIndex % track.measures.length];
    const beatSec = track.beatSeconds;
    const measureDur = m.totalBeats * beatSec;
    const t0 = ctx.currentTime + 0.04;

    // 1. Warm Pad Chord
    if (Array.isArray(m.pad)) {
      m.pad.forEach((nName) => {
        const freq = NOTE[nName];
        if (freq) playPadVoice(freq, t0, measureDur, 0.045);
      });
    }

    // 2. Flowing Harp Arpeggio
    if (Array.isArray(m.arp) && m.arp.length > 0) {
      const arpStep = measureDur / m.arp.length;
      m.arp.forEach((nName, idx) => {
        const freq = NOTE[nName];
        if (freq) playArpVoice(freq, t0 + idx * arpStep, arpStep, 0.088);
      });
    }

    // 3. Expressive Lead Melody + Visual Pulse
    let beatCursor = 0;
    m.melody.forEach(([nName, beats, vel = 0.8]) => {
      const dur = beats * beatSec;
      const offsetSec = beatCursor * beatSec;
      const freq = nName ? NOTE[nName] : null;
      if (freq) {
        playLeadVoice(freq, t0 + offsetSec, dur, 0.24 * vel);
        const timerId = window.setTimeout(() => {
          if (state.musicPlaying) pulseGlowAndNote();
        }, offsetSec * 1000);
        state.scheduledNoteTimers.push(timerId);
      }
      beatCursor += beats;
    });

    state.measureIndex = (state.measureIndex + 1) % track.measures.length;
    state.measureTimerId = window.setTimeout(() => {
      state.scheduledNoteTimers = [];
      scheduleNextMeasure();
    }, measureDur * 1000);
  }

  function startMusic() {
    const ctx = ensureAudioContext();
    if (!ctx) {
      nowPlaying.textContent = "当前浏览器不支持 Web Audio 音频播放";
      return;
    }
    if (state.musicPlaying) return;
    state.musicPlaying = true;
    updateMusicUI();
    scheduleNextMeasure();
  }

  function stopMusic() {
    state.musicPlaying = false;
    fadeActiveVoices();
    updateMusicUI();
  }

  function updateMusicUI() {
    const track = getActiveTrack();
    if (state.musicPlaying) {
      musicIcon.textContent = "🎵";
      musicLabel.textContent = "音乐: 开";
      musicToggleBtn.classList.remove("is-off");
      equalizer.classList.add("playing");
      const modeName = state.toneMode === "musicbox" ? "八音盒版" : "温暖琴声版";
      nowPlaying.textContent =
        state.currentTrackKey === "birthday"
          ? `正在演奏：${track.title} (${modeName})`
          : `正在演奏：${track.title} · 蛋糕专属旋律 (${modeName})`;
    } else {
      musicIcon.textContent = "🔇";
      musicLabel.textContent = "音乐: 关";
      musicToggleBtn.classList.add("is-off");
      equalizer.classList.remove("playing");
      nowPlaying.textContent = "音乐已暂停 · 点击右上角可继续播放";
    }
  }

  // ====== Floating Music Notes ======
  const NOTE_SYMBOLS = ["♪", "♫", "♩", "✨"];
  let noteThrottle = 0;

  function pulseGlowAndNote() {
    ambientGlow.classList.add("pulse");
    window.setTimeout(() => ambientGlow.classList.remove("pulse"), 180);
    if (cakeStage.classList.contains("hidden")) return;

    noteThrottle += 1;
    if (noteThrottle % 2 !== 0) return;

    const noteEl = document.createElement("span");
    noteEl.className = "floating-note";
    noteEl.textContent = NOTE_SYMBOLS[Math.floor(Math.random() * NOTE_SYMBOLS.length)];
    noteEl.style.left = `${20 + Math.random() * 52}%`;
    noteEl.style.top = `${18 + Math.random() * 24}%`;
    noteEl.style.setProperty("--drift-x", `${(Math.random() - 0.5) * 60}px`);
    notesLayer.appendChild(noteEl);
    window.setTimeout(() => noteEl.remove(), 2900);
  }

  // ====== Candles Logic ======
  function getLitCount() {
    return state.candlesLit.filter(Boolean).length;
  }

  function refreshCandleButtons() {
    const litCount = getLitCount();
    if (litCount === 0) {
      ambientGlow.classList.add("dimmed");
      blowBtn.classList.add("hidden");
      relightBtn.classList.remove("hidden");
    } else {
      ambientGlow.classList.remove("dimmed");
      blowBtn.classList.remove("hidden");
      relightBtn.classList.add("hidden");
    }
  }

  function toggleSingleCandle(idx, cg) {
    const wasLit = state.candlesLit[idx];
    state.candlesLit[idx] = !wasLit;
    cg.classList.toggle("lit", !wasLit);

    if (wasLit) {
      cg.classList.remove("smoking");
      void cg.getBoundingClientRect();
      cg.classList.add("smoking");
      window.setTimeout(() => cg.classList.remove("smoking"), 1400);
      if (getLitCount() === 0) {
        triggerCandleWishCelebration();
        playSparkleChime();
      }
    }
    refreshCandleButtons();
  }

  function blowAllCandles() {
    const candleNodes = Array.from(cakeCandlesGroup.querySelectorAll(".svg-candle"));
    let anyLit = false;
    candleNodes.forEach((node) => {
      const idx = Number(node.dataset.index);
      if (state.candlesLit[idx]) {
        anyLit = true;
        window.setTimeout(() => {
          state.candlesLit[idx] = false;
          node.classList.remove("lit");
          node.classList.add("smoking");
          window.setTimeout(() => node.classList.remove("smoking"), 1400);
          if (getLitCount() === 0) {
            refreshCandleButtons();
            triggerCandleWishCelebration();
            playSparkleChime();
          }
        }, idx * 95);
      }
    });
    if (anyLit && state.micActive) stopMicListening();
  }

  function relightAllCandles() {
    const candleNodes = Array.from(cakeCandlesGroup.querySelectorAll(".svg-candle"));
    state.candlesLit = [true, true, true, true, true];
    candleNodes.forEach((node, idx) => {
      window.setTimeout(() => {
        node.classList.add("lit");
        node.classList.remove("smoking");
        if (idx === candleNodes.length - 1) {
          refreshCandleButtons();
          statusMessage.textContent = "🕯️ 蜡烛重新点亮啦，再许一个生日愿望吧！";
        }
      }, idx * 75);
    });
  }

  // ====== Microphone Blow Detection ======
  async function startMicListening() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      statusMessage.textContent = "当前环境不支持麦克风检测，可直接点击「吹灭蜡烛」哦 🌬️";
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = ensureAudioContext();
      if (!ctx) return;

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      state.micStream = stream;
      state.micActive = true;
      micBtn.classList.add("listening");
      micLabel.textContent = "正在听吹气…";
      statusMessage.textContent = "对着麦克风轻轻吹一口气，吹灭蜡烛吧 🌬️";

      let blowFrames = 0;
      const detect = () => {
        if (!state.micActive) return;
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < 24; i++) sum += data[i];
        const avg = sum / 24;

        const litCandles = cakeCandlesGroup.querySelectorAll(".svg-candle.lit");
        const isSwaying = avg > 22;
        const tiltDeg = Math.min(26, Math.max(6, (avg - 18) * 0.48));
        litCandles.forEach((node) => {
          node.classList.toggle("wind-blowing", isSwaying);
          if (isSwaying) node.style.setProperty("--wind-tilt", `${tiltDeg.toFixed(1)}deg`);
        });

        blowFrames = avg > 62 ? blowFrames + 1 : Math.max(0, blowFrames - 1);
        if (blowFrames >= 6) {
          blowAllCandles();
          return;
        }
        state.micRafId = requestAnimationFrame(detect);
      };
      state.micRafId = requestAnimationFrame(detect);
    } catch (_) {
      statusMessage.textContent = "未获得麦克风权限，可直接点击「吹灭蜡烛」按钮 ✨";
      stopMicListening();
    }
  }

  function stopMicListening() {
    state.micActive = false;
    if (state.micRafId !== null) {
      cancelAnimationFrame(state.micRafId);
      state.micRafId = null;
    }
    if (state.micStream) {
      state.micStream.getTracks().forEach((t) => t.stop());
      state.micStream = null;
    }
    micBtn.classList.remove("listening");
    micLabel.textContent = "麦克风吹气";
    cakeCandlesGroup.querySelectorAll(".svg-candle").forEach((node) => node.classList.remove("wind-blowing"));
  }

  // ====== Dynamic Animated Background Engine (Tiered by Cake Rarity) ======
  const bgParticles = [];
  const bgMeteors = [];
  const bgStars = [];
  let bgFrameCount = 0;

  function setBgTheme(themeKey) {
    const key = BG_THEMES[themeKey] ? themeKey : "blindbox";
    if (state.currentBgTheme === key) return;
    state.currentBgTheme = key;
    const theme = BG_THEMES[key];
    document.documentElement.style.setProperty("--bg-deep", theme.bgDeep);
    document.documentElement.style.setProperty("--bg-mid", theme.bgMid);
    document.documentElement.style.setProperty("--bg-glow", theme.bgGlow);
    initBgParticles();
  }

  function initBgParticles() {
    bgStars.length = 0;
    bgParticles.length = 0;
    bgMeteors.length = 0;

    const w = bgCanvas.width;
    const h = bgCanvas.height;
    const theme = BG_THEMES[state.currentBgTheme] || BG_THEMES.blindbox;

    // Base twinkling stars (more abundant in galaxy theme)
    const starCount = theme.mode === "celestial_galaxy" ? 135 : 85;
    for (let i = 0; i < starCount; i++) {
      bgStars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.7 + Math.random() * (theme.mode === "celestial_galaxy" ? 2.2 : 1.7),
        alpha: 0.24 + Math.random() * 0.72,
        speed: 0.008 + Math.random() * 0.022,
        phase: Math.random() * Math.PI * 2,
      });
    }

    if (!theme.colors) return;

    const pCount =
      theme.mode === "celestial_galaxy"
        ? 56
        : theme.mode === "sakura_aurora" || theme.mode === "emerald_palace"
          ? 44
          : 26;

    for (let i = 0; i < pCount; i++) {
      bgParticles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: theme.mode === "bokeh" ? 10 + Math.random() * 24 : 3 + Math.random() * 6,
        vx: (Math.random() - 0.5) * 0.75,
        vy: theme.mode === "embers" || theme.mode === "sakura_aurora" ? -(0.35 + Math.random() * 0.8) : 0.35 + Math.random() * 0.85,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.04,
        phase: Math.random() * Math.PI * 2,
        color: theme.colors[i % theme.colors.length],
        kind: i % 3,
      });
    }
  }

  function renderBackground() {
    bgFrameCount += 1;
    const w = bgCanvas.width;
    const h = bgCanvas.height;
    const theme = BG_THEMES[state.currentBgTheme] || BG_THEMES.blindbox;
    bgCtx.clearRect(0, 0, w, h);

    // 1. Aurora / Light Beams / Nebula backdrop for Rare & Legendary
    if (theme.mode === "sakura_aurora") {
      const grad = bgCtx.createLinearGradient(0, 0, w, h * 0.65);
      const shift = Math.sin(bgFrameCount * 0.012) * 0.12;
      grad.addColorStop(0, "rgba(255, 143, 177, 0.14)");
      grad.addColorStop(0.5 + shift, "rgba(189, 224, 254, 0.12)");
      grad.addColorStop(1, "rgba(255, 209, 102, 0.06)");
      bgCtx.fillStyle = grad;
      bgCtx.fillRect(0, 0, w, h);
    } else if (theme.mode === "emerald_palace") {
      bgCtx.save();
      for (let b = 0; b < 3; b++) {
        const bx = w * (0.2 + b * 0.3) + Math.sin(bgFrameCount * 0.01 + b) * 35;
        const beam = bgCtx.createLinearGradient(bx, 0, bx + 140, h);
        beam.addColorStop(0, "rgba(255, 224, 130, 0.09)");
        beam.addColorStop(1, "rgba(128, 237, 153, 0)");
        bgCtx.fillStyle = beam;
        bgCtx.beginPath();
        bgCtx.moveTo(bx - 40, 0);
        bgCtx.lineTo(bx + 70, 0);
        bgCtx.lineTo(bx + 220, h);
        bgCtx.lineTo(bx + 20, h);
        bgCtx.closePath();
        bgCtx.fill();
      }
      bgCtx.restore();
    } else if (theme.mode === "celestial_galaxy") {
      // Swirling nebula glow + faint golden constellation lines
      const neb = bgCtx.createRadialGradient(
        w * (0.5 + Math.sin(bgFrameCount * 0.008) * 0.08),
        h * 0.36,
        20,
        w * 0.5,
        h * 0.4,
        Math.max(w, h) * 0.55
      );
      neb.addColorStop(0, "rgba(199, 125, 255, 0.22)");
      neb.addColorStop(0.45, "rgba(255, 209, 102, 0.09)");
      neb.addColorStop(1, "rgba(9, 6, 27, 0)");
      bgCtx.fillStyle = neb;
      bgCtx.fillRect(0, 0, w, h);

      bgCtx.strokeStyle = "rgba(255, 214, 130, 0.13)";
      bgCtx.lineWidth = 0.9;
      for (let i = 0; i < Math.min(24, bgStars.length - 1); i += 2) {
        const a = bgStars[i];
        const b = bgStars[i + 1];
        if (Math.hypot(a.x - b.x, a.y - b.y) < 160) {
          bgCtx.beginPath();
          bgCtx.moveTo(a.x, a.y);
          bgCtx.lineTo(b.x, b.y);
          bgCtx.stroke();
        }
      }

      // Periodic streaking shooting stars
      if (bgFrameCount % 85 === 0 && bgMeteors.length < 4) {
        bgMeteors.push({
          x: w * (0.2 + Math.random() * 0.7),
          y: h * (0.04 + Math.random() * 0.22),
          vx: -(6 + Math.random() * 5),
          vy: 3.5 + Math.random() * 3,
          life: 1,
        });
      }
      for (let i = bgMeteors.length - 1; i >= 0; i--) {
        const m = bgMeteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life -= 0.022;
        if (m.life <= 0) {
          bgMeteors.splice(i, 1);
          continue;
        }
        const grad = bgCtx.createLinearGradient(m.x, m.y, m.x - m.vx * 10, m.y - m.vy * 10);
        grad.addColorStop(0, `rgba(255, 243, 180, ${m.life})`);
        grad.addColorStop(1, "rgba(199, 125, 255, 0)");
        bgCtx.strokeStyle = grad;
        bgCtx.lineWidth = 2.4;
        bgCtx.beginPath();
        bgCtx.moveTo(m.x, m.y);
        bgCtx.lineTo(m.x - m.vx * 10, m.y - m.vy * 10);
        bgCtx.stroke();
      }
    }

    // 2. Twinkling Starfield
    for (const s of bgStars) {
      s.phase += s.speed;
      const a = Math.max(0.12, s.alpha + Math.sin(s.phase) * 0.28);
      bgCtx.beginPath();
      bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      bgCtx.fillStyle = `rgba(255, 244, 214, ${a.toFixed(3)})`;
      bgCtx.fill();
    }

    // 3. Theme-Specific Animated Particles
    for (const p of bgParticles) {
      p.phase += 0.02;
      p.rot += p.rotSpeed;
      p.x += p.vx + Math.sin(p.phase) * 0.35;
      p.y += p.vy;

      if (p.y < -30) p.y = h + 25;
      if (p.y > h + 30) p.y = -25;
      if (p.x < -30) p.x = w + 25;
      if (p.x > w + 30) p.x = -25;

      bgCtx.save();
      bgCtx.translate(p.x, p.y);
      bgCtx.rotate(p.rot);

      if (theme.mode === "bokeh") {
        bgCtx.globalAlpha = 0.08 + Math.sin(p.phase) * 0.04;
        bgCtx.fillStyle = p.color;
        bgCtx.beginPath();
        bgCtx.arc(0, 0, p.r, 0, Math.PI * 2);
        bgCtx.fill();
      } else if (theme.mode === "petals" || (theme.mode === "sakura_aurora" && p.kind !== 2)) {
        bgCtx.globalAlpha = 0.45;
        bgCtx.fillStyle = p.color;
        bgCtx.beginPath();
        bgCtx.ellipse(0, 0, p.r * 1.1, p.r * 0.55, 0, 0, Math.PI * 2);
        bgCtx.fill();
      } else if (theme.mode === "sakura_aurora" && p.kind === 2) {
        // Rising iridescent bubbles
        bgCtx.globalAlpha = 0.36;
        bgCtx.strokeStyle = "#fff5fa";
        bgCtx.lineWidth = 1.1;
        bgCtx.beginPath();
        bgCtx.arc(0, 0, p.r * 1.15, 0, Math.PI * 2);
        bgCtx.stroke();
      } else if (theme.mode === "emerald_palace") {
        bgCtx.globalAlpha = 0.52;
        bgCtx.fillStyle = p.color;
        bgCtx.beginPath();
        bgCtx.moveTo(0, -p.r);
        bgCtx.lineTo(p.r * 0.65, 0);
        bgCtx.lineTo(0, p.r);
        bgCtx.lineTo(-p.r * 0.65, 0);
        bgCtx.closePath();
        bgCtx.fill();
      } else if (theme.mode === "celestial_galaxy") {
        bgCtx.globalAlpha = 0.65 + Math.sin(p.phase) * 0.25;
        bgCtx.fillStyle = p.color;
        drawStarShape(bgCtx, 0, 0, p.r * 0.9, p.r * 0.36);
      } else {
        bgCtx.globalAlpha = 0.35 + Math.sin(p.phase) * 0.18;
        bgCtx.fillStyle = p.color;
        bgCtx.beginPath();
        bgCtx.arc(0, 0, p.r * 0.7, 0, Math.PI * 2);
        bgCtx.fill();
      }
      bgCtx.restore();
    }

    requestAnimationFrame(renderBackground);
  }

  // ====== Canvas: Confetti Cannons & 10s Fireworks ======
  const particles = [];
  const CELEBRATION_COLORS = ["#ffd166", "#ff6b9d", "#64dfdf", "#b388ff", "#ff9770", "#fff3b0", "#a7f3d0"];

  function spawnFireworkBurst(cx, cy, count = 48) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const speed = 2.4 + Math.random() * 5.6;
      particles.push({
        type: "spark",
        x: cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.072,
        friction: 0.985,
        size: 2.2 + Math.random() * 2.5,
        color: CELEBRATION_COLORS[Math.floor(Math.random() * CELEBRATION_COLORS.length)],
        life: 1,
        decay: 0.013 + Math.random() * 0.012,
      });
    }
  }

  function spawnConfettiCannon(count, styleTier, originSide = "center") {
    const w = fxCanvas.width;
    const h = fxCanvas.height;
    const shapes =
      styleTier === "simple"
        ? ["rect"]
        : styleTier === "rich"
          ? ["rect", "circle", "ribbon"]
          : ["rect", "circle", "ribbon", "star"];

    for (let i = 0; i < count; i++) {
      const shape = shapes[Math.floor(Math.random() * shapes.length)];
      let x = w * 0.5 + (Math.random() - 0.5) * 140;
      let y = h * 0.45;
      let vx = (Math.random() - 0.5) * 7.5;
      let vy = -5.5 - Math.random() * 6.5;

      if (originSide === "left") {
        x = w * 0.08;
        y = h * 0.72;
        vx = 3.5 + Math.random() * 7.5;
        vy = -7.5 - Math.random() * 7.0;
      } else if (originSide === "right") {
        x = w * 0.92;
        y = h * 0.72;
        vx = -3.5 - Math.random() * 7.5;
        vy = -7.5 - Math.random() * 7.0;
      }

      particles.push({
        type: "confetti",
        shape,
        x, y, vx, vy,
        gravity: 0.14,
        friction: 0.99,
        w: shape === "ribbon" ? 14 : 7 + Math.random() * 5,
        h: shape === "ribbon" ? 4 : 9 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.2,
        color: CELEBRATION_COLORS[Math.floor(Math.random() * CELEBRATION_COLORS.length)],
        life: 1,
        decay: 0.0042 + Math.random() * 0.0035,
      });
    }
  }

  function stopTenSecondFireworks() {
    if (state.fireworkTimerId !== null) {
      clearInterval(state.fireworkTimerId);
      state.fireworkTimerId = null;
    }
  }

  function startTenSecondFireworks() {
    stopTenSecondFireworks();
    const startMs = Date.now();
    const launch = () => {
      const w = fxCanvas.width;
      const h = fxCanvas.height;
      spawnFireworkBurst(w * (0.18 + Math.random() * 0.64), h * (0.14 + Math.random() * 0.34), 54);
    };

    launch();
    window.setTimeout(launch, 220);

    state.fireworkTimerId = window.setInterval(() => {
      if (Date.now() - startMs >= 10000) {
        stopTenSecondFireworks();
        return;
      }
      launch();
    }, 520);
  }

  function fireUnboxingCelebration(rarity) {
    if (rarity === "common") {
      spawnConfettiCannon(38, "simple", "center");
      spawnFireworkBurst(fxCanvas.width * 0.32, fxCanvas.height * 0.28, 38);
      window.setTimeout(() => spawnFireworkBurst(fxCanvas.width * 0.68, fxCanvas.height * 0.25, 38), 220);
    } else if (rarity === "rare") {
      spawnConfettiCannon(50, "rich", "left");
      spawnConfettiCannon(50, "rich", "right");
      spawnFireworkBurst(fxCanvas.width * 0.28, fxCanvas.height * 0.26, 46);
      window.setTimeout(() => spawnFireworkBurst(fxCanvas.width * 0.72, fxCanvas.height * 0.24, 46), 180);
      window.setTimeout(() => spawnFireworkBurst(fxCanvas.width * 0.5, fxCanvas.height * 0.2, 50), 420);
      window.setTimeout(() => spawnFireworkBurst(fxCanvas.width * 0.36, fxCanvas.height * 0.3, 42), 680);
    } else {
      spawnConfettiCannon(75, "legend", "left");
      spawnConfettiCannon(75, "legend", "right");
      window.setTimeout(() => spawnConfettiCannon(60, "legend", "center"), 450);
      startTenSecondFireworks();
    }
  }

  function triggerCandleWishCelebration() {
    cakeSvg.classList.remove("celebrate-bounce");
    void cakeSvg.offsetWidth;
    cakeSvg.classList.add("celebrate-bounce");

    spawnConfettiCannon(55, "rich", "center");
    const w = fxCanvas.width;
    const h = fxCanvas.height;
    spawnFireworkBurst(w * 0.28, h * 0.28, 44);
    window.setTimeout(() => spawnFireworkBurst(w * 0.72, h * 0.24, 48), 220);
    statusMessage.textContent = state.savedWish
      ? `🎂 愿望已许下：「${state.savedWish}」—— 祝 skc 梦想成真！✨`
      : `🎉 蜡烛已吹灭！${DEFAULT_WISH_TEXT}`;
  }

  function spawnCrumbBurst(cake) {
    const cx = fxCanvas.width * 0.68;
    const cy = fxCanvas.height * 0.56;
    const crumbColors = [
      cake.primaryColor,
      cake.topLayers[2]?.color || "#ff8fb1",
      cake.bottomLayers[2]?.color || "#ffd166",
      "#fff6ea",
    ];
    for (let i = 0; i < 16; i++) {
      particles.push({
        type: "confetti",
        shape: "circle",
        x: cx + (Math.random() - 0.5) * 32,
        y: cy + (Math.random() - 0.5) * 16,
        vx: (Math.random() - 0.5) * 4.8,
        vy: -2.4 - Math.random() * 3.6,
        gravity: 0.16,
        friction: 0.98,
        w: 6, h: 6, rot: 0, rotSpeed: 0,
        color: crumbColors[i % crumbColors.length],
        life: 0.95,
        decay: 0.02 + Math.random() * 0.012,
      });
    }
  }

  function drawStarShape(ctx, cx, cy, outerR, innerR) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (Math.PI * i) / 5 - Math.PI / 2;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  }

  function renderFx() {
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vx *= p.friction;
      p.vy = p.vy * p.friction + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;

      if (p.life <= 0 || p.y > fxCanvas.height + 40) {
        particles.splice(i, 1);
        continue;
      }

      fxCtx.save();
      fxCtx.globalAlpha = Math.max(0, p.life);
      if (p.type === "spark") {
        fxCtx.beginPath();
        fxCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        fxCtx.fillStyle = p.color;
        fxCtx.shadowBlur = 10;
        fxCtx.shadowColor = p.color;
        fxCtx.fill();
      } else {
        p.rot += p.rotSpeed;
        fxCtx.translate(p.x, p.y);
        fxCtx.rotate(p.rot);
        fxCtx.fillStyle = p.color;
        if (p.shape === "circle") {
          fxCtx.beginPath();
          fxCtx.arc(0, 0, p.w * 0.45, 0, Math.PI * 2);
          fxCtx.fill();
        } else if (p.shape === "star") {
          drawStarShape(fxCtx, 0, 0, p.w * 0.65, p.w * 0.28);
        } else {
          fxCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
      }
      fxCtx.restore();
    }

    requestAnimationFrame(renderFx);
  }

  function resizeCanvases() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
    initBgParticles();
  }

  // ====== Wish Card Storage ======
  function loadSavedWish() {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.wish);
      if (stored) {
        state.savedWish = stored;
        customWishInput.value = stored;
      }
    } catch (_) {}
  }

  function saveCustomWish() {
    const text = customWishInput.value.trim();
    state.savedWish = text;
    try {
      if (text) localStorage.setItem(STORAGE_KEYS.wish, text);
      else localStorage.removeItem(STORAGE_KEYS.wish);
    } catch (_) {}
    if (text) {
      statusMessage.textContent = `💌 专属愿望已保存：「${text}」✨`;
      spawnConfettiCannon(42, "rich", "center");
    }
    handleCardAccept();
  }

  // ====== Event Listeners ======
  startBtn.addEventListener("click", () => {
    if (state.started) return;
    state.started = true;
    introOverlay.classList.add("fade-out");
    startMusic();

    if (!state.onboardingDone) {
      playOpeningCinematic();
    } else {
      // Returning visit: smooth short celebratory burst straight to 7-box shelf
      spawnConfettiCannon(36, "rich", "center");
      showBlindBoxStage();
    }
  });

  // Auto-resume audio context on mobile touch/pointer if suspended
  document.addEventListener(
    "pointerdown",
    () => {
      if (state.musicPlaying && state.audioCtx && state.audioCtx.state === "suspended") {
        state.audioCtx.resume();
      }
    },
    { passive: true }
  );

  codexBtn.addEventListener("click", () => {
    updateCollectionUI();
    codexModal.classList.remove("hidden");
  });

  bannerResetBtn.addEventListener("click", resetRound);
  codexResetBtn.addEventListener("click", resetRound);
  if (codexCompleteResetBtn) codexCompleteResetBtn.addEventListener("click", resetRound);
  if (cakeResetBtn) cakeResetBtn.addEventListener("click", resetRound);

  nextBoxBtn.addEventListener("click", showBlindBoxStage);
  cutBtn.addEventListener("click", cutNextSlice);
  cutHotspot.addEventListener("click", cutNextSlice);
  cakeMainGroup.addEventListener("pointerdown", () => {
    state.pointerDownOnCake = true;
  });
  window.addEventListener("pointerup", () => {
    state.pointerDownOnCake = false;
  });
  window.addEventListener("pointercancel", () => {
    state.pointerDownOnCake = false;
  });
  cakeMainGroup.addEventListener("click", (e) => {
    if (e.target.closest(".cake-clickable-body") || e.target.closest(".cake-empty-reset")) {
      cutNextSlice();
    }
  });
  cakeSliceGroup.addEventListener("click", handleSliceBiteClick);
  viewMinicardBtn.addEventListener("click", () => openMiniCard(getCakeById(state.currentCakeId), false));

  musicToggleBtn.addEventListener("click", () => {
    if (state.musicPlaying) stopMusic();
    else startMusic();
  });

  toneToggleBtn.addEventListener("click", () => {
    state.toneMode = state.toneMode === "musicbox" ? "warm" : "musicbox";
    toneLabel.textContent = state.toneMode === "musicbox" ? "八音盒" : "暖心琴";
    updateMusicUI();
  });

  guideBtn.addEventListener("click", () => openGuideModal(0, false));
  closeGuideBtn.addEventListener("click", () => closeGuideModal(false));
  guideSkipBtn.addEventListener("click", () => closeGuideModal(false));
  guidePrevBtn.addEventListener("click", () => {
    if (state.guideStep > 0) {
      state.guideStep -= 1;
      renderGuideStep();
    }
  });
  guideNextBtn.addEventListener("click", () => {
    if (state.guideStep < GUIDE_STEPS.length - 1) {
      state.guideStep += 1;
      renderGuideStep();
    } else {
      closeGuideModal(true);
    }
  });

  blowBtn.addEventListener("click", blowAllCandles);
  relightBtn.addEventListener("click", relightAllCandles);

  micBtn.addEventListener("click", () => {
    if (state.micActive) {
      stopMicListening();
      refreshCandleButtons();
    } else {
      startMicListening();
    }
  });

  legendMeteorBtn.addEventListener("click", () => {
    startTenSecondFireworks();
    playRevealChime("legendary");
  });

  cardBtn.addEventListener("click", () => openWishCard(false));
  closeCardBtn.addEventListener("click", () => closeModal(cardModal));
  cardAcceptBtn.addEventListener("click", handleCardAccept);
  closeMinicardBtn.addEventListener("click", () => closeModal(minicardModal));
  closeCodexBtn.addEventListener("click", () => closeModal(codexModal));

  document.querySelectorAll(".modal-backdrop").forEach((bd) => {
    bd.addEventListener("click", () => {
      const target = bd.dataset.close;
      if (target === "minicard") closeModal(minicardModal);
      else if (target === "codex") closeModal(codexModal);
      else if (target === "card" && state.onboardingPhase !== "card") closeModal(cardModal);
      else if (target === "guide" && !state.forcedGuide) closeGuideModal(false);
    });
  });

  saveWishBtn.addEventListener("click", saveCustomWish);
  customWishInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") saveCustomWish();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal(minicardModal);
      closeModal(codexModal);
      if (state.onboardingPhase !== "card") closeModal(cardModal);
      if (!state.forcedGuide) closeGuideModal(false);
    }
  });

  window.addEventListener("resize", resizeCanvases);

  // ====== Initialize ======
  resizeCanvases();
  renderBackground();
  renderFx();
  loadSavedWish();
  loadProgress();
  updateCollectionUI();
  renderBlindBoxControls();
})();
