import { cross, normalize, sub } from "../core/math.js";
import { INK, RAMP, WELL, channels } from "./colors.js";
import { NARROW } from "./orbit.js";

const HEAD = "#version 300 es\nprecision highp float;\n";

const LIGHT = `
uniform vec3 eye;
vec3 lit(vec3 base, vec3 n, vec3 at) {
  vec3 away = normalize(eye - at);
  if (dot(n, away) < 0.0) n = -n;
  vec3 key = normalize(vec3(0.45, -0.35, 0.82));
  float soft = 0.5 + 0.5 * dot(n, key);
  float shine = pow(max(dot(n, normalize(key + away)), 0.0), 48.0);
  float rim = pow(1.0 - max(dot(n, away), 0.0), 3.0);
  return base * (0.3 + 0.8 * soft * soft) + vec3(0.34) * shine + base * rim * 0.42;
}`;

const SOURCES = {
  mesh: [`${HEAD}
layout(location=0) in vec3 place; layout(location=1) in vec3 normal; layout(location=2) in vec2 cell;
uniform mat4 view; out vec3 at; out vec3 n; out vec2 uv;
void main() { at = place; n = normal; uv = cell; gl_Position = view * vec4(place, 1.0); }`, `${HEAD}
in vec3 at; in vec3 n; in vec2 uv; out vec4 color;
uniform vec3 tint; uniform vec4 look; uniform vec2 range; uniform vec3 heat[3];${LIGHT}
vec3 ramp(float t) { return t < 0.5 ? mix(heat[0], heat[1], t * 2.0) : mix(heat[1], heat[2], t * 2.0 - 1.0); }
void main() {
  vec3 base = look.y > 0.5 ? ramp(clamp((at.z - range.x) / max(range.y - range.x, 1e-4), 0.0, 1.0)) : tint;
  vec3 c = lit(base, normalize(n), at);
  if (look.z > 0.5) {
    vec2 g = abs(fract(uv - 0.5) - 0.5) / fwidth(uv);
    c = mix(c, vec3(1.0), 0.42 * (1.0 - min(min(g.x, g.y), 1.0)));
  }
  color = vec4(c, look.x);
}`],
  ball: [`${HEAD}
layout(location=0) in vec3 place; layout(location=1) in vec4 spot; layout(location=2) in vec4 paint;
uniform mat4 view; out vec3 at; out vec3 n; out vec4 tint;
void main() { n = place; at = spot.xyz + place * spot.w; tint = paint; gl_Position = view * vec4(at, 1.0); }`, `${HEAD}
in vec3 at; in vec3 n; in vec4 tint; out vec4 color;${LIGHT}
void main() { color = vec4(lit(tint.rgb, normalize(n), at), tint.a); }`],
  rod: [`${HEAD}
layout(location=0) in vec3 place; layout(location=1) in vec4 a; layout(location=2) in vec4 b; layout(location=3) in vec4 paint;
uniform mat4 view; out vec3 at; out vec3 n; out vec4 tint;
void main() {
  vec3 along = b.xyz - a.xyz; vec3 w = normalize(along + vec3(1e-6));
  vec3 u = normalize(cross(w, abs(w.z) < 0.9 ? vec3(0, 0, 1) : vec3(1, 0, 0))); vec3 v = cross(w, u);
  n = u * place.x + v * place.y; at = a.xyz + along * place.z + n * mix(a.w, b.w, place.z);
  tint = paint; gl_Position = view * vec4(at, 1.0);
}`, `${HEAD}
in vec3 at; in vec3 n; in vec4 tint; out vec4 color;${LIGHT}
void main() { color = vec4(lit(tint.rgb, normalize(n), at), tint.a); }`],
  line: [`${HEAD}
layout(location=0) in vec2 corner; layout(location=1) in vec3 a; layout(location=2) in vec3 b; layout(location=3) in vec4 paint; layout(location=4) in float wide;
uniform mat4 view; uniform vec2 screen; out vec4 tint;
void main() {
  vec4 p = view * vec4(a, 1.0), q = view * vec4(b, 1.0);
  float near = 0.02;
  if (p.w < near) p = mix(p, q, (near - p.w) / (q.w - p.w));
  if (q.w < near) q = mix(q, p, (near - q.w) / (p.w - q.w));
  vec2 way = (q.xy / q.w - p.xy / p.w) * screen; way = length(way) > 1e-5 ? normalize(way) : vec2(1, 0);
  vec4 spot = mix(p, q, corner.x);
  spot.xy += (vec2(-way.y, way.x) * corner.y + way * (corner.x * 2.0 - 1.0) * 0.5) * wide / screen * spot.w;
  spot.z -= 0.0006 * spot.w;
  tint = paint; gl_Position = spot;
}`, `${HEAD}
in vec4 tint; out vec4 color;
void main() { color = tint; }`],
};

