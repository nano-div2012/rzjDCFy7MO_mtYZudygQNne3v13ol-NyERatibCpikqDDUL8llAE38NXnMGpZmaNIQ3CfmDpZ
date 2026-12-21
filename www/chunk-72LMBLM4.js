// larpblox_v8/linked-sword.js
var LINKED_SWORD = Object.freeze({
  name: "LinkedSword",
  size: [1, 0.8, 4],
  // Sword's upright RightGrip converted into the down-pointing R6 arm bone.
  // The mesh's handle is at z=-1.7; preserve that origin rather than centering it.
  gripPosition: [0, 1.5615519285, -1.7],
  gripRotation: [180, 0, 90],
  meshUrl: new URL("./assets/classic-tools/sword.glb?linked-sword-1", import.meta.url).href,
  iconUrl: new URL("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAwFBMVEWin56hnZWuqJnh39lZU05mY2JYV1aikHasqJkrIh/Y2tVoaGXTyKnNy8cyMTFDOzOQblbPxrnIxbDT0tNQQzmRhH+8xcW+xMk/QD9EPTxCPkWBenKBfYGijHychH+2ttq22ra/wK2/wMLDvavDuqjAup3GvKHQuef//6oAAAAOCwsYFRElGhTY2ubx6MrSyK7GuJQrJiMrIxn+//84NDCyqJTl2LOSemXa0rTGytWppJXDuqnSxJrn5+elmom7spZgZzr0AAAAQHRSTlMhXeT36l2h+p3lGBDgWq/0/1mWhfwyHejOuuxHQVCMBwf/tCtwg8cLAwD///7+//v99/0H7/f///7/Lfj+EPr62WrTgQAAAwJJREFUeNqdl9eCqyAQQAFRjJq65fZeEQSscWPK///VRU3upifAQx6M5wzIOIOAWo58hqJGBhTYCqYbVUsErQU5Ukslv9kLpqVSy0paC6Yl2SgpG1tBiFQ7EAJ2gnBQkKUq1/oZWgnclPOMlMhvYQuBm7GM80fUo+YCt2AsyziG1E7gpowxnuIdaCoABeecsTGkdgJ33MZnqUvtBG7BW0HhUjsBKFgryLzcTgBGOnrGGF5QK0H4jmue/99AUwEYZVqg+YDaCbys28ACUitB4HUJdMLfK8g7Xsc/uR8YJDDbTyAzQc/HbD8BzguC4Wx4Of4Z/lAQDB1U+if3PBcdz3BObwimZS0FOl4V8Pr5vz273IOLQ0citEEA7OfKH8y7+N75x3W4hGgtSj2LTV/u+gGzNjzDK3pbQB9QqadQC6eOfsHFl05a4jSO4+LSdh1eXwEAwoVfaoWo5W8fwp9oI+ecvXfpXYJt2mmFFI4jRK2IUuQRe5fT5cI/Cx81ehZCySXBE39FTQX67YdkI5QS1Rz7X6mFgIJxRqQQkwmB1EawGPCsFGI+qZZWggBzPheCTISIfAvByuMMO4JwHIlKLYwFucfjsXQIb6dRLX1jgZfFWePMNZ/ipYgiYCjQ7z9fi/lAV3H8TKqqhmYCWPB43vFtD/ikRD0LTQQfNI81H3P2qEMHqKrkwkDwVLQPUPO7HvBUXkuF0zI9YHGq9nhKP8sqCu8VgJYkRFeA1xoO1pX8cacgGLXoONO/ez0AKjm7T5B7LO4G2+d1VZIK3iNoedYqjnsQXE8QBPktQcf3Mxh4h69GRGQth7cE7iDejuMeFjiVlGv/hsDlu/jMO6phQSPLRt4QuOml+LrjIFSvG3hV8DGNtxM404P/Qr9B6KoA7K3/bA0GEF7rjeErP8rNzr79Nj3gnWBkePjtbg8fnGRrGBifvrue6uiBrfhOMEycJEletGEUUgvBsMWTF+cNHll8AAGdpj2fJL55fC0APf+SOFY8feW/232Dgp53kjeWH8H/APFQcfngjV8EAAAAAElFTkSuQmCC", import.meta.url).href,
  slashUrl: new URL("./assets/classic-tools/swordslash.wav", import.meta.url).href
});
var oldSwordUrl = /(?:^|\/)(?:assets\/sword|roblox_linked_sword)\.glb(?:[?#]|$)/;
function upgradeLinkedSwords(parts, instances) {
  const tools = new Map(instances.filter((item) => item.className === "Tool" && item.linkedSword).map((item) => [item.id, item]));
  for (const part of parts) {
    const tool = tools.get(part.parentId);
    if (!tool || part.name !== "Handle" || !(oldSwordUrl.test(part.meshModelUrl || "") || part.localMesh === "roblox_linked_sword.glb")) continue;
    part.meshModelUrl = LINKED_SWORD.meshUrl;
    delete part.localMesh;
    if (part.size?.every((value) => value === 1)) part.size = [...LINKED_SWORD.size];
    if (tool.gripPosition?.every((value, axis) => value === [0, 0.75, 0][axis]) && tool.gripRotation?.every((value) => value === 0)) {
      tool.gripPosition = [...LINKED_SWORD.gripPosition];
      tool.gripRotation = [...LINKED_SWORD.gripRotation];
    }
  }
}

// larpblox_v8/roblox-mesh.js
import * as THREE from "three";
var meshRequests = /* @__PURE__ */ new Map();
var meshTextures = /* @__PURE__ */ new Map();
var textureLoader = new THREE.TextureLoader();
var MAX_MESH_BYTES = 12 * 1024 * 1024;
var MAX_VERTICES = 25e4;
var MAX_FACES = 35e4;
function robloxAssetId(value) {
  const source = String(value || "").trim();
  const match = source.match(/(?:rbxassetid:\/\/|[?&]id=|^)(\d{1,20})(?:$|[&#])/i) || source.match(/(?:rbxassetid:\/\/|[?&]id=|^)(\d{1,20})$/i);
  return match?.[1] || "";
}
function checkedCount(count, maximum, label) {
  if (!Number.isInteger(count) || count < 1 || count > maximum) throw new Error(`Roblox mesh has an invalid ${label} count.`);
  return count;
}
function normalizeGeometry(geometry) {
  const position = geometry.getAttribute("position");
  geometry.computeBoundingBox();
  const bounds = geometry.boundingBox;
  if (!position?.count || !bounds || !Number.isFinite(bounds.min.x)) throw new Error("Roblox mesh has no usable vertices.");
  const center = bounds.getCenter(new THREE.Vector3());
  const size = bounds.getSize(new THREE.Vector3());
  geometry.userData.robloxOriginalSize = size.toArray();
  const axes = [size.x || 1, size.y || 1, size.z || 1];
  const normal = geometry.getAttribute("normal");
  for (let index = 0; index < position.count; index++) {
    const x = (position.getX(index) - center.x) / axes[0];
    const y = (position.getY(index) - center.y) / axes[1];
    const z = (position.getZ(index) - center.z) / axes[2];
    position.setXYZ(index, x, y, z);
    if (normal) {
      const vector = new THREE.Vector3(normal.getX(index) * axes[0], normal.getY(index) * axes[1], normal.getZ(index) * axes[2]).normalize();
      normal.setXYZ(index, vector.x, vector.y, vector.z);
    }
  }
  position.needsUpdate = true;
  if (normal) normal.needsUpdate = true;
  else geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return geometry;
}
function parseAsciiMesh(bytes, version, offset) {
  const source = new TextDecoder().decode(bytes.subarray(offset));
  const lines = source.split(/\r?\n/);
  const faceCount = checkedCount(Number.parseInt(lines[0], 10), MAX_FACES, "face");
  const vectors = [...source.matchAll(/\[([^\]]+)\]/g)].map((match) => match[1].split(",").map(Number));
  if (vectors.length !== faceCount * 9 || vectors.some((vector) => vector.length !== 3 || vector.some((value) => !Number.isFinite(value))))
    throw new Error("Roblox mesh has invalid ASCII vertex data.");
  const positions = [], normals = [], uvs = [];
  const scale = version === "1.00" ? 0.5 : 1;
  for (let index = 0; index < vectors.length; index += 3) {
    const vertex = vectors[index], normal = vectors[index + 1], uv = vectors[index + 2];
    positions.push(vertex[0] * scale, vertex[1] * scale, vertex[2] * scale);
    normals.push(...normal);
    uvs.push(uv[0], version === "1.00" ? 1 - uv[1] : uv[1]);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  return normalizeGeometry(geometry);
}
function parseRobloxMesh(input) {
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  if (!bytes.byteLength || bytes.byteLength > MAX_MESH_BYTES) throw new Error("Roblox mesh file is empty or too large.");
  const headerText = new TextDecoder().decode(bytes.subarray(0, Math.min(bytes.length, 64)));
  const headerMatch = headerText.match(/^version (1\.\d\d|2\.\d\d|3\.\d\d|4\.\d\d|5\.\d\d)\r?\n/);
  if (!headerMatch) throw new Error("Roblox returned an unsupported mesh format.");
  const version = headerMatch[1];
  const offset = headerMatch[0].length;
  if (version === "1.00" || version === "1.01") return parseAsciiMesh(bytes, version, offset);
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const readU16 = (at) => view.getUint16(at, true);
  const readU32 = (at) => view.getUint32(at, true);
  const headerSize = version.startsWith("2.") ? 12 : version.startsWith("3.") ? 16 : version.startsWith("4.") ? 24 : 32;
  if (offset + headerSize > bytes.length || readU16(offset) !== headerSize) throw new Error("Roblox mesh header is invalid.");
  const vertexStride = version.startsWith("4.") || version.startsWith("5.") ? 40 : bytes[offset + 2];
  const faceStride = version.startsWith("4.") || version.startsWith("5.") ? 12 : bytes[offset + 3];
  const vertexCount = checkedCount(readU32(offset + (version.startsWith("3.") ? 8 : version.startsWith("2.") ? 4 : 4)), MAX_VERTICES, "vertex");
  const faceCount = checkedCount(readU32(offset + (version.startsWith("3.") ? 12 : 8)), MAX_FACES, "face");
  const lodCount = version.startsWith("2.") ? 0 : version.startsWith("3.") ? readU16(offset + 6) : readU16(offset + 12);
  const boneCount = version.startsWith("4.") || version.startsWith("5.") ? readU16(offset + 14) : 0;
  const boneNamesSize = version.startsWith("4.") || version.startsWith("5.") ? readU32(offset + 16) : 0;
  const subsetCount = version.startsWith("4.") || version.startsWith("5.") ? readU16(offset + 20) : 0;
  if (![36, 40].includes(vertexStride) || faceStride !== 12) throw new Error("Roblox mesh uses an unsupported vertex layout.");
  let cursor = offset + headerSize;
  const vertexBytes = vertexCount * vertexStride;
  const faceBytes = faceCount * faceStride;
  if (cursor + vertexBytes + faceBytes + lodCount * 4 > bytes.length) throw new Error("Roblox mesh data is truncated.");
  const positions = new Float32Array(vertexCount * 3);
  const normals = new Float32Array(vertexCount * 3);
  const uvs = new Float32Array(vertexCount * 2);
  for (let index = 0; index < vertexCount; index++) {
    const start = cursor + index * vertexStride;
    for (let axis = 0; axis < 3; axis++) {
      const value = view.getFloat32(start + axis * 4, true);
      const normal = view.getFloat32(start + 12 + axis * 4, true);
      if (!Number.isFinite(value) || !Number.isFinite(normal)) throw new Error("Roblox mesh contains invalid vertex data.");
      positions[index * 3 + axis] = value;
      normals[index * 3 + axis] = normal;
    }
    uvs[index * 2] = view.getFloat32(start + 24, true);
    uvs[index * 2 + 1] = view.getFloat32(start + 28, true);
  }
  cursor += vertexBytes;
  const indices = new Uint32Array(faceCount * 3);
  for (let index = 0; index < faceCount * 3; index++) {
    const vertexIndex = readU32(cursor + index * 4);
    if (vertexIndex >= vertexCount) throw new Error("Roblox mesh contains an invalid face.");
    indices[index] = vertexIndex;
  }
  cursor += faceBytes;
  let renderFaceCount = faceCount;
  if (lodCount) {
    const lods = Array.from({ length: lodCount }, (_, index) => readU32(cursor + index * 4));
    const firstLodFaces = lods.length > 1 ? lods[1] : faceCount;
    if (firstLodFaces > 0 && firstLodFaces <= faceCount) renderFaceCount = firstLodFaces;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  geometry.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geometry.setIndex(new THREE.BufferAttribute(indices.subarray(0, renderFaceCount * 3), 1));
  return normalizeGeometry(geometry);
}
function prepareImportedMeshGeometry(geometry, part) {
  const scale = Array.isArray(part.meshScale) ? part.meshScale : [1, 1, 1];
  const offset = Array.isArray(part.meshOffset) ? part.meshOffset : [0, 0, 0];
  geometry.scale(...scale.map((value) => Number.isFinite(value) ? value : 1));
  geometry.translate(...offset.map((value) => Number.isFinite(value) ? value : 0));
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return geometry;
}
var modelRequests = /* @__PURE__ */ new Map();
function loadModelScene(url) {
  if (!modelRequests.has(url)) {
    const request = import("three/addons/loaders/GLTFLoader.js").then(({ GLTFLoader }) => new GLTFLoader().loadAsync(url).then((gltf) => gltf.scene)).catch((error) => {
      modelRequests.delete(url);
      throw error;
    });
    modelRequests.set(url, request);
  }
  return modelRequests.get(url);
}
function disposeModelVisual(visual) {
  if (!visual) return;
  visual.traverse((object) => {
    if (!object.isMesh) return;
    object.geometry.dispose();
    for (const material of Array.isArray(object.material) ? object.material : [object.material]) material.dispose();
  });
}
function cloneModelVisual(scene, part) {
  const visual = scene.clone(true);
  visual.traverse((object) => {
    if (!object.isMesh) return;
    object.geometry = object.geometry.clone();
    if (!/(?:^|\/)assets\/classic-tools\/[^/]+\.glb(?:[?#]|$)/.test(part.meshModelUrl || "")) object.geometry.computeVertexNormals();
    object.material = Array.isArray(object.material) ? object.material.map((material) => material.clone()) : object.material.clone();
    if (/(?:^|\/)assets\/classic-tools\/sword\.glb(?:[?#]|$)/.test(part.meshModelUrl || "") || part.localMesh === "roblox_linked_sword.glb") {
      const originalFinish = (material) => {
        const finish = new THREE.MeshPhongMaterial({
          map: material.map,
          color: material.color,
          side: material.side,
          shininess: 30,
          specular: new THREE.Color(0.4, 0.4, 0.4)
        });
        material.dispose();
        return finish;
      };
      object.material = Array.isArray(object.material) ? object.material.map(originalFinish) : originalFinish(object.material);
    }
    if (part.meshModelUrl === "./assets/classic-tools/slingshot.glb") {
      const shiny = (material) => {
        const glossy = new THREE.MeshPhongMaterial({
          map: material.map,
          color: material.color,
          side: material.side,
          shininess: 60,
          specular: new THREE.Color(16777215)
        });
        material.dispose();
        return glossy;
      };
      object.material = Array.isArray(object.material) ? object.material.map(shiny) : shiny(object.material);
    }
    object.castShadow = true;
    object.receiveShadow = true;
    for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
      material.transparent = (part.transparency || 0) > 0;
      material.opacity = 1 - (part.transparency || 0);
      material.depthWrite = (part.transparency || 0) < 1;
    }
  });
  return visual;
}
function populateRobloxMesh(mesh, part, isCurrent = () => true, onGeometryReady = () => {
}) {
  const modelUrl = part.meshModelUrl || (part.localMesh === "roblox_linked_sword.glb" ? LINKED_SWORD.meshUrl : "");
  if (mesh.userData.importedModelUrl !== modelUrl) {
    const previous = mesh.userData.importedModelVisual;
    if (previous) {
      mesh.remove(previous);
      disposeModelVisual(previous);
      mesh.userData.importedModelVisual = null;
    }
    mesh.userData.importedModelUrl = modelUrl;
    if (modelUrl) {
      for (const material of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
        material.transparent = true;
        material.opacity = 0;
        material.depthWrite = false;
      }
      loadModelScene(modelUrl).then((scene) => {
        if (!isCurrent() || mesh.userData.importedModelUrl !== modelUrl) return;
        const visual = cloneModelVisual(scene, part);
        mesh.add(visual);
        mesh.userData.importedModelVisual = visual;
        onGeometryReady(visual);
      }).catch((error) => console.warn(`Could not load mesh model ${modelUrl}:`, error));
    }
  }
  if (modelUrl) {
    return;
  }
  if (part.meshTextureAssetId) {
    const id = robloxAssetId(part.meshTextureAssetId);
    if (id) {
      if (!meshTextures.has(id)) {
        const texture = textureLoader.load(`/api/roblox-image/${id}`, void 0, void 0, (error) => {
          console.warn(`Could not load Roblox mesh texture ${id}:`, error?.message || "image unavailable");
          meshTextures.delete(id);
        });
        texture.colorSpace = THREE.SRGBColorSpace;
        meshTextures.set(id, texture);
      }
      mesh.material.map = meshTextures.get(id);
      mesh.material.needsUpdate = true;
    }
  }
  if (part.meshAssetId) {
    loadRobloxMeshGeometry(part.meshAssetId).then((geometry) => {
      if (!isCurrent() || !mesh.parent) {
        geometry.dispose();
        return;
      }
      mesh.geometry.dispose();
      mesh.geometry = prepareImportedMeshGeometry(geometry, part);
      onGeometryReady(mesh.geometry);
    }).catch((error) => console.warn(`Could not load Roblox mesh ${part.meshAssetId}:`, error.message));
  }
}
async function loadRobloxMeshGeometry(assetId) {
  const id = robloxAssetId(assetId);
  if (!id) throw new Error("Mesh asset ID is missing or invalid.");
  if (!meshRequests.has(id)) {
    const request = fetch(`/api/roblox-mesh/${id}`).then(async (response) => {
      if (!response.ok) throw new Error(`Roblox mesh ${id} could not be loaded (${response.status}).`);
      const bytes = await response.arrayBuffer();
      return parseRobloxMesh(bytes);
    }).catch((error) => {
      meshRequests.delete(id);
      throw error;
    });
    meshRequests.set(id, request);
  }
  return (await meshRequests.get(id)).clone();
}

export {
  upgradeLinkedSwords,
  robloxAssetId,
  populateRobloxMesh,
  loadRobloxMeshGeometry
};
