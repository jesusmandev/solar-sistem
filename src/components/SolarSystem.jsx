import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// ── Ajustes de calidad y escala ───────────────────────────────────────────
const PLANET_SCALE = 1.25;
const SPHERE_SEGMENTS = 64;
const SUN_SEGMENTS = 96;
const MOON_SEGMENTS = 32;
const MIN_ZOOM_RADIUS_FACTOR = 2.4;
// ──────────────────────────────────────────────────────────────────────────

const accentColors = {
  Sol: '#ffd166',
  Mercurio: '#aba59a',
  Venus: '#f5ecc9',
  Tierra: '#4d9be3',
  Luna: '#aab4d6',
  Marte: '#e86a43',
  'Cinturón de Asteroides': '#e6c37c',
  Júpiter: '#e8d9b5',
  Saturno: '#f2e8c4',
  Urano: '#7ce0d6',
  Neptuno: '#4d74e8'
};

const planets = [
  {
    name: 'Mercurio',
    ua: 0.387,
    r: 0.65,
    dist: 48,
    speed: 0.015 * 0.93 * 0.5,
    spin: 0.004 * 0.5,
    tilt: 0.01,
    type: 'Planeta Rocoso',
    texture: 'mercury',
    description:
      'Mercurio es el planeta más cercano al Sol y el más pequeño del Sistema Solar. Tiene una superficie rocosa repleta de cráteres y carece de atmósfera significativa, lo que provoca fluctuaciones térmicas extremas.',
    details: [
      { label: 'Distancia al Sol', value: '0.387 UA (57.9M km)', icon: '☀️' },
      { label: 'Tipo de Cuerpo', value: 'Planeta Rocoso', icon: '🪨' },
      { label: 'Diámetro', value: '4,879 km', icon: '📏' },
      { label: 'Lunas', value: '0', icon: '🌕' },
      { label: 'Duración del Año', value: '88 días terrestres', icon: '⏱️' },
      { label: 'Temperatura', value: '-180°C a 430°C', icon: '🌡️' }
    ]
  },
  {
    name: 'Venus',
    ua: 0.723,
    r: 0.95,
    dist: 82,
    speed: 0.012 * 0.93 * 0.5,
    spin: -0.002 * 0.5,
    tilt: 3.1,
    type: 'Planeta Rocoso',
    texture: 'venus',
    description:
      'Venus es el segundo planeta desde el Sol. Posee una atmósfera densa de dióxido de carbono con nubes de ácido sulfúrico que provocan un efecto invernadero desbocado, siendo el planeta más caliente del Sistema Solar.',
    details: [
      { label: 'Distancia al Sol', value: '0.723 UA (108.2M km)', icon: '☀️' },
      { label: 'Tipo de Cuerpo', value: 'Planeta Rocoso', icon: '🪨' },
      { label: 'Diámetro', value: '12,104 km', icon: '📏' },
      { label: 'Lunas', value: '0', icon: '🌕' },
      { label: 'Duración del Año', value: '225 días terrestres', icon: '⏱️' },
      { label: 'Temperatura', value: '~465°C constante', icon: '🌡️' }
    ]
  },
  {
    name: 'Tierra',
    ua: 1.0,
    r: 1.05,
    dist: 120,
    speed: 0.009 * 0.93 * 0.5,
    spin: 0.02 * 0.5,
    tilt: 0.41,
    type: 'Planeta Habitable',
    texture: 'earth',
    description:
      'La Tierra es nuestro hogar, el tercer planeta desde el Sol y el único mundo conocido que alberga vida. Cuenta con vastos océanos de agua líquida y una atmósfera rica en nitrógeno y oxígeno.',
    details: [
      { label: 'Distancia al Sol', value: '1.000 UA (149.6M km)', icon: '☀️' },
      { label: 'Tipo de Cuerpo', value: 'Planeta Terrestre', icon: '🌍' },
      { label: 'Diámetro', value: '12,742 km', icon: '📏' },
      { label: 'Lunas', value: '1 (La Luna)', icon: '🌕' },
      { label: 'Duración del Año', value: '365.25 días', icon: '⏱️' },
      { label: 'Atmósfera', value: '78% N₂, 21% O₂', icon: '🌬️' }
    ],
    hasMoon: true,
    hasClouds: true,
    poles: true
  },
  {
    name: 'Marte',
    ua: 1.524,
    r: 0.75,
    dist: 175,
    speed: 0.007 * 0.93 * 0.5,
    spin: 0.018 * 0.5,
    tilt: 0.44,
    type: 'Planeta Rocoso',
    texture: 'mars',
    description:
      'Marte es conocido como el Planeta Rojo debido al óxido de hierro de su superficie. Posee el volcán más alto del Sistema Solar (Monte Olimpo) y cañones monumentales como Valles Marineris.',
    details: [
      { label: 'Distancia al Sol', value: '1.524 UA (227.9M km)', icon: '☀️' },
      { label: 'Tipo de Cuerpo', value: 'Planeta Rocoso', icon: '🪨' },
      { label: 'Diámetro', value: '6,779 km', icon: '📏' },
      { label: 'Lunas', value: '2 (Fobos y Deimos)', icon: '🌕' },
      { label: 'Duración del Año', value: '687 días terrestres', icon: '⏱️' },
      { label: 'Gravedad', value: '3.72 m/s² (38% Tierra)', icon: '⚓' }
    ]
  },
  {
    name: 'Júpiter',
    ua: 5.203,
    r: 4.5,
    dist: 430,
    speed: 0.004 * 0.5,
    spin: 0.045 * 0.5,
    tilt: 0.05,
    type: 'Gigante Gaseoso',
    texture: 'jupiter',
    description:
      'Júpiter es el planeta más masivo del Sistema Solar. Un coloso gigante gaseoso caracterizado por sus complejas bandas atmosféricas y la emblemática Gran Mancha Roja, una tormenta centenaria.',
    details: [
      { label: 'Distancia al Sol', value: '5.203 UA (778.5M km)', icon: '☀️' },
      { label: 'Tipo de Cuerpo', value: 'Gigante Gaseoso', icon: '🌪️' },
      { label: 'Diámetro', value: '139,820 km', icon: '📏' },
      { label: 'Lunas', value: '95 conocidas', icon: '🌕' },
      { label: 'Duración del Año', value: '11.86 años terrestres', icon: '⏱️' },
      { label: 'Composición', value: '90% Hidrógeno, 10% Helio', icon: '🧪' }
    ]
  },
  {
    name: 'Saturno',
    ua: 9.537,
    r: 3.4,
    dist: 680,
    speed: 0.003 * 0.5,
    spin: 0.04 * 0.5,
    tilt: 0.47,
    type: 'Gigante Gaseoso',
    texture: 'saturn',
    bands: [0xd9c589, 0xf2e8c4, 0xc9b378, 0xede0b0, 0xdccba0],
    ring: { innerFactor: 1.4, outerFactor: 3.6, color: 0xcaa96b, light: 0xf2e3b3, gap: true },
    description:
      'Saturno destaca por su deslumbrante sistema de anillos formados por partículas heladas y rocosas. Es el segundo planeta más grande y posee una densidad tan reducida que flotaría en el agua.',
    details: [
      { label: 'Distancia al Sol', value: '9.537 UA (1,434M km)', icon: '☀️' },
      { label: 'Tipo de Cuerpo', value: 'Gigante Gaseoso', icon: '🪐' },
      { label: 'Diámetro', value: '116,460 km', icon: '📏' },
      { label: 'Lunas', value: '146 conocidas', icon: '🌕' },
      { label: 'Duración del Año', value: '29.45 años terrestres', icon: '⏱️' },
      { label: 'Sistema Anillos', value: 'Partículas de hielo y roca', icon: '💫' }
    ]
  },
  {
    name: 'Urano',
    ua: 19.191,
    r: 1.8,
    dist: 980,
    speed: 0.0022 * 0.5,
    spin: -0.03 * 0.5,
    tilt: 1.71,
    type: 'Gigante Helado',
    texture: 'uranus',
    bands: [0x8fd9d4, 0xb8ece8, 0x7fc9c4, 0xa0e5e0],
    ring: { innerFactor: 1.5, outerFactor: 1.9, color: 0x5c828a, light: 0x9fc9cc, gap: false },
    description:
      'Urano es un gigante helado con un vistoso tono cian producido por el metano en su atmósfera. Su rasgo más singular es la extrema inclinación de su eje (casi 98°), girando prácticamente de costado.',
    details: [
      { label: 'Distancia al Sol', value: '19.191 UA (2,871M km)', icon: '☀️' },
      { label: 'Tipo de Cuerpo', value: 'Gigante Helado', icon: '❄️' },
      { label: 'Diámetro', value: '50,724 km', icon: '📏' },
      { label: 'Lunas', value: '28 conocidas', icon: '🌕' },
      { label: 'Duración del Año', value: '84.01 años terrestres', icon: '⏱️' },
      { label: 'Inclinación Axial', value: '97.77° (órbita de lado)', icon: '📐' }
    ]
  },
  {
    name: 'Neptuno',
    ua: 30.069,
    r: 1.75,
    dist: 1320,
    speed: 0.0017 * 0.5,
    spin: 0.032 * 0.5,
    tilt: 0.49,
    type: 'Gigante Helado',
    texture: 'neptune',
    bands: [0x2a4bc4, 0x4d74e8, 0x1e3aa0, 0x6690f0, 0x3d63d9],
    storm: 0x14235c,
    description:
      'Neptuno es el planeta más distante del Sistema Solar. Un fascinante mundo azul marino azotado por los vientos más feroces registrados en el sistema, superando los 2,000 km/h.',
    details: [
      { label: 'Distancia al Sol', value: '30.069 UA (4,495M km)', icon: '☀️' },
      { label: 'Tipo de Cuerpo', value: 'Gigante Helado', icon: '❄️' },
      { label: 'Diámetro', value: '49,244 km', icon: '📏' },
      { label: 'Lunas', value: '16 conocidas', icon: '🌕' },
      { label: 'Duración del Año', value: '164.8 años terrestres', icon: '⏱️' },
      { label: 'Vientos Máximos', value: 'Hasta 2,100 km/h', icon: '💨' }
    ]
  }
];

