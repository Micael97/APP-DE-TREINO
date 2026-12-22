// Visor Anatômico Muscular 3D Realista (Three.js + GLB BodyParts3D/Kinetic Atlas via CDN)
// Carrega o modelo 3D anatômico com 467 músculos nomeados, destaca agonistas/sinergistas/antagonistas
// e foca automaticamente a câmera na região muscular do exercício selecionado.

const THREE_URL = "https://esm.sh/three@0.169.0";
const ORBIT_URL = "https://esm.sh/three@0.169.0/examples/jsm/controls/OrbitControls.js";
const GLTF_URL = "https://esm.sh/three@0.169.0/examples/jsm/loaders/GLTFLoader.js";
const DRACO_URL = "https://esm.sh/three@0.169.0/examples/jsm/loaders/DRACOLoader.js";

const MODEL_GLB_URL = "https://cdn.jsdelivr.net/gh/abhitsian/kinetic-atlas@main/data/anatomy.glb";
const MUSCLE_MAP_URL = "https://cdn.jsdelivr.net/gh/abhitsian/kinetic-atlas@main/data/muscle_group_map.json";
const DRACO_DECODER_PATH = "https://www.gstatic.com/draco/versioned/decoders/1.5.7/";

// Mapeia os 15 IDs musculares do app para as chaves do muscle_group_map.json (Free Exercise DB)
const APP_TO_ATLAS_GROUPS = {
  chest: ["chest"],
  shoulders: ["shoulders"],
  shoulders_post: ["shoulders"],
  biceps: ["biceps"],
  triceps: ["triceps"],
  forearms: ["forearms"],
  core: ["abdominals", "lower back"],
  lats: ["lats"],
  upperback: ["middle back", "lats"],
  traps: ["traps", "neck"],
  glutes: ["glutes", "abductors"],
  quads: ["quadriceps"],
  hamstrings: ["hamstrings"],
  adductors: ["adductors"],
  calves: ["calves"]
};

// Fallback anatômico por nome de malha (Latim/Inglês) para garantir cobertura total
const MUSCLE_NAME_PATTERNS = {
  chest: /pectoralis|pectoral/i,
  shoulders: /deltoid|supraspinatus/i,
  shoulders_post: /deltoid.*post|infraspinatus|teres_minor|teres minor/i,
  biceps: /biceps_brachii|biceps brachii|brachialis|coracobrachialis/i,
  triceps: /triceps_brachii|triceps brachii|anconeus/i,
  forearms: /brachioradialis|flexor_carpi|extensor_carpi|pronator|supinator|flexor_digitorum|extensor_digitorum|palmaris/i,
  core: /rectus_abdominis|rectus abdominis|obliquus|oblique|transversus_abdominis|pyramidalis|quadratus_lumborum|erector_spinae|iliopsoas|psoas/i,
  lats: /latissimus/i,
  upperback: /rhomboid|teres_major|teres major|infraspinatus|serratus_posterior/i,
  traps: /trapezius|levator_scapulae|splenius|sternocleidomastoid/i,
  glutes: /gluteus|tensor_fasciae|piriformis/i,
  quads: /rectus_femoris|rectus femoris|vastus_|vastus |quadriceps|sartorius/i,
  hamstrings: /biceps_femoris|biceps femoris|semitendinosus|semimembranosus/i,
  adductors: /adductor_|adductor |gracilis|pectineus/i,
  calves: /gastrocnemius|soleus|tibialis|fibularis|peroneus|plantaris/i
};

