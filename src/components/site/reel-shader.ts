export const vertex = /* glsl */ `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }`;

/**
 * Two campaigns and three circles. Each circle has a coloured rim and shows the
 * next campaign inside it, bent like glass near the edge. Small, the circles are
 * a lens that follows the pointer. Grown, they are the cut to the next film.
 */
export const fragment = /* glsl */ `
precision highp float;
uniform sampler2D uA, uB;
uniform vec2 uRes, uSizeA, uSizeB, uFocusA, uFocusB;
uniform float uZoomA, uZoomB, uShadeA, uShadeB, uEdge;
uniform vec4 uDisc[3];

vec3 disc(int i) {
  if (i == 0) return vec3(0.996, 0.863, 0.0);
  if (i == 1) return vec3(0.957, 0.478, 0.125);
  return vec3(0.467, 0.294, 0.620);
}
vec3 cover(sampler2D map, vec2 p, vec2 size, vec2 focus, float zoom) {
  vec2 s = uRes / size;
  vec2 shown = uRes / (size * max(s.x, s.y)) / zoom;
  vec2 uv = focus * (1.0 - shown) + (p / uRes) * shown;
  return texture2D(map, vec2(uv.x, 1.0 - uv.y)).rgb;
}
vec3 shade(vec3 c, vec2 p, float amount) {
  float y = 1.0 - p.y / uRes.y;
  float foot = smoothstep(0.28, 1.0, 1.0 - y);
  float head = smoothstep(0.82, 1.0, y) * 0.45;
  return c * (1.0 - amount * max(foot, head));
}
void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec3 col = shade(cover(uA, p, uSizeA, uFocusA, uZoomA), p, uShadeA);
  float inside = 0.0;
  vec2 bend = vec2(0.0);
  for (int i = 0; i < 3; i++) {
    float d = distance(p, uDisc[i].xy) - uDisc[i].z;
    col = mix(col, disc(i), 1.0 - smoothstep(-1.0, 1.0, d));
  }
  for (int i = 0; i < 3; i++) {
    float r = uDisc[i].z - uDisc[i].w;
    vec2 away = p - uDisc[i].xy;
    float d = length(away) - r;
    float a = 1.0 - smoothstep(-1.0, 1.0, d);
    float rim = pow(clamp(1.0 + d / uEdge, 0.0, 1.0), 3.0);
    bend = mix(bend, -normalize(away + 0.001) * rim * uEdge * 0.7, a);
    inside = max(inside, a);
  }
  if (inside > 0.0) {
    vec2 q = p + bend;
    float split = length(bend) * 0.05;
    vec3 next = vec3(
      cover(uB, q + vec2(split, 0.0), uSizeB, uFocusB, uZoomB).r,
      cover(uB, q, uSizeB, uFocusB, uZoomB).g,
      cover(uB, q - vec2(split, 0.0), uSizeB, uFocusB, uZoomB).b);
    col = mix(col, shade(next, p, uShadeB), inside);
  }
  gl_FragColor = vec4(col, 1.0);
}`;
