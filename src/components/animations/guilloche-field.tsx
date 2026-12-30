"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { mulberry32 } from "@/lib/random";

const POINTS = 260;
const TICK_MS = 340;
const INTRO_MS = 2200;
const FLOATS = 4;

// Each instance is one ring, drawn as a thin ribbon. The vertex shader bends it.
const VERTEX = `#version 300 es
precision highp float;
in vec2 aPoint;   // angle, side of the ribbon (-1 or 1)
in vec4 aRing;    // index, move, phase, turn
uniform vec2 uSize;
uniform vec2 uCenter;
uniform vec3 uPointer; // x, y, force
uniform float uRings;
uniform float uShift;
uniform float uIntro;
uniform float uTime;
uniform float uScale;
out vec4 vColor;
out float vSide;
out float vHalf;

const vec3 ROSE = vec3(0.969, 0.757, 0.792);
const vec3 CORAL = vec3(1.0, 0.329, 0.212);
const float PETALS = 12.0;

vec2 bend(float theta, float k, float open, float gap, float inner, float reach) {
  float move = aRing.y;
  float turn = aRing.w;
  float r = inner + k * (reach - inner);
  float wave = r * 0.075 + gap * abs(move) * 1.4;
  float swell = r * 0.05 * move;
  float rr = r + wave * turn * sin(PETALS * theta + turn * (aRing.z + uTime * 0.54)) + swell * sin(3.0 * theta - aRing.z);
  vec2 p = uCenter + rr * (0.7 + 0.3 * open) * vec2(cos(theta), sin(theta));
  vec2 away = p - uPointer.xy;
  float radius = min(uSize.x, uSize.y) * 0.3;
  float d = max(length(away), 0.01);
  float f = max(0.0, 1.0 - d / radius);
  // Ease the push to nothing right under the pointer, so no line tears across it.
  float lens = smoothstep(0.0, radius * 0.45, d);
  return p + away / d * f * f * lens * radius * 0.5 * uPointer.z;
}

void main() {
  vec2 far = max(uCenter, uSize - uCenter);
  float reach = length(far) * 0.94;
  float inner = min(uSize.x, uSize.y) * 0.02;
  float gap = (reach - inner) / uRings;
  float k = (aRing.x + uShift) / uRings;
  float open = clamp((uIntro * 1.25 - k) * 5.0, 0.0, 1.0);

  float heat = clamp((abs(aRing.y) - 0.3) * 1.9, 0.0, 1.0);
  bool front = aRing.w > 0.0;
  float width = front ? 1.0 + heat * 1.2 : 0.9;
  float strength = front ? 0.55 + heat * 0.45 : 0.3;
  float fade = (0.35 + 0.65 * min(1.0, k * 7.0)) * (1.0 - k * 0.55) * open;

  vec2 here = bend(aPoint.x, k, open, gap, inner, reach);
  vec2 ahead = bend(aPoint.x + 0.004, k, open, gap, inner, reach);
  vec2 along = normalize(ahead - here + vec2(1e-5));
  // One spare pixel either side gives the fragment shader room to soften the edge.
  float halfWidth = width * 0.5 + 1.0 / uScale;
  vec2 p = here + vec2(-along.y, along.x) * aPoint.y * halfWidth;

  vColor = vec4(mix(ROSE, CORAL, heat), fade * strength);
  vSide = aPoint.y * halfWidth * uScale;
  vHalf = width * 0.5 * uScale;
  gl_Position = vec4(p.x / uSize.x * 2.0 - 1.0, 1.0 - p.y / uSize.y * 2.0, 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec4 vColor;
in float vSide;
in float vHalf;
out vec4 outColor;
void main() {
  float alpha = vColor.a * clamp(vHalf + 0.5 - abs(vSide), 0.0, 1.0);
  outColor = vec4(vColor.rgb * alpha, alpha);
}`;

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.bindAttribLocation(program, 0, "aPoint");
  gl.bindAttribLocation(program, 1, "aRing");
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

interface GuillocheFieldProps {
  className?: string;
  /** Centre of the rosette as a fraction of the canvas. */
  center?: { x: number; y: number };
  /** Horizontal centre used when the canvas is narrower than 1024px. */
  compactX?: number;
}

