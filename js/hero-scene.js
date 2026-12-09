// Three.js hero scene. Wrapped in an IIFE so its variables stay out of the global scope.
(function () {
  "use strict";

  const canvas = document.getElementById("hero-canvas");
  const hero = document.getElementById("top");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function supportsWebGL() {
    try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); }
    catch (e) { return false; }
  }

  async function start() {
    if (!canvas || !supportsWebGL()) return;
    let THREE;
    try { THREE = await import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js"); }
    catch (e) { return; } // offline / blocked: CSS glow fallback stays

    const root = document.documentElement;
    const small = () => hero.clientWidth < 760;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.set(0, 1.4, 8);
    const lookAt = new THREE.Vector3(0, -0.4, -4);

    // ---- Wave particle field ----
    const cols = small() ? 70 : 140, rows = small() ? 44 : 72;
    const pos = new Float32Array(cols * rows * 3), rand = new Float32Array(cols * rows);
    for (let i = 0, k = 0; i < rows; i++) for (let j = 0; j < cols; j++, k++) {
      pos[k * 3] = (j / (cols - 1) - 0.5) * 44;
      pos[k * 3 + 1] = 0;
      pos[k * 3 + 2] = -32 + (i / (rows - 1)) * 38;
      rand[k] = Math.random();
    }
    const fieldGeo = new THREE.BufferGeometry();
    fieldGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    fieldGeo.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));
    const uniforms = {
      uTime: { value: 0 }, uMouse: { value: new THREE.Vector2(0, -6) },
      uSize: { value: 3.4 * dpr }, uOpacity: { value: 1 },
      uColorA: { value: new THREE.Color() }, uColorB: { value: new THREE.Color() },
    };
    const fieldMat = new THREE.ShaderMaterial({
      uniforms, transparent: true, depthWrite: false,
      vertexShader: `
        uniform float uTime; uniform vec2 uMouse; uniform float uSize;
        uniform vec3 uColorA; uniform vec3 uColorB;
        attribute float aRand;
        varying vec3 vColor; varying float vAlpha;
        void main() {
          vec3 p = position;
          float w = sin(p.x * 0.32 + uTime * 0.6) * 0.45
                  + sin(p.z * 0.45 + uTime * 0.45) * 0.35
                  + sin((p.x + p.z) * 0.18 + uTime * 0.3) * 0.4;
          float d = distance(p.xz, uMouse);
          w += 0.9 * exp(-d * d * 0.06);
          p.y += w;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = uSize * (0.55 + aRand * 0.7) * (13.0 / -mv.z);
          float t = clamp(p.x / 44.0 + 0.5, 0.0, 1.0);
          vColor = mix(uColorA, uColorB, t);
          vAlpha = smoothstep(-38.0, -8.0, mv.z) * (0.5 + 0.5 * smoothstep(-0.8, 1.2, w));
        }`,
      fragmentShader: `
        uniform float uOpacity;
        varying vec3 vColor; varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          if (d > 0.5) discard;
          gl_FragColor = vec4(vColor, smoothstep(0.5, 0.0, d) * vAlpha * uOpacity);
        }`,
    });
    const field = new THREE.Points(fieldGeo, fieldMat);
    field.position.y = -2.0;
    scene.add(field);

    // ---- Floating wireframe shape ----
    const shape = new THREE.Group();
    const outerGeo = new THREE.IcosahedronGeometry(1.5, 1);
    const lineMat = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.55 });
    shape.add(new THREE.LineSegments(new THREE.EdgesGeometry(outerGeo), lineMat));
    const dotMat = new THREE.PointsMaterial({ size: 0.07, transparent: true, opacity: 0.95 });
    shape.add(new THREE.Points(outerGeo, dotMat));
    const innerMat = new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.35 });
    const inner = new THREE.Mesh(new THREE.IcosahedronGeometry(0.85, 0), innerMat);
    shape.add(inner);
    scene.add(shape);

    function applyTheme() {
      const dark = root.getAttribute("data-theme") !== "light";
      uniforms.uColorA.value.set(dark ? "#8b5cf6" : "#6d28d9");
      uniforms.uColorB.value.set(dark ? "#22d3ee" : "#0891b2");
      uniforms.uOpacity.value = dark ? 1 : 0.85;
      fieldMat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      fieldMat.needsUpdate = true;
      lineMat.opacity = small() ? 0.35 : 0.55;
      lineMat.color.set(dark ? "#a78bfa" : "#7c3aed");
      dotMat.color.set(dark ? "#67e8f9" : "#0e7490");
      innerMat.color.set(dark ? "#22d3ee" : "#0891b2");
    }
    applyTheme();

    function layout() {
      const w = hero.clientWidth, h = hero.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      applyTheme();
      if (small()) { shape.position.set(2.0, 3.6, -2); shape.scale.setScalar(0.6); }
      else { shape.position.set(3.6, 0.9, 0); shape.scale.setScalar(1); }
    }
    layout();

    // ---- Interaction & loop ----
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    window.addEventListener("pointermove", (e) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });

    const clock = new THREE.Clock();
    let visible = true, running = false;

    function frame() {
      const t = clock.getElapsedTime();
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      uniforms.uTime.value = t;
      uniforms.uMouse.value.set(mouse.x * 16, -6 + mouse.y * 6);
      shape.rotation.x = t * 0.12 + mouse.y * 0.3;
      shape.rotation.y = t * 0.18 + mouse.x * 0.4;
      inner.rotation.x = -t * 0.3; inner.rotation.y = -t * 0.22;
      shape.position.y += Math.sin(t * 0.8) * 0.0015;
      camera.position.x = mouse.x * 0.5;
      camera.position.y = 1.4 - mouse.y * 0.25;
      camera.lookAt(lookAt);
      renderer.render(scene, camera);
    }
    function loop() {
      if (!visible || document.hidden) { running = false; return; }
      frame();
      requestAnimationFrame(loop);
    }
    function kick() {
      if (reduceMotion) { frame(); return; }
      if (!running && visible && !document.hidden) { running = true; clock.start(); requestAnimationFrame(loop); }
    }

    new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }).observe(hero);
    document.addEventListener("visibilitychange", kick);
    new ResizeObserver(() => { layout(); if (reduceMotion || !running) frame(); }).observe(hero);
    new MutationObserver(() => { applyTheme(); if (reduceMotion || !running) frame(); })
      .observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    frame();
    canvas.classList.add("ready");
    kick();
  }

  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
})();
