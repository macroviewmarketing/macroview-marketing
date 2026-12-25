import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';
export interface MonitorScene {
  id: string;
  title: string;
  subtitle: string;
  lens: string;
  exposure: string;
  timecode: string;
  palette: { skyTop: string; skyBottom: string; horizon: string; highlight: string; midtone: string; shadow: string; accent: string };
  mood: 'dusk-cinema' | 'campus-live' | 'doc-monsoon' | 'golden-wedding';
  /** Real footage: plays instead of the drawn frame. */
  video?: string;
  poster?: string;
}

/** Macroview shoot types, drawn as stylised frames. Lenses are focal lengths only: no brand names. */
export const MONITOR_SCENES: MonitorScene[] = [
  { id: 'baguio', title: 'Baguio 2026', subtitle: 'Real footage · Shot, edited & graded by Marc', lens: '16mm f/1.4', exposure: 'Kodak Vision3 50D · 2383', timecode: '00:01:40:00', mood: 'dusk-cinema',
    video: '/portfolio/baguio/baguio-loop.mp4', poster: '/portfolio/baguio/baguio-poster-loop.jpg',
    palette: { skyTop: '#161b26', skyBottom: '#3c2b21', horizon: '#c97a36', highlight: '#f2b705', midtone: '#5b3e2b', shadow: '#0c0d11', accent: '#e08e45' } },
  { id: 'brand', title: 'Brand & Business Shoot', subtitle: 'Product, team and space · One shoot day', lens: '35mm f/1.7', exposure: '24fps · 1/50s · ISO 800', timecode: '00:14:22:09', mood: 'dusk-cinema',
    palette: { skyTop: '#161b26', skyBottom: '#3c2b21', horizon: '#c97a36', highlight: '#f2b705', midtone: '#5b3e2b', shadow: '#0c0d11', accent: '#e08e45' } },
  { id: 'founder', title: 'Founder Content Day', subtitle: 'Talking heads, B-roll and portraits', lens: '16mm f/1.4 · VND', exposure: '24fps · 1/50s · EI 800', timecode: '00:08:47:18', mood: 'doc-monsoon',
    palette: { skyTop: '#0e1a21', skyBottom: '#1f3640', horizon: '#628a94', highlight: '#e8c47c', midtone: '#29434d', shadow: '#090e12', accent: '#78a5ad' } },
  { id: 'event', title: 'Event Coverage', subtitle: 'Launches, openings and live moments', lens: '16mm f/1.4', exposure: '60fps · 1/125s · ISO 1600', timecode: '01:02:11:04', mood: 'campus-live',
    palette: { skyTop: '#12131c', skyBottom: '#2b2436', horizon: '#9e6a32', highlight: '#f5d061', midtone: '#3f304a', shadow: '#0a0a0f', accent: '#d99b26' } },
  { id: 'celebration', title: 'Celebrations', subtitle: 'Story-first coverage · Golden hour', lens: '35mm f/1.7', exposure: '24fps · 1/50s · ISO 400', timecode: '00:03:54:12', mood: 'golden-wedding',
    palette: { skyTop: '#241b16', skyBottom: '#5e3f28', horizon: '#e09d46', highlight: '#ffe194', midtone: '#785234', shadow: '#120d0a', accent: '#f2b705' } },
];

type GradeMode = 'graded' | 'slog3';
type AspectGuide = '2.39:1' | '16:9' | '9:16';

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function toSLogColor(hex: string, alpha = 1): string {
  const [r, g, b] = hexToRgb(hex);
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  // Compress dynamic range and desaturate to emulate flat Sony S-Log3 capture
  const desatR = r * 0.32 + lum * 0.68;
  const desatG = g * 0.32 + lum * 0.68;
  const desatB = b * 0.32 + lum * 0.68;
  const lift = 68;
  const scale = 0.52;
  const nr = Math.round(lift + desatR * scale);
  const ng = Math.round(lift + desatG * scale);
  const nb = Math.round(lift + desatB * scale);
  return `rgba(${nr}, ${ng}, ${nb}, ${alpha})`;
}

