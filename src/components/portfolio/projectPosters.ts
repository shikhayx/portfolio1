import * as THREE from 'three';
import { roundRectPath } from './pbr';
import { PORTFOLIO_CONFIG } from '@/config/portfolio';

/**
 * Framed wall posters — vector-drawn onto crisp canvas textures inside
 * brushed aluminium frames with white bevelled mats.
 * Displays 6 of Shivam Yadav's live websites on the 3D wall.
 */

export interface PosterSpec {
  key:
    | 'wedzy'
    | 'wittyfluence'
    | 'mashrise'
    | 'getdiscovr'
    | 'oll'
    | 'unicare';
  title: string;
  subtitle: string;
  domain: string;
  accent: string;
  ink: string;
  paper: string;
}

export const POSTER_SPECS: PosterSpec[] = [
  {
    key: 'wedzy',
    title: 'Wedzy',
    subtitle: 'WordPress & Shopify Websites',
    domain: 'wedzy.co',
    accent: '#39d98a',
    ink: '#0d1117',
    paper: '#0b0f14',
  },
  {
    key: 'wittyfluence',
    title: 'Wittyfluence AI',
    subtitle: 'WordPress & Shopify Websites',
    domain: 'wittyfluence.ai',
    accent: '#f7b955',
    ink: '#16130c',
    paper: '#12100b',
  },
  {
    key: 'mashrise',
    title: 'Mashrise',
    subtitle: 'WordPress & Shopify Websites',
    domain: 'mashrise.com',
    accent: '#53c7ff',
    ink: '#0a1016',
    paper: '#0a0f15',
  },
  {
    key: 'getdiscovr',
    title: 'Get Discovr AI',
    subtitle: 'PHP & Laravel Websites',
    domain: 'getdiscovr.ai',
    accent: '#2dd4bf',
    ink: '#0a1412',
    paper: '#091210',
  },
  {
    key: 'oll',
    title: 'OLL',
    subtitle: 'PHP & Laravel Websites',
    domain: 'oll.co',
    accent: '#ff7ab8',
    ink: '#140b11',
    paper: '#120a0f',
  },
  {
    key: 'unicare',
    title: 'Unicare Remedies',
    subtitle: 'PHP & Laravel Websites',
    domain: 'unicareremedies.com',
    accent: '#ff6b6b',
    ink: '#160b0b',
    paper: '#140a0a',
  },
];

const W = 1344;
const H = 768;

function newCanvas(w = W, h = H): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return [canvas, canvas.getContext('2d')!];
}

function panel(
  x: CanvasRenderingContext2D,
  px: number,
  py: number,
  pw: number,
  ph: number,
  r: number,
  fill: string,
  stroke?: string,
  lw = 2
): void {
  x.beginPath();
  roundRectPath(x, px, py, pw, ph, r);
  x.fillStyle = fill;
  x.fill();
  if (stroke) {
    x.strokeStyle = stroke;
    x.lineWidth = lw;
    x.stroke();
  }
}

