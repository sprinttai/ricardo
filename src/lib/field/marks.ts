/** Draws many small copies of the logo's chevron in one call, on a clear canvas. */

const VERTEX = `#version 300 es
layout(location=0) in vec2 corner;
layout(location=1) in vec4 mark;
uniform vec2 view; uniform float size;
out vec2 q; out float ink;
void main(){
  float c = cos(mark.z), s = sin(mark.z);
  vec2 p = mark.xy + mat2(c, s, -s, c) * corner * size;
  gl_Position = vec4(p.x/view.x*2.0 - 1.0, 1.0 - p.y/view.y*2.0, 0.0, 1.0);
  q = corner; ink = mark.w;
}`;

// The chevron as a distance, at the logo's own angle, so its edges stay sharp.
const FRAGMENT = `#version 300 es
precision highp float;
in vec2 q; in float ink;
uniform vec3 color; uniform float px;
out vec4 o;
void main(){
  float y = abs(q.y), edge = 0.45 - 0.606*y;
  float d = max(max((q.x - edge)*0.855, (edge - 0.42 - q.x)*0.855), y - 0.8);
  float a = clamp(0.5 - d/px, 0.0, 1.0) * ink;
  o = vec4(color*a, a);
}`;

export interface Marks {
  /** Four numbers a mark: x, y, angle and ink (0 to 1). */
  draw(data: Float32Array, count: number, size: number): void;
  resize(w: number, h: number): void;
  dispose(): void;
}

export function createMarks(
  canvas: HTMLCanvasElement,
  color: [number, number, number]
): Marks | null {
  const gl = canvas.getContext("webgl2", {
    antialias: false,
    depth: false,
    powerPreference: "low-power",
  });
  const program = gl?.createProgram();
  if (!gl || !program) return null;

  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  const corners = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
  gl.bufferData(gl.ARRAY_BUFFER, corners, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 0, 0);
  gl.vertexAttribDivisor(1, 1);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.uniform3f(gl.getUniformLocation(program, "color"), ...color);
  const view = gl.getUniformLocation(program, "view");
  const sizeAt = gl.getUniformLocation(program, "size");
  const px = gl.getUniformLocation(program, "px");
  let dpr = 1;

  return {
    draw(data, count, size) {
      gl.uniform1f(sizeAt, size);
      gl.uniform1f(px, 1 / (size * dpr));
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count);
    },
    resize(w, h) {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(view, w, h);
    },
    dispose() {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
