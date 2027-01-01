/* A small WebGL shader: slow folds of blue light. Draws at half size and stops when off screen. */
const vertex = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }';
const fragment = `
precision mediump float;
uniform vec2 size;
uniform float time;
void main(){
  vec2 p = (gl_FragCoord.xy * 2. - size) / min(size.x, size.y) * .8;
  float t = time * .12;
  for (float i = 1.; i < 5.; i++) {
    p.x += .55 / i * cos(i * 1.9 * p.y + t);
    p.y += .5 / i * cos(i * 1.4 * p.x + t * 1.3);
  }
  float fold = pow(.5 + .5 * sin(p.x + p.y * 1.4), 3.);
  float edge = pow(.5 + .5 * sin(p.x * 2.2 - p.y), 9.);
  vec3 navy = vec3(.024, .086, .239);
  vec3 blue = vec3(.063, .30, .72);
  vec3 cyan = vec3(.16, .67, .886);
  vec3 c = mix(navy, blue, fold * .75) + cyan * edge * .14;
  gl_FragColor = vec4(c, 1.);
}`;

export function start(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
  if (!gl) return;
  const compile = (type: number, source: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    return s;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(at);
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  const size = gl.getUniformLocation(program, 'size');
  const time = gl.getUniformLocation(program, 'time');

  const fit = () => {
    canvas.width = Math.max(1, Math.round(canvas.offsetWidth / 2));
    canvas.height = Math.max(1, Math.round(canvas.offsetHeight / 2));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(size, canvas.width, canvas.height);
  };
  new ResizeObserver(fit).observe(canvas);
  fit();

  let frame = 0;
  const draw = (now: number) => {
    gl.uniform1f(time, now / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    frame = requestAnimationFrame(draw);
  };
  new IntersectionObserver(([e]) => {
    cancelAnimationFrame(frame);
    if (e.isIntersecting) frame = requestAnimationFrame(draw);
  }).observe(canvas);
  canvas.classList.add('on');
}