function getColor(hex: string, mode: GradeMode, alpha = 1): string {
  if (mode === 'slog3') {
    return toSLogColor(hex, alpha);
  }
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function renderCinemaFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  scene: MonitorScene,
  gradeMode: GradeMode,
  aspectGuide: AspectGuide
) {
  ctx.clearRect(0, 0, width, height);

  // Sky / backdrop gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.72);
  skyGrad.addColorStop(0, getColor(scene.palette.skyTop, gradeMode));
  skyGrad.addColorStop(0.65, getColor(scene.palette.skyBottom, gradeMode));
  skyGrad.addColorStop(1, getColor(scene.palette.horizon, gradeMode));
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Atmospheric sun / key-light radial glow
  const glowX = scene.mood === 'campus-live' ? width * 0.28 : width * 0.66;
  const glowY = scene.mood === 'doc-monsoon' ? height * 0.38 : height * 0.52;
  const glowRadius = width * 0.48;
  const keyGlow = ctx.createRadialGradient(glowX, glowY, 4, glowX, glowY, glowRadius);
  keyGlow.addColorStop(0, getColor(scene.palette.highlight, gradeMode, gradeMode === 'graded' ? 0.72 : 0.35));
  keyGlow.addColorStop(0.45, getColor(scene.palette.accent, gradeMode, gradeMode === 'graded' ? 0.32 : 0.16));
  keyGlow.addColorStop(1, getColor(scene.palette.skyTop, gradeMode, 0));
  ctx.fillStyle = keyGlow;
  ctx.fillRect(0, 0, width, height);

  // Scene-specific visual composition
  if (scene.mood === 'dusk-cinema') {
    // Architectural street silhouettes & warm practical lamp halation
    ctx.fillStyle = getColor(scene.palette.midtone, gradeMode, 0.85);
    ctx.beginPath();
    ctx.moveTo(0, height * 0.72);
    ctx.lineTo(0, height * 0.44);
    ctx.lineTo(width * 0.16, height * 0.4);
    ctx.lineTo(width * 0.16, height * 0.54);
    ctx.lineTo(width * 0.34, height * 0.5);
    ctx.lineTo(width * 0.34, height * 0.72);
    ctx.closePath();
    ctx.fill();

    // Distant trees / horizon mass
    ctx.fillStyle = getColor(scene.palette.shadow, gradeMode, 0.88);
    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(0, height * 0.68);
    ctx.quadraticCurveTo(width * 0.35, height * 0.62, width * 0.68, height * 0.69);
    ctx.lineTo(width, height * 0.65);
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();

    // Practical streetlamp post & warm tungsten halation
    ctx.strokeStyle = getColor(scene.palette.shadow, gradeMode, 0.95);
    ctx.lineWidth = Math.max(2, width * 0.005);
    ctx.beginPath();
    ctx.moveTo(width * 0.66, height * 0.95);
    ctx.lineTo(width * 0.66, height * 0.34);
    ctx.lineTo(width * 0.61, height * 0.34);
    ctx.stroke();

    const lampHalo = ctx.createRadialGradient(
      width * 0.61,
      height * 0.36,
      2,
      width * 0.61,
      height * 0.36,
      width * 0.13
    );
    lampHalo.addColorStop(0, getColor('#fff3c4', gradeMode, gradeMode === 'graded' ? 0.95 : 0.45));
    lampHalo.addColorStop(0.35, getColor(scene.palette.highlight, gradeMode, gradeMode === 'graded' ? 0.48 : 0.2));
    lampHalo.addColorStop(1, getColor(scene.palette.highlight, gradeMode, 0));
    ctx.fillStyle = lampHalo;
    ctx.beginPath();
    ctx.arc(width * 0.61, height * 0.36, width * 0.13, 0, Math.PI * 2);
    ctx.fill();

    // Overhead dusk utility wires for authentic regional street depth
    ctx.strokeStyle = getColor(scene.palette.shadow, gradeMode, 0.55);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, height * 0.24);
    ctx.quadraticCurveTo(width * 0.42, height * 0.36, width, height * 0.2);
    ctx.moveTo(0, height * 0.29);
    ctx.quadraticCurveTo(width * 0.46, height * 0.42, width, height * 0.25);
    ctx.stroke();

    // Wet street dusk reflection band
    const roadReflect = ctx.createLinearGradient(width * 0.52, height * 0.72, width * 0.72, height);
    roadReflect.addColorStop(0, getColor(scene.palette.highlight, gradeMode, gradeMode === 'graded' ? 0.3 : 0.12));
    roadReflect.addColorStop(1, getColor(scene.palette.shadow, gradeMode, 0));
    ctx.fillStyle = roadReflect;
    ctx.beginPath();
    ctx.moveTo(width * 0.56, height * 0.71);
    ctx.lineTo(width * 0.67, height * 0.71);
    ctx.lineTo(width * 0.76, height);
    ctx.lineTo(width * 0.46, height);
    ctx.closePath();
    ctx.fill();

    // Subtle cinema foreground framing bars / atmospheric depth
    ctx.strokeStyle = getColor(scene.palette.highlight, gradeMode, gradeMode === 'graded' ? 0.35 : 0.14);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(width * 0.16, height * 0.4);
    ctx.lineTo(width * 0.16, height * 0.54);
    ctx.moveTo(width * 0.34, height * 0.5);
    ctx.lineTo(width * 0.34, height * 0.69);
    ctx.stroke();
  } else if (scene.mood === 'doc-monsoon') {
    // Negros mountain ridge & calm coastal water reflection
    ctx.fillStyle = getColor(scene.palette.midtone, gradeMode, 0.78);
    ctx.beginPath();
    ctx.moveTo(0, height * 0.64);
    ctx.lineTo(width * 0.18, height * 0.47);
    ctx.lineTo(width * 0.42, height * 0.56);
    ctx.lineTo(width * 0.72, height * 0.42);
    ctx.lineTo(width, height * 0.58);
    ctx.lineTo(width, height * 0.64);
    ctx.closePath();
    ctx.fill();

    // Water plane with golden shimmer lines
    const waterGrad = ctx.createLinearGradient(0, height * 0.62, 0, height);
    waterGrad.addColorStop(0, getColor(scene.palette.skyBottom, gradeMode));
    waterGrad.addColorStop(1, getColor(scene.palette.shadow, gradeMode));
    ctx.fillStyle = waterGrad;
    ctx.fillRect(0, height * 0.62, width, height * 0.38);

    ctx.strokeStyle = getColor(scene.palette.highlight, gradeMode, gradeMode === 'graded' ? 0.38 : 0.18);
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 8; i++) {
      const y = height * (0.67 + i * 0.036);
      const span = width * (0.36 - i * 0.03);
      ctx.beginPath();
      ctx.moveTo(width * 0.64 - span * 0.5, y);
      ctx.lineTo(width * 0.64 + span * 0.5, y);
      ctx.stroke();
    }
  } else if (scene.mood === 'campus-live') {
    // Stage volumetric key beams & optical bokeh circles
    const drawBeam = (ox: number, tx1: number, tx2: number, alpha: number) => {
      const beamGrad = ctx.createLinearGradient(ox, 0, (tx1 + tx2) / 2, height * 0.85);
      beamGrad.addColorStop(0, getColor(scene.palette.highlight, gradeMode, alpha));
      beamGrad.addColorStop(1, getColor(scene.palette.highlight, gradeMode, 0));
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(ox, 0);
      ctx.lineTo(tx1, height * 0.9);
      ctx.lineTo(tx2, height * 0.9);
      ctx.closePath();
      ctx.fill();
    };
    drawBeam(width * 0.22, width * 0.04, width * 0.44, gradeMode === 'graded' ? 0.26 : 0.12);
    drawBeam(width * 0.78, width * 0.54, width * 0.94, gradeMode === 'graded' ? 0.2 : 0.1);

    // Bokeh depth circles
    const bokehPoints = [
      [0.18, 0.55, 0.045],
      [0.34, 0.42, 0.032],
      [0.58, 0.35, 0.055],
      [0.74, 0.52, 0.038],
      [0.84, 0.38, 0.026],
    ];
    for (const [bx, by, br] of bokehPoints) {
      ctx.fillStyle = getColor(scene.palette.highlight, gradeMode, gradeMode === 'graded' ? 0.22 : 0.1);
      ctx.beginPath();
      ctx.arc(width * bx, height * by, width * br, 0, Math.PI * 2);
      ctx.fill();
    }

    // Foreground crowd horizon
    ctx.fillStyle = getColor(scene.palette.shadow, gradeMode, 0.96);
    ctx.fillRect(0, height * 0.76, width, height * 0.24);
  } else {
    // Golden wedding backlit horizon & warm lens flare ring
    ctx.fillStyle = getColor(scene.palette.midtone, gradeMode, 0.5);
    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(0, height * 0.7);
    ctx.quadraticCurveTo(width * 0.5, height * 0.62, width, height * 0.72);
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();

    // Warm sun disc & soft anamorphic horizontal streak
    ctx.fillStyle = getColor('#fff6d6', gradeMode, gradeMode === 'graded' ? 0.88 : 0.4);
    ctx.beginPath();
    ctx.arc(width * 0.66, height * 0.5, width * 0.045, 0, Math.PI * 2);
    ctx.fill();

    const streak = ctx.createLinearGradient(width * 0.2, height * 0.5, width * 0.95, height * 0.5);
    streak.addColorStop(0, getColor(scene.palette.highlight, gradeMode, 0));
    streak.addColorStop(0.6, getColor(scene.palette.highlight, gradeMode, gradeMode === 'graded' ? 0.34 : 0.12));
    streak.addColorStop(1, getColor(scene.palette.highlight, gradeMode, 0));
    ctx.fillStyle = streak;
    ctx.fillRect(width * 0.2, height * 0.495, width * 0.75, height * 0.012);

    ctx.fillStyle = getColor(scene.palette.shadow, gradeMode, 0.94);
    ctx.fillRect(0, height * 0.78, width, height * 0.22);
  }

  // Subtle vignette for cinema lens falloff
  const vignette = ctx.createRadialGradient(
    width * 0.5,
    height * 0.5,
    width * 0.25,
    width * 0.5,
    height * 0.5,
    width * 0.72
  );
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, gradeMode === 'graded' ? 'rgba(5,5,7,0.62)' : 'rgba(20,22,24,0.22)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);

  // Subtle rule-of-thirds guides
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(width / 3, 0);
  ctx.lineTo(width / 3, height);
  ctx.moveTo((width * 2) / 3, 0);
  ctx.lineTo((width * 2) / 3, height);
  ctx.moveTo(0, height / 3);
  ctx.lineTo(width, height / 3);
  ctx.moveTo(0, (height * 2) / 3);
  ctx.lineTo(width, (height * 2) / 3);
  ctx.stroke();

  // Aspect ratio matte crop overlay
  ctx.fillStyle = 'rgba(9, 9, 11, 0.78)';
  ctx.strokeStyle = 'rgba(224, 90, 76, 0.8)';
  ctx.lineWidth = 1.25;

  if (aspectGuide === '2.39:1') {
    const targetH = width / 2.39;
    const barH = Math.max(0, (height - targetH) / 2);
    ctx.fillRect(0, 0, width, barH);
    ctx.fillRect(0, height - barH, width, barH);
    ctx.beginPath();
    ctx.moveTo(0, barH);
    ctx.lineTo(width, barH);
    ctx.moveTo(0, height - barH);
    ctx.lineTo(width, height - barH);
    ctx.stroke();
  } else if (aspectGuide === '9:16') {
    const targetW = height * (9 / 16);
    const barW = Math.max(0, (width - targetW) / 2);
    ctx.fillRect(0, 0, barW, height);
    ctx.fillRect(width - barW, 0, barW, height);
    ctx.strokeRect(barW, 2, targetW, height - 4);
  } else {
    // 16:9 safe frame corners
    const inset = 14;
    const len = 18;
    ctx.beginPath();
    ctx.moveTo(inset, inset + len);
    ctx.lineTo(inset, inset);
    ctx.lineTo(inset + len, inset);
    ctx.moveTo(width - inset - len, inset);
    ctx.lineTo(width - inset, inset);
    ctx.lineTo(width - inset, inset + len);
    ctx.moveTo(inset, height - inset - len);
    ctx.lineTo(inset, height - inset);
    ctx.lineTo(inset + len, height - inset);
    ctx.moveTo(width - inset - len, height - inset);
    ctx.lineTo(width - inset, height - inset);
    ctx.lineTo(width - inset, height - inset - len);
    ctx.stroke();
  }
}

