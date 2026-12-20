"use client";

import { Component, Suspense, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  RoundedBox,
  useTexture,
} from "@react-three/drei";
import * as THREE from "three";
import type { Work } from "@/content/works";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

/** Slab proportions match the screenshots (3:2), so nothing is cropped. */
const W = 3;
const H = 2;
const DEPTH = 0.1;
const RADIUS = 0.05;
const FOOT_HEIGHT = 0.2;

/**
 * Daylight through a window, top left: the side every CSS shadow assumes too.
 * One lamp would cut hard shadow edges; a window is wide, so its light comes
 * from several points and the overlapping shadows soften with distance.
 */
const WINDOW: [number, number, number][] = [
  [-6.2, 8.4, 5.2],
  [-5.4, 8.8, 6.4],
  [-4.4, 8.4, 7.2],
  [-5.8, 7.2, 5.9],
  [-4.9, 7.5, 6.9],
  [-5.2, 8.0, 5.0],
];

/** Same-origin copy from Next's image optimizer: ~50 KB instead of 2 MB. */
function textureUrl(src: string) {
  // 1200 is one of Next's default widths; any other number would be refused.
  return `/_next/image?url=${encodeURIComponent(src)}&w=1200&q=75`;
}

/** The scene fades in once every picture is ready, or after this long anyway. */
const MAX_WAIT_MS = 2500;

/** Flat rounded rectangle with UVs spread across it, for the printed face. */
function useFaceGeometry() {
  return useMemo(() => {
    const w = W - 0.02;
    const h = H - 0.02;
    const r = RADIUS;
    const s = new THREE.Shape();
    s.moveTo(-w / 2 + r, -h / 2);
    s.lineTo(w / 2 - r, -h / 2).quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    s.lineTo(w / 2, h / 2 - r).quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    s.lineTo(-w / 2 + r, h / 2).quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    s.lineTo(-w / 2, -h / 2 + r).quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    const g = new THREE.ShapeGeometry(s, 8);
    const p = g.attributes.position;
    const uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
    return g;
  }, []);
}

function PrintedFace({ src, onReady }: { src: string; onReady: () => void }) {
  const geometry = useFaceGeometry();
  const gl = useThree((s) => s.gl);
  const map = useTexture(textureUrl(src), (t) => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = gl.capabilities.getMaxAnisotropy();
  });
  useEffect(() => onReady(), [onReady]);
  return (
    <mesh geometry={geometry} position-z={DEPTH / 2 + 0.002} receiveShadow>
      {/* A glazed print: the picture carries some light so it stays legible. */}
      <meshPhysicalMaterial
        map={map}
        emissiveMap={map}
        emissive="#ffffff"
        emissiveIntensity={0.32}
        roughness={0.42}
        clearcoat={0.5}
        clearcoatRoughness={0.16}
        envMapIntensity={0.55}
      />
    </mesh>
  );
}

function BlankFace({ color }: { color: string }) {
  const geometry = useFaceGeometry();
  return (
    <mesh geometry={geometry} position-z={DEPTH / 2 + 0.002} receiveShadow>
      <meshPhysicalMaterial color={color} roughness={0.35} clearcoat={0.5} />
    </mesh>
  );
}

function Slab({
  work,
  position,
  turn,
  raised,
  onHover,
  onSelect,
  onReady,
}: {
  work: Work;
  position: [number, number, number];
  turn: number;
  raised: boolean;
  onHover: (over: boolean) => void;
  onSelect: () => void;
  onReady: () => void;
}) {
  const body = useRef<THREE.Group>(null);
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => invalidate(), [raised, invalidate]);

  // Frames are drawn only while something moves; a settled slab costs nothing.
  useFrame((_, delta) => {
    const g = body.current;
    if (!g) return;
    const target = raised ? 0.22 : 0;
    const next = THREE.MathUtils.damp(g.position.y, target, 9, Math.min(delta, 0.05));
    if (Math.abs(next - target) > 0.0008) {
      g.position.y = next;
      invalidate();
    } else {
      g.position.y = target;
    }
  });

  return (
    <group position={position} rotation-y={turn}>
      <group ref={body}>
        <group
          position-y={FOOT_HEIGHT * 0.55 + H / 2}
          onPointerOver={(e) => {
            e.stopPropagation();
            onHover(true);
          }}
          onPointerOut={() => onHover(false)}
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
        >
          <RoundedBox args={[W, H, DEPTH]} radius={0.028} smoothness={4} castShadow receiveShadow>
            <meshStandardMaterial color="#e9eceb" roughness={0.5} />
          </RoundedBox>
          {work.thumbnail ? (
            // Each picture waits and fails alone, so one bad file can never
            // hold back or take down the other slabs.
            <Boundary fallback={<BlankFace color="#26363a" />}>
              <Suspense fallback={<BlankFace color="#26363a" />}>
                <PrintedFace src={work.thumbnail} onReady={onReady} />
              </Suspense>
            </Boundary>
          ) : (
            <BlankFace color={work.accent[0]} />
          )}
        </group>
      </group>

      {/* glazed firoozeh feet the slab is slotted into */}
      {[-0.95, 0.95].map((x) => (
        <RoundedBox
          key={x}
          args={[0.42, FOOT_HEIGHT, 0.5]}
          radius={0.035}
          smoothness={4}
          position={[x, FOOT_HEIGHT / 2, 0]}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            color="#075058"
            roughness={0.22}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </RoundedBox>
      ))}
    </group>
  );
}

