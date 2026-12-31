"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

const VERTEX = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

// One pass: stars, sun, atmosphere, night side, then a candle chart wrapped around the planet's edge.
const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float time, sunX, top, warmth;

float hash(float n){ return fract(sin(n * 127.1) * 43758.5453); }
float hash2(vec2 v){ return fract(sin(dot(v, vec2(127.1, 311.7))) * 43758.5453); }
float noise(float x){ float i = floor(x), f = fract(x); f = f*f*(3.-2.*f); return mix(hash(i), hash(i+1.), f); }
float noise2(vec2 v){
  vec2 i = floor(v), f = fract(v); f = f*f*(3.-2.*f);
  return mix(mix(hash2(i), hash2(i+vec2(1,0)), f.x), mix(hash2(i+vec2(0,1)), hash2(i+vec2(1,1)), f.x), f.y);
}
float fbm(vec2 v){ return noise2(v)*.5 + noise2(v*2.1)*.27 + noise2(v*4.3)*.15 + noise2(v*8.7)*.08; }
float price(float i){ return .055 + noise(i*.045)*.085 + noise(i*.17+40.)*.045 + noise(i*.61+90.)*.022; }
float band(float v, float a, float b, float px){ return smoothstep(a-px, a+px, v) * (1.-smoothstep(b-px, b+px, v)); }

