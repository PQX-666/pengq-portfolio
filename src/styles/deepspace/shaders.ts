/**
 * 手写 GLSL。不用贴图、不用后期处理库。
 * 星云的形态来自「域名扭曲」：两层 fBm 互相扰动，得到丝状的、缓慢流动的结构。
 */

export const nebulaVertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    // 全屏四边形直接输出到裁剪空间，不需要相机矩阵
    gl_Position = vec4(position.xy, 0.999, 1.0);
  }
`

export const nebulaFragmentShader = /* glsl */ `
  varying vec2 vUv;

  uniform float uTime;
  uniform vec2  uResolution;
  uniform vec2  uMouse;
  uniform float uScroll;

  vec2 hash2(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(dot(hash2(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0)),
          dot(hash2(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
      mix(dot(hash2(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)),
          dot(hash2(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x),
      u.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 6; i++) {
      value += amplitude * noise(p);
      p *= 2.02;
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    // 保持宽高比，避免星云被拉伸
    vec2 uv = (vUv - 0.5) * vec2(uResolution.x / uResolution.y, 1.0);
    float t = uTime * 0.04;

    // 第一层扭曲
    vec2 q = vec2(
      fbm(uv * 1.6 + t),
      fbm(uv * 1.6 + vec2(5.2, 1.3) - t)
    );

    // 第二层：用 q 去扰动自身，丝状结构就是这么来的
    vec2 r = vec2(
      fbm(uv * 1.6 + 3.6 * q + vec2(1.7, 9.2) + 0.5 * t),
      fbm(uv * 1.6 + 3.6 * q + vec2(8.3, 2.8) - 0.4 * t)
    );

    float density = fbm(uv * 1.4 + 3.4 * r);
    density = smoothstep(-0.15, 0.95, density);

    // 滚动让星云整体前推、变亮，与粒子的推进方向一致
    float advance = 1.0 + uScroll * 0.5;

    vec3 deep   = vec3(0.020, 0.024, 0.060);
    vec3 violet = vec3(0.427, 0.365, 0.988);
    vec3 cyan   = vec3(0.133, 0.827, 0.933);

    vec3 color = deep;
    color = mix(color, violet, clamp(density * advance, 0.0, 1.0));
    color = mix(color, cyan, pow(max(r.y, 0.0), 2.0) * 0.5 * advance);

    // 光标附近提亮，制造微弱的「望向」感
    float core = smoothstep(0.85, 0.0, length(uv - uMouse * 0.3));
    color += violet * core * 0.22;

    // 渐晕
    color *= 1.0 - 0.45 * smoothstep(0.55, 1.45, length(uv));

    // 抖动：8bit 输出下大面积暗部渐变一定会出现色带
    float dither = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;

    gl_FragColor = vec4(color + dither, 1.0);
  }
`

export const starVertexShader = /* glsl */ `
  attribute float aScale;

  uniform float uScroll;
  uniform float uPixelRatio;

  varying float vFade;
  varying float vScale;

  void main() {
    vec3 pos = position;

    // 星场向观察者推进，超出的星星绕回远端 —— 与星云的流动性呼应
    pos.z = mod(pos.z + uScroll * 34.0 + 30.0, 60.0) - 30.0;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;

    float dist = -mv.z;
    // 太近的星星淡出（避免糊脸），太远的也淡出
    vFade = smoothstep(0.5, 5.0, dist) * (1.0 - smoothstep(24.0, 44.0, dist));
    vScale = aScale;

    gl_PointSize = clamp(aScale * uPixelRatio * (30.0 / max(dist, 0.8)), 0.5, 46.0);
  }
`

export const starFragmentShader = /* glsl */ `
  uniform vec3  uColor;
  uniform float uOpacity;

  varying float vFade;
  varying float vScale;

  void main() {
    vec2 coord = gl_PointCoord - 0.5;
    float d = length(coord);
    if (d > 0.5) discard;

    // 软圆点：中心实、边缘散
    float alpha = smoothstep(0.5, 0.05, d) * vFade * uOpacity;

    // 大一点的星星偏冷白，小的偏青
    vec3 tint = mix(uColor, vec3(0.82, 0.92, 1.0), smoothstep(0.4, 1.4, vScale));

    gl_FragColor = vec4(tint, alpha);
  }
`
