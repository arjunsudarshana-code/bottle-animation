import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Stage, ScrollControls, Scroll, useScroll, Image, ContactShadows, useTexture, Environment } from '@react-three/drei';
import { Suspense, useRef, useState, useEffect, useMemo } from 'react';
import * as THREE from 'three';


// 📌 අර අපි වෙනම හදපු UI ෆයිල් දෙක
import DesktopUI from './components/DesktopUI';
import MobileUI from './components/MobileUI';

// ==========================================
// 1. 3D බෝතලය පාලනය කරන Component එක
// ==========================================
function Bottle({ scale, positionY }) {
  const { scene, materials } = useGLTF('/bottle.glb');
  const scroll = useScroll();

  // 📌 1. අලුතින් හදාගත්ත Texture 3 ලෝඩ් කරගන්නවා
  // (ඔයාගේ ෆයිල් .png නම් මෙතන .png කියලා වෙනස් කරන්න)
  const [bottleTex1, bottleTex2, bottleTex3] = useTexture([
    '/label_1.jpg', 
    '/label_2.jpg', 
    '/label_3.jpg'
  ]);

  // 📌 2. Textures කණපිට පෙරලෙන්නේ නැති වෙන්න සහ පාට හරියට එන්න Settings
  bottleTex1.flipY = false;
  bottleTex2.flipY = false;
  bottleTex3.flipY = false;
  bottleTex1.colorSpace = THREE.SRGBColorSpace;
  bottleTex2.colorSpace = THREE.SRGBColorSpace;
  bottleTex3.colorSpace = THREE.SRGBColorSpace;

  useFrame(() => {
    if (scene) {
      // (ඔයාගේ Position සහ Rotation කෝඩ් ටික එහෙම්මම තියන්න)
      scene.position.x = 0;
      scene.position.y = positionY; // 📌 කෙලින්ම අපේ අලුත් අගය මෙතනට දෙනවා 

      const offset = scroll.offset;

      const initialRotation = 2; 
      const targetRotationY = initialRotation - (offset * Math.PI * 6);
      scene.rotation.y += (targetRotationY - scene.rotation.y) * 0.08;

      let targetTilt = -0.25; 
      if (offset > 0.33 && offset < 0.66) {
        targetTilt = 0.25;  
      } else if (offset >= 0.66) {
        targetTilt = -0.25; 
      }
      scene.rotation.z += (targetTilt - scene.rotation.z) * 0.1;

      // 📌 3. Scroll එකට අනුව පෙන්වන්න ඕනේ Texture එක තෝරනවා
      let currentTexture = bottleTex1;
      if (offset > 0.33 && offset < 0.66) {
        currentTexture = bottleTex2;
      } else if (offset >= 0.66) {
        currentTexture = bottleTex3;
      }

      // 📌 4. Glass එකට අලුත් Texture එක දීලා, පරණ අකුරු මතුවෙන එක (Bump) මකනවා!
      if (materials.M_ChampagneBottleGlass) {
        materials.M_ChampagneBottleGlass.map = currentTexture;
        materials.M_ChampagneBottleGlass.normalMap = null; // මේකෙන් පරණ අකුරු අයින් වෙනවා
        materials.M_ChampagneBottleGlass.needsUpdate = true;
      }
    }
  });

  return <primitive object={scene} scale={scale} />; // 📌 කෙලින්ම අපේ අලුත් scale එක මෙතනට දෙනවා
}


