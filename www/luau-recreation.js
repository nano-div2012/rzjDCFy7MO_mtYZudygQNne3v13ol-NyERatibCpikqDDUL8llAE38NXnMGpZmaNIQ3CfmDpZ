// Luau runs in the isolated script iframe. These are the only scene objects it
// can see: small descriptors and validated commands forwarded to Three.js.
window.createLuauRecreation = function createLuauRecreation({ game, send, snapshot, transferable, scriptClassName }) {
  const nodes = new Map((snapshot || []).map(node => [node.id, { ...node }]));
  for (const node of snapshot || []) if (node.character) nodes.set(`${node.id}:humanoid`, {
    id: `${node.id}:humanoid`, name: 'Humanoid', className: 'Humanoid', parentId: node.id,
    walkSpeed: node.walkSpeed ?? 16, touchDamage: node.touchDamage ?? 0
  });
  const services = new Map([
    ['workspace', { id: 'workspace', name: 'Workspace', className: 'Workspace', parentId: '' }],
    ['datastoreservice', { id: 'datastoreservice', name: 'DataStoreService', className: 'DataStoreService', parentId: '' }],
    ['players', { id: 'players', name: 'Players', className: 'Players', parentId: '' }],
    ['teams', { id: 'teams', name: 'Teams', className: 'Teams', parentId: '' }],
    ['startergui', { id: 'startergui', name: 'StarterGui', className: 'StarterGui', parentId: '' }],
    ['starterpack', { id: 'starterpack', name: 'StarterPack', className: 'StarterPack', parentId: '' }],
    ['starterplayer', { id: 'starterplayer', name: 'StarterPlayer', className: 'StarterPlayer', parentId: '' }],
    ['serverstorage', { id: 'serverstorage', name: 'ServerStorage', className: 'ServerStorage', parentId: '' }],
    ['serverscriptservice', { id: 'serverscriptservice', name: 'ServerScriptService', className: 'ServerScriptService', parentId: '' }],
    ['starterplayerscripts', { id: 'starterplayerscripts', name: 'StarterPlayerScripts', className: 'StarterPlayerScripts', parentId: '' }],
    ['startercharacterscripts', { id: 'startercharacterscripts', name: 'StarterCharacterScripts', className: 'StarterCharacterScripts', parentId: '' }]
  ]);
  let nextPartId = 0;
  const nodeById = id => nodes.get(String(id)) || services.get(String(id));
  const finiteVector = value => {
    const data = transferable(value);
    const values = Array.isArray(data) ? data : [data?.X, data?.Y, data?.Z];
    return values.length === 3 && values.every(number => Number.isFinite(Number(number))) ? values.map(Number) : null;
  };
  const hexColor = value => {
    const data = transferable(value);
    if (typeof data === 'string' && /^#[0-9a-f]{6}$/i.test(data)) return data;
    const color = data?.Color ? transferable(data.Color) : data;
    if (!color || !['R', 'G', 'B'].every(key => Number.isFinite(Number(color[key])))) return null;
    return `#${['R', 'G', 'B'].map(key => Math.round(Math.max(0, Math.min(1, Number(color[key]))) * 255).toString(16).padStart(2, '0')).join('')}`;
  };
  const vector = values => ({ X: values?.[0] ?? 0, Y: values?.[1] ?? 0, Z: values?.[2] ?? 0 });
  const get = id => {
    const node = nodeById(id);
    if (!node) return null;
    return {
      Id: node.id, Name: node.name, ClassName: node.className, ParentId: node.parentId,
      WalkSpeed: node.className === 'Humanoid' ? node.walkSpeed ?? 16 : undefined,
      JumpPower: node.className === 'Humanoid' ? node.jumpPower ?? 50 : undefined,
      Gravity: node.className === 'Workspace' ? node.gravity ?? 186 : undefined,
      Position: vector(node.position), Size: vector(node.size),
      Orientation: vector(node.rotation), Color: node.color || '#ffffff',
      BackgroundColor: node.backgroundColor || '#ffffff',
      Anchored: node.anchored !== false, CanCollide: node.canCollide !== false, Material: node.material && node.material !== 'None' ? node.material : 'Plastic',
      Disabled: node.disabled === true, MaxSpeed: node.maxSpeed ?? 25, Torque: node.torque ?? 10, TurnSpeed: node.turnSpeed ?? 1,
      Transparency: node.transparency || 0, Text: node.text || '', Visible: node.visible !== false, Enabled: node.enabled !== false,
      Value: node.value, TeamColor: node.teamColor || '#fd2943', AutoAssignable: node.autoAssignable !== false,
      Face: node.face || 'Front', AlwaysOnTop: node.alwaysOnTop === true, SizingMode: node.sizingMode || 'PixelsPerStud', PixelsPerStud: node.pixelsPerStud || 50,
      ...Object.fromEntries(['Top', 'Bottom', 'Front', 'Back', 'Left', 'Right'].map(face =>
        [`${face}Surface`, node.surfaces?.[face] && node.surfaces[face] !== 'None' ? node.surfaces[face] : 'Smooth']))
    };
  };
  const children = parent => [...nodes.values()].filter(node => node.parentId === parent);
  const set = (id, key, rawValue) => {
    const node = nodes.get(String(id));
    if (!node) return false;
    const value = transferable(rawValue);
    if (node.id === 'workspace' && key === 'Gravity' && Number.isFinite(Number(value))) {
      node.gravity = Math.max(0, Math.min(400, Number(value)));
      game[scriptClassName === 'Script' ? 'setEveryoneGravity' : 'setPlayerGravity'](node.gravity);
      return true;
    }
    if (node.id === 'local-player-humanoid' && ['WalkSpeed', 'JumpPower'].includes(key) && Number.isFinite(Number(value))) {
      const property = key === 'WalkSpeed' ? 'walkSpeed' : 'jumpPower';
      node[property] = Math.max(0, Math.min(key === 'WalkSpeed' ? 64 : 200, Number(value)));
      game[key === 'WalkSpeed' ? 'setPlayerWalkSpeed' : 'setPlayerJumpPower'](node[property]);
      return true;
    }
    if (node.className === 'Humanoid' && key === 'WalkSpeed' && Number.isFinite(Number(value))) {
      node.walkSpeed = Math.max(0, Math.min(64, Number(value)));
      send('setCharacter', [node.parentId, { walkSpeed: node.walkSpeed }]); return true;
    }
    if (['NumberValue', 'IntValue', 'StringValue', 'BoolValue'].includes(node.className) && key === 'Value') {
      node.value = ['NumberValue', 'IntValue'].includes(node.className) ? (node.className === 'IntValue' ? Math.trunc(Number(value) || 0) : Number(value) || 0) : node.className === 'BoolValue' ? value === true : String(value ?? '');
      send('setValue', [id, node.value]); return true;
    }
    if (node.className === 'Team' && key === 'TeamColor') {
      const color = hexColor(rawValue); if (!color) return false;
      node.teamColor = color; send('setTeamProperties', [id, { teamColor: color }]); return true;
    }
    if (node.className === 'Team' && key === 'AutoAssignable' && typeof value === 'boolean') {
      node.autoAssignable = value; send('setTeamProperties', [id, { autoAssignable: value }]); return true;
    }
    if (key === 'Name' && typeof value === 'string' && value.trim()) {
      node.name = value.slice(0, 60);
      send('renameInstance', [id, node.name]);
      return true;
    }
    if (key === 'Parent' && (services.has(String(value)) || nodes.has(String(value)))) {
      node.parentId = value;
      game.reparent(id, value);
      return true;
    }
    if (node.className === 'SurfaceGui') {
      if (key === 'Enabled' && typeof value === 'boolean') { node.enabled = value; game.setVisible(id, value); return true; }
      const props = {};
      if (key === 'CanvasSize' && value?.__type === 'UDim2' && Number.isFinite(value.X?.Offset) && Number.isFinite(value.Y?.Offset)) {
        props.sizingMode = node.sizingMode = 'FixedSize';
        props.canvasWidth = node.canvasWidth = Math.max(1, Math.min(4000, value.X.Offset));
        props.canvasHeight = node.canvasHeight = Math.max(1, Math.min(4000, value.Y.Offset));
        game.setGui(id, props);
        return true;
      }
      if (key === 'Face' && ['Front', 'Back', 'Left', 'Right', 'Top', 'Bottom'].includes(value)) props.face = node.face = value;
      else if (key === 'AlwaysOnTop' && typeof value === 'boolean') props.alwaysOnTop = node.alwaysOnTop = value;
      else if (key === 'SizingMode' && ['PixelsPerStud', 'FixedSize'].includes(value)) props.sizingMode = node.sizingMode = value;
      else if (key === 'PixelsPerStud' && Number.isFinite(Number(value))) props.pixelsPerStud = node.pixelsPerStud = Math.max(1, Math.min(500, Number(value)));
      else return false;
      game.setGui(id, props);
      return true;
    }
    if (value?.__type === 'UDim2' && ['Frame', 'ScrollingFrame', 'TextButton', 'ImageButton', 'TextLabel', 'ImageLabel', 'TextBox'].includes(node.className)) {
      if (key === 'Position') {
        node.x = Number(value.X?.Offset) || 0; node.y = Number(value.Y?.Offset) || 0;
        node.xScale = Number(value.X?.Scale) || 0; node.yScale = Number(value.Y?.Scale) || 0;
        game.setGui(id, { x: node.x, y: node.y, xScale: node.xScale, yScale: node.yScale });
        return true;
      }
      if (key === 'Size') {
        node.width = Math.max(1, Number(value.X?.Offset) || node.width || 1);
        node.height = Math.max(1, Number(value.Y?.Offset) || node.height || 1);
        game.setSize(id, node.width, node.height);
        return true;
      }
    }
    if (['Part', 'SpawnLocation', 'UnionOperation', 'MeshPart', 'Seat', 'VehicleSeat'].includes(node.className)) {
      if (/^(Top|Bottom|Front|Back|Left|Right)Surface$/.test(key) && ['None', 'Smooth', 'Studs', 'Inlet', 'Weld'].includes(value)) {
        const face = key.slice(0, -7);
        node.surfaces ||= {};
        node.surfaces[face] = value;
        game.setPart(id, { surfaces: { [face]: value } });
        return true;
      }
      const partKeys = { Position: 'position', Size: 'size', Orientation: 'rotation', Rotation: 'rotation', Color: 'color', Anchored: 'anchored', CanCollide: 'canCollide', Material: 'material', Transparency: 'transparency', Disabled: 'disabled', MaxSpeed: 'maxSpeed', Torque: 'torque', TurnSpeed: 'turnSpeed' };
      const field = partKeys[key];
      if (!field) return false;
      let next = value;
      if (['position', 'size', 'rotation'].includes(field)) next = finiteVector(rawValue);
      if (field === 'color') next = hexColor(rawValue);
      if (field === 'disabled' && (!['Seat', 'VehicleSeat'].includes(node.className) || typeof next !== 'boolean')) return false;
      if (['maxSpeed', 'torque', 'turnSpeed'].includes(field)) { if (node.className !== 'VehicleSeat' || !Number.isFinite(Number(next))) return false; next = Math.max(0, Math.min({maxSpeed:250,torque:10000,turnSpeed:20}[field], Number(next))); }
      if (field === 'anchored' && typeof next !== 'boolean') return false;
      if (field === 'canCollide' && typeof next !== 'boolean') return false;
      if (field === 'material' && typeof next !== 'string') return false;
      if (field === 'transparency' && (!Number.isFinite(Number(next)) || Number(next) < 0 || Number(next) > 1)) return false;
      if (next == null) return false;
      node[field] = next;
      game.setPart(id, { [field]: next });
      return true;
    }
    if (key === 'Text' && typeof value === 'string') { node.text = value; game.setText(id, value); return true; }
    if (key === 'Visible' && typeof value === 'boolean') { node.visible = value; game.setVisible(id, value); return true; }
    if (key === 'Position' && value && Number.isFinite(value.X) && Number.isFinite(value.Y)) {
      node.x = value.X; node.y = value.Y; game.setPosition(id, value.X, value.Y); return true;
    }
    if (key === 'Size' && value && Number.isFinite(value.X) && Number.isFinite(value.Y)) {
      node.width = value.X; node.height = value.Y; game.setSize(id, value.X, value.Y); return true;
    }
    if (key === 'TextColor3') {
      const color = hexColor(rawValue);
      if (color) { node.textColor = color; send('setTextColor', [id, color]); return true; }
    }
    if (key === 'BackgroundTransparency' && Number.isFinite(Number(value))) {
      node.backgroundTransparency = Math.max(0, Math.min(1, Number(value)));
      game.setGui(id, { backgroundTransparency: node.backgroundTransparency }); return true;
    }
    if (key === 'BackgroundColor') {
      const color = hexColor(rawValue);
      if (color) { node.backgroundColor = color; game.setColor(id, color); return true; }
    }
    return false;
  };
  const create = (className, parent) => {
    const guiClass = ['ScreenGui', 'SurfaceGui', 'Frame', 'TextLabel', 'TextButton', 'ImageButton', 'ImageLabel', 'TextBox', 'ScrollingFrame'].includes(className);
    const instanceClass = ['Folder', 'Team', 'NumberValue', 'IntValue', 'StringValue', 'BoolValue'].includes(className);
    if (!guiClass && !instanceClass && !['Part', 'SpawnLocation', 'Seat', 'VehicleSeat'].includes(className) || nodes.size >= 2000) return null;
    const parentId = parent || (guiClass ? 'startergui' : className === 'Team' ? 'teams' : instanceClass ? 'players' : 'workspace');
    if (!guiClass && parentId !== 'workspace') return null;
    const id = `luau-${Date.now().toString(36)}-${++nextPartId}`;
    if (guiClass) {
      const node = { id, name: className, className, parentId, x: 80, y: 80, width: 180, height: 48,
        text: '', visible: true, backgroundColor: '#ffffff', textColor: '#111111', backgroundTransparency: 0 };
      nodes.set(id, node);
      send('createGui', [id, className, parentId]);
      return id;
    }
    if (instanceClass) {
      const defaults = { Folder: {}, Team: { teamColor: '#fd2943', autoAssignable: true }, NumberValue: { value: 0 }, IntValue: { value: 0 }, StringValue: { value: '' }, BoolValue: { value: false } }[className];
      nodes.set(id, { id, name: className, className, parentId, ...defaults });
      send('createInstance', [id, className, className, parentId, defaults]);
      return id;
    }
    const node = {
      id, name: className, className, parentId,
      position: [0, 5, 0], size: [4, 1, 4], rotation: [0, 0, 0],
      color: '#c0c0c0', material: 'Plastic', anchored: true, canCollide: true, transparency: 0
    };
    if (['Seat', 'VehicleSeat'].includes(className)) Object.assign(node, { size: [2, 1, 2], disabled: false, color: className === 'Seat' ? '#0d69ac' : '#1b2a35', ...(className === 'VehicleSeat' ? { maxSpeed: 25, torque: 10, turnSpeed: 1 } : {}) });
    nodes.set(id, node);
    send('createPart', [id, parentId, className]);
    return id;
  };
  const clone = (id, parent) => {
    const source = nodes.get(String(id));
    if (!source || !['Part', 'SpawnLocation', 'Seat', 'VehicleSeat'].includes(source.className)) return null;
    const copyId = create(source.className, parent || source.parentId);
    if (!copyId) return null;
    const copy = nodes.get(copyId);
    for (const field of ['name', 'position', 'size', 'rotation', 'color', 'material', 'anchored', 'canCollide', 'transparency', 'surfaces', 'disabled', 'maxSpeed', 'torque', 'turnSpeed']) {
      copy[field] = Array.isArray(source[field]) ? [...source[field]] : field === 'surfaces' ? { ...(source.surfaces || {}) } : source[field];
    }
    send('renameInstance', [copyId, copy.name]);
    game.setPart(copyId, { position: copy.position, size: copy.size, rotation: copy.rotation, color: copy.color,
      material: copy.material, anchored: copy.anchored, canCollide: copy.canCollide, transparency: copy.transparency, surfaces: copy.surfaces, disabled: copy.disabled, maxSpeed: copy.maxSpeed, torque: copy.torque, turnSpeed: copy.turnSpeed });
    return copyId;
  };
  const destroy = id => { nodes.delete(String(id)); game.destroy(String(id)); };
  const host = Object.freeze({
    get, set, create, clone, destroy,
    sleep(seconds) { return new Promise(resolve => setTimeout(resolve, Math.max(0, Math.min(30, Number(seconds) || 0)) * 1000)); },
    dataStore(input) { return window.__larpbloxDataStoreCall(input); },
    delay(seconds, callback) { setTimeout(() => callback(), Math.max(0, Math.min(30, Number(seconds) || 0)) * 1000); },
    find(parent, name, recursive = false) {
      const queue = children(String(parent));
      while (queue.length) {
        const node = queue.shift();
        if (node.name === String(name)) return node.id;
        if (recursive) queue.push(...children(node.id));
      }
      return null;
    },
    count(parent) { return children(String(parent)).length; },
    child(parent, index) { return children(String(parent))[Number(index) - 1]?.id || null; }
  });
  return { host, bootstrap: window.LARPBLOX_LUAU_BOOTSTRAP };
};

window.LARPBLOX_LUAU_BOOTSTRAP = String.raw`
local host = __host
local api = __game

Vector3 = {}
local vectorMeta = {}
vectorMeta.__index = function(value, key)
  if key == "Magnitude" then return math.sqrt(value.X * value.X + value.Y * value.Y + value.Z * value.Z) end
  if key == "Unit" then
    local length = math.sqrt(value.X * value.X + value.Y * value.Y + value.Z * value.Z)
    if length == 0 then return Vector3.new(0, 0, 0) end
    return Vector3.new(value.X / length, value.Y / length, value.Z / length)
  end
  if key == "Dot" then return function(_, other) return value.X * other.X + value.Y * other.Y + value.Z * other.Z end end
  if key == "Cross" then return function(_, other)
    return Vector3.new(value.Y * other.Z - value.Z * other.Y, value.Z * other.X - value.X * other.Z, value.X * other.Y - value.Y * other.X)
  end end
  if key == "Lerp" then return function(_, other, alpha) return value + (other - value) * math.clamp(tonumber(alpha) or 0, 0, 1) end end
end
vectorMeta.__add = function(a, b) return Vector3.new(a.X + b.X, a.Y + b.Y, a.Z + b.Z) end
vectorMeta.__sub = function(a, b) return Vector3.new(a.X - b.X, a.Y - b.Y, a.Z - b.Z) end
vectorMeta.__unm = function(a) return Vector3.new(-a.X, -a.Y, -a.Z) end
vectorMeta.__mul = function(a, b)
  if type(a) == "number" then return Vector3.new(a * b.X, a * b.Y, a * b.Z) end
  if type(b) == "number" then return Vector3.new(a.X * b, a.Y * b, a.Z * b) end
  error("Vector3 multiplication needs a number", 2)
end
vectorMeta.__div = function(a, b) return Vector3.new(a.X / b, a.Y / b, a.Z / b) end
function Vector3.new(x, y, z)
  return setmetatable({ X = tonumber(x) or 0, Y = tonumber(y) or 0, Z = tonumber(z) or 0 }, vectorMeta)
end

Color3 = {}
function Color3.new(r, g, b)
  return { R = tonumber(r) or 0, G = tonumber(g) or 0, B = tonumber(b) or 0 }
end
function Color3.fromRGB(r, g, b)
  return Color3.new((tonumber(r) or 0) / 255, (tonumber(g) or 0) / 255, (tonumber(b) or 0) / 255)
end
function Color3.fromHex(hex)
  if type(hex) ~= "string" or #hex ~= 7 then return Color3.new(1, 1, 1) end
  return Color3.fromRGB(tonumber(hex:sub(2, 3), 16), tonumber(hex:sub(4, 5), 16), tonumber(hex:sub(6, 7), 16))
end
function Color3.toHex(color)
  return string.format("#%02X%02X%02X", math.floor(math.clamp(color.R, 0, 1) * 255 + .5),
    math.floor(math.clamp(color.G, 0, 1) * 255 + .5), math.floor(math.clamp(color.B, 0, 1) * 255 + .5))
end

local legacyTeamColors = {
  ["Bright red"] = "#fd2943", ["Bright blue"] = "#01a2ff", ["Bright green"] = "#02b857",
  ["Bright violet"] = "#6b327c", ["Bright orange"] = "#da8541", ["Bright yellow"] = "#f5cd30",
  ["Light reddish violet"] = "#e8bac8", ["Brick yellow"] = "#d7c59a", ["Really red"] = "#fd2943",
  ["Really blue"] = "#01a2ff", ["Lime green"] = "#02b857", ["Royal purple"] = "#6b327c"
}
BrickColor = {}
function BrickColor.new(value)
  if type(value) == "table" and value.R then return { Name = "Custom", Color = value } end
  local name = tostring(value or "Bright red")
  local color = legacyTeamColors[name] or "#fd2943"
  return { Name = name, Color = Color3.fromHex(color) }
end

CFrame = {}
local cframeMeta = {}
cframeMeta.__mul = function(a, b) return CFrame.new(a.Position + b.Position) end
function CFrame.new(x, y, z)
  local position = type(x) == "table" and x.X and x or Vector3.new(x, y, z)
  return setmetatable({ Position = position }, cframeMeta)
end

Enum = {
  SurfaceType = { Smooth = "Smooth", Studs = "Studs", Inlet = "Inlet", Weld = "Weld" },
  Material = {}, TeamColor = {}
}
for name, hex in pairs(legacyTeamColors) do Enum.TeamColor[name:gsub("[^%w]", "")] = BrickColor.new(name) end
for _, name in ipairs({ "Plastic", "SmoothPlastic", "Wood", "WoodPlanks", "Brick", "Concrete", "Metal",
  "DiamondPlate", "CorrodedMetal", "Grass", "Sand", "Slate", "Cobblestone", "Pebble", "Granite",
  "Marble", "Fabric", "Ice", "Aluminum", "Neon" }) do Enum.Material[name] = name end

UDim2 = {}
function UDim2.new(xScale, xOffset, yScale, yOffset)
  return { __type = "UDim2", X = { Scale = tonumber(xScale) or 0, Offset = tonumber(xOffset) or 0 }, Y = { Scale = tonumber(yScale) or 0, Offset = tonumber(yOffset) or 0 } }
end

task = {}
function task.wait(seconds) return host.sleep(seconds or 0) end
function task.delay(seconds, callback) host.delay(seconds, callback) end
function task.spawn(callback) host.delay(0, callback) end
wait = task.wait
local activeTeam = nil
local activeRespawn = nil
local wrap
local localPlayer = setmetatable({ Id = "players", Name = "Player", UserId = 0 }, {
  __index = function(_, key)
    if key == "Character" then return wrap("local-player-character") end
    if key == "Team" then return activeTeam end
    if key == "TeamColor" then return activeTeam and activeTeam.TeamColor or BrickColor.new("Bright red") end
    if key == "RespawnLocation" then return activeRespawn end
    if (key == "leaderstats" or key == "Leaderstats") and wrap then return wrap(host.find("players", "leaderstats")) end
  end,
  __newindex = function(self, key, value)
    if key == "Team" then activeTeam = value; if value then api.setTeam(value.Id) end; return end
    if key == "RespawnLocation" then activeRespawn = value; if value then api.setCheckpoint(value.Id) end; return end
    rawset(self, key, value)
  end
})

wrap = function(id)
  if not id then return nil end
  return setmetatable({}, {
    __index = function(_, key)
      if key == "Id" then return id end
      if id == "players" and key == "LocalPlayer" then return localPlayer end
      if id == "players" and key == "GetPlayers" then return function() return { localPlayer } end end
      if id == "players" and key == "PlayerAdded" then return { Connect = function(_, callback)
        local fired = false
        local function deliver() if not fired then fired = true; callback(localPlayer) end end
        api.on("playerAdded", deliver); host.delay(0, deliver)
      end } end
      if id == "teams" and key == "GetTeams" then return function() local result = {}; for index = 1, host.count(id) do result[index] = wrap(host.child(id, index)) end; return result end end
      if key == "FindFirstChild" then
        return function(_, name, recursive) return wrap(host.find(id, name, recursive == true)) end
      end
      if key == "WaitForChild" then
        return function(_, name) return wrap(host.find(id, name)) end
      end
      if key == "GetChildren" then
        return function()
          local result = {}
          for index = 1, host.count(id) do result[index] = wrap(host.child(id, index)) end
          return result
        end
      end
      if key == "GetDescendants" then
        return function()
          local result = {}
          local function append(parent)
            for index = 1, host.count(parent) do
              local child = host.child(parent, index)
              table.insert(result, wrap(child))
              append(child)
            end
          end
          append(id)
          return result
        end
      end
      if key == "Clone" then return function() return wrap(host.clone(id)) end end
      if key == "Destroy" then return function() host.destroy(id) end end
      if key == "IsA" then
        return function(_, className)
          local node = host.get(id)
          if node == nil then return false end
          if node.ClassName == className then return true end
          if className == "BasePart" then return node.ClassName == "Part" or node.ClassName == "Seat" or node.ClassName == "VehicleSeat" or node.ClassName == "SpawnLocation" or node.ClassName == "MeshPart" or node.ClassName == "UnionOperation" end
          return className == "Part" and (node.ClassName == "Seat" or node.ClassName == "SpawnLocation")
        end
      end
      if key == "Touched" or key == "Clicked" then
        return { Connect = function(_, callback)
          api.on(key == "Touched" and "partTouch" or "partClick", id, callback)
        end }
      end
      local node = host.get(id)
      if not node then return nil end
      if key == "MoveTo" and node.ClassName == "Humanoid" then
        return function(_, location)
          if type(location) == "table" and location.X and location.Y and location.Z then
            api.moveCharacterTo(node.ParentId, { location.X, location.Y, location.Z })
          end
        end
      end
      if key == "Parent" then return wrap(node.ParentId) end
      if key == "TeamColor" then return Color3.fromHex(node.TeamColor) end
      if key == "Color" then return Color3.fromHex(node.Color) end
      if key == "BackgroundColor" then return Color3.fromHex(node.BackgroundColor) end
      if key == "Position" then
        if node.ClassName == "SurfaceGui" or node.ClassName == "Frame" or node.ClassName == "ScrollingFrame" or node.ClassName == "TextButton" or node.ClassName == "ImageButton" or node.ClassName == "TextLabel" or node.ClassName == "ImageLabel" or node.ClassName == "TextBox" then
          return UDim2.new(node.XScale or 0, node.x or 0, node.YScale or 0, node.y or 0)
        end
        return Vector3.new(node.Position.X, node.Position.Y, node.Position.Z)
      end
      if key == "CFrame" then return CFrame.new(node.Position.X, node.Position.Y, node.Position.Z) end
      if key == "Size" then
        if node.ClassName == "SurfaceGui" or node.ClassName == "Frame" or node.ClassName == "ScrollingFrame" or node.ClassName == "TextButton" or node.ClassName == "ImageButton" or node.ClassName == "TextLabel" or node.ClassName == "ImageLabel" or node.ClassName == "TextBox" then
          return UDim2.new(0, node.width or node.canvasWidth or 0, 0, node.height or node.canvasHeight or 0)
        end
        return Vector3.new(node.Size.X, node.Size.Y, node.Size.Z)
      end
      if key == "Orientation" or key == "Rotation" then
        return Vector3.new(node.Orientation.X, node.Orientation.Y, node.Orientation.Z)
      end
      local value = node[key]
      if value ~= nil then return value end
      return wrap(host.find(id, key))
    end,
    __newindex = function(_, key, value)
      if key == "Parent" then value = value and value.Id or nil end
      if key == "CFrame" then key = "Position"; value = value.Position end
      if not host.set(id, key, value) then error("Unsupported property: " .. tostring(key), 2) end
    end
  })
end

for index = 1, host.count("teams") do
  local candidate = wrap(host.child("teams", index))
  if candidate and candidate.AutoAssignable ~= false then activeTeam = candidate; break end
end
api.on("teamChanged", function(event) if event and event.id then activeTeam = wrap(event.id) end end)

workspace = wrap("workspace")
script = {
  Id = __script.id,
  Name = __script.name,
  ClassName = __script.className,
  Parent = wrap(__script.parentId)
}
Instance = {}
function Instance.new(className, parent)
  local id = host.create(className, parent and parent.Id or "workspace")
  if not id then error("Unsupported Instance class or parent", 2) end
  return wrap(id)
end

game = setmetatable({}, { __index = function(_, key)
  if key == "GetService" then
    return function(_, name)
      if name == "DataStoreService" then
        return {
          GetDataStore = function(_, storeName, scope)
            storeName = tostring(storeName or "")
            scope = tostring(scope or "global")
            if #storeName < 1 or #storeName > 50 or #scope < 1 or #scope > 50 then
              error("DataStore name and scope must be 1 to 50 characters long.", 2)
            end
            local store = { Name = storeName, Scope = scope }
            local function validateKey(key)
              key = tostring(key or "")
              if #key < 1 or #key > 50 then error("DataStore keys must be 1 to 50 characters long.", 3) end
              return key
            end
            function store:GetAsync(key)
              local result = host.dataStore({ operation = "get", store = storeName, scope = scope, key = validateKey(key) })
              if result.found then return result.value end
              return nil
            end
            function store:SetAsync(key, value)
              host.dataStore({ operation = "set", store = storeName, scope = scope, key = validateKey(key), value = value })
            end
            function store:RemoveAsync(key)
              local result = host.dataStore({ operation = "remove", store = storeName, scope = scope, key = validateKey(key) })
              if result.found then return result.value end
              return nil
            end
            function store:IncrementAsync(key, delta)
              delta = tonumber(delta) or 1
              for attempt = 1, 5 do
                local currentResult = host.dataStore({ operation = "get", store = storeName, scope = scope, key = validateKey(key) })
                local current = 0
                if currentResult.found and tonumber(currentResult.value) then current = tonumber(currentResult.value) end
                local nextValue = current + delta
                local saved = host.dataStore({ operation = "update", store = storeName, scope = scope, key = validateKey(key), value = nextValue, expectedPresent = currentResult.found, expectedJson = currentResult.valueJson })
                if saved.updated then return nextValue end
              end
              error("DataStore update conflict. Try again.", 2)
            end
            function store:UpdateAsync(key, callback)
              if type(callback) ~= "function" then error("UpdateAsync requires a callback", 2) end
              for attempt = 1, 5 do
                local currentResult = host.dataStore({ operation = "get", store = storeName, scope = scope, key = validateKey(key) })
                local current = nil
                if currentResult.found then current = currentResult.value end
                local nextValue = callback(current)
                if nextValue == nil then return nil end
                local saved = host.dataStore({ operation = "update", store = storeName, scope = scope, key = validateKey(key), value = nextValue, expectedPresent = currentResult.found, expectedJson = currentResult.valueJson })
                if saved.updated then return nextValue end
              end
              error("DataStore update conflict. Try again.", 2)
            end
            return store
          end
        }
      end
      if name == "BadgeService" then
        local function award(_, userId, badgeId)
          if userId ~= localPlayer.UserId then error("Only the current player can receive a badge from this script", 2) end
          return api.awardBadge(tostring(badgeId))
        end
        return { AwardBadge = award, AwardBadgeAsync = award }
      end
      if name == "Workspace" then return workspace end
      if name == "Teams" then return wrap("teams") end
      if name == "Players" then return wrap("players") end
      if name == "StarterGui" then return wrap("startergui") end
      if name == "StarterPack" then return wrap("starterpack") end
      if name == "StarterPlayer" then return wrap("starterplayer") end
      if name == "ServerStorage" then return wrap("serverstorage") end
      if name == "ServerScriptService" then return wrap("serverscriptservice") end
      if name == "StarterPlayerScripts" then return wrap("starterplayerscripts") end
      if name == "StarterCharacterScripts" then return wrap("startercharacterscripts") end
      return nil
    end
  end
  if key == "Workspace" then return workspace end
  if key == "Teams" then return wrap("teams") end
  if key == "Players" then return wrap("players") end
  return api[key]
end })

print = function(...)
  local values = {}
  for index = 1, select("#", ...) do values[index] = tostring(select(index, ...)) end
  api.log(table.concat(values, " "))
end
warn = print
`;