function drawPosterContent(x: CanvasRenderingContext2D, spec: PosterSpec): void {
  x.fillStyle = spec.paper;
  x.fillRect(0, 0, W, H);

  // Browser chrome bar
  panel(x, 48, 44, W - 96, 64, 12, '#161b22');
  const dots = ['#ff5f57', '#febc2e', '#28c840'];
  dots.forEach((c, i) => {
    x.beginPath();
    x.arc(80 + i * 30, 76, 9, 0, Math.PI * 2);
    x.fillStyle = c;
    x.fill();
  });

  x.font = '600 26px "Poppins", sans-serif';
  x.fillStyle = '#8b949e';
  x.textAlign = 'left';
  x.textBaseline = 'middle';
  x.fillText(`https://${spec.domain}`, 190, 78);

  x.textAlign = 'right';
  x.fillStyle = '#6e7681';
  x.font = '500 24px "Poppins", sans-serif';
  x.fillText(PORTFOLIO_CONFIG.githubDisplay, W - 80, 78);
  x.textAlign = 'left';

  // Project Title
  x.font = '700 88px "Poppins", sans-serif';
  x.fillStyle = spec.accent;
  x.fillText(spec.title, 72, 230);

  // Category Subtitle
  x.font = '500 34px "Poppins", sans-serif';
  x.fillStyle = '#9aa7b4';
  x.fillText(spec.subtitle, 76, 300);

  // Accent rule
  x.fillStyle = spec.accent;
  x.fillRect(76, 336, 180, 6);

  // Clean preview wireframe blocks (no invented stats or text)
  panel(x, 76, 396, W - 152, 220, 14, '#151a21', '#232b34', 2);
  x.font = '600 30px "Poppins", sans-serif';
  x.fillStyle = '#e6edf3';
  x.fillText(spec.domain, 112, 468);
  x.font = '500 24px "Poppins", sans-serif';
  x.fillStyle = '#8b949e';
  x.fillText(spec.subtitle, 112, 520);

  // Bottom CTA bar
  panel(x, 76, 650, 360, 68, 12, '#161b22', spec.accent, 2);
  x.font = '700 26px "Poppins", sans-serif';
  x.fillStyle = spec.accent;
  x.fillText('LIVE WEBSITE  ↗', 112, 685);
}

export function createPosterTexture(spec: PosterSpec): THREE.CanvasTexture {
  const [canvas, x] = newCanvas();
  x.textAlign = 'left';
  x.textBaseline = 'alphabetic';
  drawPosterContent(x, spec);
  const tex = new THREE.CanvasTexture(canvas);
  (tex as unknown as { encoding: number }).encoding = 3001;
  tex.anisotropy = 8;
  return tex;
}

const FRAME_H = 824;
const ART_ASPECT = W / H; // 1.75
const WIN_H_FRAC = 0.86;
const WIN_W_FRAC = 0.915;
const FRAME_W = Math.round(FRAME_H * ((ART_ASPECT * WIN_H_FRAC) / WIN_W_FRAC));

export function createFrameTexture(): THREE.CanvasTexture {
  const [canvas, x] = newCanvas(FRAME_W, FRAME_H);

  const winW = Math.round(FRAME_W * WIN_W_FRAC);
  const winH = Math.round(FRAME_H * WIN_H_FRAC);
  const winX = Math.round((FRAME_W - winW) / 2);
  const winY = Math.round((FRAME_H - winH) / 2);

  x.fillStyle = '#23262b';
  x.fillRect(0, 0, FRAME_W, FRAME_H);
  const sheen = x.createLinearGradient(0, 0, FRAME_W, FRAME_H);
  sheen.addColorStop(0, 'rgba(255,255,255,0.10)');
  sheen.addColorStop(0.5, 'rgba(255,255,255,0.02)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.22)');
  x.fillStyle = sheen;
  x.fillRect(0, 0, FRAME_W, FRAME_H);

  const mat = 26;
  x.fillStyle = '#e8e6e1';
  x.fillRect(mat, mat, FRAME_W - mat * 2, FRAME_H - mat * 2);

  x.strokeStyle = '#c9c5bd';
  x.lineWidth = 3;
  x.strokeRect(winX - 8, winY - 8, winW + 16, winH + 16);
  x.strokeStyle = '#b4afa6';
  x.lineWidth = 2;
  x.strokeRect(winX - 4, winY - 4, winW + 8, winH + 8);

  x.fillStyle = '#101216';
  x.fillRect(winX, winY, winW, winH);

  const tex = new THREE.CanvasTexture(canvas);
  (tex as unknown as { encoding: number }).encoding = 3001;
  tex.anisotropy = 8;
  return tex;
}

export function frameWindowUV(): {
  u0: number;
  v0: number;
  u1: number;
  v1: number;
} {
  return {
    u0: (1 - WIN_W_FRAC) / 2,
    u1: (1 + WIN_W_FRAC) / 2,
    v0: (1 - WIN_H_FRAC) / 2,
    v1: (1 + WIN_H_FRAC) / 2,
  };
}