// Aplicar escala general de radio a planetas
planets.forEach((p) => {
  p.r *= PLANET_SCALE;
});

function hex(color) {
  return `#${color.toString(16).padStart(6, '0')}`;
}

function createRockyTexture(baseColor, spotColors, craterCount, style, poles) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = hex(baseColor);
  ctx.fillRect(0, 0, 512, 256);

  for (let i = 0; i < craterCount; i += 1) {
    const x = Math.random() * 512;
    const y = Math.random() * 256;
    const radius = Math.random() * (style === 'craters' ? 14 : 34) + 4;
    const color = spotColors[Math.floor(Math.random() * spotColors.length)];

    if (style === 'craters') {
      const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
      grad.addColorStop(0, 'rgba(0,0,0,0.35)');
      grad.addColorStop(0.7, hex(color));
      grad.addColorStop(1, 'rgba(255,255,255,0.08)');
      ctx.fillStyle = grad;
    } else {
      ctx.fillStyle = hex(color);
      ctx.globalAlpha = 0.6;
    }

    ctx.beginPath();
    ctx.ellipse(x, y, radius, radius * (0.5 + Math.random() * 0.5), Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  if (poles) {
    const capTop = ctx.createLinearGradient(0, 0, 0, 34);
    capTop.addColorStop(0, 'rgba(255,255,255,0.95)');
    capTop.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = capTop;
    ctx.fillRect(0, 0, 512, 34);

    const capBottom = ctx.createLinearGradient(0, 222, 0, 256);
    capBottom.addColorStop(0, 'rgba(255,255,255,0)');
    capBottom.addColorStop(1, 'rgba(255,255,255,0.95)');
    ctx.fillStyle = capBottom;
    ctx.fillRect(0, 222, 512, 34);
  }

  return new THREE.CanvasTexture(canvas);
}

function createBandedTexture(colors, stormColor) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const bandCount = colors.length;
  const bandHeight = 256 / bandCount;

  for (let i = 0; i < bandCount; i += 1) {
    ctx.fillStyle = hex(colors[i]);
    ctx.fillRect(0, i * bandHeight, 512, bandHeight + 2);
  }

  for (let i = 0; i < 240; i += 1) {
    const y = Math.random() * 256;
    ctx.strokeStyle = 'rgba(255,255,255,0.07)';
    ctx.lineWidth = Math.random() * 2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(128, y + (Math.random() * 10 - 5), 384, y + (Math.random() * 10 - 5), 512, y);
    ctx.stroke();
  }

  if (stormColor !== undefined) {
    const x = 340;
    const y = 150;
    const grad = ctx.createRadialGradient(x, y, 5, x, y, 45);
    grad.addColorStop(0, hex(stormColor));
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(x, y, 45, 26, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  return new THREE.CanvasTexture(canvas);
}

function createCloudTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 512, 256);

  for (let i = 0; i < 90; i += 1) {
    const x = Math.random() * 512;
    const y = Math.random() * 256;
    const r = Math.random() * 28 + 6;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, 'rgba(255,255,255,0.85)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  return new THREE.CanvasTexture(canvas);
}

export default function SolarSystem() {
  const mountRef = useRef(null);
  const infoRef = useRef(null);
  const backRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return undefined;

    const container = mountRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 10000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const usesColorSpaceAPI = 'outputColorSpace' in renderer;
    if (usesColorSpaceAPI) {
      renderer.outputColorSpace = THREE.SRGBColorSpace;
    } else {
      renderer.outputEncoding = THREE.sRGBEncoding;
    }
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.65;
    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    function applyTextureQuality(texture) {
      if (!texture) return texture;
      if (usesColorSpaceAPI) {
        texture.colorSpace = THREE.SRGBColorSpace;
      } else {
        texture.encoding = THREE.sRGBEncoding;
      }
      texture.anisotropy = maxAnisotropy;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.generateMipmaps = true;
      texture.needsUpdate = true;
      return texture;
    }

    const loader = new THREE.TextureLoader();
    const textures = {
      Sol: loader.load('/textures/2k_sun.jpg'),
      Mercurio: loader.load('/textures/2k_mercury.jpg'),
      Venus: loader.load('/textures/2k_venus.jpg'),
      Tierra: loader.load('/textures/2k_earth.jpg'),
      Luna: loader.load('/textures/2k_moon.jpg'),
      Marte: loader.load('/textures/2k_mars.jpg'),
      Júpiter: loader.load('/textures/2k_jupiter.jpg'),
      Saturno: loader.load('/textures/2k_saturn.jpg'),
      Urano: loader.load('/textures/2k_uranus.jpg'),
      Neptuno: loader.load('/textures/2k_neptune.jpg'),
      SaturnRing: loader.load('/textures/anillos de saturno.jpg')
    };

    Object.values(textures).forEach(applyTextureQuality);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2;
    controls.maxDistance = 3500;

    const HOME_POS = new THREE.Vector3(0, 480, 1650);
    const HOME_TARGET = new THREE.Vector3(0, 0, 0);
    camera.position.copy(HOME_POS);
    controls.target.copy(HOME_TARGET);

    // Luz principal desde el Sol
    const sunLight = new THREE.PointLight(0xfff4d6, 9, 4500, 0.8);
    sunLight.position.set(0, 0, 0);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    scene.add(sunLight);

    // Luz ambiental suave para no dejar la cara nocturna completamente a oscuras
    const fillLight = new THREE.HemisphereLight(0xfff1d1, 0x151c28, 0.65);
    scene.add(fillLight);

    const ambientLight = new THREE.AmbientLight(0x99aacc, 1.2);
    scene.add(ambientLight);

    // Luz enfocada directa para iluminación perfecta del planeta seleccionado
    const focusLight = new THREE.DirectionalLight(0xffffff, 2.5);
    focusLight.visible = false;
    scene.add(focusLight);

    function createStarfield() {
      const count = 6000;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i += 1) {
        const r = 1200 + Math.random() * 1800;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(Math.random() * 2 - 1);
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.cos(phi);
        positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const mat = new THREE.PointsMaterial({ color: 0xffffff, size: 1.2, sizeAttenuation: true });
      scene.add(new THREE.Points(geo, mat));
    }
    createStarfield();

    const planetMeshes = [];
    const orbitLines = [];
    const clock = new THREE.Clock();
    let simPaused = false;
    let camAnim = null;
    let focusedPlanet = null;
    let asteroidBeltGroup = null;
    let sunGroup = null;
    let pointerDown = null;

    function setOthersVisible(exceptGroup, visible) {
      planetMeshes.forEach((p) => {
        if (p.group !== exceptGroup) {
          p.group.visible = visible;
        } else {
          p.group.visible = true;
        }
      });

      if (sunGroup) {
        sunGroup.visible = sunGroup === exceptGroup || visible;
      }
      if (asteroidBeltGroup) {
        asteroidBeltGroup.visible = asteroidBeltGroup === exceptGroup || visible;
      }
      orbitLines.forEach((l) => {
        l.visible = visible;
      });
    }

    function startCameraAnim(toPos, toTarget, duration, onDone) {
      camAnim = {
        t: 0,
        duration,
        fromPos: camera.position.clone(),
        toPos: toPos.clone(),
        fromTarget: controls.target.clone(),
        toTarget: toTarget.clone(),
        onDone
      };
      controls.enabled = false;
    }

    function easeInOutQuad(x) {
      return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
    }

    function focusOnPlanet(p) {
      if (!p || !p.mesh || camAnim) return;
      focusedPlanet = p;
      simPaused = true;
      setOthersVisible(p.group, false);

      const worldPos = new THREE.Vector3();

      if (p.name === 'Cinturón de Asteroides') {
        worldPos.set(275, 0, 0);
      } else {
        p.mesh.getWorldPosition(worldPos);
      }

      let dist = p.radius * 4.5 + 6;
      if (p.name === 'Sol') dist = p.radius * 3.2;

      let newCamPos;
      if (p.name === 'Sol') {
        newCamPos = new THREE.Vector3(0, 12, dist);
      } else if (p.name === 'Cinturón de Asteroides') {
        newCamPos = new THREE.Vector3(275 + 28, 16, 32);
        dist = 25;
      } else {
        // Calcular dirección hacia el Sol para posicionar la cámara en el lado iluminado
        const toSunDir = worldPos.clone().negate().normalize();
        const sideDir = new THREE.Vector3(-toSunDir.z, 0.3, toSunDir.x).normalize();
        const camDir = toSunDir.multiplyScalar(0.45).add(sideDir.multiplyScalar(0.85)).normalize();
        newCamPos = worldPos.clone().add(camDir.multiplyScalar(dist));
      }

      // Activar iluminación focal para el planeta enfocado
      if (p.name !== 'Sol') {
        focusLight.visible = true;
        focusLight.position.copy(newCamPos);
        focusLight.target.position.copy(worldPos);
      } else {
        focusLight.visible = false;
      }

      startCameraAnim(newCamPos, worldPos, 900, () => {
        controls.enabled = true;
        controls.minDistance = Math.max(p.radius * MIN_ZOOM_RADIUS_FACTOR, 1.5);
        controls.maxDistance = p.name === 'Cinturón de Asteroides' ? 120 : p.radius * 25;
      });
      backRef.current?.classList.add('visible');
    }

    function returnToSystem() {
      if (camAnim || !focusedPlanet) return;
      focusedPlanet = null;
      focusLight.visible = false;
      startCameraAnim(HOME_POS, HOME_TARGET, 900, () => {
        controls.enabled = true;
        controls.minDistance = 2;
        controls.maxDistance = 3500;
        setOthersVisible(null, true);
        simPaused = false;
      });
      backRef.current?.classList.remove('visible');
      infoRef.current?.classList.remove('visible');
    }

    function setInfoPanel(data) {
      const infoPanel = infoRef.current;
      if (!infoPanel) return;
      const color = accentColors[data.name] || '#6fa8ff';
      infoPanel.style.setProperty('--accent', color);

      const detailGridHtml = (data.details || [])
        .map(
          (item) => `
        <div class="pro-detail-card">
          <div class="pro-detail-header">
            <span class="pro-detail-icon">${item.icon || '📌'}</span>
            <span class="pro-detail-label">${item.label}</span>
          </div>
          <div class="pro-detail-value">${item.value}</div>
        </div>
      `
        )
        .join('');

      infoPanel.innerHTML = `
        <div class="pro-card-glow"></div>
        <div class="pro-card-header">
          <div class="pro-title-group">
            <span class="pro-type-badge">${data.type || 'CUERPO CELESTE'}</span>
            <h2 class="pro-planet-name">${data.name}</h2>
          </div>
          <button class="pro-close-btn" id="pro-close-card-btn" title="Volver al sistema (ESC)">&times;</button>
        </div>
        <p class="pro-description">${data.description || ''}</p>
        <div class="pro-details-grid">
          ${detailGridHtml}
        </div>
        <div class="pro-card-footer">
          <span class="pro-esc-hint"><kbd>ESC</kbd> Volver al sistema completo</span>
        </div>
      `;

      infoPanel.classList.add('visible');

      const closeBtn = document.getElementById('pro-close-card-btn');
      if (closeBtn) {
        closeBtn.onclick = (e) => {
          e.stopPropagation();
          returnToSystem();
        };
      }
    }

    function createAsteroidBelt() {
      const count = 550;
      const geo = new THREE.DodecahedronGeometry(0.16, 0);
      const mat = new THREE.MeshStandardMaterial({ color: 0x8a8375, roughness: 1 });
      const instancedMesh = new THREE.InstancedMesh(geo, mat, count);
      const dummy = new THREE.Object3D();
      const minRadius = 230;
      const maxRadius = 320;

      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const radius = minRadius + Math.random() * (maxRadius - minRadius);
        const y = (Math.random() - 0.5) * 3.5;
        dummy.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
        dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
        const s = 0.5 + Math.random() * 1.8;
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        instancedMesh.setMatrixAt(i, dummy.matrix);
      }
      instancedMesh.castShadow = true;

      asteroidBeltGroup = new THREE.Group();
      asteroidBeltGroup.add(instancedMesh);

      const hitRadius = (minRadius + maxRadius) / 2;
      const hitThickness = (maxRadius - minRadius) / 2 + 3;
      const hitGeo = new THREE.TorusGeometry(hitRadius, hitThickness, 8, 120);
      const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, side: THREE.DoubleSide });
      const hitRing = new THREE.Mesh(hitGeo, hitMat);
      hitRing.rotation.x = Math.PI / 2;
      hitRing.userData = {
        name: 'Cinturón de Asteroides',
        type: 'Región de Asteroides',
        description:
          'El cinturón de asteroides es una densa región de escombros rocosos y metálicos ubicada entre las órbitas de Marte y Júpiter. Contiene millones de objetos remnants de la formación del Sistema Solar.',
        details: [
          { label: 'Ubicación Orbital', value: '2.1–3.3 UA', icon: '📍' },
          { label: 'Composición', value: 'Rocas, níquel y hierro', icon: '🪨' },
          { label: 'Mayor Objeto', value: 'Ceres (Planeta Enano)', icon: '🪐' },
          { label: 'Población Estimada', value: '+1 Millón de asteroides', icon: '✨' }
        ],
        dist: 275,
        ua: 2.7
      };
      asteroidBeltGroup.add(hitRing);
      scene.add(asteroidBeltGroup);

      planetMeshes.push({
        group: asteroidBeltGroup,
        mesh: hitRing,
        hitSphere: hitRing,
        speed: 0,
        spin: 0,
        clouds: null,
        moonOrbit: null,
        radius: hitThickness,
        name: 'Cinturón de Asteroides'
      });
    }

    function createGlowSprite() {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 256;
      const ctx = canvas.getContext('2d');
      const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
      grad.addColorStop(0, 'rgba(255,220,150,0.9)');
      grad.addColorStop(0.4, 'rgba(255,180,80,0.35)');
      grad.addColorStop(1, 'rgba(255,150,50,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);
      const tex = new THREE.CanvasTexture(canvas);
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
      const sprite = new THREE.Sprite(mat);
      sprite.scale.set(38, 38, 1);
      scene.add(sprite);
    }

    planets.forEach((p) => {
      const group = new THREE.Group();
      const tiltGroup = new THREE.Group();
      tiltGroup.position.x = p.dist;
      tiltGroup.rotation.z = p.tilt;

      const map = applyTextureQuality(
        textures[p.name] ||
          (p.type === 'Planeta Rocoso'
            ? createRockyTexture(p.color, p.spots, 65, p.craterStyle, p.poles)
            : createBandedTexture(p.bands, p.storm))
      );

      const mat = new THREE.MeshStandardMaterial({ map, color: 0xffffff, roughness: 0.65, metalness: 0.03 });
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(p.r, SPHERE_SEGMENTS, SPHERE_SEGMENTS), mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = {
        name: p.name,
        type: p.type,
        description: p.description,
        details: p.details,
        dist: p.dist,
        ua: p.ua,
        radius: p.r
      };
      tiltGroup.add(mesh);

      const hitGeo = new THREE.SphereGeometry(Math.max(p.r * 3, 2.4), 12, 12);
      const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
      const hitSphere = new THREE.Mesh(hitGeo, hitMat);
      hitSphere.userData = { name: p.name };
      tiltGroup.add(hitSphere);

      if (p.hasClouds) {
        const cloudMat = new THREE.MeshStandardMaterial({
          map: applyTextureQuality(createCloudTexture()),
          transparent: true,
          opacity: 0.55,
          depthWrite: false,
          roughness: 1
        });
        const clouds = new THREE.Mesh(new THREE.SphereGeometry(p.r * 1.02, SPHERE_SEGMENTS, SPHERE_SEGMENTS), cloudMat);
        tiltGroup.add(clouds);
        p.cloudsMesh = clouds;
      }

      if (p.hasMoon) {
        const moonOrbit = new THREE.Group();
        const moonMat = new THREE.MeshStandardMaterial({
          map: textures.Luna,
          roughness: 0.9
        });
        const moon = new THREE.Mesh(new THREE.SphereGeometry(p.r * 0.27, MOON_SEGMENTS, MOON_SEGMENTS), moonMat);
        moon.position.x = p.r * 2.6;
        moon.castShadow = true;

        const moonHit = new THREE.Mesh(
          new THREE.SphereGeometry(p.r * 0.45, 16, 16),
          new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
        );
        moon.userData = {
          name: 'Luna',
          type: 'Satélite Natural',
          description:
            'La Luna es el único satélite natural de la Tierra y el quinto más grande del Sistema Solar. Su atracción gravitacional estabiliza la inclinación del eje terrestre y produce las mareas oceánicas.',
          details: [
            { label: 'Distancia a Tierra', value: '384,400 km', icon: '🌍' },
            { label: 'Diámetro', value: '3,474 km', icon: '📏' },
            { label: 'Período Orbital', value: '27.3 días', icon: '⏱️' },
            { label: 'Gravedad', value: '1.62 m/s² (16.6% Tierra)', icon: '⚓' }
          ],
          dist: p.dist + p.r * 2.6,
          ua: p.ua + 0.00257
        };
        moonHit.position.copy(moon.position);
        moonHit.userData = moon.userData;

        moonOrbit.add(moon);
        moonOrbit.add(moonHit);
        tiltGroup.add(moonOrbit);
        p.moonOrbit = moonOrbit;

        planetMeshes.push({
          group,
          mesh: moon,
          hitSphere: moonHit,
          speed: 0,
          spin: 0,
          clouds: null,
          moonOrbit: null,
          radius: p.r * 0.27,
          name: 'Luna'
        });
      }

      if (p.ring) {
        const inner = p.r * p.ring.innerFactor;
        const outer = p.r * p.ring.outerFactor;
        const ringGeo = new THREE.RingGeometry(inner, outer, 128, 4);
        const uv = ringGeo.attributes.uv;
        const posAttr = ringGeo.attributes.position;
        const v3 = new THREE.Vector3();
        for (let i = 0; i < posAttr.count; i += 1) {
          v3.fromBufferAttribute(posAttr, i);
          const d = (v3.length() - inner) / (outer - inner);
          uv.setXY(i, d, 0.5);
        }
        const ringMat = new THREE.MeshBasicMaterial({
          map: applyTextureQuality(textures.SaturnRing),
          side: THREE.DoubleSide,
          transparent: true
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2;
        tiltGroup.add(ring);
      }

      const orbitPoints = [];
      for (let a = 0; a <= 128; a += 1) {
        const ang = (a / 128) * Math.PI * 2;
        orbitPoints.push(new THREE.Vector3(Math.cos(ang) * p.dist, 0, Math.sin(ang) * p.dist));
      }
      const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbitPoints);
      const orbitMat = new THREE.LineBasicMaterial({
        color: p.name === 'Mercurio' ? 0x99cceee : 0x445577,
        transparent: true,
        opacity: p.name === 'Mercurio' ? 0.65 : 0.3
      });
      const orbitLine = new THREE.LineLoop(orbitGeo, orbitMat);
      scene.add(orbitLine);
      orbitLines.push(orbitLine);

      group.add(tiltGroup);
      scene.add(group);
      planetMeshes.push({
        group,
        mesh,
        hitSphere,
        speed: p.speed,
        spin: p.spin,
        clouds: p.cloudsMesh,
        moonOrbit: p.moonOrbit,
        radius: p.r,
        name: p.name
      });
    });

    createAsteroidBelt();

    sunGroup = new THREE.Group();
    const sunMesh = new THREE.Mesh(
      new THREE.SphereGeometry(7.2 * PLANET_SCALE, SUN_SEGMENTS, SUN_SEGMENTS),
      new THREE.MeshBasicMaterial({ map: textures.Sol })
    );
    const sunHit = new THREE.Mesh(
      new THREE.SphereGeometry(9.5 * PLANET_SCALE, 24, 24),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    );
    sunHit.userData = {
      name: 'Sol',
      type: 'Estrella Central',
      description:
        'El Sol es la estrella en el centro de nuestro Sistema Solar, una inmensa esfera incandescente de plasma que concentra el 99.86% de la masa total. Su inmensa atracción gravitacional mantiene unidos a todos los planetas.',
      details: [
        { label: 'Tipo de Estrella', value: 'Enana Amarilla (G2V)', icon: '🌟' },
        { label: 'Diámetro', value: '1,392,700 km', icon: '📏' },
        { label: 'Masa', value: '333,000 veces la Tierra', icon: '⚖️' },
        { label: 'Temp. Núcleo', value: '15,000,000 °C', icon: '🔥' },
        { label: 'Edad', value: '4.600 millones de años', icon: '⏳' },
        { label: 'Composición', value: '73% H₂, 25% He', icon: '🧪' }
      ],
      dist: 0,
      ua: 0
    };
    sunMesh.userData = sunHit.userData;
    sunGroup.add(sunMesh);
    sunGroup.add(sunHit);
    scene.add(sunGroup);

    planetMeshes.push({
      group: sunGroup,
      mesh: sunMesh,
      hitSphere: sunHit,
      speed: 0,
      spin: 0,
      clouds: null,
      moonOrbit: null,
      radius: 7.2 * PLANET_SCALE,
      name: 'Sol'
    });

    createGlowSprite();

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    function onPointerDown(event) {
      pointerDown = { x: event.clientX, y: event.clientY, t: performance.now() };
    }

    function onPointerUp(event) {
      if (!pointerDown) return;
      const dx = event.clientX - pointerDown.x;
      const dy = event.clientY - pointerDown.y;
      const moved = Math.sqrt(dx * dx + dy * dy);
      const elapsed = performance.now() - pointerDown.t;
      pointerDown = null;
      if (moved > 12 || elapsed > 600) return;
      if (focusedPlanet || camAnim) return;

      mouse.x = (event.clientX / container.clientWidth) * 2 - 1;
      mouse.y = -(event.clientY / container.clientHeight) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);

      // Solo raycast objetos de planetas cuyas estructuras estén actualmente visibles
      const visibleHitSpheres = planetMeshes.filter((p) => p.group.visible).map((p) => p.hitSphere);
      const hits = raycaster.intersectObjects(visibleHitSpheres);
      if (hits.length === 0) return;

      const data = hits[0].object.userData;
      const planetObj = planetMeshes.find((p) => p.name === data.name);
      if (!planetObj) return;
      const meta = planetObj.mesh.userData || data;
      setInfoPanel(meta);
      focusOnPlanet(planetObj);
    }

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        returnToSystem();
      }
    }

    function animate() {
      requestAnimationFrame(animate);
      const dt = clock.getDelta();

      if (!simPaused) {
        planetMeshes.forEach((p) => {
          p.group.rotation.y += p.speed;
        });
      }

      planetMeshes.forEach((p) => {
        p.mesh.rotation.y += p.spin;
        if (p.clouds) p.clouds.rotation.y += p.spin * 0.6;
        if (p.moonOrbit) p.moonOrbit.rotation.y += 0.018;
      });
      sunMesh.rotation.y += 0.0008;

      if (camAnim) {
        camAnim.t += dt * 1000;
        const progress = Math.min(camAnim.t / camAnim.duration, 1);
        const eased = easeInOutQuad(progress);
        camera.position.lerpVectors(camAnim.fromPos, camAnim.toPos, eased);
        controls.target.lerpVectors(camAnim.fromTarget, camAnim.toTarget, eased);
        if (progress >= 1) {
          const done = camAnim.onDone;
          camAnim = null;
          if (done) done();
        }
      }

      // Mantener la luz enfocado siguiendo a la cámara en el planeta objetivo
      if (focusedPlanet && focusLight.visible) {
        focusLight.position.copy(camera.position);
      }

      controls.update();
      renderer.render(scene, camera);
    }
    animate();

    function onResize() {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    }

    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointerup', onPointerUp);
    backRef.current?.addEventListener('click', returnToSystem);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointerup', onPointerUp);
      backRef.current?.removeEventListener('click', returnToSystem);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      scene.traverse((child) => {
        if (child.geometry) child.geometry.dispose();
        if (child.material) {
          if (Array.isArray(child.material)) {
            child.material.forEach((material) => material.dispose());
          } else {
            child.material.dispose();
          }
        }
        if (child.material?.map) child.material.map.dispose();
        if (child.material?.alphaMap) child.material.alphaMap?.dispose();
        if (child.material?.emissiveMap) child.material.emissiveMap?.dispose();
      });
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div style={styles.pageContainer}>
      <div style={styles.uiContainer}>
        <h1 style={styles.title}>Sistema Solar Interactive 3D</h1>
        <p style={styles.subtitle}>Selecciona un planeta para aislarlo y explorar su información · Arrastra para orbitar</p>
      </div>
      <div ref={mountRef} style={styles.canvasContainer} />
      <div ref={infoRef} style={styles.infoPanel} className="info-panel" />
      <button ref={backRef} type="button" style={styles.backButton} className="back-button">
        ← Volver al sistema completo
      </button>
      <div style={styles.hint}>Rueda del mouse: zoom</div>

      <style>{`
        .info-panel {
          position: absolute;
          bottom: 28px;
          left: 28px;
          width: 380px;
          max-width: calc(100vw - 56px);
          background: rgba(10, 14, 26, 0.86);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-left: 4px solid var(--accent, #6fa8ff);
          border-radius: 16px;
          padding: 20px 22px;
          backdrop-filter: blur(20px) saturate(180%);
          -webkit-backdrop-filter: blur(20px) saturate(180%);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.7), 0 0 30px rgba(0, 0, 0, 0.5);
          transform: translateY(30px) scale(0.95);
          opacity: 0;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease;
          pointer-events: auto;
          z-index: 100;
          overflow: hidden;
          font-family: system-ui, -apple-system, sans-serif;
        }

        .info-panel.visible {
          transform: translateY(0) scale(1);
          opacity: 1;
        }

        .pro-card-glow {
          position: absolute;
          top: -50px;
          right: -50px;
          width: 150px;
          height: 150px;
          background: radial-gradient(circle, var(--accent, #6fa8ff) 0%, transparent 70%);
          opacity: 0.2;
          pointer-events: none;
          filter: blur(20px);
        }

        .pro-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 12px;
        }

        .pro-type-badge {
          display: inline-block;
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: var(--accent, #6fa8ff);
          background: rgba(255, 255, 255, 0.06);
          padding: 3px 8px;
          border-radius: 6px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          margin-bottom: 4px;
        }

        .pro-planet-name {
          margin: 0;
          font-size: 1.75rem;
          font-weight: 800;
          letter-spacing: 0.5px;
          color: #ffffff;
          text-shadow: 0 2px 10px rgba(0,0,0,0.5);
        }

        .pro-close-btn {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #a0aec0;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          font-size: 1.2rem;
          line-height: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .pro-close-btn:hover {
          background: rgba(255, 255, 255, 0.2);
          color: #ffffff;
          transform: scale(1.1);
        }

        .pro-description {
          margin: 0 0 16px 0;
          font-size: 0.86rem;
          line-height: 1.55;
          color: #cbd5e1;
          font-weight: 300;
        }

        .pro-details-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
          margin-bottom: 14px;
        }

        .pro-detail-card {
          background: rgba(255, 255, 255, 0.035);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 10px;
          padding: 8px 10px;
          transition: background 0.2s ease;
        }

        .pro-detail-card:hover {
          background: rgba(255, 255, 255, 0.07);
        }

        .pro-detail-header {
          display: flex;
          align-items: center;
          gap: 5px;
          margin-bottom: 2px;
        }

        .pro-detail-icon {
          font-size: 0.8rem;
        }

        .pro-detail-label {
          font-size: 0.68rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: #94a3b8;
          font-weight: 600;
        }

        .pro-detail-value {
          font-size: 0.82rem;
          font-weight: 600;
          color: #f1f5f9;
        }

        .pro-card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 10px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }

        .pro-esc-hint {
          font-size: 0.72rem;
          color: #64748b;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .pro-esc-hint kbd {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 4px;
          padding: 1px 5px;
          font-family: inherit;
          font-size: 0.68rem;
          color: #e2e8f0;
        }

        .back-button.visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
          pointer-events: auto !important;
        }
      `}</style>
    </div>
  );
}