export function CinemaMonitor() {
  const [activeSceneId, setActiveSceneId] = useState<string>(MONITOR_SCENES[0].id);
  const [gradeMode, setGradeMode] = useState<GradeMode>('graded');
  const aspectGuide: AspectGuide = '16:9';
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reelRef = useRef<HTMLDivElement | null>(null);
  const scrollReel = (dir: number) => reelRef.current?.scrollBy({ left: dir * reelRef.current.clientWidth * 0.8, behavior: 'smooth' });
  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted) { v.currentTime = 0; void v.play(); }
    setMuted(v.muted);
  };
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const activeScene =
    MONITOR_SCENES.find((scene) => scene.id === activeSceneId) ?? MONITOR_SCENES[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const logicalW = 720;
    const logicalH = 420;
    canvas.width = logicalW * dpr;
    canvas.height = logicalH * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    renderCinemaFrame(ctx, logicalW, logicalH, activeScene, gradeMode, aspectGuide);
  }, [activeScene, gradeMode, aspectGuide]);

  const waveformHeights =
    gradeMode === 'graded'
      ? [18, 28, 42, 66, 84, 72, 92, 64, 52, 76, 88, 60, 44, 30, 56, 78, 68, 40, 26, 20]
      : [42, 46, 50, 54, 58, 55, 60, 53, 49, 55, 59, 52, 48, 45, 51, 56, 53, 47, 44, 42];

  return (
    <div
      data-testid="cinema-monitor"
      data-grade-mode={gradeMode}
      data-scene-id={activeScene.id}
      data-aspect-guide={aspectGuide}
      className="flex h-full flex-col justify-between rounded-2xl border border-zinc-800 bg-[#111114] p-4 sm:p-5"
    >
      {/* Monitor Top Controls */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <span className="font-mono text-zinc-200">A-CAM</span>
          <span aria-hidden="true">·</span>
          <span>{gradeMode === 'graded' ? 'DaVinci CST Rec.709' : activeScene.video ? 'Flat preview (simulated)' : 'S-Log3 Flat Capture'}</span>
        </div>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Color grading mode"
            className="inline-flex rounded-lg bg-zinc-900 p-0.5 border border-zinc-800"
          >
            <button
              type="button"
              onClick={() => setGradeMode('slog3')}
              aria-pressed={gradeMode === 'slog3'}
              className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                gradeMode === 'slog3'
                  ? 'bg-zinc-100 text-zinc-950'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              S-Log3 Flat
            </button>
            <button
              type="button"
              onClick={() => setGradeMode('graded')}
              aria-pressed={gradeMode === 'graded'}
              className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                gradeMode === 'graded'
                  ? 'bg-[#c9382a] text-white'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              Cinema Grade
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Cinema Canvas */}
      <div className="relative overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-950">
        <canvas
          ref={canvasRef}
          aria-label={`Color grading preview for ${activeScene.title} in ${
            gradeMode === 'graded' ? 'Rec.709 Cinema Grade' : 'S-Log3 Flat'
          } mode`}
          className="block aspect-[16/9.5] w-full object-cover"
        />
        {activeScene.video && (
          <>
            <video
              ref={videoRef}
              key={activeScene.video}
              className={`cine-video ${gradeMode === 'slog3' ? 'is-flat' : ''}`}
              src={activeScene.video}
              poster={activeScene.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
              onPlay={(e) => setMuted(e.currentTarget.muted)}
            />
            <button type="button" className={`cine-sound${muted ? ' is-muted' : ''}`} onClick={toggleSound} aria-pressed={!muted} aria-label={muted ? 'Turn sound on' : 'Mute'}>
              {muted ? <VolumeX aria-hidden size={16} /> : <Volume2 aria-hidden size={16} />}
              <span>{muted ? 'Tap for sound' : 'Sound on'}</span>
            </button>
          </>
        )}

        {/* Measured Bottom Scrim + Frame Readout */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-4 pb-3 pt-10">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-base font-semibold text-zinc-50">
                {activeScene.title}
              </p>
              <p className="text-xs text-zinc-300">{activeScene.subtitle}</p>
            </div>
            <div className="text-right font-mono text-[11px] tabular-nums text-zinc-300">
              <div>{activeScene.timecode}</div>
              <div className="text-zinc-400">{activeScene.lens}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Framing Guides & Luma Waveform Row */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/80 pt-3">
        <span className="font-mono text-[11px] text-zinc-500">Pick a scene</span>

        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] tabular-nums text-zinc-400">
            {activeScene.exposure}
          </span>
          <div
            aria-hidden="true"
            className="flex h-5 items-end gap-[2px] border-b border-zinc-700 px-1"
            title="Luma distribution scope"
          >
            {waveformHeights.map((h, idx) => (
              <span
                key={idx}
                className={`w-[2px] rounded-t-sm transition-all duration-200 ${
                  gradeMode === 'graded' ? 'bg-[#c9382a]/80' : 'bg-zinc-400/70'
                }`}
                style={{ height: `${Math.round((h / 100) * 18)}px` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Scene Reel Switcher */}
      <div className="cine-reel-wrap mt-3">
      <button type="button" className="cine-reel-arrow" onClick={() => scrollReel(-1)} aria-label="Previous scenes"><ChevronLeft aria-hidden size={16} /></button>
      <div ref={reelRef} className="cine-reel" role="tablist" aria-label="Preview scenes">
        {MONITOR_SCENES.map((scene) => {
          const isSelected = scene.id === activeScene.id;
          return (
            <button
              key={scene.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={(e) => { setActiveSceneId(scene.id); setMuted(true); e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); }}
              className={`cine-reel-item rounded-lg border px-2.5 py-2 text-left transition-colors ${
                isSelected
                  ? 'border-[#c9382a]/70 bg-zinc-900 text-zinc-50'
                  : 'border-zinc-800/80 bg-zinc-950/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
              }`}
            >
              <div className="truncate text-xs font-medium">{scene.title.split(' (')[0]}</div>
              <div className="mt-0.5 truncate font-mono text-[10px] text-zinc-500">
                {scene.lens.split(' · ')[0]}
              </div>
            </button>
          );
        })}
      </div>
      <button type="button" className="cine-reel-arrow" onClick={() => scrollReel(1)} aria-label="More scenes"><ChevronRight aria-hidden size={16} /></button>
      </div>
    </div>
  );
}