void main(){
  float px = 1. / size.y;
  float aspect = size.x / size.y;
  vec2 p = vec2((gl_FragCoord.x - .5*size.x) * px, gl_FragCoord.y * px);
  float R = max(.95, aspect * 1.55);
  vec2 d = p - vec2(0., top - R);
  float r = length(d), h = r - R, s = atan(d.x, d.y) * R;

  float sa = sunX / R;
  vec2 sun = vec2(sin(sa), cos(sa)) * (R + .004) + vec2(0., top - R);
  vec2 q = p - sun;
  float dist = length(q);
  float near = exp(-dist * 2.6);

  vec3 blue = vec3(.10, .27, 1.), warm = mix(vec3(1., .62, .36), vec3(1., .42, .22), warmth);
  vec3 c = vec3(.012, .018, .04);

  // stars
  vec2 g = floor(gl_FragCoord.xy / 3.);
  float star = step(.9985, hash2(g)) * (.35 + .65*sin(time*.8 + hash2(g+7.)*40.)*.5+.3);
  c += star * .5 * smoothstep(.02, .3, h) * (1.-near);

  // air above the edge
  float lit = .2 + 1.5*exp(-abs(s - sunX) * 2.1);
  if (h > 0.) {
    c += blue * exp(-h*34.) * .75 * lit;
    c += mix(blue, warm, near) * exp(-h*7.) * .34 * lit;
  } else {
    // surface: cloud light near the edge, order-flow lights on the night side
    float z = sqrt(max(0., R*R - r*r));
    vec2 m = vec2(s, z) * 3.2 + vec2(time*.02, 0.);
    float cloud = fbm(m*2.4);
    c += blue * exp(h*17.) * (.25 + cloud*.9) * lit * .72;
    c += vec3(.55,.72,1.) * exp(h*190.) * lit * .8;
    vec2 cell = floor(m*34.);
    float town = smoothstep(.56, .8, fbm(m*1.1+9.));
    float on = step(.8, hash2(cell)) * town;
    c += vec3(1., .66, .4) * on * (.4 + .5*sin(time*1.4 + hash2(cell+3.)*50.)) * .55 * smoothstep(0., -.07, h) * smoothstep(-.6, -.12, h);
  }

  // sun: core, halo, long thin rays
  float mask = h > 0. ? 1. : exp(h*26.);
  float ang = atan(q.y, q.x);
  float ray = pow(abs(cos(ang*2. + .35)), 90.) + .5*pow(abs(cos(ang*3. + 1.1)), 160.);
  c += vec3(1., .95, .9) * .00055 / (dist*dist + .0006) * mask;
  c += warm * .034 / (dist + .06) * mask * smoothstep(1.1, .0, dist);
  c += mix(vec3(1.), warm, .45) * ray * .011 / (dist + .012) * exp(-dist*4.2) * mix(mask, 1., .35);

  // candles riding the edge
  float w = aspect < .8 ? .019 : .0165;
  float pos = (s + time*.0042) / w;
  float i = floor(pos), f = (fract(pos) - .5) * w;
  float o = price(i), cl = price(i+1.) + (hash(i+3.)-.5)*.014;
  float lo = min(o, cl), hi = max(o, cl) + .0025;
  float e = px*.9;
  float body = band(f, -w*.31, w*.31, e) * band(h, lo, hi, e);
  float wick = band(f, -px*.8, px*.8, px*.7) * band(h, lo - hash(i)*.018, hi + hash(i+9.)*.022, e);
  float up = step(o, cl);
  float glow = exp(-abs(s - sunX) * 2.7);
  vec3 tint = mix(mix(vec3(.13,.24,.78), vec3(.42,.6,1.), up), mix(vec3(1.,.36,.18), vec3(1.,.95,.88), up), glow);
  float a = max(body, wick*.8) * (.35 + .65*exp(-abs(s)*.9/aspect));
  c = mix(c, tint, a);
  c += tint * exp(-abs(h - (lo+hi)*.5) * 42.) * .10 * (.25 + glow);

  c = 1. - exp(-c*1.35);
  c += (hash2(gl_FragCoord.xy + fract(time)) - .5) / 160.;
  gl_FragColor = vec4(c, 1.);
}`;

interface HorizonCanvasProps {
  /** Height of the planet's edge, 0 (bottom) to 1 (top). */
  edge?: number;
  /** Resting place of the sun, from -0.5 (left) to 0.5 (right) of the width. */
  sun?: number;
  /** 0 is dawn, 1 is dusk. */
  warmth?: number;
  className?: string;
}

/** Sunrise over a planet with a candle chart riding its edge. The CSS gradient behind it covers browsers without WebGL. */
export function HorizonCanvas({ edge = 0.34, sun = 0, warmth = 0, className = "" }: HorizonCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !inView) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: true });
    if (!gl) return;

    const program = gl.createProgram();
    const shaders = ([[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const).map(([kind, source]) => {
      const shader = gl.createShader(kind)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      return shader;
    });
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      if (!gl.isContextLost()) console.error("Horizon shader:", shaders.map((s) => gl.getShaderInfoLog(s)).join("\n"));
      return;
    }
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const slot = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(slot);
    gl.vertexAttribPointer(slot, 2, gl.FLOAT, false, 0, 0);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const at = { size: uniform("size"), time: uniform("time"), sunX: uniform("sunX"), top: uniform("top"), warmth: uniform("warmth") };

    let frame = 0;
    let sway = 0;
    let target = 0;
    const draw = (now: number) => {
      sway += (target - sway) * 0.04;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(at.size, canvas.width, canvas.height);
      gl.uniform1f(at.time, 60 + now / 1000);
      gl.uniform1f(at.sunX, ((sun + sway) * canvas.width) / canvas.height);
      gl.uniform1f(at.top, edge);
      gl.uniform1f(at.warmth, warmth);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio, 1.5);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      draw(performance.now());
    });
    resize.observe(canvas);
    const move = (event: PointerEvent) => {
      if (event.pointerType === "mouse") target = (event.clientX / window.innerWidth - 0.5) * 0.22;
    };
    if (!reduced) {
      window.addEventListener("pointermove", move, { passive: true });
      frame = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("pointermove", move);
      shaders.forEach((shader) => gl.deleteShader(shader));
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [inView, reduced, edge, sun, warmth]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`size-full ${className}`}
      style={{
        // The planet's edge alone, for the moment before the shader starts and for browsers without WebGL.
        background: `radial-gradient(circle at 50% calc(${(1 - edge) * 100}% + 150vw), #070d26 149vw, #5b7dff 150vw, #1a3390 calc(150vw + 12px), #0a1236 calc(150vw + 70px), #05070e calc(150vw + 190px))`,
      }}
    />
  );
}