const styles = {
  pageContainer: {
    position: 'relative',
    width: '100vw',
    height: '100vh',
    overflow: 'hidden',
    background: '#000',
    color: '#fff'
  },
  canvasContainer: {
    width: '100%',
    height: '100%',
    display: 'block'
  },
  uiContainer: {
    position: 'absolute',
    top: 20,
    left: 20,
    pointerEvents: 'none',
    textShadow: '0 2px 8px rgba(0,0,0,0.8)',
    zIndex: 10
  },
  title: {
    margin: 0,
    fontSize: 22,
    fontWeight: 600,
    letterSpacing: '1px'
  },
  subtitle: {
    margin: 0,
    fontSize: 13,
    opacity: 0.7
  },
  infoPanel: {},
  backButton: {
    position: 'absolute',
    top: 20,
    right: 24,
    background: 'rgba(15, 20, 32, 0.85)',
    border: '1px solid rgba(140, 180, 255, 0.35)',
    color: '#dce8ff',
    padding: '10px 20px',
    borderRadius: 999,
    fontSize: 13,
    fontWeight: 500,
    letterSpacing: '0.4px',
    cursor: 'pointer',
    backdropFilter: 'blur(10px)',
    opacity: 0,
    transform: 'translateY(-10px)',
    pointerEvents: 'none',
    transition: 'opacity 0.3s ease, transform 0.3s ease, background 0.2s ease, border-color 0.2s ease',
    zIndex: 100,
    boxShadow: '0 4px 20px rgba(0,0,0,0.4)'
  },
  hint: {
    position: 'absolute',
    bottom: 20,
    right: 24,
    fontSize: 12,
    opacity: 0.45,
    letterSpacing: '0.5px',
    pointerEvents: 'none'
  }
};