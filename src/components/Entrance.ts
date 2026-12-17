/* ==========================================================================
   ENTRANCE EXPERIENCE — Terminal Boot → WebGL Generative Field
   A two-phase entrance: CLI simulation dissolves into interactive shader field
   ========================================================================== */

import { gsap } from 'gsap';

interface EntranceOptions {
  onComplete: () => void;
  reducedMotion: boolean;
}

const TERMINAL_LINES = [
  { text: '> system.boot', delay: 0 },
  { text: '[OK] kernel initialized', delay: 150, class: 'success' },
  { text: '[OK] memory mapped: 16GB DDR5', delay: 100, class: 'success' },
  { text: '[OK] GPU detected: WebGL 2.0', delay: 100, class: 'success' },
  { text: '[OK] shaders compiled', delay: 100, class: 'success' },
  { text: '', delay: 200 },
  { text: '> connecting to MO...', delay: 300 },
  { text: '[..] resolving identity', delay: 200, class: 'accent' },
  { text: '[OK] technology consultant', delay: 150, class: 'white' },
  { text: '[OK] cloud & systems engineer', delay: 100, class: 'white' },
  { text: '[OK] creative director', delay: 100, class: 'white' },
  { text: '[OK] AI trainer', delay: 100, class: 'white' },
  { text: '[OK] AI researcher', delay: 100, class: 'white' },
  { text: '', delay: 200 },
  { text: '> loading ventures', delay: 300 },
  { text: '[OK] The Martians Tech — founder', delay: 150, class: 'white' },
  { text: '[OK] The Martians Brand® — co-founder', delay: 100, class: 'white' },
  { text: '[OK] Fitness First — co-founder', delay: 100, class: 'white' },
  { text: '', delay: 200 },
  { text: '> initializing field...', delay: 300, class: 'accent' },
];

