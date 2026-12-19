"use strict";

(() => {
  const canvas = document.querySelector("#avatar-canvas");
  const stage = document.querySelector("#avatar-stage");
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true });

  if (!gl) {
    stage.classList.add("no-webgl");
    return;
  }

  const vertexSource = `
    attribute vec3 aPosition;
    attribute vec3 aNormal;
    uniform mat4 uViewProjection;
    uniform vec3 uScale;
    uniform vec3 uOffset;
    uniform float uRotateX;
    uniform float uRotateY;
    varying vec3 vNormal;
    void main() {
      vec3 point = aPosition * uScale;
      vec3 normal = aNormal / uScale;
      float cy = cos(uRotateY);
      float sy = sin(uRotateY);
      point = vec3(cy * point.x + sy * point.z, point.y, -sy * point.x + cy * point.z);
      normal = vec3(cy * normal.x + sy * normal.z, normal.y, -sy * normal.x + cy * normal.z);
      float cx = cos(uRotateX);
      float sx = sin(uRotateX);
      point = vec3(point.x, cx * point.y - sx * point.z, sx * point.y + cx * point.z);
      normal = vec3(normal.x, cx * normal.y - sx * normal.z, sx * normal.y + cx * normal.z);
      gl_Position = uViewProjection * vec4(point + uOffset, 1.0);
      vNormal = normalize(normal);
    }
  `;
  const fragmentSource = `
    precision mediump float;
    uniform vec3 uColor;
    varying vec3 vNormal;
    void main() {
      vec3 light = normalize(vec3(-0.45, 0.75, 1.0));
      float diffuse = max(dot(normalize(vNormal), light), 0.0);
      float shade = 0.52 + diffuse * 0.58;
      gl_FragColor = vec4(uColor * shade, 1.0);
    }
  `;

  function compileShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const message = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(`Could not compile avatar shader: ${message}`);
    }
    return shader;
  }

  const program = gl.createProgram();
  gl.attachShader(program, compileShader(gl.VERTEX_SHADER, vertexSource));
  gl.attachShader(program, compileShader(gl.FRAGMENT_SHADER, fragmentSource));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(`Could not link avatar renderer: ${gl.getProgramInfoLog(program)}`);
  }

  const attributes = {
    position: gl.getAttribLocation(program, "aPosition"),
    normal: gl.getAttribLocation(program, "aNormal")
  };
  const uniforms = {
    viewProjection: gl.getUniformLocation(program, "uViewProjection"),
    scale: gl.getUniformLocation(program, "uScale"),
    offset: gl.getUniformLocation(program, "uOffset"),
    rotateX: gl.getUniformLocation(program, "uRotateX"),
    rotateY: gl.getUniformLocation(program, "uRotateY"),
    color: gl.getUniformLocation(program, "uColor")
  };

  function createSphere(latitudeBands = 20, longitudeBands = 28) {
    const positions = [];
    const normals = [];
    const indices = [];

    for (let lat = 0; lat <= latitudeBands; lat += 1) {
      const theta = lat * Math.PI / latitudeBands;
      const sinTheta = Math.sin(theta);
      const cosTheta = Math.cos(theta);
      for (let lon = 0; lon <= longitudeBands; lon += 1) {
        const phi = lon * 2 * Math.PI / longitudeBands;
        const x = Math.cos(phi) * sinTheta;
        const y = cosTheta;
        const z = Math.sin(phi) * sinTheta;
        positions.push(x, y, z);
        normals.push(x, y, z);
      }
    }

    for (let lat = 0; lat < latitudeBands; lat += 1) {
      for (let lon = 0; lon < longitudeBands; lon += 1) {
        const first = lat * (longitudeBands + 1) + lon;
        const second = first + longitudeBands + 1;
        indices.push(first, second, first + 1, second, second + 1, first + 1);
      }
    }

    return {
      positions: new Float32Array(positions),
      normals: new Float32Array(normals),
      indices: new Uint16Array(indices)
    };
  }

  const sphere = createSphere();
  const positionBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, sphere.positions, gl.STATIC_DRAW);
  const normalBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, normalBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, sphere.normals, gl.STATIC_DRAW);
  const indexBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, sphere.indices, gl.STATIC_DRAW);

  const character = [
    { offset: [0, -0.72, 0], scale: [0.72, 0.57, 0.39], color: [0.48, 0.34, 0.70] },
    { offset: [0, -0.79, 0.28], scale: [0.28, 0.35, 0.16], color: [0.72, 0.61, 0.87] },
    { offset: [0, -0.10, 0.09], scale: [0.20, 0.30, 0.19], color: [0.91, 0.68, 0.67], head: true },
    { offset: [0, 0.54, -0.16], scale: [0.61, 0.78, 0.47], color: [0.25, 0.14, 0.37], head: true },
    { offset: [-0.48, 0.02, -0.06], scale: [0.19, 0.69, 0.33], color: [0.31, 0.18, 0.44], head: true },
    { offset: [0.48, 0.02, -0.06], scale: [0.19, 0.69, 0.33], color: [0.31, 0.18, 0.44], head: true },
    { offset: [0, 0.59, 0.10], scale: [0.48, 0.62, 0.42], color: [0.96, 0.76, 0.71], head: true },
    { offset: [0, 0.96, 0.23], scale: [0.51, 0.30, 0.39], color: [0.34, 0.20, 0.47], head: true },
    { offset: [-0.30, 0.81, 0.30], scale: [0.19, 0.35, 0.30], color: [0.28, 0.16, 0.40], head: true },
    { offset: [-0.47, 0.58, 0.10], scale: [0.10, 0.16, 0.11], color: [0.89, 0.65, 0.64], head: true },
    { offset: [0.47, 0.58, 0.10], scale: [0.10, 0.16, 0.11], color: [0.89, 0.65, 0.64], head: true },
    { offset: [-0.19, 0.66, 0.495], scale: [0.070, 0.052, 0.035], color: [0.25, 0.16, 0.22], head: true, eye: true },
    { offset: [0.19, 0.66, 0.495], scale: [0.070, 0.052, 0.035], color: [0.25, 0.16, 0.22], head: true, eye: true },
    { offset: [-0.19, 0.68, 0.523], scale: [0.018, 0.022, 0.012], color: [1.0, 0.93, 0.88], head: true, eye: true },
    { offset: [0.19, 0.68, 0.523], scale: [0.018, 0.022, 0.012], color: [1.0, 0.93, 0.88], head: true, eye: true },
    { offset: [-0.29, 0.46, 0.46], scale: [0.075, 0.038, 0.025], color: [0.87, 0.48, 0.53], head: true },
    { offset: [0.29, 0.46, 0.46], scale: [0.075, 0.038, 0.025], color: [0.87, 0.48, 0.53], head: true },
    { offset: [0, 0.49, 0.53], scale: [0.035, 0.07, 0.035], color: [0.86, 0.58, 0.56], head: true },
    { offset: [0, 0.34, 0.52], scale: [0.075, 0.018, 0.025], color: [0.51, 0.24, 0.35], head: true, mouth: true },
    { offset: [0, -0.11, 0.28], scale: [0.17, 0.19, 0.035], color: [0.86, 0.78, 0.94] }
  ];

  function multiply(a, b) {
    const out = new Float32Array(16);
    for (let col = 0; col < 4; col += 1) {
      for (let row = 0; row < 4; row += 1) {
        for (let k = 0; k < 4; k += 1) {
          out[col * 4 + row] += a[k * 4 + row] * b[col * 4 + k];
        }
      }
    }
    return out;
  }

  function perspective(fov, aspect, near, far) {
    const f = 1 / Math.tan(fov / 2);
    const range = 1 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (near + far) * range, -1,
      0, 0, 2 * near * far * range, 0
    ]);
  }

  const view = new Float32Array([
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    0, 0, -4.3, 1
  ]);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let speaking = false;
  let blinkStartedAt = 0;
  let nextBlinkAt = 2600;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
  }

  if ("ResizeObserver" in window) {
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
  } else {
    window.addEventListener("resize", resize);
  }
  resize();
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.disable(gl.CULL_FACE);
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
  gl.enableVertexAttribArray(attributes.position);
  gl.vertexAttribPointer(attributes.position, 3, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, normalBuffer);
  gl.enableVertexAttribArray(attributes.normal);
  gl.vertexAttribPointer(attributes.normal, 3, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);

  function render(now) {
    resize();
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const projection = perspective(Math.PI / 4.1, canvas.width / canvas.height, 0.1, 40);
    gl.uniformMatrix4fv(uniforms.viewProjection, false, multiply(projection, view));
    const idle = reducedMotion ? 0 : now / 1000;
    const yaw = reducedMotion ? 0 : Math.sin(idle * 0.7) * 0.055;
    const float = reducedMotion ? 0 : Math.sin(idle * 1.4) * 0.045;
    const blinkPhase = now - blinkStartedAt;
    const blink = blinkStartedAt > 0 && blinkPhase >= 0 && blinkPhase < 150
      ? Math.max(0.08, Math.abs(blinkPhase - 75) / 75)
      : 1;

    for (const part of character) {
      let [x, y, z] = part.offset;
      let rotateX = 0;
      let rotateY = yaw;
      let scaleY = part.scale[1];
      if (part.head) {
        const pivotY = 0.59;
        const dx = x;
        const dy = y - pivotY;
        x = Math.cos(yaw) * dx + Math.sin(yaw) * z;
        z = -Math.sin(yaw) * dx + Math.cos(yaw) * z;
        y = pivotY + dy + float;
        rotateX = reducedMotion ? 0 : Math.sin(idle * 0.9) * 0.018;
      }
      if (part.eye) scaleY *= blink;
      if (part.mouth && speaking) {
        scaleY = part.scale[1] * (reducedMotion ? 1.8 : 1.3 + Math.abs(Math.sin(now / 90)) * 2.2);
      }
      gl.uniform3fv(uniforms.scale, [part.scale[0], scaleY, part.scale[2]]);
      gl.uniform3fv(uniforms.offset, [x, y, z]);
      gl.uniform1f(uniforms.rotateX, rotateX);
      gl.uniform1f(uniforms.rotateY, rotateY);
      gl.uniform3fv(uniforms.color, part.color);
      gl.drawElements(gl.TRIANGLES, sphere.indices.length, gl.UNSIGNED_SHORT, 0);
    }

    if (!reducedMotion && now > nextBlinkAt) {
      blinkStartedAt = now;
      nextBlinkAt = now + 2400 + Math.random() * 2600;
    }
    window.requestAnimationFrame(render);
  }

  window.guloAvatar = {
    setSpeaking(value) {
      speaking = Boolean(value);
    }
  };
  window.requestAnimationFrame(render);
})();
