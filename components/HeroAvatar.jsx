"use client";

import { useEffect, useRef } from "react";

// Full-body standing 3D avatar of Nabin — same character as before
// (coat, turtleneck, quiff hair, glasses), now standing head to toe
// with no portrait frame around him. Three.js is bundled locally
// (npm `three`) instead of fetched from a CDN at runtime, and the
// render loop only runs while the hero is actually on screen.
export default function HeroAvatar() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    let renderer;
    let frame;
    let disposed = false;
    let visible = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    import("three")
      .then((THREE) => {
        if (disposed || !mountRef.current) return;

        const scene = new THREE.Scene();
        // Framed for a full standing figure: head ~+1.4, feet ~-3.3.
        const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
        camera.position.set(0, -0.7, 9.4);
        camera.lookAt(0, -0.95, 0);

        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
        // Cap pixel ratio: 2x is wasted work on a stylised figure.
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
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
        const coatMat = mat(0x004383, 0.7); // Perplexity brand blue (v3 logo / --blue)
        const trouserMat = mat(0x1e293b, 0.75);
        const shoeMat = mat(0x0b1220, 0.6);
        const white = mat(0xffffff, 0.35);

        const avatar = new THREE.Group();
        avatar.position.y = -0.55;
        scene.add(avatar);

        const coat = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 1.05, 1.55, 20), coatMat);
        coat.position.y = -0.55;
        avatar.add(coat);
        const shirt = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.42, 0.55, 16), white);
        shirt.position.y = 0.28;
        avatar.add(shirt);
        [-0.42, 0.42].forEach((x) => {
          const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.85, 0.08), coatMat);
          lapel.position.set(x, -0.15, 0.72);
          lapel.rotation.z = x < 0 ? 0.28 : -0.28;
          avatar.add(lapel);
        });
        // Small white "P" brand mark on the left chest of the blazer.
        const pCanvas = document.createElement("canvas");
        pCanvas.width = 128;
        pCanvas.height = 128;
        const pctx = pCanvas.getContext("2d");
        pctx.clearRect(0, 0, 128, 128);
        pctx.fillStyle = "#ffffff";
        pctx.font = "bold 96px Arial, sans-serif";
        pctx.textAlign = "center";
        pctx.textBaseline = "middle";
        pctx.fillText("P", 64, 70);
        const pMark = new THREE.Mesh(
          new THREE.PlaneGeometry(0.22, 0.22),
          new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(pCanvas), transparent: true })
        );
        pMark.position.set(-0.38, -0.02, 0.85);
        avatar.add(pMark);

        const head = new THREE.Group();
        head.position.y = 1.05;
        avatar.add(head);

        const face = new THREE.Mesh(new THREE.SphereGeometry(0.62, 24, 18), skin);
        face.scale.set(0.92, 1.05, 0.9);
        head.add(face);
        const nose = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), skin);
        nose.position.set(0, -0.05, 0.56);
        nose.scale.set(0.8, 1.15, 0.8);
        head.add(nose);
        const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 8, 20, Math.PI), mat(0x9a3412));
        mouth.position.set(0, -0.28, 0.53);
        mouth.rotation.z = Math.PI;
        head.add(mouth);

        // Wavy quiff hair
        [[0, 0.52, 0.05, 0.62], [-0.3, 0.42, 0.08, 0.42], [0.3, 0.44, 0.05, 0.45], [0.05, 0.68, 0.18, 0.4]].forEach(([x, y, z, s]) => {
          const tuft = new THREE.Mesh(new THREE.SphereGeometry(s, 16, 12), hairMat);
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
          const eye = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), white);
          eye.position.set(x, 0.08, 0.54);
          head.add(eye);
          const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), dark);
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

        // Full body: trousers and shoes below the coat.
        [-0.28, 0.28].forEach((x) => {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 1.35, 12), trouserMat);
          leg.position.set(x, -1.98, 0);
          avatar.add(leg);
          const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.62), shoeMat);
          shoe.position.set(x, -2.72, 0.12);
          avatar.add(shoe);
        });

        // Soft ground shadow under his feet (canvas radial gradient).
        const shadowCanvas = document.createElement("canvas");
        shadowCanvas.width = 256;
        shadowCanvas.height = 256;
        const sctx = shadowCanvas.getContext("2d");
        const grad = sctx.createRadialGradient(128, 128, 8, 128, 128, 126);
        grad.addColorStop(0, "rgba(0,10,25,0.42)");
        grad.addColorStop(1, "rgba(0,10,25,0)");
        sctx.fillStyle = grad;
        sctx.fillRect(0, 0, 256, 256);
        const shadow = new THREE.Mesh(
          new THREE.PlaneGeometry(2.6, 2.6),
          new THREE.MeshBasicMaterial({
            map: new THREE.CanvasTexture(shadowCanvas),
            transparent: true,
            depthWrite: false,
          })
        );
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.y = -3.3;
        scene.add(shadow);

        const arm = new THREE.Group();
        arm.position.set(0.82, 0.05, 0.15);
        avatar.add(arm);
        const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.85, 12), coatMat);
        upperArm.position.y = -0.38;
        arm.add(upperArm);
        const hand = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), skin);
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
          const h = mount.clientHeight || 580;
          renderer.setSize(w, h);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        };
        resize();
        window.addEventListener("resize", resize);

        // Only animate while the hero is on screen and the tab is visible.
        const observer = new IntersectionObserver(
          (entries) => {
            visible = entries[0]?.isIntersecting ?? true;
            if (visible && !disposed && document.visibilityState === "visible" && !frame) tick();
          },
          { threshold: 0 }
        );
        observer.observe(mount);
        const onVisibility = () => {
          if (!disposed && document.visibilityState === "visible" && !frame) tick();
        };
        document.addEventListener("visibilitychange", onVisibility);

        const tick = () => {
          if (disposed) return;
          frame = undefined;
          if (!visible || document.visibilityState !== "visible") return;
          const now = performance.now();
          const t = now / 1000;
          // Follows the cursor a little faster than before: eased lag, no off switch.
          current.x += (target.x - current.x) * 0.06;
          current.y += (target.y - current.y) * 0.06;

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
          document.removeEventListener("visibilitychange", onVisibility);
          observer.disconnect();
          if (cta) cta.removeEventListener("pointerenter", onCta);
          if (frame) cancelAnimationFrame(frame);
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
