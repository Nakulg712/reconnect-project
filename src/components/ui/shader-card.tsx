import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';

export interface ShaderCardProps extends HTMLMotionProps<'div'> {
  children?: React.ReactNode;
  className?: string;
  shaderVariant?: 'amber-glow' | 'indigo-wave' | 'emerald-spark' | 'holographic';
  colorA?: string;
  colorB?: string;
  colorC?: string;
  speed?: number;
  interactive?: boolean;
}

const VERTEX_SHADER_SOURCE = `
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = (position + 1.0) * 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER_SOURCE = `
  precision highp float;
  varying vec2 vUv;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform vec3 u_colorA;
  uniform vec3 u_colorB;
  uniform vec3 u_colorC;

  // Simplex-inspired 2D Noise
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m;
    m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 st = gl_FragCoord.xy / u_resolution.xy;
    vec2 mouse = u_mouse;

    // Distort coordinates with fluid noise
    float t = u_time * 0.45;
    float n1 = snoise(st * 2.2 + vec2(t * 0.3, t * 0.2) + (mouse * 0.3));
    float n2 = snoise(st * 3.5 - vec2(t * 0.4, n1 * 0.5));
    float n3 = snoise(vec2(n1, n2) * 1.5 + t * 0.2);

    // Color gradient mixing
    float pattern = smoothstep(-0.6, 0.8, n3);
    float glow = smoothstep(0.1, 0.9, n2);

    vec3 color = mix(u_colorA, u_colorB, pattern);
    color = mix(color, u_colorC, glow * 0.7);

    // Vignette falloff
    float dist = distance(st, vec2(0.5, 0.5));
    float vignette = smoothstep(0.8, 0.2, dist);
    color *= (0.75 + vignette * 0.35);

    gl_FragColor = vec4(color, 1.0);
  }
`;

function hexToRgb(hex: string): [number, number, number] {
  const cleanHex = hex.replace('#', '');
  const bigint = parseInt(cleanHex, 16);
  const r = ((bigint >> 16) & 255) / 255;
  const g = ((bigint >> 8) & 255) / 255;
  const b = (bigint & 255) / 255;
  return [r, g, b];
}

export const ShaderCard: React.FC<ShaderCardProps> = ({
  children,
  className = '',
  shaderVariant = 'amber-glow',
  colorA,
  colorB,
  colorC,
  speed = 1.0,
  interactive = true,
  ...props
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mousePosRef = useRef<[number, number]>([0.5, 0.5]);
  const shouldReduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  // Variant Color Palettes
  const PALETTES = {
    'amber-glow': {
      a: colorA || '#0B0B0E',
      b: colorB || '#78350F',
      c: colorC || '#F59E0B',
    },
    'indigo-wave': {
      a: colorA || '#0B0B0E',
      b: colorB || '#312E81',
      c: colorC || '#6366F1',
    },
    'emerald-spark': {
      a: colorA || '#064E3B',
      b: colorB || '#0F172A',
      c: colorC || '#10B981',
    },
    holographic: {
      a: colorA || '#4C1D95',
      b: colorB || '#D97706',
      c: colorC || '#EC4899',
    },
  };

  const selectedPalette = PALETTES[shaderVariant] || PALETTES['amber-glow'];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { antialias: true, alpha: false });
    if (!gl) return;

    // Compile Vertex Shader
    const vShader = gl.createShader(gl.VERTEX_SHADER)!;
    gl.shaderSource(vShader, VERTEX_SHADER_SOURCE);
    gl.compileShader(vShader);

    // Compile Fragment Shader
    const fShader = gl.createShader(gl.FRAGMENT_SHADER)!;
    gl.shaderSource(fShader, FRAGMENT_SHADER_SOURCE);
    gl.compileShader(fShader);

    // Link Program
    const program = gl.createProgram()!;
    gl.attachShader(program, vShader);
    gl.attachShader(program, fShader);
    gl.linkProgram(program);
    gl.useProgram(program);

    // Quad Buffer
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const positionLocation = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    // Uniform Locations
    const uResolution = gl.getUniformLocation(program, 'u_resolution');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uMouse = gl.getUniformLocation(program, 'u_mouse');
    const uColorA = gl.getUniformLocation(program, 'u_colorA');
    const uColorB = gl.getUniformLocation(program, 'u_colorB');
    const uColorC = gl.getUniformLocation(program, 'u_colorC');

    const rgbA = hexToRgb(selectedPalette.a);
    const rgbB = hexToRgb(selectedPalette.b);
    const rgbC = hexToRgb(selectedPalette.c);

    gl.uniform3fv(uColorA, new Float32Array(rgbA));
    gl.uniform3fv(uColorB, new Float32Array(rgbB));
    gl.uniform3fv(uColorC, new Float32Array(rgbC));

    let animationId: number;
    let startTime = performance.now();

    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const render = (now: number) => {
      const effectiveSpeed = shouldReduceMotion ? 0.05 : speed;
      const elapsed = ((now - startTime) / 1000) * effectiveSpeed;

      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, mousePosRef.current[0], mousePosRef.current[1]);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      gl.deleteProgram(program);
      gl.deleteShader(vShader);
      gl.deleteShader(fShader);
      gl.deleteBuffer(positionBuffer);
    };
  }, [shaderVariant, colorA, colorB, colorC, speed, shouldReduceMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = 1.0 - (e.clientY - rect.top) / rect.height;
    mousePosRef.current = [x, y];
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        mousePosRef.current = [0.5, 0.5];
      }}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className={[
        'relative overflow-hidden rounded-[18px] border border-white/15 dark:border-[#23262F]',
        'bg-[#0B0B0E] shadow-xl text-white transition-all select-none',
        className,
      ].join(' ')}
      style={{
        boxShadow: isHovered
          ? '0 20px 45px -10px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(245, 158, 11, 0.35)'
          : '0 8px 24px -6px rgba(0, 0, 0, 0.5)',
      }}
      {...props}
    >
      {/* Background WebGL Shader Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-85"
      />

      {/* Frosted Layer & Grain */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0E]/90 via-[#0B0B0E]/40 to-transparent pointer-events-none" />

      {/* Card Content Slot */}
      <div className="relative z-10 p-6 flex flex-col justify-between h-full">
        {children}
      </div>
    </motion.div>
  );
};
export default ShaderCard;