/**
 * An engraved rosette that is also a chart. A simulated tick enters at the
 * centre and travels outwards as one ring; the bigger the move, the more the
 * ring swells and the redder it gets. The pointer pushes nearby lines apart.
 */
export function GuillocheField({ className, center = { x: 0.5, y: 0.5 }, compactX = 0.5 }: GuillocheFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { x: centerX, y: centerY } = center;

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl2", { alpha: true, antialias: false, premultipliedAlpha: true });
    if (!canvas || !gl) return;
    const program = createProgram(gl);
    if (!program) return;

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const at = {
      size: uniform("uSize"),
      center: uniform("uCenter"),
      pointer: uniform("uPointer"),
      rings: uniform("uRings"),
      shift: uniform("uShift"),
      intro: uniform("uIntro"),
      time: uniform("uTime"),
      scale: uniform("uScale"),
    };

    const points = new Float32Array((POINTS + 1) * 4);
    for (let i = 0; i <= POINTS; i++) {
      const theta = (i / POINTS) * Math.PI * 2;
      points.set([theta, -1, theta, 1], i * 4);
    }
    const vao = gl.createVertexArray();
    const pointBuffer = gl.createBuffer();
    const ringBuffer = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, pointBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, ringBuffer);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, FLOATS, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(1, 1);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const rand = mulberry32(20);
    const pointer = { x: -9999, y: -9999, force: 0, target: 0 };

    let width = 0;
    let height = 0;
    let scale = 1;
    let rings = 0;
    let moves: number[] = [];
    let ringData = new Float32Array(0);
    let ticks = 0;
    let carry = 0;
    let elapsed = 0;
    let last = 0;
    let raf = 0;
    let visible = false;

    const nextMove = () => {
      const calm = (rand() - 0.5) * 0.7;
      return rand() > 0.86 ? Math.sign(calm) * (0.7 + rand() * 0.3) : calm;
    };

    const uploadRings = () => {
      for (let i = 0; i < rings; i++) {
        const phase = ((ticks - i) * 0.13) % (Math.PI * 2);
        // Drawn twice in opposite phase; the crossings make the engraved mesh.
        ringData.set([i, moves[i], phase, -1], i * FLOATS);
        ringData.set([i, moves[i], phase, 1], (rings + i) * FLOATS);
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, ringBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, ringData, gl.DYNAMIC_DRAW);
    };

    const draw = () => {
      if (!width || !height) return;
      const intro = motion.matches ? 1 : 1 - Math.pow(1 - Math.min(1, elapsed / INTRO_MS), 3);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.bindVertexArray(vao);
      gl.uniform2f(at.size, width, height);
      gl.uniform2f(at.center, width * (width < 1024 ? compactX : centerX), height * centerY);
      gl.uniform3f(at.pointer, pointer.x, pointer.y, pointer.force);
      gl.uniform1f(at.rings, rings);
      gl.uniform1f(at.shift, carry / TICK_MS);
      gl.uniform1f(at.intro, intro);
      gl.uniform1f(at.time, elapsed / 1000);
      gl.uniform1f(at.scale, scale);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (POINTS + 1) * 2, rings * 2);
    };

    const frame = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;
      elapsed += dt;
      carry += dt;
      if (carry >= TICK_MS) {
        carry -= TICK_MS;
        ticks++;
        moves.unshift(nextMove());
        moves.length = rings;
        uploadRings();
      }
      pointer.force += (pointer.target - pointer.force) * (1 - Math.exp(-dt / 160));
      draw();
      raf = requestAnimationFrame(frame);
    };

    const sync = () => {
      cancelAnimationFrame(raf);
      if (!visible || document.hidden) return;
      if (motion.matches) {
        draw();
        return;
      }
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      scale = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      rings = width < 700 ? 46 : 66;
      while (moves.length < rings) moves.push(nextMove());
      moves = moves.slice(0, rings);
      ringData = new Float32Array(rings * 2 * FLOATS);
      uploadRings();
      draw();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.target = pointer.y > 0 && pointer.y < rect.height ? 1 : 0;
    };
    const onLeave = () => {
      pointer.target = 0;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    intersection.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      gl.deleteBuffer(pointBuffer);
      gl.deleteBuffer(ringBuffer);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
    };
  }, [centerX, centerY, compactX]);

  return <canvas ref={canvasRef} aria-hidden="true" className={cn("block h-full w-full", className)} />;
}