// Presets de câmera (foco automático na região do músculo principal)
// Coordenadas normalizadas: corpo tem altura 2.0 (de y = -1.0 pés até y = +1.0 topo da cabeça)
const FOCUS_PRESETS = {
  chest:          { pos: [0.35, 0.38, 1.95], target: [0, 0.34, 0] },
  shoulders:      { pos: [0.55, 0.50, 1.95], target: [0, 0.44, 0] },
  shoulders_post: { pos: [-0.45, 0.48, -1.95], target: [0, 0.44, 0] },
  biceps:         { pos: [0.75, 0.34, 1.85], target: [0, 0.28, 0] },
  triceps:        { pos: [-0.70, 0.36, -1.85], target: [0, 0.30, 0] },
  forearms:       { pos: [0.85, 0.12, 1.85], target: [0, 0.08, 0] },
  core:           { pos: [0.30, 0.12, 1.98], target: [0, 0.12, 0] },
  lats:           { pos: [0.40, 0.34, -2.05], target: [0, 0.30, 0] },
  upperback:      { pos: [0.30, 0.46, -1.95], target: [0, 0.42, 0] },
  traps:          { pos: [0.28, 0.58, -1.85], target: [0, 0.52, 0] },
  glutes:         { pos: [0.45, -0.06, -2.00], target: [0, -0.06, 0] },
  quads:          { pos: [0.35, -0.34, 2.05], target: [0, -0.34, 0] },
  hamstrings:     { pos: [0.35, -0.36, -2.05], target: [0, -0.36, 0] },
  adductors:      { pos: [0.22, -0.28, 2.00], target: [0, -0.28, 0] },
  calves:         { pos: [0.35, -0.68, -1.90], target: [0, -0.68, 0] },
  full_front:     { pos: [0.20, 0.04, 3.25], target: [0, 0.0, 0] },
  full_back:      { pos: [0.20, 0.04, -3.25], target: [0, 0.0, 0] }
};

let threeLibPromise = null;
let cachedGltfScene = null;
let cachedMuscleMap = null;
let activeViewer = null;

async function loadThreeLibs() {
  if (!threeLibPromise) {
    threeLibPromise = Promise.all([
      import(THREE_URL),
      import(ORBIT_URL),
      import(GLTF_URL),
      import(DRACO_URL)
    ]).then(([THREE, orbitMod, gltfMod, dracoMod]) => ({
      THREE,
      OrbitControls: orbitMod.OrbitControls,
      GLTFLoader: gltfMod.GLTFLoader,
      DRACOLoader: dracoMod.DRACOLoader
    })).catch(err => {
      threeLibPromise = null;
      throw err;
    });
  }
  return threeLibPromise;
}