// ==========================================
// 2. ස්ක්‍රීන් එකට විසිවෙන 3D අංශු (Particles)
// ==========================================
function FlyingParticles() {
  const pointsRef = useRef();
  const scroll = useScroll();
  const count = 800; // අංශු ගණන

  // 📌 1. අංශු 800ට අදාළව මුල් පිහිටීම් හදාගන්නවා
  const [positions, initialZ] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const initZ = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 0] = (Math.random() - 0.5) * 20; // X (වමේ ඉඳන් දකුණට)
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20; // Y (උඩ ඉඳන් පහළට)
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15; // Z (ඉදිරියට සහ පසුපසට)
      initZ[i] = pos[i * 3 + 2];
    }
    return [pos, initZ];
  }, []);

  useFrame(() => {
    if (!pointsRef.current) return;
    
    // Scroll කරන ප්‍රමාණය (0 ඉඳන් 1 ට)
    const offset = scroll.offset; 

    // 📌 2. Scroll කරනකොට අංශු කැමරාව පැත්තට එන්න හදනවා
    const positionsArray = pointsRef.current.geometry.attributes.position.array;
    
    for (let i = 0; i < count; i++) {
      // අංශුවේ වේගය (ස්ක්‍රෝල් කරද්දී Z අක්ෂය දිගේ ඉස්සරහට එනවා)
      let z = initialZ[i] + (offset * 25); 
      
      // කැමරාව පහු කරගෙන ගියාට පස්සේ ආයෙත් පිටිපස්සටම යවනවා (Endless effect එක)
      if (z > 5) { 
        z -= 20;
      }
      positionsArray[i * 3 + 2] = z;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      {/* 📌 3. අංශු වල පාට සහ ප්‍රමාණය */}
      <pointsMaterial
        size={0.06}
        color="#ffd700" // රන්වන් පාට (Gold dust effect)
        transparent
        opacity={0.6}
        sizeAttenuation={true}
      />
    </points>
  );
}

// ==========================================
// 2. 3D පසුබිම් රූප පාලනය කරන Component එක 
// ==========================================
function Background3DImages({ isMobile }) {
  const scroll = useScroll();
  const grapeRef = useRef();
  const strawberryRef = useRef();
  const gingerRef = useRef();

  useFrame(() => {
    const offset = scroll.offset;

    if (grapeRef.current) {
      const targetOpacity = offset < 0.33 ? (1 - offset * 3) * 0.7 : 0;
      grapeRef.current.material.opacity += (targetOpacity - grapeRef.current.material.opacity) * 0.1; 
      
      const targetY = 0.5 + (offset * 2); 
      grapeRef.current.position.y += (targetY - grapeRef.current.position.y) * 0.1; 
    }

    if (strawberryRef.current) {
      let targetOpacity = 0;
      if (offset > 0.15 && offset < 0.85) {
        const distance = Math.abs(offset - 0.5); 
        targetOpacity = Math.max(0, (1 - distance * 2.5) * 0.6); 
      }
      strawberryRef.current.material.opacity += (targetOpacity - strawberryRef.current.material.opacity) * 0.1;
      
      const targetY = -0.8 + ((offset - 0.5) * 2);
      strawberryRef.current.position.y += (targetY - strawberryRef.current.position.y) * 0.1;
    }

    if (gingerRef.current) {
      let targetOpacity = 0;
      if (offset > 0.6) {
         targetOpacity = Math.max(0, ((offset - 0.6) * 2.5) * 0.5); 
      }
      gingerRef.current.material.opacity += (targetOpacity - gingerRef.current.material.opacity) * 0.1;

      const targetY = 0.2 + ((offset - 1.0) * 2);
      gingerRef.current.position.y += (targetY - gingerRef.current.position.y) * 0.1;
    }
  });

  const imgScale = isMobile ? [4, 4] : [7, 7];

  return (
    <group position={[0, 0, -5]}>
      <Image ref={grapeRef} url="/grape.png" position={[-1.2, 0.5, 0]} scale={imgScale} transparent />
      <Image ref={strawberryRef} url="/strawberry.png" position={[1.5, -0.8, 0]} scale={imgScale} transparent />
      <Image ref={gingerRef} url="/Ginger.png" position={[-1.0, 0.2, 0]} scale={imgScale} transparent />
    </group>
  );
}

// ==========================================
// 3. පසුබිමට Radial Gradient (Vignette) දාන Component එක
// ==========================================
function SceneBackground() {
  const scroll = useScroll();
  useFrame(() => {
    const offset = scroll.offset;
    
    if (offset < 0.33) {
      document.body.style.backgroundImage = 'radial-gradient(circle, #ab6cf3 0%, #3c216e 100%)';
    } else if (offset < 0.66) {
      document.body.style.backgroundImage = 'radial-gradient(circle, #FFB6C1 0%, #D98A9A 100%)';
    } else {
      document.body.style.backgroundImage = 'radial-gradient(circle, #C9996B 0%, #8A6542 100%)';
    }
  });
  return null;
}

// ==========================================
// ==========================================
// 4. ප්‍රධාන APP COMPONENT එක
// ==========================================
export default function App() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768); 
    };
    handleResize(); 
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 📌 PC එකේ ඒවා එහෙම්මමයි.
  // 📌 Mobile එකේදී බෝතලේ ගානට දකුණට වෙන්න ස්ක්‍රීන් එක ඇතුළට ගන්නවා
  const bScale = isMobile ? 10 : 12;
  const bPosY = isMobile ? -2 : -2;
  const shadowY = isMobile ? -6.2 : -15;
  const bPosX = isMobile ? 0.3 : 0;        // 👈 💡 0.8 වෙනුවට 0.3 ක් කළා! දැන් බෝතලේ ලස්සනට පෙනෙයි

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 30 }}>
  <ScrollControls pages={3} damping={0.2}>
    
    <SceneBackground />
    <FlyingParticles />
    
    <Suspense fallback={null}>
      {/* 📌 Stage එක සම්පූර්ණයෙන්ම අයින් කරලා බෝතලෙයි, හෙවණැල්ලයි විතරක් කෙලින්ම මෙතනට ගත්තා */}
      <Bottle scale={bScale} positionY={bPosY} positionX={bPosX} />
      
      <ContactShadows 
        position={[0, shadowY, 0]} 
        opacity={0.65} 
        scale={isMobile ? 15 : 30} 
        blur={2.5} 
        far={10} 
        resolution={512}
        color="#000000"
      />

      {/* 🎬🎬 මෙන්න සිනමාත්මක ලයිටින් සහ HDRI Environment එක */}
      <ambientLight intensity={0.7} color="#ffffff" />
      <directionalLight position={[5, 5, 8]} intensity={1.5} color="#fff5e6" />
      <spotLight position={[-8, 5, -5]} intensity={6} color="#a27fe6" angle={0.5} penumbra={1} />
      
      {/* 📌 මේකෙන් තමයි වීදුරුවට පට්ටම Realistic Reflection එකක් දීලා පරණ Luxury ලුක් එක ආයෙත් ගේන්නේ */}
      <Environment preset="city" /> 

      <Background3DImages isMobile={isMobile} /> 
    </Suspense>
    
    <Scroll html>
      {isMobile ? <MobileUI /> : <DesktopUI />}
    </Scroll>

  </ScrollControls>
</Canvas>
    </div>
  );
}