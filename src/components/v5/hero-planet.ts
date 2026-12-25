/**
 * three.js hero planet: the curve of the night-side Earth rising from the
 * bottom of the hero, with a fresnel atmosphere and a thin sunrise line on the
 * limb. The camera eases toward the pointer (depth) and the planet rises and
 * turns as the hero scrolls away. Client only, loaded on demand.
 */
import * as THREE from "three";
import { whenStill } from "@/lib/scroll-frame";

export type HeroPlanet = { setScroll: (p: number) => void; setPointer: (x: number, y: number) => void; dispose: () => void };

export function createHeroPlanet(opts: { canvas: HTMLCanvasElement; host: HTMLElement; texture: string; onReady: () => void }): HeroPlanet {
  const { canvas, host } = opts;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.debug.checkShaderErrors = false; // the check blocks the page while shaders compile
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);

  const R = 10;
  const planet = new THREE.Group();
  planet.position.set(0, -R - 1.35, 0);
  scene.add(planet);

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

  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(R, 160, 160),
    new THREE.ShaderMaterial({
      uniforms: { map: { value: tex }, sun: { value: new THREE.Vector3(0.15, 0.55, -1).normalize() } },
      vertexShader: `varying vec2 vUv; varying vec3 vN; varying vec3 vView; varying vec3 vWN;
        void main(){ vUv=uv; vN=normalize(normalMatrix*normal); vWN=normalize(mat3(modelMatrix)*normal);
          vec4 mv=modelViewMatrix*vec4(position,1.0); vView=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `uniform sampler2D map; uniform vec3 sun; varying vec2 vUv; varying vec3 vN; varying vec3 vView; varying vec3 vWN;
        void main(){
          vec3 c = texture2D(map, vUv).rgb;
          float warm = smoothstep(0.75, 1.25, c.r / (c.b + 0.02)) * smoothstep(0.04, 0.32, c.r);
          vec3 cb = texture2D(map, vUv, 2.5).rgb;
          float glow = smoothstep(0.7, 1.2, cb.r / (cb.b + 0.02)) * smoothstep(0.02, 0.2, cb.r);
          vec3 lights = vec3(1.0, 0.8, 0.5) * warm * 7.0 + vec3(1.0, 0.72, 0.4) * glow * 2.4;
          vec3 base = c * vec3(0.22, 0.32, 0.52);
          float rim = pow(1.0 - max(dot(vN, vView), 0.0), 7.0);
          // dawn: a thin bright band where the sun is just behind the limb
          float dawn = pow(max(dot(vWN, sun), 0.0), 3.0) * rim;
          vec3 col = base + lights + vec3(0.25, 0.6, 1.0) * rim * 1.6 + vec3(0.8, 0.95, 1.0) * dawn * 3.0;
          gl_FragColor = vec4(col, 1.0);
          #include <colorspace_fragment>
        }`,
    }),
  );
  planet.add(earth);

  const atmo = new THREE.Mesh(
    new THREE.SphereGeometry(R * 1.035, 128, 128),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexShader: `varying vec3 vN; varying vec3 vView;
        void main(){ vN=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vView=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `varying vec3 vN; varying vec3 vView;
        void main(){ float d = -dot(vN, vView); float i = smoothstep(0.0, 0.26, d); gl_FragColor = vec4(0.35, 0.68, 1.0, 1.0) * pow(i, 2.0) * 1.35; }`,
    }),
  );
  scene.add(atmo);

  // Start with the Middle East / South Asia under the camera, tilted so Europe sits on the limb.
  earth.rotation.set(THREE.MathUtils.degToRad(-62), THREE.MathUtils.degToRad(-150), 0);

  let drawn = 0, still = "";
  let scroll = 0, px = 0, py = 0, cx = 0, cy = 0;
  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  let visible = true, raf = 0;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (ready && visible && !raf) raf = requestAnimationFrame(tick); });
  io.observe(host);

  const clock = new THREE.Clock();
  const tick = () => {
    raf = 0;
    if (!visible) return;
    raf = requestAnimationFrame(tick);
    const t = clock.getElapsedTime();
    cx += (px - cx) * 0.05;
    cy += (py - cy) * 0.05;
    camera.position.set(cx * 0.35, 0.2 - cy * 0.18, 9);
    camera.lookAt(cx * 0.12, -0.4, 0);
    const rise = scroll * 1.6;
    planet.position.y = -R - 1.35 + rise;
    atmo.position.y = planet.position.y;
    earth.rotation.y = THREE.MathUtils.degToRad(-150) + t * 0.006 + scroll * 0.18;
    // Scroll and pointer movement draw every frame. The planet's own turn is a
    // third of a pixel per frame, so on its own it needs only half of them.
    const pose = `${scroll.toFixed(4)} ${cx.toFixed(3)} ${cy.toFixed(3)}`;
    if (pose === still && t - drawn < 0.03) return;
    still = pose;
    drawn = t;
    renderer.render(scene, camera);
  };
  // Shaders compile in the background; drawing starts when they are done.
  void renderer.compileAsync(scene, camera).then(() => {
    ready = true;
    if (!gone && !raf) raf = requestAnimationFrame(tick);
  });

  return {
    setScroll: (p) => { scroll = p; },
    setPointer: (x, y) => { px = x; py = y; },
    dispose: () => {
      gone = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        (m.material as THREE.Material | undefined)?.dispose?.();
      });
      tex.dispose();
      renderer.dispose();
    },
  };
}
