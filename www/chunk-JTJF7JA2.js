import {
  loadRobloxMeshGeometry,
  robloxAssetId
} from "./chunk-72LMBLM4.js";

// larpblox_v8/catalog-ugc-model.js
import * as THREE from "three";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
var MAX_SOURCE_BYTES = 8 * 1024 * 1024;
var ownElements = (node) => Array.from(node?.children || []);
var property = (node, name) => ownElements(ownElements(node).find((child) => child.localName === "Properties")).find((child) => child.getAttribute("name")?.toLowerCase() === name.toLowerCase());
var propertyText = (node, name) => {
  const value = property(node, name);
  return (ownElements(value).find((child) => child.localName === "url") || value)?.textContent?.trim() || "";
};
var xmlVector = (node, fallback) => node ? ["X", "Y", "Z"].map((axis, index) => {
  const value = Number(ownElements(node).find((child) => child.localName === axis)?.textContent);
  return Number.isFinite(value) ? value : fallback[index];
}) : [...fallback];
var objectVector = (value, fallback) => ["X", "Y", "Z"].map((axis, index) => Number.isFinite(value?.[axis]) ? value[axis] : fallback[index]);
var identity = [1, 0, 0, 0, 1, 0, 0, 0, 1];
function xmlFrame(part) {
  const frame = property(part, "CFrame") || property(part, "CoordinateFrame");
  if (!frame) return { position: [0, 0, 0], rotation: identity };
  const child = (name) => Number(ownElements(frame).find((node) => node.localName === name)?.textContent);
  return { position: xmlVector(frame, [0, 0, 0]), rotation: identity.map((fallback, index) => {
    const value = child(`R${Math.floor(index / 3)}${index % 3}`);
    return Number.isFinite(value) ? value : fallback;
  }) };
}
function binaryFrame(part) {
  const frame = part.CFrame || part.CoordinateFrame;
  const components = frame?.Components;
  return {
    position: objectVector(frame?.Position, [0, 0, 0]),
    rotation: Array.isArray(components) && components.length >= 12 ? components.slice(3, 12) : identity
  };
}
function xmlSpecifications(source) {
  if (/<!DOCTYPE/i.test(source)) throw new Error("Roblox model XML cannot contain a DOCTYPE.");
  const document = new DOMParser().parseFromString(source, "application/xml");
  if (document.querySelector("parsererror") || document.documentElement?.localName !== "roblox") throw new Error("This is not a valid Roblox XML model.");
  const specifications = [];
  for (const part of document.querySelectorAll('Item[class="Part"], Item[class="MeshPart"], Item[class="UnionOperation"]')) {
    const special = ownElements(part).find((child) => child.localName === "Item" && child.getAttribute("class") === "SpecialMesh");
    const meshId = robloxAssetId(special ? propertyText(special, "MeshId") : propertyText(part, "MeshId"));
    const textureId = robloxAssetId(special ? propertyText(special, "TextureId") : propertyText(part, "TextureID"));
    specifications.push({
      name: propertyText(part, "Name") || "Part",
      meshId,
      textureId,
      useRawAspect: !!special,
      scale: special ? xmlVector(property(special, "Scale"), [1, 1, 1]) : xmlVector(property(part, "Size") || property(part, "size"), [1, 1, 1]),
      offset: special ? xmlVector(property(special, "Offset"), [0, 0, 0]) : [0, 0, 0],
      ...xmlFrame(part)
    });
  }
  return specifications;
}
async function binarySpecifications(buffer) {
  const { decode } = await import("./vendor/rbx-binary-parser/rbxBinaryParser.js");
  const roots = decode(buffer);
  const specifications = [];
  function walk(node) {
    if (["Part", "MeshPart", "UnionOperation"].includes(node.ClassName)) {
      const special = (node.Children || []).find((child) => child.ClassName === "SpecialMesh");
      specifications.push({
        name: node.Name || "Part",
        useRawAspect: !!special,
        meshId: robloxAssetId(special?.MeshId || node.MeshId),
        textureId: robloxAssetId(special?.TextureId || node.TextureID || node.TextureId),
        scale: special ? objectVector(special.Scale, [1, 1, 1]) : objectVector(node.Size, [1, 1, 1]),
        offset: special ? objectVector(special.Offset, [0, 0, 0]) : [0, 0, 0],
        ...binaryFrame(node)
      });
    }
    for (const child of node.Children || []) walk(child);
  }
  for (const root of roots) walk(root);
  return specifications;
}
async function textureFor(id, cache) {
  if (!id) return null;
  if (!cache.has(id)) cache.set(id, (async () => {
    const response = await fetch(`/api/roblox-image/${id}`);
    if (!response.ok) throw new Error(`Roblox texture ${id} is unavailable.`);
    const bitmap = await createImageBitmap(await response.blob());
    const texture = new THREE.Texture(bitmap);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
    return texture;
  })());
  return cache.get(id);
}
async function catalogModelUpload(file) {
  if (!file || file.size > MAX_SOURCE_BYTES) throw new Error("Choose a model under 8 MB.");
  const extension = file.name.toLowerCase().split(".").pop();
  if (extension === "glb") return file;
  if (!["rbxm", "rbxmx"].includes(extension)) throw new Error("Choose a GLB, RBXM, or RBXMX model.");
  const buffer = await file.arrayBuffer();
  const header = new TextDecoder().decode(buffer.slice(0, 32));
  const xml = header.trimStart().startsWith("<");
  if (extension === "rbxmx" && !xml) throw new Error("RBXMX files must use Roblox XML format.");
  const specs = xml ? xmlSpecifications(new TextDecoder().decode(buffer)) : await binarySpecifications(buffer);
  if (!specs.length || specs.length > 100) throw new Error("The Roblox model needs 1\u2013100 visible parts.");
  const group = new THREE.Group();
  const textures = /* @__PURE__ */ new Map();
  const origin = specs[0].position;
  for (const spec of specs) {
    const geometry = spec.meshId ? await loadRobloxMeshGeometry(spec.meshId) : new THREE.BoxGeometry(1, 1, 1);
    const aspect = spec.useRawAspect && Array.isArray(geometry.userData.robloxOriginalSize) ? geometry.userData.robloxOriginalSize : [1, 1, 1];
    const scale = spec.scale.map((value, index) => (Number.isFinite(value) && Math.abs(value) <= 500 ? value : 1) * aspect[index]);
    geometry.scale(...scale);
    geometry.translate(...spec.offset);
    const texture = await textureFor(spec.textureId, textures);
    const material = new THREE.MeshStandardMaterial({ color: 16777215, map: texture, roughness: 0.55, metalness: 0.25, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = spec.name;
    mesh.position.set(...spec.position.map((value, index) => value - origin[index]));
    const rotation = new THREE.Matrix4().set(
      spec.rotation[0],
      spec.rotation[1],
      spec.rotation[2],
      0,
      spec.rotation[3],
      spec.rotation[4],
      spec.rotation[5],
      0,
      spec.rotation[6],
      spec.rotation[7],
      spec.rotation[8],
      0,
      0,
      0,
      0,
      1
    );
    mesh.quaternion.setFromRotationMatrix(rotation);
    group.add(mesh);
  }
  const result = await new GLTFExporter().parseAsync(group, { binary: true, embedImages: true });
  const output = new File([result], file.name.replace(/\.rbxmx?$/i, ".glb"), { type: "model/gltf-binary" });
  if (output.size > MAX_SOURCE_BYTES) throw new Error("Converted model is over 8 MB. Try a smaller Roblox model.");
  return output;
}

export {
  catalogModelUpload
};
