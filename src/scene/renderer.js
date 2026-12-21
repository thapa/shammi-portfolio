import fragment from './pim.glsl?raw'

// Pim, the sky and the floating pebbles share a full-screen triangle.
export function renderer(canvas) {
  const gl = canvas.getContext('webgl', {
    antialias: false,
    alpha: false,
    depth: false,
    stencil: false,
  })
  if (!gl) return null
  const program = compile(
    gl,
    'attribute vec2 aPos;void main(){gl_Position=vec4(aPos,0.,1.);}',
    fragment,
  )
  const position = gl.getAttribLocation(program, 'aPos')
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  )
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
  const locations = {}
  const loc = (key) =>
    (locations[key] ??= gl.getUniformLocation(program, 'u' + key))
  for (const [k, hex] of Object.entries({
    BodyLo: 'a3b3f4',
    BodyHi: 'f4e3ee',
    GlowCore: 'ff6427',
    GlowHalo: 'f590c0',
    Ink: '17151f',
  })) {
    gl.uniform3fv(
      loc(k),
      hex.match(/../g).map((n) => parseInt(n, 16) / 255),
    )
  }
  gl.uniform1f(loc('Soft'), 0.25)
  return ({ time, figure, head, body, glow, speech, blink, eye, sky, pebbles, colors, blend, arm, reduced }) => {
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(loc('Res'), canvas.width, canvas.height)
    gl.uniform1f(loc('Time'), time)
    gl.uniform3fv(loc('Fig'), figure)
    gl.uniform3fv(loc('Head'), head)
    gl.uniform3fv(loc('Body'), body)
    gl.uniform3fv(loc('SkyA'), sky[0])
    gl.uniform3fv(loc('SkyB'), sky[1])
    gl.uniform3fv(loc('SkyC'), sky[2])
    gl.uniform3f(
      loc('GlowFx'),
      1 + 0.05 * Math.sin(time * 1.9) + speech * 0.12 * Math.sin(time * 11),
      0.3 * figure[2],
      speech,
    )
    gl.uniform2fv(loc('GlowScr'), glow)
    gl.uniform3f(loc('Face'), 1, blink, 1)
    gl.uniform3fv(loc('Eye'), eye)
    gl.uniform2f(loc('Grain'), 0.055, +!reduced)
    gl.uniform1f(loc('PebK'), blend)
    gl.uniform1f(loc('Arm'), arm)
    gl.uniform4fv(loc('Peb[0]'), pebbles.flat())
    gl.uniform3fv(loc('PebCol[0]'), colors.flat())
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}

function compile(gl, vertex, fragment) {
  const program = gl.createProgram()
  function attach(type, source) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(shader))
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  attach(gl.VERTEX_SHADER, vertex)
  attach(gl.FRAGMENT_SHADER, fragment)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  return program
}
