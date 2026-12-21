// larpblox_v8/collision.js
import * as THREE from "three";
var CORNER_BITS = [
  [0, 0, 0],
  [0, 0, 1],
  [0, 1, 0],
  [0, 1, 1],
  [1, 0, 0],
  [1, 0, 1],
  [1, 1, 0],
  [1, 1, 1]
];
var rigidParts = /* @__PURE__ */ new Set(["Torso_00", "Head_01", "Left Arm_02", "Right Arm_03", "Left Leg_04", "Right Leg_05"]);
var bodyPartNames = new Map([...rigidParts].map((name) => [name.replace(/[^a-z0-9]/gi, "").toLowerCase(), name]));
function canonicalBodyPartName(name) {
  return bodyPartNames.get(String(name || "").replace(/[^a-z0-9]/gi, "").toLowerCase()) || null;
}
function skinnedMeshOf(model) {
  let found;
  model.traverse((child) => {
    if (child.isSkinnedMesh) found = child;
  });
  return found;
}
function buildCharacterColliderTemplate(model) {
  model.updateMatrixWorld(true);
  const mesh = skinnedMeshOf(model);
  const positions = mesh.geometry.getAttribute("position");
  const skinIndices = mesh.geometry.getAttribute("skinIndex");
  const inverseBones = mesh.skeleton.bones.map((bone) => bone.matrixWorld.clone().invert());
  const bounds = /* @__PURE__ */ new Map();
  const point = new THREE.Vector3();
  for (let i = 0; i < positions.count; i++) {
    const boneIndex = skinIndices.getX(i);
    const name = canonicalBodyPartName(mesh.skeleton.bones[boneIndex].name);
    if (!name) continue;
    point.fromBufferAttribute(positions, i);
    mesh.applyBoneTransform(i, point);
    point.applyMatrix4(mesh.matrixWorld).applyMatrix4(inverseBones[boneIndex]);
    if (!bounds.has(name)) bounds.set(name, new THREE.Box3());
    bounds.get(name).expandByPoint(point);
  }
  return [...bounds].map(([name, box]) => ({ name, min: box.min.clone(), max: box.max.clone() }));
}
function updateCharacterColliders(model, parts) {
  model.updateMatrixWorld(true);
  for (const part of parts) {
    let sumX = 0;
    let sumZ = 0;
    part.minY = Infinity;
    part.maxY = -Infinity;
    for (let i = 0; i < 8; i++) {
      const [x, y, z] = CORNER_BITS[i];
      const corner = part.corners[i].set(x ? part.max.x : part.min.x, y ? part.max.y : part.min.y, z ? part.max.z : part.min.z).applyMatrix4(part.bone.matrixWorld);
      part.minY = Math.min(part.minY, corner.y);
      part.maxY = Math.max(part.maxY, corner.y);
      sumX += corner.x;
      sumZ += corner.z;
    }
    part.centerX = sumX / 8;
    part.centerZ = sumZ / 8;
  }
}

export {
  canonicalBodyPartName,
  buildCharacterColliderTemplate,
  updateCharacterColliders
};
