/**
 * three.js scene for the Reach globe (loaded on demand, client only).
 * Night-side Earth (NASA Black Marble), a fresnel atmosphere, arcs from Lahore
 * to each market drawn at their real coordinates, and a pulse travelling each
 * arc. Labels are HTML, positioned by projecting each city every frame.
 */
import * as THREE from "three";
import { whenStill } from "@/lib/scroll-frame";

export type City = { key: string; lat: number; lon: number; hub?: boolean };

export type GlobeHandle = {
  setScroll: (p: number) => void;
  dispose: () => void;
};

const R = 1;

function toVec(lat: number, lon: number, r = R) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

export function createGlobe(opts: {
  canvas: HTMLCanvasElement;
  host: HTMLElement;
  cities: City[];
  labels: Map<string, HTMLElement>;
  texture: string;
  onReady: () => void;
}): GlobeHandle {
  const { canvas, host, cities, labels } = opts;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.debug.checkShaderErrors = false; // the check blocks the page while shaders compile
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0, 4.8);

  // Everything that turns with the planet lives in `world`.
  const world = new THREE.Group();
  scene.add(world);

  // Earth
  // Decode off the main thread so the texture never freezes a scroll.
  const tex = new THREE.Texture();
  tex.flipY = false; // the bitmap is flipped while decoding
  let gone = false, ready = false;
  fetch(opts.texture)
    .then((r) => r.blob())
    .then((b) => createImageBitmap(b, { imageOrientation: "flipY", premultiplyAlpha: "none", colorSpaceConversion: "none" }))
    .then(async (bmp) => {
      await whenStill(8000);
      if (gone) return bmp.close();
      tex.image = bmp;
      tex.needsUpdate = true;
      opts.onReady();
    })
    .catch(() => {}); // the still image stays in place
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const earthMat = new THREE.ShaderMaterial({
    uniforms: { map: { value: tex }, lightDir: { value: new THREE.Vector3(-0.6, 0.35, 0.7).normalize() } },
    vertexShader: `
      varying vec2 vUv; varying vec3 vN; varying vec3 vView;
      void main(){ vUv=uv; vN=normalize(normalMatrix*normal);
        vec4 mv=modelViewMatrix*vec4(position,1.0); vView=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `
      uniform sampler2D map; varying vec2 vUv; varying vec3 vN; varying vec3 vView;
      void main(){
        vec3 c = texture2D(map, vUv).rgb;
        // city lights are the warm pixels; land relief is the cool blue
        float ratio = c.r / (c.b + 0.02);
        float warm = smoothstep(0.75, 1.25, ratio) * smoothstep(0.04, 0.32, c.r);
        vec3 cb = texture2D(map, vUv, 2.5).rgb;
        float glow = smoothstep(0.7, 1.2, cb.r / (cb.b + 0.02)) * smoothstep(0.02, 0.2, cb.r);
        vec3 lights = vec3(1.0, 0.8, 0.5) * warm * 5.5 + vec3(1.0, 0.72, 0.4) * glow * 1.8;
        vec3 base = c * vec3(0.45, 0.6, 0.85);
        float rim = pow(1.0 - max(dot(vN, vView), 0.0), 4.5);
        vec3 col = base + lights + vec3(0.25, 0.55, 1.0) * rim * 0.45;
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const earth = new THREE.Mesh(new THREE.SphereGeometry(R, 96, 96), earthMat);
  world.add(earth);

  // Atmosphere (screen-facing fresnel shell)
  const atmo = new THREE.Mesh(
    new THREE.SphereGeometry(R * 1.1, 64, 64),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexShader: `varying vec3 vN; varying vec3 vView;
        void main(){ vN=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vView=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `varying vec3 vN; varying vec3 vView;
        void main(){ float d = -dot(vN, vView); float i = smoothstep(0.0, 0.42, d); gl_FragColor = vec4(0.3, 0.62, 1.0, 1.0) * pow(i, 2.2) * 0.75; }`,
    }),
  );
  scene.add(atmo);

  // Arcs + pulses
  const hub = cities.find((c) => c.hub)!;
  const hubV = toVec(hub.lat, hub.lon);
  const arcs: { line: THREE.Line; curve: THREE.QuadraticBezierCurve3; pulse: THREE.Mesh; count: number; delay: number }[] = [];
  const arcMat = new THREE.LineBasicMaterial({ color: 0x6ee7ff, transparent: true, opacity: 0.85 });
  const pulseMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  cities.filter((c) => !c.hub).forEach((c, i) => {
    const v = toVec(c.lat, c.lon);
    const mid = hubV.clone().add(v).multiplyScalar(0.5);
    const dist = hubV.distanceTo(v);
    mid.normalize().multiplyScalar(R + Math.min(dist * 0.32, 0.32));
    const curve = new THREE.QuadraticBezierCurve3(hubV, mid, v);
    const pts = curve.getPoints(120);
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    geo.setDrawRange(0, 0);
    const line = new THREE.Line(geo, arcMat);
    world.add(line);
    const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.012, 12, 12), pulseMat);
    pulse.visible = false;
    world.add(pulse);
    arcs.push({ line, curve, pulse, count: pts.length, delay: 0.35 + i * 0.25 });
  });

  // City dots
  const dotGeo = new THREE.SphereGeometry(0.014, 16, 16);
  cities.forEach((c) => {
    const m = new THREE.Mesh(dotGeo, new THREE.MeshBasicMaterial({ color: c.hub ? 0x6ee7ff : 0xffffff }));
    m.position.copy(toVec(c.lat, c.lon, R * 1.002));
    world.add(m);
  });

  // Face the North Atlantic, tilted north, so North America, the UK, the UAE and Lahore all sit on the visible side.
  const baseLon = -4;
  const baseLat = 46;
  const baseY = -THREE.MathUtils.degToRad(baseLon + 90);
  const baseX = THREE.MathUtils.degToRad(baseLat);

  let scroll = 0;
  let dragY = 0, dragX = 0, velY = 0, velX = 0, dragging = false, lastX = 0, lastY = 0;
  const onDown = (e: PointerEvent) => { dragging = true; lastX = e.clientX; lastY = e.clientY; host.setPointerCapture(e.pointerId); host.classList.add("is-drag"); };
  const onMove = (e: PointerEvent) => {
    if (!dragging) return;
    velY = (e.clientX - lastX) * 0.005; velX = (e.clientY - lastY) * 0.003;
    dragY += velY; dragX = THREE.MathUtils.clamp(dragX + velX, -0.5, 0.5);
    lastX = e.clientX; lastY = e.clientY;
  };
  const onUp = () => { dragging = false; host.classList.remove("is-drag"); };
  host.addEventListener("pointerdown", onDown);
  host.addEventListener("pointermove", onMove);
  host.addEventListener("pointerup", onUp);
  host.addEventListener("pointercancel", onUp);

  let w = 1, h = 1;
  const resize = () => {
    w = host.clientWidth;
    h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  let visible = true;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (ready && visible && !raf) raf = requestAnimationFrame(tick); });
  io.observe(host);

  const clock = new THREE.Clock();
  const tmp = new THREE.Vector3();
  const at = cities.map((c) => ({ key: c.key, v: toVec(c.lat, c.lon, R * 1.01) }));
  const eye = camera.position.clone().normalize();
  const dir = new THREE.Vector3();
  let raf = 0;
  let started = -1;

  const tick = () => {
    raf = 0;
    if (!visible) return;
    const t = clock.getElapsedTime();
    if (started < 0) started = t;
    const age = t - started;

    if (!dragging) {
      velY *= 0.94; velX *= 0.9;
      dragY += velY;
      dragX += velX;
      dragY *= 0.985; // drift home
      dragX *= 0.96;
    }
    world.rotation.set(baseX + dragX, baseY + dragY + scroll * 0.55 + Math.sin(t * 0.15) * 0.03, 0);

    arcs.forEach((a) => {
      const k = THREE.MathUtils.clamp((age - a.delay) / 1.4, 0, 1);
      const e = 1 - Math.pow(1 - k, 3);
      a.line.geometry.setDrawRange(0, Math.floor(e * a.count));
      if (k >= 1) {
        a.pulse.visible = true;
        const u = ((t * 0.32 + a.delay) % 1);
        a.pulse.position.copy(a.curve.getPoint(u));
      }
    });

    // Labels: project and hide on the far side
    at.forEach((c) => {
      const el = labels.get(c.key);
      if (!el) return;
      tmp.copy(c.v).applyMatrix4(world.matrixWorld);
      const facing = dir.copy(tmp).normalize().dot(eye);
      tmp.project(camera);
      el.style.transform = `translate3d(${((tmp.x + 1) / 2) * w}px, ${((1 - tmp.y) / 2) * h}px, 0)`;
      el.style.opacity = facing > 0.12 ? String(Math.min(1, (facing - 0.12) * 6) * (age > 1 ? 1 : age)) : "0";
    });

    renderer.render(scene, camera);
    raf = requestAnimationFrame(tick);
  };
  // Shaders compile in the background; drawing starts when they are done.
  void renderer.compileAsync(scene, camera).then(() => {
    ready = true;
    if (!gone && !raf) raf = requestAnimationFrame(tick);
  });

  return {
    setScroll: (p) => { scroll = p; },
    dispose: () => {
      gone = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointerdown", onDown);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerup", onUp);
      host.removeEventListener("pointercancel", onUp);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose()); else mat?.dispose();
      });
      tex.dispose();
      renderer.dispose();
    },
  };
}