async function loadAtlasAssets(libs) {
  const { THREE, GLTFLoader, DRACOLoader } = libs;

  if (!cachedMuscleMap) {
    try {
      const res = await fetch(MUSCLE_MAP_URL);
      if (res.ok) cachedMuscleMap = await res.json();
    } catch (e) {
      cachedMuscleMap = {};
    }
  }

  if (!cachedGltfScene) {
    const loader = new GLTFLoader();
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath(DRACO_DECODER_PATH);
    loader.setDRACOLoader(dracoLoader);

    const gltf = await new Promise((resolve, reject) => {
      loader.load(MODEL_GLB_URL, resolve, undefined, reject);
    });
    dracoLoader.dispose();

    const rawRoot = gltf.scene;
    const pivot = new THREE.Group();
    pivot.add(rawRoot);

    // 1) Corrige modelos Z-up (BodyParts3D / Kinetic Atlas) para ficarem em pé no eixo Y-up
    const rawBox = new THREE.Box3().setFromObject(rawRoot);
    const rawSize = new THREE.Vector3();
    rawBox.getSize(rawSize);
    if (rawSize.z > rawSize.y && rawSize.z >= rawSize.x) {
      rawRoot.rotation.x = -Math.PI / 2;
    } else if (rawSize.x > rawSize.y && rawSize.x > rawSize.z) {
      rawRoot.rotation.z = Math.PI / 2;
    }
    pivot.updateMatrixWorld(true);

    // 2) Garante cabeça para cima (+Y) e peito voltado para frente (+Z) usando marcos anatômicos
    let upperSumY = 0, upperCnt = 0, lowerSumY = 0, lowerCnt = 0;
    let frontSumZ = 0, frontCnt = 0, backSumZ = 0, backCnt = 0;
    const tmpBox = new THREE.Box3();
    const tmpC = new THREE.Vector3();
    rawRoot.traverse(obj => {
      if (!obj.isMesh) return;
      const nm = String(obj.name || "").toLowerCase();
      const isUpper = /pectoral|deltoid|trapezius|sternocleidomastoid/.test(nm);
      const isLower = /gastrocnemius|soleus|tibialis/.test(nm);
      const isFront = /pectoral|rectus_abdominis|rectus abdominis/.test(nm);
      const isBack = /latissimus|gluteus|trapezius/.test(nm);
      if (isUpper || isLower || isFront || isBack) {
        tmpBox.setFromObject(obj);
        tmpBox.getCenter(tmpC);
        if (isUpper) { upperSumY += tmpC.y; upperCnt++; }
        if (isLower) { lowerSumY += tmpC.y; lowerCnt++; }
        if (isFront) { frontSumZ += tmpC.z; frontCnt++; }
        if (isBack) { backSumZ += tmpC.z; backCnt++; }
      }
    });
    if (upperCnt && lowerCnt && (upperSumY / upperCnt) < (lowerSumY / lowerCnt)) {
      rawRoot.rotation.x += Math.PI;
      pivot.updateMatrixWorld(true);
    }
    if (frontCnt && backCnt && (frontSumZ / frontCnt) < (backSumZ / backCnt)) {
      rawRoot.rotation.y += Math.PI;
      pivot.updateMatrixWorld(true);
    }

    // 3) Normaliza escala pela MAIOR dimensão real (altura = 2.0) e centraliza em (0, 0, 0)
    const finalBox = new THREE.Box3().setFromObject(pivot);
    const finalSize = new THREE.Vector3();
    const finalCenter = new THREE.Vector3();
    finalBox.getSize(finalSize);
    finalBox.getCenter(finalCenter);
    const maxDim = Math.max(finalSize.x, finalSize.y, finalSize.z, 0.001);
    const scale = 2.0 / maxDim;

    const wrapper = new THREE.Group();
    wrapper.add(pivot);
    pivot.scale.setScalar(scale);
    pivot.position.set(-finalCenter.x * scale, -finalCenter.y * scale, -finalCenter.z * scale);

    cachedGltfScene = wrapper;
  }

  return { sceneTemplate: cachedGltfScene, muscleMap: cachedMuscleMap || {} };
}

function buildReverseMeshMap(muscleMap) {
  // Mapeia nome_da_malha -> Set(atlasGroupName)
  const rev = new Map();
  if (!muscleMap || typeof muscleMap !== "object") return rev;
  Object.entries(muscleMap).forEach(([key, val]) => {
    if (Array.isArray(val)) {
      // Formato: { "chest": ["Pectoralis_major_L", ...] }
      val.forEach(meshName => {
        const norm = String(meshName).toLowerCase();
        if (!rev.has(norm)) rev.set(norm, new Set());
        rev.get(norm).add(key.toLowerCase());
      });
    } else if (typeof val === "string") {
      // Formato: { "Pectoralis_major_L": "chest" }
      const norm = String(key).toLowerCase();
      if (!rev.has(norm)) rev.set(norm, new Set());
      rev.get(norm).add(val.toLowerCase());
    }
  });
  return rev;
}

function classifyMeshRole(meshName, revMap, agSet, sySet, anSet) {
  const norm = String(meshName || "").toLowerCase();
  const atlasGroups = revMap.get(norm) || new Set();

  const matchesAppGroup = (appGroupId) => {
    const mapped = APP_TO_ATLAS_GROUPS[appGroupId] || [appGroupId];
    for (const g of mapped) {
      if (atlasGroups.has(g)) return true;
    }
    const rx = MUSCLE_NAME_PATTERNS[appGroupId];
    if (rx && rx.test(norm)) return true;
    return false;
  };

  for (const id of agSet) { if (matchesAppGroup(id)) return "agonist"; }
  for (const id of sySet) { if (matchesAppGroup(id)) return "synergist"; }
  for (const id of anSet) { if (matchesAppGroup(id)) return "antagonist"; }
  return "neutral";
}

