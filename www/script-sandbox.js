const handlers = new Map();
const eventHandlers = new Map();
const pendingQueries = new Map();
let nextQueryId = 1;
const pendingBadgeCalls = new Map();
let nextBadgeId = 1;
const pendingDataStoreCalls = new Map();
let nextDataStoreCallId = 1;
function queryInstance(action, target) {
  return new Promise(resolve => {
    const requestId = nextQueryId++;
    const timer = setTimeout(() => { pendingQueries.delete(requestId); resolve(false); }, 2000);
    pendingQueries.set(requestId, value => { clearTimeout(timer); resolve(value === true); });
    window.parent.postMessage({ type: 'larpblox:script-query', requestId, action, target: String(target || '') }, '*');
  });
}
function transferable(value, depth = 0) {
  if (depth > 8 || value == null || typeof value !== 'object') return value;
  if (Array.isArray(value)) return value.map(item => transferable(item, depth + 1));
  if (typeof value.get === 'function' && typeof value[Symbol.iterator] === 'function') {
    const entries = [...value].map(([key, item]) => [key, transferable(item, depth + 1)]);
    if (entries.length && entries.every(([key]) => Number.isInteger(key) && key >= 1 && key <= entries.length)) return entries.sort((a, b) => a[0] - b[0]).map(([, item]) => item);
    return Object.fromEntries(entries.map(([key, item]) => [String(key), item]));
  }
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, transferable(item, depth + 1)]));
}
const send = (action, args) => window.parent.postMessage({ type: 'larpblox:script-command', action, args: args.map(arg => transferable(arg)) }, '*');
function dataStoreCall(input) {
  return new Promise((resolve, reject) => {
    const requestId = nextDataStoreCallId++;
    pendingDataStoreCalls.set(requestId, { resolve, reject });
    window.parent.postMessage({ type: 'larpblox:datastore', requestId, input: transferable(input) }, '*');
    setTimeout(() => {
      const pending = pendingDataStoreCalls.get(requestId);
      if (pending) { pendingDataStoreCalls.delete(requestId); reject(new Error('DataStoreService request timed out.')); }
    }, 10000);
  });
}
window.__larpbloxDataStoreCall = dataStoreCall;
const game = Object.freeze({
  awardBadge(badgeId) {
    return new Promise((resolve, reject) => {
      const requestId = nextBadgeId++;
      const timer = setTimeout(() => { pendingBadgeCalls.delete(requestId); reject(new Error('Badge award timed out.')); }, 20000);
      pendingBadgeCalls.set(requestId, { resolve, reject, timer });
      window.parent.postMessage({ type: 'larpblox:award-badge', requestId, badgeId: String(badgeId) }, '*');
    });
  },
  dataStore(name, scope = 'global') {
    const store = String(name || ''), storeScope = String(scope || 'global');
    if (!store || store.length > 50 || !storeScope || storeScope.length > 50) throw new Error('DataStore name and scope must be 1 to 50 characters.');
    const request = (operation, key, extra = {}) => {
      const entryKey = String(key || '');
      if (!entryKey || entryKey.length > 50) throw new Error('DataStore key must be 1 to 50 characters.');
      return dataStoreCall({ operation, store, scope: storeScope, key: entryKey, ...extra });
    };
    return Object.freeze({
      async get(key) { const result = await request('get', key); return result.found ? result.value : null; },
      async set(key, value) { await request('set', key, { value }); return value; },
      async remove(key) { const result = await request('remove', key); return result.found ? result.value : null; },
      async increment(key, delta = 1) {
        if (!Number.isFinite(delta)) throw new Error('Increment must be a finite number.');
        for (let attempt = 0; attempt < 5; attempt++) {
          const current = await request('get', key);
          const next = (Number(current.value) || 0) + delta;
          const saved = await request('update', key, { value: next, expectedPresent: current.found, expectedJson: current.valueJson });
          if (saved.updated) return next;
        }
        throw new Error('DataStore update conflict. Try again.');
      },
      async update(key, change) {
        if (typeof change !== 'function') throw new Error('Update needs a function.');
        for (let attempt = 0; attempt < 5; attempt++) {
          const current = await request('get', key);
          const next = await change(current.found ? current.value : null);
          if (next === undefined) return current.found ? current.value : null;
          const saved = await request('update', key, { value: next, expectedPresent: current.found, expectedJson: current.valueJson });
          if (saved.updated) return next;
        }
        throw new Error('DataStore update conflict. Try again.');
      }
    });
  },
  create(className, name, parent, properties = {}) { send('create', [className, name, parent, properties]); },
  createPart(properties = {}) {
    const id = `script-${crypto.randomUUID()}`;
    const className = ['Seat', 'VehicleSeat', 'SpawnLocation'].includes(properties.className) ? properties.className : 'Part';
    send('createPart', [id, 'workspace', className, properties.name || (className === 'Part' ? 'Script Part' : className), properties]);
    return id;
  },
  setText(target, text) { send('setText', [target, text]); },
  appendText(target, text) { send('appendText', [target, text]); },
  setVisible(target, visible) { send('setVisible', [target, visible]); },
  toggleVisible(target) { send('toggleVisible', [target]); },
  setColor(target, color) { send('setColor', [target, color]); },
  setTextColor(target, color) { send('setTextColor', [target, color]); },
  setGui(target, properties) { send('setGui', [target, properties]); },
  setImage(target, image) { send('setImage', [target, image]); },
  setPosition(target, x, y) { send('setPosition', [target, x, y]); },
  setSize(target, width, height) { send('setSize', [target, width, height]); },
  setPart(target, properties) { send('setPart', [target, properties]); },
  setVelocity(target, x, y, z) { send('setVelocity', [target, [x, y, z]]); },
  applyImpulse(target, x, y, z) { send('applyImpulse', [target, [x, y, z]]); },
  setLight(target, properties) { send('setLight', [target, properties]); },
  setEffect(target, properties) { send('setEffect', [target, properties]); },
  tweenPart(target, properties, seconds = 1) { send('tweenPart', [target, properties, seconds]); },
  reparent(target, parent) { send('reparentInstance', [target, parent]); },
  hint(text) { send('hint', [text]); },
  message(text, duration = 3000) { send('message', [text, duration]); },
  playSound(target) { send('playSound', [target]); },
  stopSound(target) { send('stopSound', [target]); },
  playAnimation(target) { send('playAnimation', [target]); },
  stopAnimation() { send('stopAnimation', []); },
  setSoundVolume(target, volume) { send('setSoundVolume', [target, volume]); },
  teleportPlayer(x, y, z) { send('teleportPlayer', [x, y, z]); },
  setPlayerGravity(value) { send('setPlayerSetting', ['gravity', value, 'player']); },
  setPlayerWalkSpeed(value) { send('setPlayerSetting', ['walkSpeed', value, 'player']); },
  setPlayerJumpPower(value) { send('setPlayerSetting', ['jumpPower', value, 'player']); },
  setEveryoneGravity(value) { send('setPlayerSetting', ['gravity', value, 'everyone']); },
  setEveryoneWalkSpeed(value) { send('setPlayerSetting', ['walkSpeed', value, 'everyone']); },
  setEveryoneJumpPower(value) { send('setPlayerSetting', ['jumpPower', value, 'everyone']); },
  damagePlayer(amount) { send('damagePlayer', [amount]); },
  healPlayer(amount) { send('healPlayer', [amount]); },
  jumpPlayer() { send('jumpPlayer', []); },
  equipTool(target) { send('equipTool', [target]); },
  unequipTool() { send('unequipTool', []); },
  setCheckpoint(target) { send('setCheckpoint', [target]); },
  setPlayerModel(target) { send('setPlayerModel', [String(target)]); },
  setCharacter(target, properties) { send('setCharacter', [target, properties]); },
  setCharacterWalkSpeed(target, speed) { send('setCharacter', [target, { walkSpeed: speed }]); },
  followCharacter(target) { send('setCharacter', [target, { npcBehavior: 'follow', animations: true }]); },
  moveCharacterTo(target, position) { send('setCharacter', [target, { npcBehavior: 'moveTo', moveTarget: position, animations: true }]); },
  stopCharacterFollowing(target) { send('setCharacter', [target, { npcBehavior: 'none' }]); },
  setCharacterTouchDamage(target, amount) { send('setCharacter', [target, { touchDamage: amount }]); },
  setTeam(target) { send('setPlayerTeam', [target]); },
  addValue(target, amount) { send('addValue', [target, amount]); },
  setValue(target, value) { send('setValue', [target, value]); },
  createCheckpoint(properties = {}) { const id = `luau-${crypto.randomUUID()}`; send('createPart', [id, 'workspace', 'SpawnLocation', properties.name || 'Checkpoint', properties]); return id; },
  destroy(target) { send('destroyInstance', [target]); },
  isDestroyed(target) { return queryInstance('isDestroyed', target); },
  exists(target) { return queryInstance('exists', target); },
  isVisible(target) { return queryInstance('isVisible', target); },
  isAnchored(target) { return queryInstance('isAnchored', target); },
  isCollidable(target) { return queryInstance('isCollidable', target); },
  on(eventName, target, callback) {
    if (typeof target === 'function') { callback = target; target = ''; }
    if (typeof callback !== 'function') return;
    if (eventName === 'start') {
      Promise.resolve().then(callback).catch(error => game.log(`start: ${error?.message || error}`));
      return;
    }
    const key = `${String(eventName)}:${String(target || '')}`;
    if (!eventHandlers.has(key)) eventHandlers.set(key, []);
    eventHandlers.get(key).push(callback);
  },
  onClick(target, callback) {
    if (typeof callback !== 'function') return;
    const key = String(target);
    if (!handlers.has(key)) handlers.set(key, []);
    handlers.get(key).push(callback);
    const partKey = `partClick:${key}`;
    if (!eventHandlers.has(partKey)) eventHandlers.set(partKey, []);
    eventHandlers.get(partKey).push(callback);
  },
  log(...values) { send('log', [values.map(value => String(value)).join(' ')]); }
});
const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
const activeLuauStates = [];
let luauLoaderPromise;
let luaLoaderPromise;
const activeLuaStates = [];
function ensureLuaLoader() {
  return luaLoaderPromise ||= new Promise((resolve, reject) => {
    const tag = document.createElement('script');
    tag.src = 'vendor/fengari-web.js';
    tag.onload = () => window.fengari ? resolve(window.fengari) : reject(new Error('Lua runtime did not initialize.'));
    tag.onerror = () => reject(new Error('Lua runtime could not load.'));
    document.head.append(tag);
  });
}
function ensureLuauLoader() {
  return luauLoaderPromise ||= new Promise((resolve, reject) => {
    const tag = document.createElement('script');
    tag.src = 'vendor/luau-web-loader.js';
    tag.onload = resolve;
    tag.onerror = () => reject(new Error('Luau runtime could not load.'));
    document.head.append(tag);
  });
}
function numbers(value, count) {
  const points = String(value).split(',').map(item => Number(item.trim()));
  return points.length === count && points.every(Number.isFinite) ? points : null;
}
function interpolate(value, variables) {
  return String(value || '').replace(/\{([A-Za-z_][\w ]{0,39})\}/g, (_, name) => String(variables.get(name.trim()) ?? ''));
}
async function runAction(rule, variables, script) {
  if (String(rule.action).startsWith('setEveryone') && script.className !== 'Script')
    throw new Error('Everyone movement blocks require a Script.');
  const target = String(rule.actionTarget || '').trim();
  const value = interpolate(rule.value, variables);
  switch (rule.action) {
    case 'hint': game.hint(value); break;
    case 'message': game.message(value); break;
    case 'log': game.log(value); break;
    case 'wait': await new Promise(resolve => setTimeout(resolve, Math.max(0, Math.min(30000, Number(value) * 1000 || 0)))); break;
    case 'setVariable': if (target) variables.set(target.slice(0, 40), value); break;
    case 'changeVariable': if (target && Number.isFinite(Number(value))) variables.set(target.slice(0, 40), Math.max(-1e9, Math.min(1e9, (Number(variables.get(target)) || 0) + Number(value)))); break;
    case 'subtractVariable': if (target && Number.isFinite(Number(value))) variables.set(target.slice(0, 40), Math.max(-1e9, Math.min(1e9, (Number(variables.get(target)) || 0) - Number(value)))); break;
    case 'multiplyVariable': if (target && Number.isFinite(Number(value))) variables.set(target.slice(0, 40), Math.max(-1e9, Math.min(1e9, (Number(variables.get(target)) || 0) * Number(value)))); break;
    case 'setVariableRandom': { const range = numbers(value, 2); if (target && range) { const min = Math.max(-1e9, Math.min(...range)), max = Math.min(1e9, Math.max(...range)); variables.set(target.slice(0, 40), Math.floor(Math.random() * Math.max(0, max - min + 1)) + min); } break; }
    case 'showVariable': if (target) game.hint(String(variables.get(target) ?? '')); break;
    case 'destroyInstance': if (target) game.destroy(target); break;
    case 'reparentInstance': if (target) game.reparent(target, value); break;
    case 'setText': if (target) game.setText(target, value); break;
    case 'setNoticeText': if (target) game.setText(target, value); break;
    case 'appendText': if (target) send('appendText', [target, value]); break;
    case 'show': if (target) game.setVisible(target, true); break;
    case 'hide': if (target) game.setVisible(target, false); break;
    case 'toggle': if (target) send('toggleVisible', [target]); break;
    case 'setColor': if (target && /^#[0-9a-f]{6}$/i.test(value)) game.setColor(target, value); break;
    case 'setTextColor': if (target && /^#[0-9a-f]{6}$/i.test(value)) send('setTextColor', [target, value]); break;
    case 'setTextSize': if (target && Number.isFinite(Number(value))) game.setGui(target, { textSize: Number(value) }); break;
    case 'setUITransparency': if (target && Number.isFinite(Number(value))) game.setGui(target, { backgroundTransparency: Number(value) }); break;
    case 'setOutlineColor': if (target && /^#[0-9a-f]{6}$/i.test(value)) game.setGui(target, { outlineColor: value }); break;
    case 'setOutlineWidth': if (target && Number.isFinite(Number(value))) game.setGui(target, { outlineWidth: Number(value) }); break;
    case 'setImage': if (target) game.setImage(target, value); break;
    case 'setPartColor': if (target && /^#[0-9a-f]{6}$/i.test(value)) game.setPart(target, { color: value }); break;
    case 'spawnPart': if (numbers(value, 3)) game.createPart({ name: 'Falling Part', position: numbers(value, 3), size: [2, 2, 2], color: '#f59e0b', anchored: false }); break;
    case 'setPartVelocity': if (target && numbers(value, 3)) game.setVelocity(target, ...numbers(value, 3)); break;
    case 'applyPartImpulse': if (target && numbers(value, 3)) game.applyImpulse(target, ...numbers(value, 3)); break;
    case 'moveUI': if (target && numbers(value, 2)) game.setPosition(target, ...numbers(value, 2)); break;
    case 'resizeUI': if (target && numbers(value, 2)) game.setSize(target, ...numbers(value, 2)); break;
    case 'movePart': if (target && numbers(value, 3)) game.setPart(target, { position: numbers(value, 3) }); break;
    case 'resizePart': if (target && numbers(value, 3)) game.setPart(target, { size: numbers(value, 3) }); break;
    case 'resizePartSmooth': if (target && numbers(value, 4)) { const [x, y, z, seconds] = numbers(value, 4); const duration = Math.max(.01, Math.min(30, seconds)); game.tweenPart(target, { size: [x, y, z] }, duration); await new Promise(resolve => setTimeout(resolve, duration * 1000)); } break;
    case 'movePartSmooth': if (target && numbers(value, 4)) { const [x, y, z, seconds] = numbers(value, 4); const duration = Math.max(.01, Math.min(30, seconds)); game.tweenPart(target, { position: [x, y, z] }, duration); await new Promise(resolve => setTimeout(resolve, duration * 1000)); } break;
    case 'rotatePart': if (target && numbers(value, 3)) game.setPart(target, { rotation: numbers(value, 3) }); break;
    case 'rotatePartSmooth': if (target && numbers(value, 4)) { const [x, y, z, seconds] = numbers(value, 4); const duration = Math.max(.01, Math.min(30, seconds)); game.tweenPart(target, { rotation: [x, y, z] }, duration); await new Promise(resolve => setTimeout(resolve, duration * 1000)); } break;
    case 'anchorPart': if (target) game.setPart(target, { anchored: true }); break;
    case 'unanchorPart': if (target) game.setPart(target, { anchored: false }); break;
    case 'togglePartAnchored': if (target) game.setPart(target, { anchored: !await game.isAnchored(target) }); break;
    case 'togglePartCollision': if (target) game.setPart(target, { canCollide: !await game.isCollidable(target) }); break;
    case 'setMaterial': if (target) game.setPart(target, { material: value }); break;
    case 'setPartTransparency': if (target && Number.isFinite(Number(value))) game.setPart(target, { transparency: Number(value) }); break;
    case 'setPartTransparencySmooth': if (target && numbers(value, 2)) { const [transparency, seconds] = numbers(value, 2); const duration = Math.max(.01, Math.min(30, seconds)); game.tweenPart(target, { transparency }, duration); await new Promise(resolve => setTimeout(resolve, duration * 1000)); } break;
    case 'setPartCollision': if (target) game.setPart(target, { canCollide: !/^\s*false\s*$/i.test(value) }); break;
    case 'setLightEnabled': if (target) game.setLight(target, { enabled: !/^\s*false\s*$/i.test(value) }); break;
    case 'setLightBrightness': if (target && Number.isFinite(Number(value))) game.setLight(target, { brightness: Number(value) }); break;
    case 'setLightRange': if (target && Number.isFinite(Number(value))) game.setLight(target, { range: Number(value) }); break;
    case 'setLightColor': if (target && /^#[0-9a-f]{6}$/i.test(value)) game.setLight(target, { color: value }); break;
    case 'setValue': if (target) send('setValue', [target, value]); break;
    case 'enableEffect': if (target) game.setEffect(target, { enabled: true }); break;
    case 'disableEffect': if (target) game.setEffect(target, { enabled: false }); break;
    case 'playSound': if (target) game.playSound(target); break;
    case 'playAnimation': if (target) send('playAnimation', [target]); break;
    case 'stopAnimation': send('stopAnimation', []); break;
    case 'stopSound': if (target) game.stopSound(target); break;
    case 'setSoundVolume': if (target && Number.isFinite(Number(value))) game.setSoundVolume(target, Number(value)); break;
    case 'equipTool': if (target) game.equipTool(target); break;
    case 'unequipTool': game.unequipTool(); break;
    case 'awardBadge': await game.awardBadge(value); break;
    case 'setPlayerModel': if (target) game.setPlayerModel(target); break;
    case 'teleportPlayer': if (numbers(value, 3)) game.teleportPlayer(...numbers(value, 3)); break;
    case 'setPlayerGravity': if (Number.isFinite(Number(value))) game.setPlayerGravity(Number(value)); break;
    case 'setPlayerWalkSpeed': if (Number.isFinite(Number(value))) game.setPlayerWalkSpeed(Number(value)); break;
    case 'setPlayerJumpPower': if (Number.isFinite(Number(value))) game.setPlayerJumpPower(Number(value)); break;
    case 'setEveryoneGravity': if (script.className === 'Script' && Number.isFinite(Number(value))) game.setEveryoneGravity(Number(value)); break;
    case 'setEveryoneWalkSpeed': if (script.className === 'Script' && Number.isFinite(Number(value))) game.setEveryoneWalkSpeed(Number(value)); break;
    case 'setEveryoneJumpPower': if (script.className === 'Script' && Number.isFinite(Number(value))) game.setEveryoneJumpPower(Number(value)); break;
    case 'setCharacterWalkSpeed': if (target && Number.isFinite(Number(value))) game.setCharacterWalkSpeed(target, Number(value)); break;
    case 'followCharacter': if (target) game.followCharacter(target); break;
    case 'moveCharacterTo': if (target && numbers(value, 3)) game.moveCharacterTo(target, numbers(value, 3)); break;
    case 'stopCharacterFollowing': if (target) game.stopCharacterFollowing(target); break;
    case 'setCharacterTouchDamage': if (target && Number.isFinite(Number(value))) game.setCharacterTouchDamage(target, Number(value)); break;
    case 'createCheckpoint': if (numbers(value, 3)) game.createCheckpoint({ name: 'Checkpoint', position: numbers(value, 3), size: [6, 1, 6], color: '#8bb8cf', anchored: true }); break;
    case 'damagePlayer': if (Number.isFinite(Number(value))) game.damagePlayer(Number(value)); break;
    case 'healPlayer': if (Number.isFinite(Number(value))) game.healPlayer(Number(value)); break;
    case 'jumpPlayer': game.jumpPlayer(); break;
    case 'setCheckpoint': if (target) game.setCheckpoint(target); break;
    case 'setTeam': if (target) game.setTeam(target); break;
    case 'addValue': if (target && Number.isFinite(Number(value))) game.addValue(target, Number(value)); break;
  }
}
function runConnectors(script) {
  const variables = new Map();
  for (const rule of script.connectors || []) {
    const actions = Array.isArray(rule.actions) ? rule.actions : [rule];
    let timerRunning = false;
    const runStack = async () => {
      if (rule.trigger === 'timer' && timerRunning) return;
      timerRunning = true;
      try {
        for (let index = 0; index < actions.length; index++) {
          const action = actions[index];
          const key = String(action.actionTarget || '').trim();
          if (action.action === 'stopStack') break;
          if (action.action === 'ifEqual') {
            if (String(variables.get(key) ?? '') !== interpolate(action.value, variables)) index++;
          } else if (action.action === 'ifGreater') {
            if (!(Number(variables.get(key)) > Number(interpolate(action.value, variables)))) index++;
          } else if (action.action === 'ifLess') {
            if (!(Number(variables.get(key)) < Number(interpolate(action.value, variables)))) index++;
          } else if (action.action === 'ifNotEqual') {
            if (String(variables.get(key) ?? '') === interpolate(action.value, variables)) index++;
          } else if (action.action === 'ifDestroyed') {
            if (!await game.isDestroyed(key)) index++;
          } else if (action.action === 'ifExists') {
            if (!await game.exists(key)) index++;
          } else if (action.action === 'ifVisible') {
            if (!await game.isVisible(key)) index++;
          } else if (action.action === 'ifAnchored') {
            if (!await game.isAnchored(key)) index++;
          } else if (action.action === 'repeatNext') {
            const next = actions[index + 1];
            const count = Math.max(0, Math.min(50, Math.floor(Number(interpolate(action.value, variables)) || 0)));
            if (next && !['repeatNext', 'ifEqual', 'ifGreater', 'ifLess', 'ifNotEqual', 'ifDestroyed', 'ifExists', 'ifVisible', 'ifAnchored', 'stopStack'].includes(next.action)) for (let repeat = 0; repeat < count; repeat++) await runAction(next, variables, script);
            index++;
          } else await runAction(action, variables, script);
        }
      } finally { timerRunning = false; }
    };
    const execute = () => { Promise.resolve(runStack()).catch(error => game.log(`${script.name}: ${error?.message || error}`)); };
    const target = String(rule.triggerTarget || '').trim();
    if (rule.trigger === 'start') execute();
    else if (rule.trigger === 'timer') {
      const seconds = Math.max(0.1, Math.min(60, Number(target) || 1));
      setInterval(execute, seconds * 1000);
    } else if (rule.trigger === 'buttonClick' && target) game.onClick(target, execute);
    else if (rule.trigger === 'characterSpawn') game.on('characterSpawn', execute);
    else if (rule.trigger === 'playerAdded') game.on('playerAdded', execute);
    else if (rule.trigger === 'checkpointTouched' && target) game.on('checkpointTouched', target, execute);
    else if (rule.trigger === 'teamChanged') game.on('teamChanged', execute);
    else if (rule.trigger === 'keyPress' && target) game.on('keyPress', target.toUpperCase(), execute);
    else if (target) game.on(rule.trigger, target, execute);
  }
}
function gameForScript(script) {
  if (script.className === 'Script') return game;
  const scriptApi = { ...game };
  for (const name of ['setEveryoneGravity', 'setEveryoneWalkSpeed', 'setEveryoneJumpPower']) {
    scriptApi[name] = () => { throw new Error(`${name} requires a Script.`); };
  }
  return Object.freeze(scriptApi);
}
async function runLuau(script, snapshot) {
  await ensureLuauLoader();
  const { LuauState } = await window.loadLuauWeb();
  const scriptApi = gameForScript(script);
  const recreation = window.createLuauRecreation({ game: scriptApi, send, snapshot, transferable, scriptClassName: script.className });
  const state = await LuauState.createAsync({
    __game: scriptApi, __host: recreation.host,
    __script: Object.freeze({ name: script.name, id: script.id, className: script.className, parentId: script.parentId })
  });
  activeLuauStates.push(state);
  await Promise.resolve(state.loadstring(recreation.bootstrap, 'LarpBlox Luau API', true)());
  const run = state.loadstring(String(script.source || ''), script.name || 'Script', true);
  await Promise.resolve(run());
}
async function runLua(script) {
  const fengari = await ensureLuaLoader();
  const { lua, lauxlib, lualib, interop, to_luastring, to_jsstring } = fengari;
  const state = lauxlib.luaL_newstate();
  if (!state) throw new Error('Could not create a Lua state.');
  lualib.luaL_openlibs(state);
  const setGlobal = (name, value) => {
    interop.push(state, value);
    lua.lua_setglobal(state, to_luastring(name));
  };
  const scriptApi = gameForScript(script);
  setGlobal('game', scriptApi);
  setGlobal('script', Object.freeze({ name: script.name, id: script.id, className: script.className }));
  setGlobal('print', (...values) => game.log(values.map(value => String(value)).join('\t')));
  setGlobal('warn', (...values) => game.log(`Warning: ${values.map(value => String(value)).join('\t')}`));
  activeLuaStates.push(state);
  let status = lauxlib.luaL_loadstring(state, to_luastring(String(script.source || '')));
  if (status === lua.LUA_OK) status = lua.lua_pcall(state, 0, 0, 0);
  if (status !== lua.LUA_OK) {
    const error = lua.lua_tolstring(state, -1);
    throw new Error(error ? to_jsstring(error) : `Lua execution failed (${status}).`);
  }
}
window.addEventListener('message', event => {
  if (event.source !== window.parent) return;
  const data = event.data;
  if (data?.type === 'larpblox:run-scripts') {
    for (const script of data.scripts || []) {
      try {
        const result = script.codingMode === 'connectors' ? runConnectors(script)
          : script.language === 'lua' ? runLua(script)
          : script.language === 'luau' ? runLuau(script, data.snapshot)
          : new AsyncFunction('game', 'script', String(script.source || ''))(gameForScript(script), Object.freeze({ name: script.name, id: script.id, className: script.className, command: data.command || null }));
        Promise.resolve(result)
          .catch(error => send('log', [`${script.name}: ${error?.message || error}`]));
      } catch (error) { send('log', [`${script.name}: ${error?.message || error}`]); }
    }
  } else if (data?.type === 'larpblox:badge-result') {
    const pending = pendingBadgeCalls.get(data.requestId);
    if (pending) {
      clearTimeout(pending.timer); pendingBadgeCalls.delete(data.requestId);
      if (data.error) pending.reject(new Error(data.error)); else pending.resolve(data.awarded === true);
    }
  } else if (data?.type === 'larpblox:script-query-result') {
    const resolve = pendingQueries.get(data.requestId);
    if (resolve) { pendingQueries.delete(data.requestId); resolve(data.value); }
  } else if (data?.type === 'larpblox:datastore-result') {
    const pending = pendingDataStoreCalls.get(data.requestId);
    if (pending) {
      pendingDataStoreCalls.delete(data.requestId);
      if (data.error) pending.reject(new Error(data.error));
      else pending.resolve(data.result);
    }
  } else if (data?.type === 'larpblox:button-click') {
    for (const key of [data.id, data.name]) for (const callback of handlers.get(String(key)) || []) {
      try { Promise.resolve(callback()).catch(error => send('log', [`Button ${key}: ${error?.message || error}`])); }
      catch (error) { send('log', [`Button ${key}: ${error?.message || error}`]); }
    }
  } else if (data?.type === 'larpblox:event') {
    const name = String(data.name || '');
    const targets = [String(data.id || ''), String(data.target || ''), ''];
    for (const key of new Set(targets.map(target => `${name}:${target}`))) for (const callback of eventHandlers.get(key) || []) {
      try { Promise.resolve(callback(data)).catch(error => send('log', [`${name}: ${error?.message || error}`])); }
      catch (error) { send('log', [`${name}: ${error?.message || error}`]); }
    }
  }
});
window.parent.postMessage({ type: 'larpblox:sandbox-ready' }, '*');
