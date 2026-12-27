import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function createPageEdgeTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 512;
  const ctx = c.getContext('2d');
  for (let x = 0; x < c.width; x += 2) {
    const shade = 226 + ((x * 37) % 16) - 8;
    ctx.fillStyle = `rgb(${shade}, ${shade - 8}, ${shade - 22})`;
    ctx.fillRect(x, 0, 2, c.height);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLeatherBackTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 716;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#090c14';
  ctx.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 6000; i++) {
    const x = (i * 97) % c.width;
    const y = (i * 193) % c.height;
    const a = (i % 4) * 0.014 + 0.008;
    ctx.fillStyle = i % 2 === 0 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a * 1.6})`;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.strokeStyle = 'rgba(218, 182, 98, 0.24)';
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 6]);
  ctx.strokeRect(24, 24, c.width - 48, c.height - 48);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createVisaSpreadTexture(isLeft = false) {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 1072;
  const ctx = c.getContext('2d');

  // Crisp cotton paper
  const g = ctx.createLinearGradient(0, 0, 768, 1072);
  g.addColorStop(0, '#fcfefe');
  g.addColorStop(1, '#ecf4f6');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 768, 1072);

  // Subtle guilloche waves
  ctx.strokeStyle = 'rgba(22, 182, 184, 0.14)';
  ctx.lineWidth = 1;
  for (let y = 36; y < 1036; y += 22) {
    ctx.beginPath();
    for (let x = 24; x <= 744; x += 8) {
      const yy = y + Math.sin(x * 0.025 + y * 0.03) * 6;
      if (x === 24) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(7, 58, 131, 0.2)';
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, 712, 1016);

  const drawStamp = (x, y, r, rot, col, top, mid, bot) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.strokeStyle = col;
    ctx.fillStyle = col;
    ctx.globalAlpha = 0.88;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, r - 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 15px "Inter", sans-serif';
    ctx.fillText(top, 0, -r * 0.44);
    ctx.font = '800 30px "Manrope", sans-serif';
    ctx.fillText(mid, 0, 0);
    ctx.font = '600 13px "Inter", sans-serif';
    ctx.fillText(bot, 0, r * 0.44);
    ctx.restore();
  };

  if (isLeft) {
    ctx.fillStyle = '#073a83';
    ctx.fillRect(54, 62, 660, 74);
    ctx.fillStyle = '#16b6b8';
    ctx.fillRect(54, 130, 660, 6);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 24px "Manrope", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('KANTAWALA IMMIGRATION', 78, 102);

    drawStamp(230, 340, 102, -0.14, '#0a7e80', 'APPROVED', 'USA', 'STUDY · VISIT');
    drawStamp(520, 490, 108, 0.12, '#073a83', 'SCHENGEN', 'EUR', 'TOURIST');
    drawStamp(280, 740, 96, 0.08, '#c78300', 'CANADA', 'CAN', 'WORK · PR');

    ctx.fillStyle = '#182239';
    ctx.font = '600 20px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Vadodara Bureau · BDQ 390007', 384, 960);
  } else {
    ctx.fillStyle = '#073a83';
    ctx.font = '800 36px "Manrope", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('VISA ENDORSEMENTS', 64, 114);
    ctx.fillStyle = '#0a7e80';
    ctx.font = '600 18px "Inter", sans-serif';
    ctx.fillText('Travel Smart · Apply Confidently', 64, 150);

    drawStamp(240, 360, 104, 0.1, '#0a7e80', 'UAE · DXB', 'DUBAI', 'TOURIST VISA');
    drawStamp(530, 410, 96, -0.12, '#302c86', 'TÜRKİYE', 'IST', 'E-VISA');
    drawStamp(250, 680, 98, -0.06, '#c78300', 'CHINA · CAN', 'CANTON', 'APRIL 2027');
    drawStamp(540, 740, 100, 0.15, '#073a83', 'INDONESIA', 'BALI', 'E-VISA + CARD');

    ctx.fillStyle = 'rgba(7,58,131,0.06)';
    ctx.fillRect(54, 886, 660, 104);
    ctx.fillStyle = '#182239';
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('P<INDKANTAWALA<<HOLIDAY<SEASON<<<<<', 76, 932);
    ctx.fillText('BDQ3900079IND2704130M2705051<<<<<04', 76, 968);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function buildCrispMattePassportMaps(img) {
  const w = img.width;
  const h = img.height;

  const colC = document.createElement('canvas');
  colC.width = w;
  colC.height = h;
  const cCtx = colC.getContext('2d');
  cCtx.drawImage(img, 0, 0);
  const cImg = cCtx.getImageData(0, 0, w, h);

  const roughC = document.createElement('canvas');
  roughC.width = w;
  roughC.height = h;
  const rCtx = roughC.getContext('2d');
  const rImg = rCtx.createImageData(w, h);

  const metalC = document.createElement('canvas');
  metalC.width = w;
  metalC.height = h;
  const mCtx = metalC.getContext('2d');
  const mImg = mCtx.createImageData(w, h);

  const d = cImg.data;
  const rd = rImg.data;
  const md = mImg.data;

  for (let i = 0; i < d.length; i += 4) {
    const r = d[i];
    const g = d[i + 1];
    const b = d[i + 2];
    const warm = r - b + (g - b);
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    const isFoil =
      Math.max(0, Math.min(1, (warm - 34) / 72)) *
      Math.max(0, Math.min(1, (luma - 70) / 80));

    // Deep velvety matte black leather; luminous warm gold foil
    const lr = Math.max(6, Math.min(30, r * 0.30));
    const lg = Math.max(8, Math.min(34, g * 0.30));
    const lb = Math.max(12, Math.min(44, b * 0.35));

    const gr = Math.min(255, r * 1.18 + 24);
    const gg = Math.min(232, g * 1.08 + 14);
    const gb = Math.min(138, b * 0.78);

    d[i] = Math.round(lr * (1 - isFoil) + gr * isFoil);
    d[i + 1] = Math.round(lg * (1 - isFoil) + gg * isFoil);
    d[i + 2] = Math.round(lb * (1 - isFoil) + gb * isFoil);

    const rv = Math.round(246 * (1 - isFoil) + 54 * isFoil);
    rd[i] = rv; rd[i + 1] = rv; rd[i + 2] = rv; rd[i + 3] = 255;

    const mv = Math.round(244 * isFoil);
    md[i] = mv; md[i + 1] = mv; md[i + 2] = mv; md[i + 3] = 255;
  }

  cCtx.putImageData(cImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);
  mCtx.putImageData(mImg, 0, 0);

  const map = new THREE.CanvasTexture(colC);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const roughnessMap = new THREE.CanvasTexture(roughC);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.anisotropy = 8;

  const metalnessMap = new THREE.CanvasTexture(metalC);
  metalnessMap.colorSpace = THREE.NoColorSpace;
  metalnessMap.anisotropy = 8;

  return { map, roughnessMap, metalnessMap };
}

function createFloatingShadowTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 118);
  g.addColorStop(0, 'rgba(8, 22, 54, 0.3)');
  g.addColorStop(0.55, 'rgba(8, 22, 54, 0.1)');
  g.addColorStop(1, 'rgba(8, 22, 54, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

/* ---------- 3D MODEL 1: MATTE BLACK INDIAN PASSPORT (WITH HINGED OPENING COVER) ---------- */
function buildPassportModel() {
  const COVER_W = 2.08;
  const COVER_H = 2.9;
  const COVER_T = 0.044;
  const PAGES_T = 0.17;
  const TOTAL_T = COVER_T * 2 + PAGES_T;

  const group = new THREE.Group();
  const inner = new THREE.Group();
  inner.position.set(-COVER_W / 2, 0, 0);
  group.add(inner);

  const leatherMat = new THREE.MeshStandardMaterial({ color: 0x0a0d15, roughness: 0.96, metalness: 0.0 });
  const leftPageMat = new THREE.MeshStandardMaterial({ map: createVisaSpreadTexture(true), roughness: 0.9, metalness: 0.0 });
  const rightPageMat = new THREE.MeshStandardMaterial({ map: createVisaSpreadTexture(false), roughness: 0.9, metalness: 0.0 });

  const backGeo = new THREE.BoxGeometry(COVER_W, COVER_H, COVER_T);
  backGeo.translate(COVER_W / 2, 0, -TOTAL_T / 2 + COVER_T / 2);
  inner.add(
    new THREE.Mesh(backGeo, [
      leatherMat, leatherMat, leatherMat, leatherMat,
      rightPageMat,
      new THREE.MeshStandardMaterial({ map: createLeatherBackTexture(), roughness: 0.95, metalness: 0.0 })
    ])
  );

  const edgeMat = new THREE.MeshStandardMaterial({ map: createPageEdgeTexture(), roughness: 0.85, metalness: 0.02 });
  const pagesGeo = new THREE.BoxGeometry(COVER_W - 0.07, COVER_H - 0.07, PAGES_T);
  pagesGeo.translate((COVER_W - 0.07) / 2 + 0.015, 0, 0);
  inner.add(new THREE.Mesh(pagesGeo, [edgeMat, edgeMat, edgeMat, edgeMat, rightPageMat, leftPageMat]));

  const spineGeo = new THREE.CylinderGeometry(TOTAL_T / 2, TOTAL_T / 2, COVER_H, 24, 1, false, Math.PI, Math.PI);
  const spine = new THREE.Mesh(spineGeo, leatherMat);
  spine.rotation.y = -Math.PI / 2;
  spine.position.set(0.01, 0, 0);
  inner.add(spine);

  const frontPivot = new THREE.Group();
  frontPivot.position.set(0, 0, TOTAL_T / 2 - COVER_T / 2);
  inner.add(frontPivot);

  const frontMat = new THREE.MeshStandardMaterial({ color: 0x0a0d15, roughness: 1.0, metalness: 1.0 });
  const frontGeo = new THREE.BoxGeometry(COVER_W, COVER_H, COVER_T);
  frontGeo.translate(COVER_W / 2, 0, 0);
  frontPivot.add(new THREE.Mesh(frontGeo, [leatherMat, leatherMat, leatherMat, leatherMat, frontMat, leftPageMat]));

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    const maps = buildCrispMattePassportMaps(img);
    frontMat.color.setHex(0xffffff);
    frontMat.map = maps.map;
    frontMat.roughnessMap = maps.roughnessMap;
    frontMat.metalnessMap = maps.metalnessMap;
    frontMat.bumpMap = maps.metalnessMap;
    frontMat.bumpScale = 0.018;
    frontMat.needsUpdate = true;
  };
  img.src = './passport-cover.png';

  return { group, frontPivot, inner };
}

/* ---------- 3D MODEL 2: AIRPLANE ---------- */
function buildPlaneModel() {
  const group = new THREE.Group();
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf4f8fc, roughness: 0.28, metalness: 0.25 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x073a83, roughness: 0.35, metalness: 0.22 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x16b6b8, roughness: 0.32, metalness: 0.25 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf4a900, roughness: 0.3, metalness: 0.35 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x182239, roughness: 0.4, metalness: 0.6 });

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.24, 3.0, 28), whiteMat);
  body.rotation.z = Math.PI / 2;
  group.add(body);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.32, 24, 16), whiteMat);
  nose.scale.set(1.55, 1, 1);
  nose.position.x = 1.5;
  group.add(nose);

  const cockpit = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.36), darkMat);
  cockpit.position.set(1.56, 0.14, 0);
  cockpit.rotation.z = -0.35;
  group.add(cockpit);

  const tailCone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.9, 24), whiteMat);
  tailCone.rotation.z = Math.PI / 2;
  tailCone.position.x = -1.94;
  group.add(tailCone);

  const wingShape = new THREE.Shape();
  wingShape.moveTo(0.45, 0);
  wingShape.lineTo(-0.35, 0);
  wingShape.lineTo(-1.1, 1.95);
  wingShape.lineTo(-0.72, 2.02);
  wingShape.closePath();
  const wingGeo = new THREE.ExtrudeGeometry(wingShape, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2 });
  const lw = new THREE.Mesh(wingGeo, whiteMat);
  lw.rotation.x = Math.PI / 2;
  lw.position.set(0.25, -0.05, 0.16);
  group.add(lw);
  const rw = lw.clone();
  rw.scale.y = -1;
  rw.position.z = -0.16;
  group.add(rw);

  [-2.16, 2.16].forEach((z) => {
    const wl = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.04), tealMat);
    wl.position.set(-0.62, 0.14, z);
    wl.rotation.z = 0.28;
    group.add(wl);
  });

  [-0.78, 0.78].forEach((zPos) => {
    const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.56, 20), navyMat);
    pod.rotation.z = Math.PI / 2;
    pod.position.set(0.18, -0.22, zPos);
    group.add(pod);
    const fan = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.04, 16), amberMat);
    fan.rotation.z = Math.PI / 2;
    fan.position.set(0.46, -0.22, zPos);
    group.add(fan);
  });

  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.lineTo(0.75, 0);
  finShape.lineTo(0.25, 0.92);
  finShape.lineTo(-0.08, 0.92);
  finShape.closePath();
  const fin = new THREE.Mesh(new THREE.ExtrudeGeometry(finShape, { depth: 0.055, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.01, bevelSegments: 2 }), navyMat);
  fin.position.set(-1.68, 0.16, -0.028);
  group.add(fin);

  const finTip = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.068), amberMat);
  finTip.position.set(-1.62, 1.02, 0);
  group.add(finTip);

  [-0.48, 0.48].forEach((z) => {
    const st = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.045, 0.78), tealMat);
    st.position.set(-1.7, 0.08, z);
    st.rotation.y = z > 0 ? -0.35 : 0.35;
    group.add(st);
  });

  for (let i = -5; i <= 5; i++) {
    [-0.315, 0.315].forEach((z) => {
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.055, 0.02), darkMat);
      win.position.set(i * 0.2, 0.08, z);
      group.add(win);
    });
  }

  return group;
}

/* ---------- 3D MODEL 3: LUGGAGE SUITCASE ---------- */
function buildLuggageModel() {
  const group = new THREE.Group();
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x073a83, roughness: 0.34, metalness: 0.22 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x16b6b8, roughness: 0.35, metalness: 0.2 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf4a900, roughness: 0.32, metalness: 0.35 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.25, metalness: 0.85 });
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x182239, roughness: 0.75, metalness: 0.1 });

  const shell = new THREE.Mesh(new THREE.BoxGeometry(1.56, 2.08, 0.82), navyMat);
  shell.position.y = -0.15;
  group.add(shell);

  for (let i = -2; i <= 2; i++) {
    const rF = new THREE.Mesh(new THREE.BoxGeometry(0.085, 1.72, 0.05), tealMat);
    rF.position.set(i * 0.26, -0.15, 0.425);
    group.add(rF);
    const rB = rF.clone();
    rB.position.z = -0.425;
    group.add(rB);
  }

  const seam = new THREE.Mesh(new THREE.BoxGeometry(1.59, 2.11, 0.06), amberMat);
  seam.position.y = -0.15;
  group.add(seam);

  [[-0.36, 1.28, -0.16], [0.36, 1.28, -0.16]].forEach(([x, y, z]) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.92, 16), steelMat);
    pole.position.set(x, y, z);
    group.add(pole);
  });
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.14, 0.16), amberMat);
  grip.position.set(0, 1.72, -0.16);
  group.add(grip);

  const carry = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.045, 12, 24, Math.PI), tealMat);
  carry.position.set(0, 0.88, 0.18);
  group.add(carry);

  [[-0.56, -1.32, 0.28], [0.56, -1.32, 0.28], [-0.56, -1.32, -0.28], [0.56, -1.32, -0.28]].forEach(([x, y, z]) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.09, 18), wheelMat);
    w.rotation.z = Math.PI / 2;
    w.position.set(x, y, z);
    group.add(w);
  });

  const tagC = document.createElement('canvas');
  tagC.width = 256;
  tagC.height = 160;
  const ctx = tagC.getContext('2d');
  ctx.fillStyle = '#f7fafa';
  ctx.fillRect(0, 0, 256, 160);
  ctx.fillStyle = '#16b6b8';
  ctx.fillRect(0, 0, 256, 40);
  ctx.fillStyle = '#073a83';
  ctx.font = '800 54px "Manrope", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BDQ', 128, 106);
  ctx.fillStyle = '#d9880b';
  ctx.font = '700 20px "Inter", sans-serif';
  ctx.fillText('WORLD PASS', 128, 140);
  const tagTex = new THREE.CanvasTexture(tagC);
  tagTex.colorSpace = THREE.SRGBColorSpace;
  const sticker = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.48), new THREE.MeshStandardMaterial({ map: tagTex, roughness: 0.6 }));
  sticker.position.set(0.18, 0.22, 0.456);
  sticker.rotation.z = -0.1;
  group.add(sticker);

  return group;
}

/* ---------- 3D MODEL 4: BEACH ISLAND ---------- */
function buildBeachModel() {
  const group = new THREE.Group();
  const seaMat = new THREE.MeshStandardMaterial({ color: 0x16b6b8, roughness: 0.22, metalness: 0.14, transparent: true, opacity: 0.92 });
  const foamMat = new THREE.MeshStandardMaterial({ color: 0xeefbfc, roughness: 0.4 });
  const sandMat = new THREE.MeshStandardMaterial({ color: 0xf4cf82, roughness: 0.92 });
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x7c5332, roughness: 0.9 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x1c8c6e, roughness: 0.72, side: THREE.DoubleSide });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf4a900, roughness: 0.55 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x073a83, roughness: 0.55 });
  const coralMat = new THREE.MeshStandardMaterial({ color: 0xe86f51, roughness: 0.55 });

  const sea = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 1.8, 0.22, 48), seaMat);
  sea.position.y = -0.68;
  group.add(sea);

  const foam = new THREE.Mesh(new THREE.TorusGeometry(1.26, 0.06, 12, 48), foamMat);
  foam.rotation.x = Math.PI / 2;
  foam.position.y = -0.55;
  group.add(foam);

  const sand = new THREE.Mesh(new THREE.SphereGeometry(1.24, 32, 20), sandMat);
  sand.scale.set(1, 0.34, 0.92);
  sand.position.y = -0.56;
  group.add(sand);

  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.42, -0.35, -0.15),
    new THREE.Vector3(-0.52, 0.32, -0.1),
    new THREE.Vector3(-0.34, 1.02, 0.05),
    new THREE.Vector3(-0.08, 1.56, 0.14)
  ]);
  group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.09, 10, false), trunkMat));

  const top = new THREE.Vector3(-0.08, 1.56, 0.14);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const frond = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.15, 6), leafMat);
    frond.scale.set(0.55, 1, 0.18);
    frond.position.set(top.x + Math.cos(ang) * 0.42, top.y - 0.08, top.z + Math.sin(ang) * 0.42);
    frond.rotation.z = -Math.PI / 2.6;
    frond.rotation.y = -ang;
    group.add(frond);
  }

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.12, 10), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 }));
  pole.position.set(0.54, 0.22, 0.18);
  pole.rotation.z = -0.18;
  group.add(pole);

  const canopy = new THREE.Group();
  canopy.position.set(0.64, 0.72, 0.18);
  canopy.rotation.z = -0.18;
  for (let i = 0; i < 6; i++) {
    const slice = new THREE.Mesh(
      new THREE.ConeGeometry(0.72, 0.28, 3, 1, false, (i / 6) * Math.PI * 2, Math.PI / 3),
      i % 2 === 0 ? coralMat : new THREE.MeshStandardMaterial({ color: 0xfff8eb, roughness: 0.55 })
    );
    slice.rotation.y = (i / 6) * Math.PI * 2;
    canopy.add(slice);
  }
  group.add(canopy);

  const mat = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.03, 0.34), navyMat);
  mat.position.set(0.32, -0.14, 0.48);
  mat.rotation.y = -0.35;
  group.add(mat);

  const sun = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 24), amberMat);
  sun.position.set(0.85, 1.48, -0.82);
  group.add(sun);

  return group;
}

function samplePointsFromGroup(group, count = 900) {
  const pts = new Float32Array(count * 3);
  const box = new THREE.Box3().setFromObject(group);
  const center = new THREE.Vector3();
  const size = new THREE.Vector3();
  box.getCenter(center);
  box.getSize(size);
  const rMax = Math.max(size.x, size.y, size.z) * 0.5;
  for (let i = 0; i < count; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = u * 2 * Math.PI;
    const phi = Math.acos(2 * v - 1);
    const rr = rMax * (0.35 + Math.random() * 0.65);
    pts[i * 3] = center.x + Math.sin(phi) * Math.cos(theta) * rr;
    pts[i * 3 + 1] = center.y + Math.sin(phi) * Math.sin(theta) * rr * 0.85;
    pts[i * 3 + 2] = center.z + Math.cos(phi) * rr * 0.65;
  }
  return pts;
}

/* Full-Viewport Fixed Traveling 3D Journey Engine
 * Act 0 (#home)        -> Right side: Deep matte-black Indian Passport (closed)
 * Act 1 (#immigration) -> Left side:  Passport glides across & hinges OPEN revealing visa stamps
 * Act 2 (#flights)     -> Right side: Morphs into 3D Commercial Airplane (Canton Fair 2027)
 * Act 3 (#holidays)    -> Left side:  Morphs into 3D Hard-shell Suitcase (BDQ tours & stays)
 * Act 4 (#beach)       -> Right side: Morphs into 3D Tropical Beach Island (island & E-visas)
 */
export function initTravelingJourney3D(canvas, { reducedMotion = false, onActChange } = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();

  // Controlled studio reflection so black leather stays DEEP MATTE BLACK while gold foil shines
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.28;

  const camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.1, 40);
  camera.position.set(0, 0.1, 7.6);

  scene.add(new THREE.HemisphereLight(0xeef6ff, 0x101828, 0.42));
  const keyLight = new THREE.DirectionalLight(0xfff4de, 1.55);
  keyLight.position.set(4.5, 4.8, 5.4);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x4ad5de, 0.9);
  rimLight.position.set(-4.8, 1.6, 2.2);
  scene.add(rimLight);
  const foilSparkle = new THREE.PointLight(0xffcf6e, 2.8, 10, 1.8);
  foilSparkle.position.set(1.8, 1.4, 4.2);
  scene.add(foilSparkle);

  const stageRoot = new THREE.Group();
  scene.add(stageRoot);

  const passport = buildPassportModel();
  const plane = buildPlaneModel();
  const luggage = buildLuggageModel();
  const beach = buildBeachModel();

  const modelGroups = [passport.group, plane, luggage, beach];
  const baseScale = [1.0, 0.92, 0.94, 0.92];
  modelGroups.forEach((m, i) => {
    m.visible = i === 0;
    stageRoot.add(m);
  });

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 1.25),
    new THREE.MeshBasicMaterial({ map: createFloatingShadowTexture(), transparent: true, depthWrite: false })
  );
  shadow.position.set(0, -1.9, -0.35);
  shadow.rotation.x = -0.3;
  stageRoot.add(shadow);

  // Morph particle cloud
  const PCOUNT = 900;
  const pGeo = new THREE.BufferGeometry();
  const pArr = new Float32Array(PCOUNT * 3);
  const pCols = new Float32Array(PCOUNT * 3);
  const pal = [new THREE.Color('#073a83'), new THREE.Color('#16b6b8'), new THREE.Color('#f4a900')];
  for (let i = 0; i < PCOUNT; i++) {
    const c = pal[i % pal.length];
    pCols[i * 3] = c.r;
    pCols[i * 3 + 1] = c.g;
    pCols[i * 3 + 2] = c.b;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(pCols, 3));
  const pMat = new THREE.PointsMaterial({ size: 0.065, vertexColors: true, transparent: true, opacity: 0, depthWrite: false });
  const morphCloud = new THREE.Points(pGeo, pMat);
  stageRoot.add(morphCloud);

  const cloudShapes = modelGroups.map((m) => samplePointsFromGroup(m, PCOUNT));

  // Act target definitions (framed boldly in the foreground beside each card)
  const ACTS = [
    { x: 2.05, y: 0.05, rot: [-0.14, 0.24, 0.4], model: 0, open: 0.0, scale: 1.0 },     // 0: Hero — Closed matte-black passport in foreground RIGHT
    { x: -2.05, y: 0.04, rot: [-0.08, 0.18, 0.03], model: 0, open: 0.94, scale: 0.72 }, // 1: Immigration — Passport glides LEFT & OPENS wide in foreground!
    { x: 2.05, y: 0.08, rot: [0.22, -0.58, 0.1], model: 1, open: 0.0, scale: 0.92 },    // 2: Flights / Canton — Airplane in foreground RIGHT
    { x: -2.05, y: 0.0, rot: [0.16, 0.48, -0.04], model: 2, open: 0.0, scale: 0.92 },   // 3: Holidays — Luggage suitcase in foreground LEFT
    { x: 2.05, y: 0.02, rot: [0.34, -0.45, 0.0], model: 3, open: 0.0, scale: 0.92 }     // 4: Beach — Tropical island in foreground RIGHT
  ];

  let activeAct = 0;
  let activeModel = 0;
  let fromModel = 0;
  let targetModel = 0;
  let morphT = 1;

  // Smooth interpolated state
  const cur = { x: ACTS[0].x, y: ACTS[0].y, rx: ACTS[0].rot[0], ry: ACTS[0].rot[1], rz: ACTS[0].rot[2], open: 0, scale: 1.0 };
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };

  const setAct = (idx) => {
    const clamped = clamp(idx, 0, ACTS.length - 1);
    if (clamped === activeAct) return;
    activeAct = clamped;
    const nextModel = ACTS[clamped].model;
    if (nextModel !== targetModel) {
      fromModel = activeModel;
      targetModel = nextModel;
      morphT = reducedMotion ? 1 : 0;
      if (reducedMotion) {
        activeModel = nextModel;
        modelGroups.forEach((m, i) => { m.visible = i === activeModel; m.scale.setScalar(baseScale[i]); });
      }
    }
    if (onActChange) onActChange(clamped);
  };

  window.addEventListener('pointermove', (e) => {
    if (reducedMotion) return;
    ptr.tx = (e.clientX / window.innerWidth - 0.5) * 2;
    ptr.ty = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  const onResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight, false);
  };
  window.addEventListener('resize', onResize, { passive: true });

  let rafId = 0;
  let disposed = false;
  let last = performance.now();
  const start = last;

  const render = (now) => {
    if (disposed) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const t = (now - start) * 0.001;
    const ease = reducedMotion ? 1 : 1 - Math.exp(-5.0 * dt);

    const tgt = ACTS[activeAct];
    const isNarrow = camera.aspect < 0.92;
    const targetX = isNarrow ? 0 : tgt.x;
    const targetY = isNarrow ? 0.85 : tgt.y;
    const targetScale = isNarrow ? tgt.scale * 0.68 : tgt.scale;

    cur.x = lerp(cur.x, targetX, ease);
    cur.y = lerp(cur.y, targetY, ease);
    cur.rx = lerp(cur.rx, tgt.rot[0], ease);
    cur.ry = lerp(cur.ry, tgt.rot[1], ease);
    cur.rz = lerp(cur.rz, tgt.rot[2], ease);
    cur.open = lerp(cur.open, tgt.open, ease);
    cur.scale = lerp(cur.scale, targetScale, ease);

    ptr.x += (ptr.tx - ptr.x) * ease;
    ptr.y += (ptr.ty - ptr.y) * ease;

    if (morphT < 1) {
      morphT = Math.min(1, morphT + dt * 1.45);
      const mid = Math.sin(morphT * Math.PI);
      const outS = Math.max(0.01, (1 - Math.min(1, morphT / 0.5)) * baseScale[fromModel]);
      const inS = Math.max(0.01, Math.max(0, (morphT - 0.5) / 0.5) * baseScale[targetModel]);

      modelGroups.forEach((m, i) => {
        if (i === fromModel && morphT < 0.5) {
          m.visible = true;
          m.scale.setScalar(outS);
          m.rotation.y = morphT * Math.PI * 2.0;
        } else if (i === targetModel && morphT >= 0.5) {
          m.visible = true;
          m.scale.setScalar(inS);
          m.rotation.y = (1 - morphT) * -Math.PI * 1.6;
        } else {
          m.visible = false;
        }
      });

      const attr = pGeo.attributes.position;
      const fPts = cloudShapes[fromModel];
      const tPts = cloudShapes[targetModel];
      for (let i = 0; i < PCOUNT; i++) {
        const i3 = i * 3;
        const burst = mid * (0.45 + (i % 7) * 0.08);
        const ang = mid * 2.1 + i * 0.05;
        attr.setXYZ(
          i,
          lerp(fPts[i3], tPts[i3], morphT) + Math.cos(ang) * burst,
          lerp(fPts[i3 + 1], tPts[i3 + 1], morphT) + Math.sin(ang) * burst * 0.6,
          lerp(fPts[i3 + 2], tPts[i3 + 2], morphT) + Math.sin(ang * 0.7) * burst * 0.5
        );
      }
      attr.needsUpdate = true;
      pMat.opacity = Math.pow(mid, 0.85) * 0.88;

      if (morphT >= 1) {
        activeModel = targetModel;
        modelGroups[activeModel].scale.setScalar(baseScale[activeModel]);
        modelGroups[activeModel].rotation.y = 0;
        pMat.opacity = 0;
      }
    }

    const bob = reducedMotion ? 0 : Math.sin(t * 1.15) * 0.1;
    const swayY = reducedMotion ? 0 : Math.sin(t * 0.65) * 0.08;

    stageRoot.position.set(cur.x, cur.y + bob, 0);
    stageRoot.scale.setScalar(cur.scale);
    stageRoot.rotation.set(cur.rx + ptr.y * -0.12, cur.ry + swayY + ptr.x * 0.22, cur.rz);

    // Smoothly hinge open the matte-black Indian Passport when moving into Act 1
    passport.frontPivot.rotation.y = -cur.open * Math.PI * 0.9;
    // Slight horizontal centering shift when passport opens wide so both pages sit framed
    passport.inner.position.x = lerp(-1.04, -0.05, cur.open);

    camera.position.z = isNarrow ? 8.2 : 7.6;
    renderer.render(scene, camera);

    if (!reducedMotion) rafId = requestAnimationFrame(render);
  };

  rafId = requestAnimationFrame(render);

  return {
    setAct,
    dispose() {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    }
  };
}