function getCameraPresetForProfile(profile) {
  const ag = (profile && profile.agonists) || [];
  if (ag.length === 0) return FOCUS_PRESETS.full_front;
  if (ag.length >= 4) {
    const backCount = ag.filter(m => ["lats", "upperback", "traps", "glutes", "hamstrings", "calves", "shoulders_post"].includes(m)).length;
    return backCount > ag.length / 2 ? FOCUS_PRESETS.full_back : FOCUS_PRESETS.full_front;
  }
  return FOCUS_PRESETS[ag[0]] || FOCUS_PRESETS.full_front;
}

function buildFallbackProceduralBody(THREE, agSet, sySet, anSet) {
  const group = new THREE.Group();
  const parts = [
    { id: "head", geo: new THREE.SphereGeometry(0.13, 20, 16), pos: [0, 0.84, 0], scale: [0.92, 1.08, 0.96], role: "neutral" },
    { id: "neck", geo: new THREE.CylinderGeometry(0.055, 0.065, 0.11, 16), pos: [0, 0.69, 0], role: "neutral" },
    { id: "torso", geo: new THREE.CylinderGeometry(0.19, 0.145, 0.56, 20), pos: [0, 0.34, 0], scale: [1.15, 1, 0.68], role: "neutral" },
    { id: "chest", geo: new THREE.SphereGeometry(0.11, 18, 14), pos: [-0.095, 0.47, 0.085], scale: [1.1, 0.82, 0.55] },
    { id: "chest", geo: new THREE.SphereGeometry(0.11, 18, 14), pos: [0.095, 0.47, 0.085], scale: [1.1, 0.82, 0.55] },
    { id: "core", geo: new THREE.CapsuleGeometry(0.085, 0.20, 10, 16), pos: [0, 0.22, 0.075], scale: [1.15, 1, 0.55] },
    { id: "traps", geo: new THREE.ConeGeometry(0.15, 0.18, 16), pos: [0, 0.61, -0.05], scale: [1.3, 1, 0.65] },
    { id: "lats", geo: new THREE.SphereGeometry(0.12, 16, 14), pos: [-0.14, 0.36, -0.08], scale: [0.85, 1.45, 0.55] },
    { id: "lats", geo: new THREE.SphereGeometry(0.12, 16, 14), pos: [0.14, 0.36, -0.08], scale: [0.85, 1.45, 0.55] },
    { id: "upperback", geo: new THREE.SphereGeometry(0.10, 16, 14), pos: [0, 0.47, -0.10], scale: [1.35, 1.0, 0.5] },
    { id: "shoulders", geo: new THREE.SphereGeometry(0.085, 16, 14), pos: [-0.26, 0.53, 0.01], scale: [1.0, 1.12, 0.95] },
    { id: "shoulders", geo: new THREE.SphereGeometry(0.085, 16, 14), pos: [0.26, 0.53, 0.01], scale: [1.0, 1.12, 0.95] },
    { id: "shoulders_post", geo: new THREE.SphereGeometry(0.07, 14, 12), pos: [-0.25, 0.53, -0.05], scale: [0.9, 1.0, 0.7] },
    { id: "shoulders_post", geo: new THREE.SphereGeometry(0.07, 14, 12), pos: [0.25, 0.53, -0.05], scale: [0.9, 1.0, 0.7] },
    { id: "biceps", geo: new THREE.CapsuleGeometry(0.052, 0.16, 8, 14), pos: [-0.29, 0.34, 0.025], rot: [0, 0, -0.1] },
    { id: "biceps", geo: new THREE.CapsuleGeometry(0.052, 0.16, 8, 14), pos: [0.29, 0.34, 0.025], rot: [0, 0, 0.1] },
    { id: "triceps", geo: new THREE.CapsuleGeometry(0.052, 0.16, 8, 14), pos: [-0.29, 0.34, -0.035], rot: [0, 0, -0.1] },
    { id: "triceps", geo: new THREE.CapsuleGeometry(0.052, 0.16, 8, 14), pos: [0.29, 0.34, -0.035], rot: [0, 0, 0.1] },
    { id: "forearms", geo: new THREE.CapsuleGeometry(0.042, 0.19, 8, 14), pos: [-0.33, 0.09, 0.01], rot: [0, 0, -0.12] },
    { id: "forearms", geo: new THREE.CapsuleGeometry(0.042, 0.19, 8, 14), pos: [0.33, 0.09, 0.01], rot: [0, 0, 0.12] },
    { id: "glutes", geo: new THREE.SphereGeometry(0.115, 18, 14), pos: [-0.095, -0.02, -0.08], scale: [1.0, 1.05, 0.85] },
    { id: "glutes", geo: new THREE.SphereGeometry(0.115, 18, 14), pos: [0.095, -0.02, -0.08], scale: [1.0, 1.05, 0.85] },
    { id: "quads", geo: new THREE.CapsuleGeometry(0.078, 0.28, 10, 16), pos: [-0.115, -0.30, 0.03], rot: [0, 0, 0.04] },
    { id: "quads", geo: new THREE.CapsuleGeometry(0.078, 0.28, 10, 16), pos: [0.115, -0.30, 0.03], rot: [0, 0, -0.04] },
    { id: "hamstrings", geo: new THREE.CapsuleGeometry(0.072, 0.26, 10, 16), pos: [-0.115, -0.31, -0.045], rot: [0, 0, 0.04] },
    { id: "hamstrings", geo: new THREE.CapsuleGeometry(0.072, 0.26, 10, 16), pos: [0.115, -0.31, -0.045], rot: [0, 0, -0.04] },
    { id: "adductors", geo: new THREE.CapsuleGeometry(0.055, 0.22, 8, 14), pos: [-0.055, -0.24, 0.0], rot: [0, 0, -0.12] },
    { id: "adductors", geo: new THREE.CapsuleGeometry(0.055, 0.22, 8, 14), pos: [0.055, -0.24, 0.0], rot: [0, 0, 0.12] },
    { id: "calves", geo: new THREE.CapsuleGeometry(0.056, 0.25, 10, 14), pos: [-0.12, -0.71, -0.02] },
    { id: "calves", geo: new THREE.CapsuleGeometry(0.056, 0.25, 10, 14), pos: [0.12, -0.71, -0.02] }
  ];

  const animatedMeshes = [];
  parts.forEach(p => {
    const role = p.role || (agSet.has(p.id) ? "agonist" : (sySet.has(p.id) ? "synergist" : (anSet.has(p.id) ? "antagonist" : "neutral")));
    const mat = createRoleMaterial(THREE, role);
    const mesh = new THREE.Mesh(p.geo, mat);
    mesh.position.set(...p.pos);
    if (p.scale) mesh.scale.set(...p.scale);
    if (p.rot) mesh.rotation.set(...p.rot);
    mesh.userData.muscleRole = role;
    group.add(mesh);
    if (role !== "neutral") animatedMeshes.push(mesh);
  });
  return { root: group, animatedMeshes };
}