const FIELD_VERTEX = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FIELD_FRAGMENT = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uProgress;
  uniform vec3 uColorAccent;
  uniform vec3 uColorBg;
  uniform vec3 uColorFg;

  // Hash function
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  // Value noise
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  // FBM
  float fbm(vec2 p, int octaves) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 6; i++) {
      if (i >= octaves) break;
      value += amplitude * noise(p);
      p *= 2.0;
      amplitude *= 0.5;
    }
    return value;
  }

  // Rotate
  vec2 rotate(vec2 p, float a) {
    float s = sin(a), c = cos(a);
    return mat2(c, -s, s, c) * p;
  }

  void main() {
    vec2 uv = vUv;
    vec2 center = vec2(0.5);
    vec2 mouseNorm = uMouse / uResolution;

    // Distance to mouse
    float distToMouse = length(uv - mouseNorm);

    // Base field
    vec2 p = uv * 8.0;
    float field = fbm(p + uTime * 0.05, 5);

    // Radial distortion from mouse
    float mouseInfluence = smoothstep(0.0, 0.4, distToMouse);
    float radial = length(uv - center) * 2.0;
    field += (1.0 - mouseInfluence) * sin(radial * 3.0 - uTime * 0.8) * 0.15;

    // Angular flow
    float angle = atan(uv.y - center.y, uv.x - center.x);
    field += sin(angle * 6.0 + uTime * 0.3 + field * 10.0) * 0.08 * (1.0 - mouseInfluence);

    // Particles
    vec2 particleUv = uv * 20.0;
    float particles = 0.0;
    for (int i = 0; i < 8; i++) {
      vec2 offset = vec2(float(i) * 1.7, float(i) * 2.3);
      float p = hash(particleUv + offset + uTime * 0.1);
      float y = fract(p * 10.0);
      float x = fract(p * 7.0);
      float d = length(vec2(x - 0.5, y - 0.5));
      particles += smoothstep(0.08, 0.0, d) * step(0.5, hash(offset + uTime * 0.05));
    }

    // Combine
    float finalField = field + particles * 0.3;

    // Color
    vec3 bg = uColorBg;
    vec3 fg = uColorFg;
    vec3 accent = uColorAccent;

    // Transition from terminal to field
    float t = uProgress;
    vec3 color = mix(fg, mix(bg, accent, smoothstep(0.3, 0.7, finalField)), t);

    // Mouse highlight
    color += accent * (1.0 - mouseInfluence) * 0.3 * smoothstep(0.5, 1.0, finalField);

    // Vignette
    float vig = 1.0 - length(uv - center) * 0.8;
    color *= vig;

    // Scanlines
    color *= 0.95 + 0.05 * sin(uv.y * uResolution.y * 0.5 + uTime * 10.0);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export class EntranceExperience {
  private container: HTMLElement;
  private options: EntranceOptions;
  private phase: 'terminal' | 'field' | 'complete' = 'terminal';
  private terminalEl!: HTMLElement;
  private canvas!: HTMLCanvasElement;
  private gl!: WebGL2RenderingContext;
  private program!: WebGLProgram;
  private buffers!: { position: WebGLBuffer };
  private uniforms!: Map<string, WebGLUniformLocation>;
  private animationId: number | null = null;
  private startTime = performance.now();
  private mouse = { x: 0.5, y: 0.5 };
  private targetProgress = 0;
  private currentProgress = 0;
  private entered = false;

  constructor(container: HTMLElement, options: EntranceOptions) {
    this.container = container;
    this.options = options;
    this.init();
  }

  private init() {
    this.renderTerminal();
    if (!this.options.reducedMotion) {
      this.initWebGL();
    }
    this.bindEvents();
    this.runTerminalSequence();
  }

  private renderTerminal() {
    this.container.innerHTML = `
      <div class="entrance-overlay" id="entrance-overlay">
        <div class="terminal-entrance" id="terminal-entrance">
          <div class="terminal-header">
            <div class="terminal-dots">
              <span></span><span></span><span></span>
            </div>
            <span class="terminal-title">meet-mo.boot</span>
          </div>
          <div class="terminal-body" id="terminal-body"></div>
        </div>
        <canvas class="field-canvas" id="field-canvas" aria-hidden="true"></canvas>
        <div class="enter-prompt" id="enter-prompt" hidden>
          <kbd>Click</kbd> <span class="hint">or press any key to enter</span>
        </div>
      </div>
    `;

    this.terminalEl = this.container.querySelector('#terminal-entrance')!;
    this.canvas = this.container.querySelector('#field-canvas')!;
  }

  private initWebGL() {
    const gl = this.canvas.getContext('webgl2', { antialias: true, alpha: false });
    if (!gl) return;

    this.gl = gl;
    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());

    // Compile shaders
    const vs = this.compileShader(gl.VERTEX_SHADER, FIELD_VERTEX);
    const fs = this.compileShader(gl.FRAGMENT_SHADER, FIELD_FRAGMENT);
    if (!vs || !fs) return;

    this.program = gl.createProgram()!;
    gl.attachShader(this.program, vs);
    gl.attachShader(this.program, fs);
    gl.linkProgram(this.program);

    if (!gl.getProgramParameter(this.program, gl.LINK_STATUS)) {
      console.error('Program link error:', gl.getProgramInfoLog(this.program));
      return;
    }

    gl.useProgram(this.program);

    // Buffers
    const positions = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);
    this.buffers = {
      position: gl.createBuffer()!
    };
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffers.position);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(this.program, 'aPosition');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    // Uniforms
    this.uniforms = new Map();
    const uniformNames = [
      'uTime', 'uResolution', 'uMouse', 'uProgress',
      'uColorAccent', 'uColorBg', 'uColorFg'
    ];
    for (const name of uniformNames) {
      const loc = gl.getUniformLocation(this.program, name);
      if (loc) this.uniforms.set(name, loc);
    }

    // Set static colors
    this.setUniform('uColorAccent', [239/255, 73/255, 63/255]);
    this.setUniform('uColorBg', [16/255, 17/255, 19/255]);
    this.setUniform('uColorFg', [244/255, 243/255, 239/255]);

    this.renderField();
  }

  private compileShader(type: number, source: string): WebGLShader | null {
    const gl = this.gl;
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error('Shader compile error:', gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  private resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio, 2);
    this.canvas.width = window.innerWidth * dpr;
    this.canvas.height = window.innerHeight * dpr;
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    if (this.gl) this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  }

  private setUniform(name: string, value: number | number[]) {
    const loc = this.uniforms.get(name);
    if (!loc) return;
    const gl = this.gl;
    if (typeof value === 'number') gl.uniform1f(loc, value);
    else if (value.length === 2) gl.uniform2fv(loc, value);
    else if (value.length === 3) gl.uniform3fv(loc, value);
  }

  private renderField = () => {
    if (!this.gl || this.phase === 'complete') return;

    const gl = this.gl;
    const time = (performance.now() - this.startTime) * 0.001;

    this.currentProgress += (this.targetProgress - this.currentProgress) * 0.08;

    gl.useProgram(this.program);
    this.setUniform('uTime', time);
    this.setUniform('uResolution', [this.canvas.width, this.canvas.height]);
    this.setUniform('uMouse', [this.mouse.x * this.canvas.width, (1 - this.mouse.y) * this.canvas.height]);
    this.setUniform('uProgress', this.currentProgress);

    gl.drawArrays(gl.TRIANGLES, 0, 6);

    this.animationId = requestAnimationFrame(this.renderField);
  };

  private runTerminalSequence() {
    if (this.options.reducedMotion) {
      this.transitionToField();
      return;
    }

    const body = this.container.querySelector('#terminal-body')!;
    let cumulativeDelay = 0;

    TERMINAL_LINES.forEach((line, index) => {
      cumulativeDelay += line.delay;
      setTimeout(() => {
        const div = document.createElement('div');
        div.className = `terminal-line${line.class ? ' ' + line.class : ''}`;
        if (line.text.startsWith('>')) {
          div.classList.add('prompt');
          div.innerHTML = `<span class="terminal-prompt">></span> <span class="terminal-path">${line.text.slice(2)}</span><span class="terminal-cursor"></span>`;
        } else if (line.text === '') {
          div.style.height = '8px';
        } else {
          div.innerHTML = `<span class="terminal-output${line.class ? ' ' + line.class : ''}">${line.text}</span>`;
        }
        body.appendChild(div);
        body.scrollTop = body.scrollHeight;

        if (index === TERMINAL_LINES.length - 1) {
          setTimeout(() => this.transitionToField(), 600);
        }
      }, cumulativeDelay);
    });
  }

  private transitionToField() {
    this.phase = 'field';
    this.targetProgress = 1;

    gsap.to(this.terminalEl, {
      opacity: 0,
      y: -30,
      duration: 0.8,
      ease: 'expo.inOut',
      onComplete: () => {
        this.terminalEl.style.display = 'none';
        this.showEnterPrompt();
      }
    });
  }

  private showEnterPrompt() {
    const prompt = this.container.querySelector('#enter-prompt') as HTMLElement;
    prompt.hidden = false;
    gsap.fromTo(prompt, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out' });
  }

  private bindEvents() {
    const overlay = this.container.querySelector('#entrance-overlay')!;

    const enter = () => {
      if (this.entered) return;
      this.entered = true;
      this.complete();
    };

    // Click anywhere
    overlay.addEventListener('click', enter);

    // Any key
    const keyHandler = (e: KeyboardEvent) => {
      if (e.key !== 'Shift' && e.key !== 'Control' && e.key !== 'Alt' && e.key !== 'Meta') {
        enter();
      }
    };
    document.addEventListener('keydown', keyHandler);

    // Mouse move for field
    overlay.addEventListener('mousemove', (e: Event) => {
      const me = e as MouseEvent;
      this.mouse.x = me.clientX / window.innerWidth;
      this.mouse.y = me.clientY / window.innerHeight;
    });

    // Touch move
    overlay.addEventListener('touchmove', (e: Event) => {
      const te = e as TouchEvent;
      const touch = te.touches[0];
      this.mouse.x = touch.clientX / window.innerWidth;
      this.mouse.y = touch.clientY / window.innerHeight;
    });

    // Cleanup on complete
    const originalComplete = this.complete.bind(this);
    this.complete = () => {
      document.removeEventListener('keydown', keyHandler);
      originalComplete();
    };
  }

  private complete() {
    this.phase = 'complete';
    this.targetProgress = 1;

    const overlay = this.container.querySelector('#entrance-overlay')!;
    const prompt = this.container.querySelector('#enter-prompt')!;

    gsap.to([prompt, this.canvas], {
      opacity: 0,
      duration: 0.5,
      ease: 'expo.inOut'
    });

    gsap.to(overlay, {
      opacity: 0,
      duration: 0.8,
      ease: 'expo.inOut',
      delay: 0.3,
      onComplete: () => {
        overlay.classList.add('is-hidden');
        if (this.animationId) cancelAnimationFrame(this.animationId);
        this.options.onComplete();
      }
    });
  }

  destroy() {
    if (this.animationId) cancelAnimationFrame(this.animationId);
    if (this.gl) this.gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
}

// Auto-init if mounted
declare global {
  interface Window {
    EntranceExperience: typeof EntranceExperience;
  }
}
window.EntranceExperience = EntranceExperience;