/** Keeps the whole row in frame on any canvas shape, and leans with the pointer. */
function Rig({ still, mirror }: { still: boolean; mirror: 1 | -1 }) {
  const gl = useThree((s) => s.gl);
  const invalidate = useThree((s) => s.invalidate);
  const aim = useRef({ x: 0, y: 0 });
  const now = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (still || !window.matchMedia("(hover: hover)").matches) return;
    const onMove = (e: PointerEvent) => {
      if (gl.domElement.getBoundingClientRect().bottom < 0) return;
      aim.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      aim.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
      invalidate();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [gl, invalidate, still]);

  useFrame(({ camera, size }, delta) => {
    const cam = camera as THREE.PerspectiveCamera;
    const d = Math.min(delta, 0.05);
    const a = aim.current;
    const n = now.current;
    n.x = THREE.MathUtils.damp(n.x, a.x, 4, d);
    n.y = THREE.MathUtils.damp(n.y, a.y, 4, d);

    const view = 2 * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    // On wide screens the canvas spans the whole hero, so no shadow is ever cut
    // off at its edge, and the row is shifted into the part the text leaves free.
    const wide = size.width >= 1024;
    const room = wide ? 0.6 : 1;
    const shift = wide ? -mirror * 0.2 * size.width : 0;
    cam.setViewOffset(size.width, size.height, shift, 0, size.width, size.height);

    const distance = Math.max(
      3.5 / view,
      6.3 / (view * ((size.width * room) / size.height)),
    );
    // The front slab is nearest, so the row looks heavier on its side.
    const centre = mirror * -0.42;
    cam.position.set(centre + n.x * 0.5, 2.7 - n.y * 0.25, distance);
    cam.lookAt(centre, 0.95, 0);

    if (Math.abs(n.x - a.x) + Math.abs(n.y - a.y) > 0.002) invalidate();
  });
  return null;
}

function Scene({
  works,
  mirror,
  hovered,
  setHovered,
  onSelect,
  onReady,
  still,
}: {
  works: Work[];
  mirror: 1 | -1;
  hovered: number | null;
  setHovered: (i: number | null) => void;
  onSelect: (w: Work) => void;
  onReady: () => void;
  still: boolean;
}) {
  const step = works.length > 1 ? 2.9 / (works.length - 1) : 0;
  return (
    <>
      <Rig still={still} mirror={mirror} />
      <ambientLight intensity={0.35} />
      {WINDOW.map((position) => (
        <directionalLight
          key={position.join()}
          position={position}
          intensity={2.2 / WINDOW.length}
          color="#fffaf2"
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-radius={9}
          shadow-bias={-0.0004}
          shadow-normalBias={0.02}
        >
          <orthographicCamera attach="shadow-camera" args={[-6, 6, 6, -6, 0.1, 26]} />
        </directionalLight>
      ))}

      <Environment resolution={256} frames={1}>
        <color attach="background" args={["#aeb8b7"]} />
        <Lightformer form="rect" intensity={3} position={[-5, 4, 4]} scale={[5, 5, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.4} position={[0, 7, 0]} scale={[10, 4, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={0.5} position={[6, 2, 3]} scale={[2, 5, 1]} target={[0, 0, 0]} />
      </Environment>

      {works.map((w, i) => (
        <Slab
          key={w.slug}
          work={w}
          position={[mirror * (-1.5 + i * step), 0, 1.5 - i * 1.05]}
          turn={mirror * 0.3}
          raised={hovered === i}
          onHover={(over) => setHovered(over ? i : null)}
          onSelect={() => onSelect(w)}
          onReady={onReady}
        />
      ))}
      {/* The floor itself is the page background; only its shadows are drawn. */}
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <shadowMaterial color="#1c2c2f" opacity={0.36} />
      </mesh>
      {/* darkness where the feet touch the floor */}
      <ContactShadows
        frames={1}
        position={[0, 0.004, 0]}
        scale={14}
        far={0.5}
        blur={1.1}
        resolution={1024}
        opacity={0.75}
        color="#142225"
      />
    </>
  );
}

/** If WebGL or a picture fails, show the fallback instead of breaking the page. */
class Boundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * The hero's one memorable object: the real samples, standing as slabs in
 * daylight. Drawn on demand, so once it settles it uses no GPU time.
 */
export default function Showroom({
  works,
  rtl,
  onHover,
  onSelect,
  fallback,
}: {
  works: Work[];
  rtl: boolean;
  onHover: (w: Work | null) => void;
  onSelect: (w: Work) => void;
  fallback: ReactNode;
}) {
  const still = usePrefersReducedMotion();
  const [hovered, setHovered] = useState<number | null>(null);
  const [ready, setReady] = useState(0);
  const [waited, setWaited] = useState(false);
  const onReady = useCallback(() => setReady((n) => n + 1), []);
  const loaded = waited || ready >= works.filter((w) => w.thumbnail).length;

  useEffect(() => {
    const timer = setTimeout(() => setWaited(true), MAX_WAIT_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Boundary fallback={fallback}>
      <Canvas
        // Remounting re-bakes the floor shadow when the row is mirrored.
        key={rtl ? "rtl" : "ltr"}
        aria-hidden
        shadows="percentage"
        dpr={[1, 1.75]}
        frameloop="demand"
        camera={{ fov: 26, near: 1, far: 60 }}
        gl={{ alpha: true, antialias: true }}
        fallback={fallback}
        style={{
          cursor: hovered === null ? "auto" : "pointer",
          touchAction: "pan-y",
          opacity: loaded ? 1 : 0,
          transition: "opacity 700ms ease-out",
        }}
      >
        <Scene
          works={works}
          mirror={rtl ? -1 : 1}
          hovered={hovered}
          still={still}
          onReady={onReady}
          onSelect={onSelect}
          setHovered={(i) => {
            setHovered(i);
            onHover(i === null ? null : works[i]);
          }}
        />
      </Canvas>
    </Boundary>
  );
}
