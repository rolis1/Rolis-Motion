import * as T from 'three'
const stage = document.querySelector('.stage'),
  canvas = stage.querySelector('canvas')
const gl = canvas.getContext('webgl2', { alpha: true, antialias: true })
if (gl) init()
function init() {
  const handle = stage.querySelector('.rotate')
  const lightOffset = new T.Vector2()
  const tint = { value: 0 }
  const renderer = new T.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true })
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 20)
  camera.position.z = 6
  const scene = new T.Scene()
  class Loop extends T.Curve {
    constructor(i) {
      super()
      this.i = i
    }
    getPoint(t) {
      const a = t * Math.PI * 2,
        { cos: c, sin: s } = Math
      if (this.i === 0) return new T.Vector3(s(a) + 2 * s(2 * a), c(a) - 2 * c(2 * a), -1.15 * s(3 * a))
      if (this.i === 1) return new T.Vector3(2.6 * c(a), 1.65 * s(2 * a), 1.2 * s(a))
      return new T.Vector3(2 * c(a), 2 * s(a), 1.1 * c(4 * a))
    }
  }
  const cache = []
  function shape(i) {
    if (cache[i]) return cache[i]
    const curve = new Loop(i),
      r = [0.79, 0.85, 0.73][i],
      n = 384,
      m = 56
    const g = new T.TubeGeometry(curve, n, r, m, true)
    const samples = curve.getSpacedPoints(72).slice(0, -1)
    const p = new T.Vector3(),
      d = p.clone(),
      v = p.clone(),
      ao = []
    for (let j = 0; j < g.attributes.position.count; j++) {
      p.fromBufferAttribute(g.attributes.position, j)
      v.fromBufferAttribute(g.attributes.normal, j)
      let occlusion = 0
      for (const q of samples) {
        d.subVectors(q, p)
        const l = d.length()
        occlusion += (Math.max(0, (d.dot(v) + r * 0.5) / l) * r) / (l * l)
      }
      ao.push(Math.exp(-0.31 * occlusion))
    }
    g.setAttribute('shade', new T.Float32BufferAttribute(ao, 1))
    g.center()
    g.computeBoundingSphere()
    g.scale(...Array(3).fill(0.96 / g.boundingSphere.radius))
    return (cache[i] = g)
  }
  const mat = new T.ShaderMaterial({
    uniforms: { lightOffset: { value: lightOffset }, tint },
    vertexShader: `attribute float shade;
  varying float occ;
  varying vec3 N,P;
  varying vec2 st;
  void main(){
   st=uv;occ=shade;N=normalMatrix*normal;
   P=(modelViewMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*vec4(P,1.);
  }`,
    fragmentShader: `varying vec3 N,P;
  uniform vec2 lightOffset;
  uniform float tint;
  varying float occ;
  varying vec2 st;
  void main(){
   vec3 n=normalize(N);
   vec3 tangent=normalize(cross(dFdy(P)*dFdx(st.x)-dFdx(P)*dFdy(st.x),n));
   float f=st.x*180.;
   float wave=cos(f*6.283185);
   float k=1.-smoothstep(.23,.62,fwidth(f));
   vec3 b=normalize(n+tangent*(.16*sin(f*6.283185)*k));
   vec3 l=normalize(vec3(vec2(-.52,.84)+lightOffset,.55));
   float light=clamp(dot(b,l)*.53+.52,0.,1.);
   float rim=pow(1.-max(0.,n.z),3.);
   vec3 h=reflect(vec3(0.,0.,-1.),b);
   float gloss=pow(max(0.,dot(h,normalize(vec3(-.45,.8,.5)))),12.)+
     .7*pow(max(0.,dot(h,normalize(vec3(.95,.12,-.1)))),18.);
   vec3 col=mix(vec3(.33,.032,.005),vec3(1.16,.31,.025),smoothstep(0.,.72,light));
   col+=vec3(.10,.14,.055)*light*light+vec3(.24,.075,.012)*max(0.,-b.y);
   col*=1.-.32*pow(.5+.5*wave,4.)*k;
   col*=vec3(pow(occ,.72),occ*occ,occ);
   col+=occ*(gloss*vec3(.52,.56,.49)+rim*vec3(.48,.33,.19));
   gl_FragColor=vec4(mix(col,col.bgr,tint),1.);
  }`
  })
  const mesh = new T.Mesh(shape(0).clone(), mat)
  mesh.frustumCulled = false
  scene.add(mesh)
  let target = shape(0)
  let remaining = 0
  // Each tube has the same vertex order. Blend from the last rendered frame
  // so rapid changes can reverse direction without snapping.
  function morph(dt) {
    const amount = Math.min(1, dt / remaining)
    for (const key of ['position', 'normal', 'shade']) {
      const attribute = mesh.geometry.attributes[key]
      const values = attribute.array
      const destination = target.attributes[key].array
      for (let i = 0; i < values.length; i++) {
        values[i] += (destination[i] - values[i]) * amount
      }
      attribute.needsUpdate = true
    }
    remaining = Math.max(0, remaining - dt)
  }
  let drag = null
  let yaw = 0
  let pitch = 0
  let moved = false
  handle.onpointerdown = (event) => {
    if (!event.isPrimary || event.button !== 0) return
    handle.setPointerCapture(event.pointerId)
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, yaw, pitch }
    moved = false
  }
  handle.onpointermove = (event) => {
    if (drag?.id !== event.pointerId) return
    const dx = event.clientX - drag.x
    const dy = event.clientY - drag.y
    if (!moved && Math.hypot(dx, dy) < 4) return
    moved = true
    handle.dataset.used = ''
    const scale = 2 * Math.PI / handle.clientWidth
    yaw = drag.yaw + dx * scale
    pitch = drag.pitch + dy * scale
    queue()
  }
  handle.onlostpointercapture = () => { drag = null }
  handle.onclick = (event) => {
    if (event.detail && moved) return
    handle.dataset.used = ''
    yaw += Math.PI / 6
    if (event.detail === 3) tint.value = 1 - tint.value
    queue()
  }
  handle.onkeydown = (event) => {
    const step = Math.PI / 12
    switch (event.key) {
      case 'ArrowLeft': yaw -= step; break
      case 'ArrowRight': yaw += step; break
      case 'ArrowUp': pitch -= step; break
      case 'ArrowDown': pitch += step; break
      case 'Home': yaw = pitch = tint.value = 0; break
      default: return
    }
    event.preventDefault()
    queue()
  }
  let time = 0,
    last = 0,
    x = 0,
    y = 0,
    tx = 0,
    ty = 0,
    visible = true,
    frame = 0
  function render(now) {
    frame = 0
    if (!visible || document.hidden || gl.isContextLost()) return
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    const on = !document.body.classList.contains('still')
    if (on) {
      if (!drag) time += dt
      x += (tx - x) * (1 - Math.exp(-dt * 5))
      y += (ty - y) * (1 - Math.exp(-dt * 5))
      queue()
    }
    if (remaining) morph(on ? dt : remaining)
    lightOffset.set(x * 0.75, -y * 0.65)
    mesh.rotation.set(0.22 + 0.28 * Math.sin(time * 0.61) + y + pitch, 0.27 * Math.sin(time * 0.78) + x + yaw, 0.34 + time * 0.135)
    mesh.position.y = 0.018 * Math.sin(time * 1.6)
    renderer.render(scene, camera)
    if (handle.hidden) {
      handle.hidden = false
      stage.querySelector('img').style.visibility = 'hidden'
    }
  }
  function queue() {
    if (!frame) frame = requestAnimationFrame(render)
  }
  function resize() {
    const size = Math.min(1250, stage.clientWidth * Math.min(devicePixelRatio, 1.65))
    renderer.setSize(size, size, false)
    queue()
  }
  new ResizeObserver(resize).observe(stage)
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    queue()
  }).observe(stage)
  document.addEventListener('visibilitychange', queue)
  window.addEventListener('pointermove', (e) => {
    tx = (e.clientX / innerWidth - 0.5) * 1.1
    ty = (e.clientY / innerHeight - 0.5) * 0.75
  })
  window.addEventListener('motion', queue)
  window.addEventListener('formchange', (e) => {
    target = shape(e.detail)
    remaining = 0.55
    queue()
  })
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault()
    handle.hidden = true
    stage.querySelector('img').style.visibility = 'visible'
  })
  canvas.addEventListener('webglcontextrestored', queue)
}
