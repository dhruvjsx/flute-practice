import { detectPitchYIN, PitchSmoother } from './pitchDetection';

type WebAudioContext = AudioContext;

function getAudioContextCtor(): (new () => WebAudioContext) | null {
  if (typeof globalThis === 'undefined') return null;
  const g = globalThis as unknown as {
    AudioContext?: new () => WebAudioContext;
    webkitAudioContext?: new () => WebAudioContext;
  };
  return g.AudioContext ?? g.webkitAudioContext ?? null;
}

class BansuriAudioEngine {
  private ctx: WebAudioContext | null = null;
  private droneNodes: { stop: () => void } | null = null;
  private micStream: MediaStream | null = null;
  private micSource: MediaStreamAudioSourceNode | null = null;
  private analyser: AnalyserNode | null = null;
  private micRafId: number | null = null;
  private smoother = new PitchSmoother(5);

  public isWebAudioSupported(): boolean {
    return getAudioContextCtor() !== null;
  }

  public isWebMicSupported(): boolean {
    return (
      typeof navigator !== 'undefined' &&
      Boolean(navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === 'function') &&
      this.isWebAudioSupported()
    );
  }

  private ensureContext(): WebAudioContext | null {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }
    const Ctor = getAudioContextCtor();
    if (!Ctor) return null;
    this.ctx = new Ctor();
    return this.ctx;
  }

  /**
   * Synthesize a warm, airy bamboo bansuri tone using fundamental + soft harmonics.
   */
  public playFluteNote(frequencyHz: number, durationSec: number): void {
    const ctx = this.ensureContext();
    if (!ctx || !Number.isFinite(frequencyHz) || frequencyHz <= 0) return;

    const now = ctx.currentTime;
    const dur = Math.max(0.12, durationSec);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.exponentialRampToValueAtTime(0.24, now + Math.min(0.06, dur * 0.2));
    masterGain.gain.setValueAtTime(0.22, now + Math.max(0.07, dur - 0.08));
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    // Subtle lowpass for warm bamboo timbre
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(4800, frequencyHz * 4.5), now);

    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(frequencyHz, now);

    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(frequencyHz * 2, now);
    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.12, now);

    // Gentle breath vibrato
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(4.8, now);
    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(frequencyHz * 0.004, now);
    lfo.connect(lfoGain);
    lfoGain.connect(osc1.frequency);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    lfo.start(now);
    osc1.stop(now + dur + 0.02);
    osc2.stop(now + dur + 0.02);
    lfo.stop(now + dur + 0.02);
  }

  public playMetronomeTick(accent = false): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(accent ? 1180 : 860, now);
    osc.frequency.exponentialRampToValueAtTime(accent ? 520 : 380, now + 0.045);

    gain.gain.setValueAtTime(accent ? 0.22 : 0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  public startDrone(saHz: number): void {
    this.stopDrone();
    const ctx = this.ensureContext();
    if (!ctx || !Number.isFinite(saHz) || saHz <= 0) return;

    // Gentle Sa (tonic) + Pa (5th) drone an octave below Madhya Sa
    const baseSa = saHz / 2;
    const basePa = baseSa * 1.5;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.055, ctx.currentTime + 0.5);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900, ctx.currentTime);

    const oscSa = ctx.createOscillator();
    oscSa.type = 'sawtooth';
    oscSa.frequency.setValueAtTime(baseSa, ctx.currentTime);

    const oscPa = ctx.createOscillator();
    oscPa.type = 'triangle';
    oscPa.frequency.setValueAtTime(basePa, ctx.currentTime);

    const paGain = ctx.createGain();
    paGain.gain.setValueAtTime(0.6, ctx.currentTime);

    oscSa.connect(filter);
    oscPa.connect(paGain);
    paGain.connect(filter);
    filter.connect(master);
    master.connect(ctx.destination);

    oscSa.start();
    oscPa.start();

    this.droneNodes = {
      stop: () => {
        try {
          const t = ctx.currentTime;
          master.gain.cancelScheduledValues(t);
          master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), t);
          master.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
          setTimeout(() => {
            try {
              oscSa.stop();
              oscPa.stop();
              master.disconnect();
            } catch {
              // ignore
            }
          }, 250);
        } catch {
          // ignore
        }
      },
    };
  }

  public stopDrone(): void {
    if (this.droneNodes) {
      this.droneNodes.stop();
      this.droneNodes = null;
    }
  }

  public async startMicCapture(
    onReading: (reading: { hz: number | null; rms: number; confidence: number }) => void
  ): Promise<{ ok: boolean; error?: string }> {
    this.stopMicCapture();
    if (!this.isWebMicSupported()) {
      return {
        ok: false,
        error: 'Live microphone pitch detection uses Web Audio on browsers. Use the Virtual Flute Pad below on this device.',
      };
    }
    const ctx = this.ensureContext();
    if (!ctx) {
      return { ok: false, error: 'AudioContext could not be initialized.' };
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });
      this.micStream = stream;
      this.micSource = ctx.createMediaStreamSource(stream);
      this.analyser = ctx.createAnalyser();
      this.analyser.fftSize = 4096;
      this.micSource.connect(this.analyser);
      this.smoother.reset();

      const buffer = new Float32Array(this.analyser.fftSize);
      const loop = () => {
        if (!this.analyser || !this.ctx) return;
        this.analyser.getFloatTimeDomainData(buffer);
        const frame = detectPitchYIN(buffer, {
          sampleRate: this.ctx.sampleRate,
          minFrequency: 160,
          maxFrequency: 2100,
          loudnessThreshold: 0.012,
          yinThreshold: 0.16,
        });
        const smoothed = this.smoother.push(frame.frequencyHz);
        onReading({
          hz: smoothed,
          rms: frame.rms,
          confidence: frame.confidence,
        });
        this.micRafId = requestAnimationFrame(loop);
      };
      this.micRafId = requestAnimationFrame(loop);
      return { ok: true };
    } catch (err) {
      this.stopMicCapture();
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Microphone permission denied.',
      };
    }
  }

  public stopMicCapture(): void {
    if (this.micRafId !== null) {
      cancelAnimationFrame(this.micRafId);
      this.micRafId = null;
    }
    if (this.micSource) {
      try {
        this.micSource.disconnect();
      } catch {
        // ignore
      }
      this.micSource = null;
    }
    if (this.micStream) {
      this.micStream.getTracks().forEach((t) => t.stop());
      this.micStream = null;
    }
    this.analyser = null;
    this.smoother.reset();
  }
}

export const soundEngine = new BansuriAudioEngine();