let studioLightTheme = true; // true = Estúdio Claro (estilo Fitness Online), false = Estúdio Escuro

function createRoleMaterial(THREE, role) {
  if (role === "agonist") {
    return new THREE.MeshPhysicalMaterial({
      color: 0xe11d48,
      emissive: 0xb91c1c,
      emissiveIntensity: 0.48,
      roughness: 0.32,
      metalness: 0.04,
      clearcoat: 0.32,
      clearcoatRoughness: 0.28
    });
  }
  if (role === "synergist") {
    return new THREE.MeshPhysicalMaterial({
      color: 0xf97316,
      emissive: 0xc2410c,
      emissiveIntensity: 0.26,
      roughness: 0.38,
      metalness: 0.04,
      clearcoat: 0.18
    });
  }
  if (role === "antagonist") {
    return new THREE.MeshPhysicalMaterial({
      color: 0x2563eb,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.18,
      roughness: 0.44,
      metalness: 0.04
    });
  }
  // Corpo anatômico estilo estúdio clínico (cinza-prata / porcelana nítida com alto contraste para o músculo vermelho)
  return new THREE.MeshPhysicalMaterial({
    color: studioLightTheme ? 0xc4ccd6 : 0x7b8798,
    emissive: studioLightTheme ? 0x1e293b : 0x0f172a,
    emissiveIntensity: studioLightTheme ? 0.03 : 0.08,
    roughness: 0.48,
    metalness: 0.05,
    clearcoat: 0.12,
    clearcoatRoughness: 0.55
  });
}

