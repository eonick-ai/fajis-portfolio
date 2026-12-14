import * as THREE from "three";
import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import {
  BallCollider,
  Physics,
  RigidBody,
  CylinderCollider,
  RapierRigidBody,
} from "@react-three/rapier";

// ── Mobile detection ──
const mobile =
  /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  (window.innerWidth <= 1024 && "ontouchstart" in window);

// ── Canvas-generated AI & Marketing tool textures ──
function createToolTexture(label: string, sub: string, bg: string): THREE.CanvasTexture {
  const s = 256;
  const canvas = document.createElement("canvas");
  canvas.width = s;
  canvas.height = s;
  const ctx = canvas.getContext("2d")!;

  // Sphere base gradient
  const grad = ctx.createRadialGradient(s * 0.35, s * 0.35, s * 0.08, s / 2, s / 2, s / 2);
  grad.addColorStop(0, bg);
  grad.addColorStop(1, "#0a0f1a");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(s / 2, s / 2, s / 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(s / 2, s / 2, s / 2 - 4, 0, Math.PI * 2);
  ctx.stroke();

  const fs = label.length >= 8 ? 36 : label.length >= 6 ? 44 : label.length >= 4 ? 54 : 68;
  ctx.fillStyle = "#ffffff";
  ctx.font = `700 ${fs}px "Segoe UI", Arial, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, s / 2, s / 2 - 8);

  ctx.fillStyle = "rgba(255,255,255,0.78)";
  ctx.font = `600 20px "Segoe UI", Arial, sans-serif`;
  ctx.fillText(sub, s / 2, s / 2 + 44);

  return new THREE.CanvasTexture(canvas);
}

const marketingToolDefs = [
  { label: "n8n", sub: "WORKFLOW", bg: "#EA4B71" },
  { label: "Zapier", sub: "AUTOMATE", bg: "#FF4F00" },
  { label: "Make", sub: "SCENARIOS", bg: "#6D00CC" },
  { label: "Claude", sub: "LLM AGENT", bg: "#D97757" },
  { label: "ChatGPT", sub: "OPENAI", bg: "#10A37F" },
  { label: "Gemini", sub: "GOOGLE AI", bg: "#4285F4" },
  { label: "Perplexity", sub: "RESEARCH", bg: "#20808D" },
  { label: "GA4", sub: "ANALYTICS", bg: "#E37400" },
  { label: "GSC", sub: "SEARCH", bg: "#458CF5" },
  { label: "GTM", sub: "TRACKING", bg: "#246FDB" },
  { label: "Looker", sub: "KPI STUDIO", bg: "#3B82F6" },
  { label: "G Ads", sub: "PAID SEARCH", bg: "#0F9D58" },
  { label: "Meta", sub: "META ADS", bg: "#0668E1" },
  { label: "Canva", sub: "CREATIVE", bg: "#00C4CC" },
  { label: "SEO", sub: "ORGANIC", bg: "#059669" },
  { label: "Agents", sub: "MULTI-AGENT", bg: "#14B8A6" },
  { label: "CRM", sub: "LEADS", bg: "#0D9488" },
];

const allTextures = marketingToolDefs.map((t) =>
  createToolTexture(t.label, t.sub, t.bg)
);

// ── Geometry ──
const sphereGeometry = new THREE.SphereGeometry(
  1,
  mobile ? 14 : 20,
  mobile ? 14 : 20
);

// ── Ball configuration ──
const BALL_COUNT = 17;

const spheres = [...Array(BALL_COUNT)].map((_, i) => ({
  scale: [0.75, 1, 0.85, 1, 0.9][i % 5],
  texIdx: i % allTextures.length,
}));

type SphereProps = {
  vec?: THREE.Vector3;
  scale: number;
  r?: typeof THREE.MathUtils.randFloatSpread;
  material: THREE.MeshPhysicalMaterial;
  isActive: boolean;
};

const _impulseVec = new THREE.Vector3();

function SphereGeo({
  vec = new THREE.Vector3(),
  scale,
  r = THREE.MathUtils.randFloatSpread,
  material,
  isActive,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);

  useFrame((state, delta) => {
    if (!isActive || !api.current) return;
    delta = Math.min(0.1, delta);
    const t = api.current.translation();
    vec.set(t.x, t.y, t.z).normalize();
    _impulseVec.set(
      vec.x * -50 * delta * scale,
      vec.y * -150 * delta * scale,
      vec.z * -50 * delta * scale
    );
    api.current.applyImpulse(_impulseVec, true);
    state.invalidate();
  });

  return (
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.15}
      friction={0.2}
      position={[r(20), r(20) - 25, r(20) - 10]}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <CylinderCollider
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 1.2 * scale]}
        args={[0.15 * scale, 0.275 * scale]}
      />
      <mesh
        castShadow={!mobile}
        receiveShadow={!mobile}
        scale={scale}
        geometry={sphereGeometry}
        material={material}
        rotation={[0.3, 1, 1]}
      />
    </RigidBody>
  );
}

type PointerProps = {
  vec?: THREE.Vector3;
  isActive: boolean;
};

const _pointerTarget = new THREE.Vector3();

function Pointer({ vec = new THREE.Vector3(), isActive }: PointerProps) {
  const ref = useRef<RapierRigidBody>(null);

  useFrame((state) => {
    if (!isActive) return;
    const { pointer, viewport } = state;
    _pointerTarget.set(
      (pointer.x * viewport.width) / 2,
      (pointer.y * viewport.height) / 2,
      0
    );
    vec.lerp(_pointerTarget, 0.2);
    ref.current?.setNextKinematicTranslation(vec);
    state.invalidate();
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

const TechStack = () => {
  const [isActive, setIsActive] = useState(false);
  const [enableAO, setEnableAO] = useState(false);

  useEffect(() => {
    const workEl = document.getElementById("work");
    let ticking = false;
    const handleScroll = () => {
      if (!ticking && workEl) {
        ticking = true;
        requestAnimationFrame(() => {
          const threshold = workEl.getBoundingClientRect().top;
          setIsActive(
            (window.scrollY || document.documentElement.scrollTop) > threshold
          );
          ticking = false;
        });
      }
    };
    const onNavClick = () => {
      let count = 0;
      const id = setInterval(() => {
        handleScroll();
        if (++count >= 50) clearInterval(id);
      }, 20);
    };
    document.querySelectorAll(".header a").forEach((el) => {
      (el as HTMLAnchorElement).addEventListener("click", onNavClick);
    });
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.querySelectorAll(".header a").forEach((el) => {
        (el as HTMLAnchorElement).removeEventListener("click", onNavClick);
      });
    };
  }, []);

  const materials = useMemo(() => {
    return allTextures.map(
      (texture) =>
        new THREE.MeshPhysicalMaterial({
          map: texture,
          emissive: "#ffffff",
          emissiveMap: texture,
          emissiveIntensity: 0.35,
          metalness: 0.45,
          roughness: 0.85,
          clearcoat: 0.15,
        })
    );
  }, []);

  useEffect(() => {
    if (mobile) return;
    const cores = (navigator as unknown as { hardwareConcurrency?: number }).hardwareConcurrency ?? 4;
    const dpr = window.devicePixelRatio ?? 1;
    setEnableAO(cores >= 6 && dpr <= 2);
  }, []);

  return (
    <div className="techstack">
      <h2>AI &amp; Marketing Stack</h2>

      <Canvas
        shadows={!mobile}
        frameloop="demand"
        dpr={mobile ? [1, 1] : [1, 1.5]}
        gl={{ alpha: true, stencil: false, depth: false, antialias: false }}
        camera={{
          position: [0, 0, 20],
          fov: mobile ? 40 : 32.5,
          near: 1,
          far: 100,
        }}
        onCreated={(state) => (state.gl.toneMappingExposure = 1.5)}
        className="tech-canvas"
      >
        <ambientLight intensity={1} />
        <spotLight
          position={[20, 20, 25]}
          penumbra={1}
          angle={0.2}
          color="white"
          castShadow={!mobile}
          shadow-mapSize={mobile ? [128, 128] : [256, 256]}
        />
        <directionalLight position={[0, 5, -4]} intensity={2} />
        <Physics gravity={[0, 0, 0]}>
          <Pointer isActive={isActive} />
          {spheres.map((props, i) => (
            <SphereGeo
              key={i}
              scale={props.scale}
              material={materials[props.texIdx]}
              isActive={isActive}
            />
          ))}
        </Physics>
        {!mobile && (
          <Environment
            files="/models/char_enviorment.hdr"
            environmentIntensity={0.5}
            environmentRotation={[0, 4, 2]}
          />
        )}
        {enableAO && (
          <EffectComposer enableNormalPass={false}>
            <N8AO color="#000d1a" aoRadius={2} intensity={1.0} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
};

export default TechStack;
