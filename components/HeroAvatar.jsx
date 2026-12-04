"use client";

import { useEffect, useRef } from "react";

export default function HeroAvatar() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    let renderer;
    let frame;
    let disposed = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    const loadThree = () =>
      new Promise((resolve, reject) => {
        if (window.THREE) return resolve(window.THREE);
        const script = document.createElement("script");
        script.src = "https://unpkg.com/three@0.160.0/build/three.min.js";
        script.async = true;
        script.onload = () => resolve(window.THREE);
        script.onerror = reject;
        document.head.appendChild(script);
      });

    loadThree()
      .then((THREE) => {
        if (disposed || !mountRef.current) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
        camera.position.set(0, 0.4, 7.2);

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        mount.appendChild(renderer.domElement);

        scene.add(new THREE.HemisphereLight(0xffffff, 0x1e3a5f, 2.4));
        const key = new THREE.DirectionalLight(0xffffff, 2.2);
        key.position.set(3, 5, 5);
        scene.add(key);
        const rim = new THREE.DirectionalLight(0x7dd3fc, 1.2);
        rim.position.set(-4, 3, -3);
        scene.add(rim);

        const mat = (color, roughness = 0.65) =>
          new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.05 });
        const skin = mat(0xe8b48c, 0.55);
        const hairMat = mat(0x241a16, 0.8);
        const dark = mat(0x111827, 0.75);
        const coatMat = mat(0x1f2937, 0.7);
        const white = mat(0xffffff, 0.35);

        // Night skyline backdrop
        const skyline = new THREE.Group();
        const buildingMat = mat(0x0f2a4a, 0.9);
        const windowMat = new THREE.MeshBasicMaterial({ color: 0xffd98a });
        [-2.6, -1.7, -0.8, 0.9, 1.8, 2.7].forEach((x, i) => {
          const h = 1.6 + ((i * 37) % 10) / 6;
          const b = new THREE.Mesh(new THREE.BoxGeometry(0.62, h, 0.25), buildingMat);
          b.position.set(x, -1.2 + h / 2, -1.4);
          skyline.add(b);
          for (let w = 0; w < 5; w++) {
            const win = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.12), windowMat);
            win.position.set(x - 0.18 + (w % 3) * 0.18, -0.9 + Math.floor(w / 3) * 0.35 + (i % 2) * 0.2, -1.26);
            skyline.add(win);
          }
        });
        const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.08, 1.1, 8), mat(0x93c5fd));
        spire.position.set(2.7, 1.55, -1.4);
        skyline.add(spire);
        scene.add(skyline);

        const avatar = new THREE.Group();
        avatar.position.y = -0.55;
        scene.add(avatar);

        const coat = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 1.05, 1.55, 24), coatMat);
        coat.position.y = -0.55;
        avatar.add(coat);
        const turtleneck = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.42, 0.55, 20), dark);
        turtleneck.position.y = 0.28;
        avatar.add(turtleneck);
        [-0.42, 0.42].forEach((x) => {
          const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.85, 0.08), coatMat);
          lapel.position.set(x, -0.15, 0.72);
          lapel.rotation.z = x < 0 ? 0.28 : -0.28;
          avatar.add(lapel);
        });

        const head = new THREE.Group();
        head.position.y = 1.05;
        avatar.add(head);

        const face = new THREE.Mesh(new THREE.SphereGeometry(0.62, 32, 24), skin);
        face.scale.set(0.92, 1.05, 0.9);
        head.add(face);
        const nose = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), skin);
        nose.position.set(0, -0.05, 0.56);
        nose.scale.set(0.8, 1.15, 0.8);
        head.add(nose);
        const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 8, 20, Math.PI), mat(0x9a3412));
        mouth.position.set(0, -0.28, 0.53);
        mouth.rotation.z = Math.PI;
        head.add(mouth);

        // Wavy quiff hair
        [[0, 0.52, 0.05, 0.62], [-0.3, 0.42, 0.08, 0.42], [0.3, 0.44, 0.05, 0.45], [0.05, 0.68, 0.18, 0.4]].forEach(([x, y, z, s]) => {
          const tuft = new THREE.Mesh(new THREE.SphereGeometry(s, 20, 14), hairMat);
          tuft.position.set(x, y, z);
          tuft.scale.set(1.15, 0.55, 0.9);
          head.add(tuft);
        });

        const pupils = [];
        [-0.22, 0.22].forEach((x) => {
          const brow = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.07, 0.05), hairMat);
          brow.position.set(x, 0.22, 0.55);
          brow.rotation.z = x < 0 ? 0.12 : -0.12;
          head.add(brow);
          const eye = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 12), white);
          eye.position.set(x, 0.08, 0.54);
          head.add(eye);
          const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 10), dark);
          pupil.position.set(x, 0.08, 0.615);
          head.add(pupil);
          pupils.push({ pupil, baseX: x });
          const frameBox = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.24, 0.035), dark);
          frameBox.position.set(x, 0.08, 0.58);
          head.add(frameBox);
          const lens = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.18), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.08 }));
          lens.position.set(x, 0.08, 0.6);
          head.add(lens);
        });
        const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.045, 0.04), dark);
        bridge.position.set(0, 0.1, 0.58);
        head.add(bridge);

        const arm = new THREE.Group();
        arm.position.set(0.82, 0.05, 0.15);
        avatar.add(arm);
        const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.85, 14), coatMat);
        upperArm.position.y = -0.38;
        arm.add(upperArm);
        const hand = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), skin);
        hand.position.y = -0.82;
        arm.add(hand);
        arm.rotation.z = 0.25;

        const target = { x: 0, y: 0 };
        const current = { x: 0, y: 0 };
        let pointUntil = 0;
        const waveUntil = performance.now() + 2200;

        const onMove = (event) => {
          target.x = (event.clientX / window.innerWidth) * 2 - 1;
          target.y = (event.clientY / window.innerHeight) * 2 - 1;
        };
        if (!reduced && !coarse) window.addEventListener("pointermove", onMove, { passive: true });

        const cta = document.querySelector(".hero-ctas .btn-white");
        const onCta = () => { pointUntil = performance.now() + 1600; };
        if (cta) cta.addEventListener("pointerenter", onCta);

        const resize = () => {
          const w = mount.clientWidth || 420;
          const h = mount.clientHeight || 420;
          renderer.setSize(w, h);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        };
        resize();
        window.addEventListener("resize", resize);

        const tick = () => {
          if (disposed) return;
          const now = performance.now();
          const t = now / 1000;
          // Always follows, slowly: eased lag, no off switch.
          current.x += (target.x - current.x) * 0.035;
          current.y += (target.y - current.y) * 0.035;

          if (reduced) {
            head.rotation.set(0, 0, 0);
          } else if (coarse) {
            head.rotation.y = Math.sin(t * 0.35) * 0.18;
            head.rotation.x = Math.sin(t * 0.27) * 0.06;
          } else {
            head.rotation.y = current.x * 0.45;
            head.rotation.x = current.y * 0.22;
          }
          pupils.forEach(({ pupil, baseX }) => {
            pupil.position.x = baseX + current.x * 0.045;
            pupil.position.y = 0.08 - current.y * 0.03;
            const blink = Math.sin(t * 1.7) > 0.985 ? 0.15 : 1;
            pupil.scale.y = blink;
          });

          avatar.position.y = -0.55 + (reduced ? 0 : Math.sin(t * 1.4) * 0.035);
          if (!reduced && now < waveUntil) {
            arm.rotation.z = 2.35 + Math.sin(t * 10) * 0.28;
          } else if (!reduced && now < pointUntil) {
            arm.rotation.z = 1.45;
            arm.rotation.x = -0.35;
          } else {
            arm.rotation.z += (0.25 - arm.rotation.z) * 0.06;
            arm.rotation.x += (0 - arm.rotation.x) * 0.06;
          }

          renderer.render(scene, camera);
          frame = requestAnimationFrame(tick);
        };
        tick();

        mount._cleanup = () => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("resize", resize);
          if (cta) cta.removeEventListener("pointerenter", onCta);
          cancelAnimationFrame(frame);
          renderer.dispose();
          if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
        };
      })
      .catch(() => {});

    return () => {
      disposed = true;
      if (mount._cleanup) mount._cleanup();
    };
  }, []);

  return (
    <div className="hero-avatar-stage" aria-hidden="true">
      <div className="hero-avatar-canvas" ref={mountRef} />
      <span className="hero-avatar-bubble">Hi, I’m Nabin — let’s build it.</span>
    </div>
  );
}