export function unmountMuscle3D() {
  if (!activeViewer) return;
  activeViewer.disposed = true;
  if (activeViewer.rafId) cancelAnimationFrame(activeViewer.rafId);
  if (activeViewer.resizeObserver) activeViewer.resizeObserver.disconnect();
  if (activeViewer.controls) activeViewer.controls.dispose();
  if (Array.isArray(activeViewer.disposables)) {
    activeViewer.disposables.forEach(res => {
      try { if (res && typeof res.dispose === "function") res.dispose(); } catch (_) {}
    });
  }
  if (activeViewer.renderer) {
    activeViewer.renderer.dispose();
    if (activeViewer.renderer.domElement && activeViewer.renderer.domElement.parentNode) {
      activeViewer.renderer.domElement.parentNode.removeChild(activeViewer.renderer.domElement);
    }
  }
  activeViewer = null;
}

export function setMuscle3DView(viewMode) {
  if (!activeViewer) return;
  if (viewMode === "theme") {
    studioLightTheme = !studioLightTheme;
    if (activeViewer.applyStudioTheme) activeViewer.applyStudioTheme();
    const tBtn = document.getElementById("m3dThemeBtn");
    if (tBtn) tBtn.textContent = studioLightTheme ? "🌙 Fundo Escuro" : "☀️ Fundo Estúdio";
    return;
  }
  if (viewMode === "rotate") {
    activeViewer.autoRotate = !activeViewer.autoRotate;
    activeViewer.controls.autoRotate = activeViewer.autoRotate;
    const btn = document.getElementById("m3dRotateBtn");
    if (btn) btn.textContent = activeViewer.autoRotate ? "⏸ Parar Giro" : "▶ Girar 360°";
    return;
  }
  let preset = activeViewer.focusPreset;
  if (viewMode === "front") preset = FOCUS_PRESETS.full_front;
  else if (viewMode === "back") preset = FOCUS_PRESETS.full_back;
  activeViewer.lerpTargetPos = preset.pos.slice();
  activeViewer.lerpTargetLook = preset.target.slice();
  activeViewer.lerpFrames = 28;
}