function program(gl, [vertex, fragment]) {
  const made = gl.createProgram();
  for (const [kind, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(kind);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(made, shader);
  }
  gl.linkProgram(made);
  if (!gl.getProgramParameter(made, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(made) || "o desenho não compilou");
  const spots = {};
  for (const name of ["view", "eye", "tint", "look", "range", "screen", "heat"]) spots[name] = gl.getUniformLocation(made, name);
  return { made, spots };
}

function sphere(columns, rows) {
  const points = [];
  const at = (i, j) => { const [a, b] = [(i * 2 * Math.PI) / columns, (j * Math.PI) / rows]; return [Math.sin(b) * Math.cos(a), Math.sin(b) * Math.sin(a), Math.cos(b)]; };
  for (let j = 0; j < rows; j++) for (let i = 0; i < columns; i++) points.push(...at(i, j), ...at(i, j + 1), ...at(i + 1, j + 1), ...at(i, j), ...at(i + 1, j + 1), ...at(i + 1, j));
  return new Float32Array(points);
}

function cylinder(sides) {
  const points = [];
  const at = (i, z) => [Math.cos((i * 2 * Math.PI) / sides), Math.sin((i * 2 * Math.PI) / sides), z];
  for (let i = 0; i < sides; i++) points.push(...at(i, 0), ...at(i + 1, 0), ...at(i + 1, 1), ...at(i, 0), ...at(i + 1, 1), ...at(i, 1));
  return new Float32Array(points);
}

function matrix(camera, width, height) {
  const { eye, forward, right, up } = camera.basis;
  const focus = Math.min(1, (width * NARROW) / height) / camera.lens;
  const [near, far] = [0.05, 400];
  const [fx, fy, a, b] = [(focus * height) / width, focus, (far + near) / (far - near), (-2 * far * near) / (far - near)];
  const row = (axis) => [axis[0], axis[1], axis[2], -(axis[0] * eye[0] + axis[1] * eye[1] + axis[2] * eye[2])];
  const [r, u, f] = [row(right), row(up), row(forward)];
  return new Float32Array([0, 1, 2, 3].flatMap((k) => [fx * r[k], fy * u[k], a * f[k] + (k === 3 ? b : 0), f[k]]));
}

function gridMesh({ points, nu, nv, wired, smooth }) {
  const width = nu + 1;
  const normals = new Float32Array(points.length);
  const at = (i, j) => { const k = (j * width + i) * 3; return [points[k], points[k + 1], points[k + 2]]; };
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const across = sub(at(Math.min(nu, i + 1), j), at(Math.max(0, i - 1), j));
    const along = sub(at(i, Math.min(nv, j + 1)), at(i, Math.max(0, j - 1)));
    normals.set(normalize(cross(across, along)), (j * width + i) * 3);
  }
  const every = Math.max(1, Math.round(nu / 24));
  const data = [];
  const put = (i, j) => { const k = (j * width + i) * 3; data.push(points[k], points[k + 1], points[k + 2], normals[k], normals[k + 1], normals[k + 2], i / every, j / every); };
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const k = [(j * width + i) * 3, (j * width + i + 1) * 3, ((j + 1) * width + i) * 3, ((j + 1) * width + i + 1) * 3];
    if (!k.every((spot) => Number.isFinite(points[spot] + points[spot + 1] + points[spot + 2]))) continue;
    put(i, j); put(i + 1, j); put(i + 1, j + 1); put(i, j); put(i + 1, j + 1); put(i, j + 1);
  }
  return { data: new Float32Array(data), grid: wired || !smooth };
}

function faceMesh({ vertices, faces }) {
  const data = [];
  for (const face of faces) {
    const n = normalize(cross(sub(vertices[face[1]], vertices[face[0]]), sub(vertices[face[2]], vertices[face[0]])));
    for (let i = 1; i + 1 < face.length; i++) for (const k of [face[0], face[i], face[i + 1]]) data.push(...vertices[k], ...n, 0.5, 0.5);
  }
  return { data: new Float32Array(data), grid: false };
}

const HEAT = new Float32Array(RAMP.flat().map((value) => value / 255));

function prepare(gl) {
  const programs = Object.fromEntries(Object.entries(SOURCES).map(([name, source]) => [name, program(gl, source)]));
  const shapes = { ball: sphere(28, 18), rod: cylinder(18), line: new Float32Array([0, -1, 1, -1, 1, 1, 0, -1, 1, 1, 0, 1]) };
  const layouts = { ball: { base: 3, parts: [4, 4] }, rod: { base: 3, parts: [4, 4, 4] }, line: { base: 2, parts: [3, 3, 4, 1] } };
  const instanced = {};
  for (const [name, shape] of Object.entries(shapes)) {
    const { base, parts } = layouts[name];
    const array = gl.createVertexArray();
    gl.bindVertexArray(array);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, shape, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, base, gl.FLOAT, false, 0, 0);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    const stride = parts.reduce((a, b) => a + b, 0);
    parts.reduce((offset, size, i) => {
      gl.enableVertexAttribArray(i + 1);
      gl.vertexAttribPointer(i + 1, size, gl.FLOAT, false, stride * 4, offset * 4);
      gl.vertexAttribDivisor(i + 1, 1);
      return offset + size;
    }, 0);
    instanced[name] = { array, buffer, stride, count: shape.length / base };
  }
  const meshArray = gl.createVertexArray();
  const meshBuffer = gl.createBuffer();
  gl.bindVertexArray(meshArray);
  gl.bindBuffer(gl.ARRAY_BUFFER, meshBuffer);
  [[3, 0], [3, 12], [2, 24]].forEach(([size, offset], i) => {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, size, gl.FLOAT, false, 32, offset);
  });
  gl.enable(gl.DEPTH_TEST);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  return { programs, instanced, meshArray, meshBuffer };
}

