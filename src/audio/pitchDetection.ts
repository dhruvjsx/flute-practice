/**
 * Clean-room YIN / normalized-difference pitch detector + RMS loudness gate.
 * Pure TypeScript so it runs identically in Web Audio worklets/analysers and Node tests.
 */

export interface PitchDetectionOptions {
  sampleRate: number;
  minFrequency?: number;
  maxFrequency?: number;
  loudnessThreshold?: number;
  yinThreshold?: number;
}

export interface PitchDetectionFrame {
  frequencyHz: number | null;
  confidence: number;
  rms: number;
}

export function computeRms(samples: Float32Array | number[]): number {
  if (samples.length === 0) return 0;
  let sumSq = 0;
  for (let i = 0; i < samples.length; i++) {
    const s = samples[i];
    sumSq += s * s;
  }
  return Math.sqrt(sumSq / samples.length);
}

export function detectPitchYIN(
  samples: Float32Array | number[],
  options: PitchDetectionOptions
): PitchDetectionFrame {
  const {
    sampleRate,
    minFrequency = 150,
    maxFrequency = 2100,
    loudnessThreshold = 0.012,
    yinThreshold = 0.16,
  } = options;

  const rms = computeRms(samples);
  if (rms < loudnessThreshold || samples.length < 64) {
    return { frequencyHz: null, confidence: 0, rms };
  }

  const halfLen = Math.floor(samples.length / 2);
  const minTau = Math.max(2, Math.floor(sampleRate / maxFrequency));
  const maxTau = Math.min(halfLen - 2, Math.ceil(sampleRate / minFrequency));

  if (maxTau <= minTau + 2) {
    return { frequencyHz: null, confidence: 0, rms };
  }

  // Step 1 & 2: Difference function + Cumulative Mean Normalized Difference (CMNDF)
  const diff = new Float32Array(maxTau + 1);
  const cmndf = new Float32Array(maxTau + 1);
  cmndf[0] = 1;

  let runningSum = 0;
  for (let tau = 1; tau <= maxTau; tau++) {
    let sum = 0;
    for (let i = 0; i < halfLen; i++) {
      const delta = samples[i] - samples[i + tau];
      sum += delta * delta;
    }
    diff[tau] = sum;
    runningSum += sum;
    cmndf[tau] = runningSum > 0 ? (sum * tau) / runningSum : 1;
  }

  // Step 3: Find first local minimum below threshold
  let tauEstimate = -1;
  for (let tau = minTau; tau <= maxTau - 1; tau++) {
    if (cmndf[tau] < yinThreshold) {
      while (tau + 1 <= maxTau && cmndf[tau + 1] < cmndf[tau]) {
        tau++;
      }
      tauEstimate = tau;
      break;
    }
  }

  // Fallback: global minimum if nothing crossed yinThreshold cleanly (stricter confidence check)
  if (tauEstimate === -1) {
    let minVal = Infinity;
    for (let tau = minTau; tau <= maxTau; tau++) {
      if (cmndf[tau] < minVal) {
        minVal = cmndf[tau];
        tauEstimate = tau;
      }
    }
    if (minVal > 0.35 || tauEstimate <= minTau) {
      return { frequencyHz: null, confidence: 1 - Math.min(1, minVal), rms };
    }
  }

  // Step 4: Parabolic interpolation for sub-sample accuracy
  let refinedTau = tauEstimate;
  if (tauEstimate > minTau && tauEstimate < maxTau) {
    const s0 = cmndf[tauEstimate - 1];
    const s1 = cmndf[tauEstimate];
    const s2 = cmndf[tauEstimate + 1];
    const denom = 2 * (2 * s1 - s2 - s0);
    if (Math.abs(denom) > 1e-9) {
      const delta = (s2 - s0) / denom;
      if (Math.abs(delta) < 1) {
        refinedTau = tauEstimate + delta;
      }
    }
  }

  const frequencyHz = sampleRate / refinedTau;
  if (frequencyHz < minFrequency || frequencyHz > maxFrequency || !Number.isFinite(frequencyHz)) {
    return { frequencyHz: null, confidence: 0, rms };
  }

  const confidence = Math.max(0, Math.min(1, 1 - cmndf[tauEstimate]));
  return { frequencyHz, confidence, rms };
}

export class PitchSmoother {
  private buffer: number[] = [];
  private readonly windowSize: number;

  constructor(windowSize = 5) {
    this.windowSize = Math.max(1, windowSize);
  }

  push(hz: number | null): number | null {
    if (hz === null) {
      if (this.buffer.length > 0) this.buffer.shift();
      return this.buffer.length >= 2 ? this.median() : null;
    }
    this.buffer.push(hz);
    if (this.buffer.length > this.windowSize) {
      this.buffer.shift();
    }
    return this.median();
  }

  reset(): void {
    this.buffer = [];
  }

  private median(): number {
    const sorted = [...this.buffer].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 === 0
      ? (sorted[mid - 1] + sorted[mid]) / 2
      : sorted[mid];
  }
}