export async function mountMuscle3D(containerId, profile) {
  unmountMuscle3D();
  const container = document.getElementById(containerId);
  if (!container) return;

  const statusEl = document.getElementById("m3dStatusBadge");
  if (statusEl) statusEl.textContent = "⏳ Carregando anatomia 3D realista...";

  const viewer = {
    disposed: false,
    rafId: null,
    renderer: null,
    controls: null,
    resizeObserver: null,
    disposables: [],
    autoRotate: false,
    focusPreset: getCameraPresetForProfile(profile),
    lerpTargetPos: null,
    lerpTargetLook: null,
    lerpFrames: 0
  };
  activeViewer = viewer;

  try {
    const libs = await loadThreeLibs();
    if (viewer.disposed) return;
    const { THREE, OrbitControls } = libs;

    const w = Math.max(container.clientWidth || 300, 260);
    const h = Math.max(container.clientHeight || 310, 280);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(studioLightTheme ? 0xeef2f7 : 0x0b1220);

    const camera = new THREE.PerspectiveCamera(36, w / h, 0.05, 50);
    const preset = viewer.focusPreset;
    camera.position.set(...preset.pos);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = studioLightTheme ? 1.08 : 1.18;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);
    viewer.renderer = renderer;

    // Iluminação clínica de estúdio 3 pontos (destaca volume e fibras musculares no estilo Fitness Online)
    const hemiLight = new THREE.HemisphereLight(0xffffff, studioLightTheme ? 0xcbd5e1 : 0x0f172a, studioLightTheme ? 1.15 : 0.95);
    scene.add(hemiLight);
    const keyLight = new THREE.DirectionalLight(0xffffff, studioLightTheme ? 1.45 : 1.55);
    keyLight.position.set(2.4, 3.6, 3.2);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xe2e8f0, studioLightTheme ? 0.95 : 0.85);
    fillLight.position.set(-2.6, 1.8, -2.4);
    scene.add(fillLight);
    const rimLight = new THREE.DirectionalLight(0xfecdd3, 0.50);
    rimLight.position.set(0, 2.2, -3.6);
    scene.add(rimLight);

    // Base circular sutil de estúdio sob os pés
    const floorMat = new THREE.MeshBasicMaterial({
      color: studioLightTheme ? 0xd8e0ea : 0x1e293b,
      transparent: true,
      opacity: studioLightTheme ? 0.75 : 0.55
    });
    const floorGeo = new THREE.CircleGeometry(0.62, 48);
    viewer.disposables.push(floorMat, floorGeo);
    const floorDisc = new THREE.Mesh(floorGeo, floorMat);
    floorDisc.rotation.x = -Math.PI / 2;
    floorDisc.position.y = -1.01;
    scene.add(floorDisc);

    let neutralMatRef = null;
    viewer.applyStudioTheme = () => {
      scene.background = new THREE.Color(studioLightTheme ? 0xeef2f7 : 0x0b1220);
      renderer.toneMappingExposure = studioLightTheme ? 1.08 : 1.18;
      hemiLight.groundColor.setHex(studioLightTheme ? 0xcbd5e1 : 0x0f172a);
      hemiLight.intensity = studioLightTheme ? 1.15 : 0.95;
      floorMat.color.setHex(studioLightTheme ? 0xd8e0ea : 0x1e293b);
      if (neutralMatRef) {
        neutralMatRef.color.setHex(studioLightTheme ? 0xc4ccd6 : 0x7b8798);
        neutralMatRef.emissive.setHex(studioLightTheme ? 0x1e293b : 0x0f172a);
        neutralMatRef.emissiveIntensity = studioLightTheme ? 0.03 : 0.08;
      }
    };

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 0.75;
    controls.maxDistance = 5.5;
    controls.target.set(...preset.target);
    controls.autoRotate = false;
    controls.autoRotateSpeed = 1.8;
    controls.update();
    viewer.controls = controls;

    const agSet = new Set((profile && profile.agonists) || []);
    const sySet = new Set((profile && profile.synergists) || []);
    const anSet = new Set((profile && profile.antagonists) || []);

    let animatedMeshes = [];
    let usedRealisticGlb = false;

    try {
      const { sceneTemplate, muscleMap } = await loadAtlasAssets(libs);
      if (viewer.disposed) return;

      const model = sceneTemplate.clone(true);
      const revMap = buildReverseMeshMap(muscleMap);

      const matAgonist = createRoleMaterial(THREE, "agonist");
      const matSynergist = createRoleMaterial(THREE, "synergist");
      const matAntagonist = createRoleMaterial(THREE, "antagonist");
      const matNeutral = createRoleMaterial(THREE, "neutral");
      viewer.disposables.push(matAgonist, matSynergist, matAntagonist, matNeutral);
      neutralMatRef = matNeutral;

      model.traverse(obj => {
        if (!obj.isMesh) return;
        const role = classifyMeshRole(obj.name, revMap, agSet, sySet, anSet);
        obj.userData.muscleRole = role;
        if (role === "agonist") {
          obj.material = matAgonist;
          animatedMeshes.push(obj);
        } else if (role === "synergist") {
          obj.material = matSynergist;
          animatedMeshes.push(obj);
        } else if (role === "antagonist") {
          obj.material = matAntagonist;
          animatedMeshes.push(obj);
        } else {
          obj.material = matNeutral;
        }
      });

      scene.add(model);
      usedRealisticGlb = true;

      // Calcula enquadramento automático centrado nos músculos principais (agonistas)
      model.updateMatrixWorld(true);
      const agBox = new THREE.Box3();
      animatedMeshes.forEach(m => {
        if (m.userData.muscleRole === "agonist") agBox.expandByObject(m);
      });
      if (!agBox.isEmpty()) {
        const agC = new THREE.Vector3();
        const agS = new THREE.Vector3();
        agBox.getCenter(agC);
        agBox.getSize(agS);
        const agList = (profile && profile.agonists) || [];
        const isBackMuscle = agList.length > 0 && ["lats", "upperback", "traps", "glutes", "hamstrings", "calves", "shoulders_post"].includes(agList[0]);
        const zSign = isBackMuscle ? -1 : 1;
        const span = Math.max(agS.x, agS.y, agS.z, 0.35);
        const dist = Math.max(1.55, Math.min(2.85, span * 2.15 + 0.95));
        viewer.focusPreset = {
          pos: [0.32 * zSign, agC.y + 0.06, dist * zSign],
          target: [0, agC.y, 0]
        };
        camera.position.set(...viewer.focusPreset.pos);
        controls.target.set(...viewer.focusPreset.target);
        controls.update();
      }
    } catch (glbErr) {
      if (viewer.disposed) return;
      const fallback = buildFallbackProceduralBody(THREE, agSet, sySet, anSet);
      fallback.root.traverse(obj => {
        if (obj.isMesh) {
          if (obj.geometry) viewer.disposables.push(obj.geometry);
          if (obj.material) viewer.disposables.push(obj.material);
        }
      });
      scene.add(fallback.root);
      animatedMeshes = fallback.animatedMeshes;
    }

    if (statusEl) {
      statusEl.textContent = usedRealisticGlb
        ? "🧬 Modelo 3D Realista • Arraste para girar 360°"
        : "🧬 Modelo 3D Offline • Arraste para girar 360°";
    }

    const ro = new ResizeObserver(() => {
      if (viewer.disposed || !container) return;
      const nw = container.clientWidth;
      const nh = container.clientHeight;
      if (nw > 40 && nh > 40) {
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      }
    });
    ro.observe(container);
    viewer.resizeObserver = ro;

    const clock = new THREE.Clock();
    const phaseEl = document.getElementById("m3dPhaseBadge");
    const lerpPosVec = new THREE.Vector3();
    const lerpLookVec = new THREE.Vector3();

    const animate = () => {
      if (viewer.disposed) return;
      viewer.rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Pulso rítmico de contração muscular (Concêntrica -> Excêntrica)
      const wave = 0.5 + 0.5 * Math.sin(t * 2.8);
      const pulse = 0.28 + 0.52 * wave;
      for (let i = 0; i < animatedMeshes.length; i++) {
        const m = animatedMeshes[i];
        if (m.userData.muscleRole === "agonist" && m.material) {
          m.material.emissiveIntensity = pulse;
        }
      }
      if (phaseEl) {
        const contracting = Math.cos(t * 2.8) >= 0;
        const txt = contracting ? "🔴 Contração (Concêntrica)" : "🔵 Retorno Controlado (Excêntrica)";
        if (phaseEl.textContent !== txt) phaseEl.textContent = txt;
      }

      // Transição suave de câmera ao clicar em Frente / Costas / Focar Músculo
      if (viewer.lerpFrames > 0 && viewer.lerpTargetPos && viewer.lerpTargetLook) {
        lerpPosVec.set(viewer.lerpTargetPos[0], viewer.lerpTargetPos[1], viewer.lerpTargetPos[2]);
        lerpLookVec.set(viewer.lerpTargetLook[0], viewer.lerpTargetLook[1], viewer.lerpTargetLook[2]);
        camera.position.lerp(lerpPosVec, 0.14);
        controls.target.lerp(lerpLookVec, 0.14);
        viewer.lerpFrames--;
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();
  } catch (err) {
    if (statusEl) statusEl.textContent = "⚠️ WebGL indisponível — use o botão 'Desenho 2D'";
  }
}