export function createStage(canvas) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: false, powerPreference: "high-performance" });
  if (!gl) return null;
  let kit = prepare(gl);
  let view = null;
  let size = [1, 1];
  let camera = null;

  canvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    kit = null;
  });
  canvas.addEventListener("webglcontextrestored", () => { kit = prepare(gl); });

  function use(name) {
    const { made, spots } = kit.programs[name];
    gl.useProgram(made);
    gl.uniformMatrix4fv(spots.view, false, view);
    if (spots.eye) gl.uniform3fv(spots.eye, camera.eye);
    if (spots.screen) gl.uniform2f(spots.screen, size[0], size[1]);
    return spots;
  }

  function flush(name, list) {
    if (!list.length) return;
    const { array, buffer, stride, count } = kit.instanced[name];
    use(name);
    gl.bindVertexArray(array);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(list), gl.DYNAMIC_DRAW);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, count, list.length / stride);
  }

  function paintMesh(part) {
    const { data, grid } = part.type === "mesh" ? gridMesh(part) : faceMesh(part);
    const spots = use("mesh");
    gl.bindVertexArray(kit.meshArray);
    gl.bindBuffer(gl.ARRAY_BUFFER, kit.meshBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
    gl.uniform3fv(spots.tint, channels(part.color).map((v) => v / 255));
    gl.uniform4f(spots.look, part.alpha, part.ramp ? 1 : 0, grid ? 1 : 0, 0);
    gl.uniform2f(spots.range, part.low ?? 0, part.high ?? 1);
    gl.uniform3fv(spots.heat, HEAT);
    gl.drawArrays(gl.TRIANGLES, 0, data.length / 8);
  }

  return {
    canvas,
    resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      size = [canvas.clientWidth * ratio, canvas.clientHeight * ratio].map(Math.round);
      if (canvas.width !== size[0] || canvas.height !== size[1]) [canvas.width, canvas.height] = size;
      return ratio;
    },
    render(parts, orbit) {
      if (!kit) return;
      camera = orbit;
      const ratio = this.resize();
      gl.viewport(0, 0, size[0], size[1]);
      gl.clearColor(...channels(WELL).map((value) => value / 255), 1);
      gl.disable(gl.BLEND);
      gl.depthMask(true);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      view = matrix(camera, size[0], size[1]);
      const lists = { ball: [], rod: [], line: [] };
      const clear = [];
      const color = ({ color: own, alpha = 1 }) => [...channels(own).map((v) => v / 255), alpha];
      const lines = (points, part, close) => {
        const paint = color(part);
        for (let i = 0; i + 1 < points.length + (close ? 1 : 0); i++) {
          if (part.dashed && i % 2) continue;
          const [a, b] = [points[i], points[(i + 1) % points.length]];
          if (Number.isFinite(a[0] + a[1] + a[2] + b[0] + b[1] + b[2])) lists.line.push(...a, ...b, ...paint, (part.width ?? 2.4) * ratio * 0.62);
        }
      };
      for (const part of parts) {
        if (part.type === "ball") lists.ball.push(...part.at, part.r, ...color(part));
        else if (part.type === "rod") lists.rod.push(...part.from, part.r, ...part.to, part.r, ...color(part));
        else if (part.type === "line") lines(part.dashed && part.points.length === 2 ? Array.from({ length: 24 }, (_, i) => part.points[0].map((v, k) => v + ((part.points[1][k] - v) * i) / 23)) : part.points, part);
        else if (part.type === "arrow") {
          const along = sub(part.to, part.from);
          const reach = Math.hypot(...along);
          if (reach < 1e-4) continue;
          const head = Math.min(0.32, reach * 0.4);
          const neck = part.to.map((v, k) => v - (along[k] / reach) * head);
          const thick = (part.width ?? 2.4) * 0.011;
          lists.rod.push(...part.from, thick, ...neck, thick, ...color(part), ...neck, thick * 3.4, ...part.to, 0, ...color(part));
        } else if (part.type === "mesh" || part.type === "faces") {
          if (part.alpha < 0.98) clear.push(part);
          else paintMesh(part);
          if (part.type === "faces" && !part.round && !part.plain) for (const face of part.faces) lines(face.map((i) => part.vertices[i]), { color: INK, alpha: 0.55, width: 1.6 }, true);
        }
      }
      flush("ball", lists.ball);
      flush("rod", lists.rod);
      gl.enable(gl.BLEND);
      gl.depthMask(false);
      for (const part of clear) paintMesh(part);
      gl.depthMask(true);
      flush("line", lists.line);
    },
  };
}
