var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __knownSymbol = (name2, symbol) => (symbol = Symbol[name2]) ? symbol : Symbol.for("Symbol." + name2);
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __decoratorStart = (base) => [, , , __create(base?.[__knownSymbol("metadata")] ?? null)];
var __decoratorStrings = ["class", "method", "getter", "setter", "accessor", "field", "value", "get", "set"];
var __expectFn = (fn) => fn !== void 0 && typeof fn !== "function" ? __typeError("Function expected") : fn;
var __decoratorContext = (kind, name2, done, metadata, fns) => ({ kind: __decoratorStrings[kind], name: name2, metadata, addInitializer: (fn) => done._ ? __typeError("Already initialized") : fns.push(__expectFn(fn || null)) });
var __decoratorMetadata = (array, target) => __defNormalProp(target, __knownSymbol("metadata"), array[3]);
var __runInitializers = (array, flags, self, value) => {
  for (var i = 0, fns = array[flags >> 1], n = fns && fns.length; i < n; i++) flags & 1 ? fns[i].call(self) : value = fns[i].call(self, value);
  return value;
};
var __decorateElement = (array, flags, name2, decorators, target, extra2) => {
  var fn, it, done, ctx, access, k = flags & 7, s = !!(flags & 8), p = !!(flags & 16);
  var j = k > 3 ? array.length + 1 : k ? s ? 1 : 2 : 0, key = __decoratorStrings[k + 5];
  var initializers = k > 3 && (array[j - 1] = []), extraInitializers = array[j] || (array[j] = []);
  var desc = k && (!p && !s && (target = target.prototype), k < 5 && (k > 3 || !p) && __getOwnPropDesc(k < 4 ? target : { get [name2]() {
    return __privateGet(this, extra2);
  }, set [name2](x) {
    return __privateSet(this, extra2, x);
  } }, name2));
  k ? p && k < 4 && __name(extra2, (k > 2 ? "set " : k > 1 ? "get " : "") + name2) : __name(target, name2);
  for (var i = decorators.length - 1; i >= 0; i--) {
    ctx = __decoratorContext(k, name2, done = {}, array[3], extraInitializers);
    if (k) {
      ctx.static = s, ctx.private = p, access = ctx.access = { has: p ? (x) => __privateIn(target, x) : (x) => name2 in x };
      if (k ^ 3) access.get = p ? (x) => (k ^ 1 ? __privateGet : __privateMethod)(x, target, k ^ 4 ? extra2 : desc.get) : (x) => x[name2];
      if (k > 2) access.set = p ? (x, y) => __privateSet(x, target, y, k ^ 4 ? extra2 : desc.set) : (x, y) => x[name2] = y;
    }
    it = (0, decorators[i])(k ? k < 4 ? p ? extra2 : desc[key] : k > 4 ? void 0 : { get: desc.get, set: desc.set } : target, ctx), done._ = 1;
    if (k ^ 4 || it === void 0) __expectFn(it) && (k > 4 ? initializers.unshift(it) : k ? p ? extra2 = it : desc[key] = it : target = it);
    else if (typeof it !== "object" || it === null) __typeError("Object expected");
    else __expectFn(fn = it.get) && (desc.get = fn), __expectFn(fn = it.set) && (desc.set = fn), __expectFn(fn = it.init) && initializers.unshift(fn);
  }
  return k || __decoratorMetadata(array, target), desc && __defProp(target, name2, desc), p ? k ^ 4 ? extra2 : desc : target;
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateIn = (member, obj) => Object(obj) !== obj ? __typeError('Cannot use the "in" operator on this value') : member.has(obj);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);

// src/index.ts
import { appendFile, mkdir as mkdir3 } from "node:fs/promises";
import { homedir as homedir2 } from "node:os";
import { dirname, join as join3 } from "node:path";

// src/controller.ts
import { mkdir as mkdir2, readFile as readFile2, rename as rename2, writeFile as writeFile2 } from "node:fs/promises";
import { homedir } from "node:os";
import { basename as basename2, join as join2 } from "node:path";

// src/assets.ts
import { fileURLToPath } from "node:url";
var BUILTIN_SOUNDS = [
  {
    id: "xy-placeholder-complete",
    displayName: "XY Complete",
    file: "default-complete.wav",
    channels: ["turnComplete"]
  },
  {
    id: "xy-placeholder-tool-success",
    displayName: "XY Tool Success",
    file: "default-tool-success.wav",
    channels: ["toolSuccess"]
  },
  {
    id: "xy-placeholder-tool-failure",
    displayName: "XY Tool Failure",
    file: "default-tool-failure.wav",
    channels: ["toolFailure"]
  }
];
function resolveBuiltinSound(soundId, channel) {
  const asset = BUILTIN_SOUNDS.find((candidate) => candidate.id === soundId && candidate.channels.includes(channel));
  if (!asset) return void 0;
  return { ...asset, path: fileURLToPath(new URL(`../assets/${asset.file}`, import.meta.url)) };
}

// src/config.ts
var SOUND_CHANNELS = ["turnComplete", "toolSuccess", "toolFailure"];
var DEFAULT_CHANNELS = {
  turnComplete: { enabled: true, soundId: "xy-placeholder-complete", volume: 1 },
  toolSuccess: { enabled: false, soundId: "xy-placeholder-tool-success", volume: 0.7 },
  toolFailure: { enabled: false, soundId: "xy-placeholder-tool-failure", volume: 0.9 }
};
function finiteNumber(value, fallback, minimum, maximum) {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.min(maximum, Math.max(minimum, value));
}
function resolveChannel(channel, input) {
  const fallback = DEFAULT_CHANNELS[channel];
  const soundId = typeof input?.soundId === "string" && input.soundId.trim() ? input.soundId.trim() : fallback.soundId;
  return {
    enabled: input?.enabled ?? fallback.enabled,
    soundId,
    volume: finiteNumber(input?.volume, fallback.volume, 0, 1)
  };
}
function resolveSoundConfig(input = {}) {
  return {
    masterMute: input.masterMute ?? false,
    masterVolume: finiteNumber(input.masterVolume, 1, 0, 1),
    channels: {
      turnComplete: resolveChannel("turnComplete", input.turnComplete),
      toolSuccess: resolveChannel("toolSuccess", input.toolSuccess),
      toolFailure: resolveChannel("toolFailure", input.toolFailure)
    },
    minimumTurnDurationMs: finiteNumber(input.minimumTurnDurationMs, 0, 0, 6e4),
    toolCooldownMs: finiteNumber(input.toolCooldownMs, 1500, 0, 6e4),
    toolCoalesceMs: finiteNumber(input.toolCoalesceMs, 400, 0, 1e4),
    maximumQueueSize: Math.round(finiteNumber(input.maximumQueueSize, 3, 1, 20)),
    rootSessionsOnly: input.rootSessionsOnly ?? true
  };
}

// src/library.ts
import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import { basename, extname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { parseFile } from "music-metadata";
var MAX_SOUND_BYTES = 10 * 1024 * 1024;
var MAX_SOUND_SECONDS = 10;
var FORMATS = /* @__PURE__ */ new Set([".wav", ".mp3", ".ogg"]);
function isInside(root, candidate) {
  const rootPath = resolve(root);
  const candidatePath = resolve(candidate);
  const relativePath = relative(rootPath, candidatePath);
  return relativePath === "" || !isAbsolute(relativePath) && relativePath !== ".." && !relativePath.startsWith(`..${sep}`);
}
function safeDisplayName(value) {
  const cleaned = value.normalize("NFC").replace(/[\p{Cc}\p{Cf}\\/]+/gu, "").trim();
  return [...cleaned].slice(0, 80).join("") || "Imported sound";
}
function hasSignature(buffer, extension) {
  if (extension === ".wav") return buffer.subarray(0, 4).toString("ascii") === "RIFF" && buffer.subarray(8, 12).toString("ascii") === "WAVE";
  if (extension === ".ogg") return buffer.subarray(0, 4).toString("ascii") === "OggS";
  return extension === ".mp3" && (buffer.subarray(0, 3).toString("ascii") === "ID3" || buffer.length >= 2 && buffer[0] === 255 && (buffer[1] & 224) === 224);
}
var SoundLibrary = class {
  root;
  indexPath;
  index = { sounds: [] };
  constructor(userData) {
    this.root = join(userData, "sounds");
    this.indexPath = join(this.root, "library.json");
  }
  async initialize() {
    await mkdir(this.root, { recursive: true, mode: 448 });
    try {
      const parsed = JSON.parse(await readFile(this.indexPath, "utf8"));
      this.index = { sounds: Array.isArray(parsed.sounds) ? parsed.sounds.filter((sound) => this.validRecord(sound)) : [] };
    } catch {
      this.index = { sounds: [] };
    }
    await this.persist();
  }
  list() {
    return this.index.sounds.map((sound) => ({ ...sound }));
  }
  async importBuffer(bytes, fileName, displayName = basename(fileName, extname(fileName))) {
    if (bytes.byteLength > MAX_SOUND_BYTES) throw new Error("Sound must be no larger than 10 MiB");
    const extension = extname(basename(fileName)).toLowerCase();
    if (!FORMATS.has(extension)) throw new Error("Only WAV, MP3, and OGG sounds are supported");
    if (!hasSignature(bytes, extension)) throw new Error("Sound signature does not match its extension");
    const temporary = join(this.root, `.import-${process.pid}-${Date.now()}${extension}`);
    if (!isInside(this.root, temporary)) throw new Error("Sound import escapes managed directory");
    await writeFile(temporary, bytes, { mode: 384 });
    try {
      return await this.importFile(temporary, displayName);
    } finally {
      await rm(temporary, { force: true });
    }
  }
  async importFile(sourcePath, displayName = basename(sourcePath, extname(sourcePath))) {
    const source = resolve(sourcePath);
    const extension = extname(source).toLowerCase();
    if (!FORMATS.has(extension)) throw new Error("Only WAV, MP3, and OGG sounds are supported");
    const info = await stat(source);
    if (!info.isFile() || info.size > MAX_SOUND_BYTES) throw new Error("Sound must be a regular file no larger than 10 MiB");
    const bytes = await readFile(source);
    if (!hasSignature(bytes, extension)) throw new Error("Sound signature does not match its extension");
    const metadata = await parseFile(source, { duration: true });
    const durationSeconds = metadata.format.duration ?? 0;
    if (!Number.isFinite(durationSeconds) || durationSeconds <= 0 || durationSeconds > MAX_SOUND_SECONDS) throw new Error("Sound must decode to no more than 10 seconds");
    const digest = createHash("sha256").update(bytes).digest("hex");
    const id = `xy-custom-${digest.slice(0, 24)}`;
    const target = join(this.root, `${id}${extension}`);
    if (!isInside(this.root, target)) throw new Error("Sound target escapes managed directory");
    const staging = `${target}.partial-${process.pid}-${Date.now()}`;
    await copyFile(source, staging);
    await rename(staging, target);
    const record = { id, displayName: safeDisplayName(displayName), extension, path: target, bytes: info.size, durationSeconds, importedAt: (/* @__PURE__ */ new Date()).toISOString() };
    this.index.sounds = [...this.index.sounds.filter((sound) => sound.id !== id), record];
    await this.persist();
    return { ...record };
  }
  async remove(id) {
    const record = this.index.sounds.find((sound) => sound.id === id);
    if (!record) return;
    if (!isInside(this.root, record.path)) throw new Error("Sound record escapes managed directory");
    await rm(record.path, { force: true });
    this.index.sounds = this.index.sounds.filter((sound) => sound.id !== id);
    await this.persist();
  }
  async restoreBuiltIn(id) {
    await this.remove(id);
  }
  validRecord(value) {
    if (!value || typeof value !== "object") return false;
    const record = value;
    return typeof record.id === "string" && record.id.startsWith("xy-custom-") && typeof record.path === "string" && isInside(this.root, record.path) && typeof record.displayName === "string" && typeof record.bytes === "number" && typeof record.durationSeconds === "number" && FORMATS.has(record.extension ?? "");
  }
  async persist() {
    const staging = `${this.indexPath}.partial-${process.pid}`;
    await writeFile(staging, `${JSON.stringify(this.index, null, 2)}
`, { mode: 384 });
    await rename(staging, this.indexPath);
  }
};

// src/player.ts
import { spawn } from "node:child_process";
import { fileURLToPath as fileURLToPath2 } from "node:url";
var WINDOWS_PLAYER_SCRIPT = fileURLToPath2(new URL("../runtime/play-sound.ps1", import.meta.url));
function platformLaunchSpec(platform, path, volume, windowsPlayerScript = WINDOWS_PLAYER_SCRIPT) {
  if (platform === "darwin") return { command: "afplay", args: ["-v", String(volume), path] };
  if (platform === "win32") {
    return {
      command: "powershell.exe",
      args: [
        "-NoProfile",
        "-NonInteractive",
        "-File",
        windowsPlayerScript,
        "-SoundPath",
        path,
        "-Volume",
        String(volume)
      ]
    };
  }
  return void 0;
}
var PlatformSoundPlayer = class {
  constructor(platform = process.platform, logger = {}) {
    this.platform = platform;
    this.logger = logger;
  }
  children = /* @__PURE__ */ new Set();
  unavailableReported = false;
  play(asset, volume) {
    const launch = platformLaunchSpec(this.platform, asset.path, Math.min(1, Math.max(0, volume)));
    if (!launch) {
      if (!this.unavailableReported) {
        this.logger.warn?.(`local audio is unavailable on ${this.platform}`);
        this.unavailableReported = true;
      }
      return Promise.resolve();
    }
    this.logger.debug?.(`sound playback starting: asset=${asset.id} volume=${Math.min(1, Math.max(0, volume)).toFixed(2)}`);
    return new Promise((resolvePlayback) => {
      const child = spawn(launch.command, launch.args, {
        shell: false,
        stdio: "ignore",
        windowsHide: true
      });
      this.children.add(child);
      let finished = false;
      const finish = (detail) => {
        if (finished) return;
        finished = true;
        this.children.delete(child);
        this.logger.debug?.(`sound playback finished: asset=${asset.id} ${detail}`);
        resolvePlayback();
      };
      child.once("exit", (code, signal) => finish(`code=${code ?? "null"} signal=${signal ?? "none"}`));
      child.once("error", (error) => {
        this.logger.warn?.(`sound playback failed: ${String(error)}`);
        finish("outcome=spawn-error");
      });
    });
  }
  stop() {
    for (const child of this.children) child.kill();
    this.children.clear();
  }
};

// src/router.ts
var BoundedKeys = class {
  constructor(capacity) {
    this.capacity = capacity;
  }
  values = /* @__PURE__ */ new Set();
  order = [];
  add(key) {
    if (this.values.has(key)) return false;
    this.values.add(key);
    this.order.push(key);
    if (this.order.length > this.capacity) {
      const oldest = this.order.shift();
      if (oldest !== void 0) this.values.delete(oldest);
    }
    return true;
  }
};
var SoundEventRouter = class {
  constructor(config) {
    this.config = config;
  }
  seenEvents = new BoundedKeys(8192);
  seenToolCalls = new BoundedKeys(8192);
  turnStartedAt = /* @__PURE__ */ new Map();
  route(sessionId, event) {
    if (!this.seenEvents.add(`${sessionId}:${event.seq}`)) return void 0;
    if (event.type === "turn/start") {
      this.turnStartedAt.set(this.turnKey(sessionId, event.data.turn), event.time);
      return void 0;
    }
    if (event.type === "turn/end") {
      const turnKey = this.turnKey(sessionId, event.data.turn);
      const startedAt = this.turnStartedAt.get(turnKey);
      this.turnStartedAt.delete(turnKey);
      if (event.data.reason.kind !== "completed") return void 0;
      if (startedAt !== void 0 && event.time - startedAt < this.config.minimumTurnDurationMs) return void 0;
      return this.request("turnComplete", sessionId, event.data.turn, event.seq, event.time);
    }
    if (event.type !== "tool/result") return void 0;
    const message = event.data.message;
    const callId = String(message.toolCallId ?? message.content?.[0]?.toolCallId);
    if (!this.seenToolCalls.add(`${sessionId}:${event.data.turn}:${callId}`)) return void 0;
    const channel = message.isError === true || message.content?.[0]?.isError === true || event.data.error !== void 0 ? "toolFailure" : "toolSuccess";
    return this.request(channel, sessionId, event.data.turn, event.seq, event.time);
  }
  request(channel, sessionId, turn, sequence, occurredAt) {
    if (this.config.masterMute || !this.config.channels[channel].enabled) return void 0;
    return { eventId: `${sessionId}:${sequence}`, channel, sessionId, turn, occurredAt };
  }
  turnKey(sessionId, turn) {
    return `${sessionId}:${turn}`;
  }
};

// src/scheduler.ts
var PRIORITY = {
  turnComplete: 3,
  toolFailure: 2,
  toolSuccess: 1
};
var SoundScheduler = class {
  constructor(config, player, now = Date.now, resolveSound = resolveBuiltinSound) {
    this.config = config;
    this.player = player;
    this.now = now;
    this.resolveSound = resolveSound;
  }
  queue = [];
  lastToolStartedAt = Number.NEGATIVE_INFINITY;
  lastAcceptedByChannel = /* @__PURE__ */ new Map();
  drainPromise;
  waitTimer;
  waitResolver;
  active;
  stopped = false;
  enqueue(request) {
    if (this.stopped || this.config.masterMute) return false;
    const channelConfig = this.config.channels[request.channel];
    if (!channelConfig.enabled) return false;
    const asset = this.resolveSound(channelConfig.soundId, request.channel);
    if (!asset) return false;
    if (request.channel !== "turnComplete") {
      const lastAccepted = this.lastAcceptedByChannel.get(request.channel);
      if (lastAccepted !== void 0 && request.occurredAt - lastAccepted < this.config.toolCoalesceMs) return false;
      this.lastAcceptedByChannel.set(request.channel, request.occurredAt);
    } else {
      this.queue = this.queue.filter(
        (queued) => queued.request.sessionId !== request.sessionId || queued.request.turn !== request.turn
      );
      if (this.active?.request.channel !== void 0 && this.active.request.channel !== "turnComplete") {
        this.player.stop();
      }
    }
    this.queue.push({
      request,
      asset,
      volume: Math.min(1, this.config.masterVolume * channelConfig.volume)
    });
    this.queue.sort((left, right) => PRIORITY[right.request.channel] - PRIORITY[left.request.channel]);
    if (this.queue.length > this.config.maximumQueueSize) this.queue.length = this.config.maximumQueueSize;
    this.startDrain();
    return true;
  }
  async idle() {
    await this.drainPromise;
  }
  stop() {
    this.stopped = true;
    this.queue = [];
    if (this.waitTimer) clearTimeout(this.waitTimer);
    this.waitTimer = void 0;
    this.waitResolver?.();
    this.waitResolver = void 0;
    this.player.stop();
  }
  startDrain() {
    if (this.drainPromise) return;
    this.drainPromise = this.drain().finally(() => {
      this.drainPromise = void 0;
      if (this.queue.length > 0 && !this.stopped) this.startDrain();
    });
  }
  async drain() {
    while (!this.stopped) {
      const next = this.queue.shift();
      if (!next) return;
      if (next.request.channel !== "turnComplete") {
        const delayMs = Math.max(0, this.lastToolStartedAt + this.config.toolCooldownMs - this.now());
        if (delayMs > 0) await this.wait(delayMs);
        if (this.stopped) return;
        this.lastToolStartedAt = this.now();
      }
      this.active = next;
      await this.player.play(next.asset, next.volume).catch(() => void 0);
      if (this.active === next) this.active = void 0;
    }
  }
  wait(delayMs) {
    return new Promise((resolveWait) => {
      this.waitResolver = resolveWait;
      this.waitTimer = setTimeout(() => {
        this.waitTimer = void 0;
        this.waitResolver = void 0;
        resolveWait();
      }, delayMs);
    });
  }
};

// src/controller.ts
function configInput(config) {
  return {
    masterMute: config.masterMute,
    masterVolume: config.masterVolume,
    turnComplete: { ...config.channels.turnComplete },
    toolSuccess: { ...config.channels.toolSuccess },
    toolFailure: { ...config.channels.toolFailure },
    minimumTurnDurationMs: config.minimumTurnDurationMs,
    toolCooldownMs: config.toolCooldownMs,
    toolCoalesceMs: config.toolCoalesceMs,
    maximumQueueSize: config.maximumQueueSize,
    rootSessionsOnly: config.rootSessionsOnly
  };
}
function customPlayable(sound) {
  return {
    id: sound.id,
    displayName: sound.displayName,
    file: basename2(sound.path),
    channels: SOUND_CHANNELS,
    path: sound.path
  };
}
var SoundController = class _SoundController {
  constructor(initialConfig, library, player, settingsPath) {
    this.library = library;
    this.player = player;
    this.settingsPath = settingsPath;
    this.currentConfig = initialConfig;
    this.router = new SoundEventRouter(initialConfig);
    this.scheduler = this.createScheduler(initialConfig);
  }
  currentConfig;
  router;
  scheduler;
  static async create(configured = {}, player = new PlatformSoundPlayer(), runtimeRoot = join2(homedir(), ".xy-deepseek-pet")) {
    await mkdir2(runtimeRoot, { recursive: true, mode: 448 });
    const settingsPath = join2(runtimeRoot, "sound-settings.json");
    let initial = resolveSoundConfig(configured);
    try {
      initial = resolveSoundConfig(JSON.parse(await readFile2(settingsPath, "utf8")));
    } catch {
    }
    const library = new SoundLibrary(runtimeRoot);
    await library.initialize();
    const controller = new _SoundController(initial, library, player, settingsPath);
    controller.currentConfig = controller.normalizeSelections(initial);
    await controller.persist();
    return controller;
  }
  get config() {
    return this.currentConfig;
  }
  onSessionEvent(session, event) {
    const request = this.router.route(String(session.id), event);
    return request ? this.scheduler.enqueue(request) : false;
  }
  idle() {
    return this.scheduler.idle();
  }
  snapshot() {
    const custom = this.library.list();
    return {
      config: structuredClone(this.currentConfig),
      sounds: [
        ...BUILTIN_SOUNDS.map((sound) => ({
          id: sound.id,
          displayName: sound.displayName,
          builtIn: true,
          channels: [...sound.channels]
        })),
        ...custom.map((sound) => ({
          id: sound.id,
          displayName: sound.displayName,
          builtIn: false,
          channels: [...SOUND_CHANNELS],
          bytes: sound.bytes,
          durationSeconds: sound.durationSeconds
        }))
      ],
      limits: { maximumBytes: 10 * 1024 * 1024, maximumSeconds: 10 }
    };
  }
  async update(config) {
    await this.replaceConfig(this.normalizeSelections(resolveSoundConfig(configInput(config))));
    return this.snapshot();
  }
  async importSound(bytes, fileName) {
    await this.library.importBuffer(bytes, fileName);
    return this.snapshot();
  }
  async removeSound(id) {
    await this.library.remove(id);
    await this.replaceConfig(this.normalizeSelections(this.currentConfig));
    return this.snapshot();
  }
  async restoreBuiltIns() {
    const defaults = resolveSoundConfig();
    const next = structuredClone(this.currentConfig);
    for (const channel of SOUND_CHANNELS) next.channels[channel].soundId = defaults.channels[channel].soundId;
    await this.replaceConfig(next);
    return this.snapshot();
  }
  async preview(channel, soundId) {
    const sound = this.resolveSound(soundId, channel);
    if (!sound) throw new Error("Selected sound is unavailable for this channel");
    const volume = Math.min(1, this.currentConfig.masterVolume * this.currentConfig.channels[channel].volume);
    await this.player.play(sound, volume);
  }
  stop() {
    this.scheduler.stop();
    this.player.stop();
  }
  createScheduler(config) {
    return new SoundScheduler(config, this.player, Date.now, (id, channel) => this.resolveSound(id, channel));
  }
  resolveSound(id, channel) {
    const builtIn = resolveBuiltinSound(id, channel);
    if (builtIn) return builtIn;
    const custom = this.library.list().find((sound) => sound.id === id);
    return custom ? customPlayable(custom) : void 0;
  }
  normalizeSelections(config) {
    const next = structuredClone(config);
    const defaults = resolveSoundConfig();
    for (const channel of SOUND_CHANNELS) {
      if (!this.resolveSound(next.channels[channel].soundId, channel)) {
        next.channels[channel].soundId = defaults.channels[channel].soundId;
      }
    }
    return next;
  }
  async replaceConfig(config) {
    this.scheduler.stop();
    this.currentConfig = config;
    this.router = new SoundEventRouter(config);
    this.scheduler = this.createScheduler(config);
    await this.persist();
  }
  async persist() {
    const staging = `${this.settingsPath}.partial-${process.pid}`;
    await writeFile2(staging, `${JSON.stringify(configInput(this.currentConfig), null, 2)}
`, { mode: 384 });
    await rename2(staging, this.settingsPath);
  }
};

// src/gateway.ts
import { Remote, TypertRemoteService } from "@deepseek-ai/dsh-typert-protocol";
function decodeSoundBase64(data) {
  if (data.length > 14e6 || data.length === 0 || data.length % 4 !== 0) {
    throw new Error("Invalid base64 sound payload");
  }
  const padding = data.endsWith("==") ? 2 : data.endsWith("=") ? 1 : 0;
  for (let index = 0; index < data.length - padding; index += 1) {
    const code = data.charCodeAt(index);
    const valid = code >= 65 && code <= 90 || code >= 97 && code <= 122 || code >= 48 && code <= 57 || code === 43 || code === 47;
    if (!valid) throw new Error("Invalid base64 sound payload");
  }
  for (let index = data.length - padding; index < data.length; index += 1) {
    if (data.charCodeAt(index) !== 61) throw new Error("Invalid base64 sound payload");
  }
  const bytes = Buffer.from(data, "base64");
  if (bytes.byteLength === 0 || bytes.byteLength > MAX_SOUND_BYTES) throw new Error("Sound must be no larger than 10 MiB");
  return bytes;
}
var _preview_dec, _restoreBuiltIns_dec, _removeSound_dec, _importSound_dec, _update_dec, _snapshot_dec, _a, _init;
var SoundSettingsGateway = class extends (_a = TypertRemoteService, _snapshot_dec = [Remote], _update_dec = [Remote], _importSound_dec = [Remote], _removeSound_dec = [Remote], _restoreBuiltIns_dec = [Remote], _preview_dec = [Remote], _a) {
  constructor(ctx, controller) {
    super(ctx, "xySounds");
    this.controller = controller;
    __runInitializers(_init, 5, this);
  }
  snapshot() {
    return this.controller.snapshot();
  }
  update(config) {
    return this.controller.update(config);
  }
  importSound(fileName, dataBase64) {
    return this.controller.importSound(decodeSoundBase64(dataBase64), fileName);
  }
  removeSound(id) {
    return this.controller.removeSound(id);
  }
  restoreBuiltIns() {
    return this.controller.restoreBuiltIns();
  }
  preview(channel, soundId) {
    return this.controller.preview(channel, soundId);
  }
};
_init = __decoratorStart(_a);
__decorateElement(_init, 1, "snapshot", _snapshot_dec, SoundSettingsGateway);
__decorateElement(_init, 1, "update", _update_dec, SoundSettingsGateway);
__decorateElement(_init, 1, "importSound", _importSound_dec, SoundSettingsGateway);
__decorateElement(_init, 1, "removeSound", _removeSound_dec, SoundSettingsGateway);
__decorateElement(_init, 1, "restoreBuiltIns", _restoreBuiltIns_dec, SoundSettingsGateway);
__decorateElement(_init, 1, "preview", _preview_dec, SoundSettingsGateway);
__decoratorMetadata(_init, SoundSettingsGateway);

// ../../node_modules/.pnpm/@deepseek-ai+dsh-scope@0.1.0-rc.6_@deepseek-ai+cordis@4.2.1_@deepseek-ai+dsh-invariants_b0e2fd61bb42ea1b44be2fc21bfd465e/node_modules/@deepseek-ai/dsh-scope/lib/index.js
import { Context } from "@deepseek-ai/cordis";
var NamedEntries = class {
  duplicateError;
  data = /* @__PURE__ */ new Map();
  constructor(duplicateError) {
    this.duplicateError = duplicateError;
  }
  /**
  * Insert one unique name.
  * @param name - name unique within this table.
  * @param value - borrowed value to retain.
  * @returns an idempotent undo that removes only this insertion.
  */
  insert(name2, value) {
    const data = this.data;
    if (data.has(name2)) throw this.duplicateError(name2);
    data.set(name2, value);
    let active = true;
    return () => {
      if (!active) return;
      active = false;
      data.delete(name2);
      if (data.size === 0 && this.data === data) this.data = /* @__PURE__ */ new Map();
    };
  }
  /**
  * Read one named value.
  * @param name - name to resolve.
  * @returns the retained value, or `undefined` when absent.
  */
  get(name2) {
    return this.data.get(name2);
  }
  /**
  * Test one name for membership.
  * @param name - name to test.
  * @returns whether the table contains that name.
  */
  has(name2) {
    return this.data.has(name2);
  }
  /**
  * Iterate live names in insertion order.
  * @returns the native live key iterator.
  */
  keys() {
    return this.data.keys();
  }
  /**
  * Iterate live entries in insertion order.
  * @returns the native live entry iterator.
  */
  entries() {
    return this.data.entries();
  }
  /**
  * Iterate live values in insertion order.
  * @returns the native live value iterator.
  */
  values() {
    return this.data.values();
  }
  /**
  * Test whether this table has no entries.
  * @returns whether the table is empty.
  */
  isEmpty() {
    return this.data.size === 0;
  }
};
var AnonymousEntries = class {
  data = /* @__PURE__ */ new Map();
  /**
  * Append one independently owned value.
  * @param value - borrowed value to retain.
  * @returns an idempotent undo for this exact append.
  */
  append(value) {
    const data = this.data;
    const key = Symbol();
    data.set(key, value);
    let active = true;
    return () => {
      if (!active) return;
      active = false;
      data.delete(key);
      if (data.size === 0 && this.data === data) this.data = /* @__PURE__ */ new Map();
    };
  }
  /**
  * Iterate live values in insertion order.
  * @returns the native live value iterator.
  */
  values() {
    return this.data.values();
  }
  /**
  * Test whether this table has no entries.
  * @returns whether the table is empty.
  */
  isEmpty() {
    return this.data.size === 0;
  }
};
var ScopedLayers = class {
  createLayer;
  onChange;
  /** The eagerly constructed context-global layer. */
  global;
  scoped = /* @__PURE__ */ new Map();
  constructor(createLayer, onChange) {
    this.createLayer = createLayer;
    this.onChange = onChange;
    this.global = createLayer(void 0);
  }
  /**
  * Read an existing exact-scope overlay. Deliberately chain-blind: callers
  * addressing one scope's OWN contributions (its restrictions, its guards)
  * must not silently pick up an ancestor's — use {@link chainLayers} where
  * inheritance is the point.
  * @param scope - exact scope key; `undefined` denotes no overlay.
  * @returns the existing scoped layer, or `undefined` without creating one.
  */
  peek(scope) {
    if (scope === void 0) return void 0;
    return this.scoped.get(scope);
  }
  /**
  * Existing overlays along the scope's parent chain ({@link scopeChainOf}),
  * farthest ancestor first and the exact scope last, so a caller layering
  * them in order gives the nearest scope the final word.
  * @param scope - viewing scope, or `undefined` for no overlays.
  * @returns the existing layers, nearest last; absent overlays are skipped.
  */
  chainLayers(scope) {
    const layers = [];
    for (const key of scopeChainOf(scope).reverse()) {
      const layer = this.scoped.get(key);
      if (layer !== void 0) layers.push(layer);
    }
    return layers;
  }
  /**
  * Materialize global named entries followed by scope-chain shadows,
  * farthest ancestor first, so the nearest scope's entry wins a name.
  * @param scope - viewing scope, or `undefined` for the global view.
  * @param pick - select the named table from a layer.
  * @returns an insertion-ordered effective map.
  */
  merge(scope, pick2) {
    const merged = new Map(pick2(this.global).entries());
    for (const layer of this.chainLayers(scope)) for (const [name2, value] of pick2(layer).entries()) merged.set(name2, value);
    return merged;
  }
  /**
  * Attach one synchronous layer mutation to its registration context.
  * @param ctx - context that determines both scope visibility and effect ownership.
  * @param action - atomic mutation returning its synchronous undo.
  * @param options - Cordis effect label and optional change notification.
  * @returns the exact disposer returned by `ctx.effect()`.
  */
  effect(ctx, action, options) {
    const scope = scopeOf(ctx);
    const notify = options.notify ?? true;
    return ctx.effect(function* () {
      let layer;
      let created = false;
      if (scope === void 0) layer = this.global;
      else {
        const existing = this.scoped.get(scope);
        if (existing === void 0) {
          layer = this.createLayer(scope);
          this.scoped.set(scope, layer);
          created = true;
        } else layer = existing;
      }
      let undo;
      try {
        undo = action(layer);
      } catch (error) {
        if (scope !== void 0 && created && layer.isEmpty()) this.scoped.delete(scope);
        throw error;
      }
      yield () => {
        undo();
        if (scope !== void 0 && layer.isEmpty()) this.scoped.delete(scope);
        if (notify) this.onChange();
      };
      if (notify) this.onChange();
    }.bind(this), options.label);
  }
};
var kScope = Symbol("dsh.scope");
var carrierKeys = /* @__PURE__ */ new WeakMap();
var scopeParents = /* @__PURE__ */ new WeakMap();
function scopeChainOf(key) {
  const chain = [];
  for (let cursor = key; cursor !== void 0; cursor = scopeParents.get(cursor)) chain.push(cursor);
  return chain;
}
function scopeOf(ctx) {
  return ctx[kScope];
}
function scopeTarget(base, key) {
  const baseFilter = base[Context.filter];
  const carrier = { [Context.filter](ctx) {
    if (baseFilter !== void 0 && !baseFilter.call(base, ctx)) return false;
    const tag = scopeOf(ctx);
    if (tag === void 0) return true;
    for (let cursor = key; cursor !== void 0; cursor = scopeParents.get(cursor)) if (cursor === tag) return true;
    return false;
  } };
  carrierKeys.set(carrier, key);
  return carrier;
}

// ../../node_modules/.pnpm/@deepseek-ai+dsh-llm@0.3.0-rc.4_@deepseek-ai+cordis@4.2.1_@deepseek-ai+dsh-error@0.3.0-rc.4_@deepseek-ai+cordis@4.2.1_/node_modules/@deepseek-ai/dsh-llm/lib/index.js
import { createRequire } from "node:module";
import { Remote as Remote2, RemoteError, TypertRemoteService as TypertRemoteService2 } from "@deepseek-ai/dsh-typert-protocol";

// ../../node_modules/.pnpm/@deepseek-ai+dsh-util-values@0.3.0-rc.4_@deepseek-ai+cordis@4.2.1/node_modules/@deepseek-ai/dsh-util-values/lib/index.js
var SIMPLE_ESCAPES = {
  '"': '"',
  "\\": "\\",
  "/": "/",
  b: "\b",
  f: "\f",
  n: "\n",
  r: "\r",
  t: "	"
};
var CONTENT_ESCAPE = /[\\\u0000-\u001f]/u;
function isWhitespace(c) {
  return c === " " || c === "\n" || c === "\r" || c === "	";
}
function isHex(c) {
  return c >= "0" && c <= "9" || c >= "a" && c <= "f" || c >= "A" && c <= "F";
}
var PartialArguments = class PartialArguments2 {
  /** The view of a call with no arguments available. */
  static EMPTY = PartialArguments2.fromObject({});
  /**
  * View finished argument text without scanning it until a reader asks.
  * @param text - the complete argument JSON text.
  * @returns a sealed view.
  */
  static fromText(text) {
    const view = new PartialArguments2();
    view.append(text);
    view.sealed = true;
    return view;
  }
  /**
  * View an already parsed argument payload, such as a PTC dispatch object.
  * @param value - the parsed argument value.
  * @returns a sealed view; a non-object payload has no fields.
  */
  static fromObject(value) {
    const view = new PartialArguments2();
    view.object = typeof value === "object" && value !== null && !Array.isArray(value) ? value : {};
    view.sealed = true;
    return view;
  }
  /**
  * The source: text so far or a parsed object, plus whether it can still grow.
  * These are the only enumerable fields, so two views over the same source
  * compare equal structurally however far each has been read.
  */
  chunks = [];
  object;
  sealed = false;
  #ends = [];
  #size = 0;
  #consumed = 0;
  #mode = "root";
  #escape = false;
  #keyStart = 0;
  #keyEscaped = false;
  #key = "";
  #current = null;
  #nestedEnds = [];
  #nestedInString = false;
  #invalidAt;
  #invalidValue = false;
  #entries = /* @__PURE__ */ new Map();
  #order = [];
  #reads = /* @__PURE__ */ new Map();
  /** Whether this view rejects further appends; does not scan text or register reads. */
  get isSealed() {
    return this.sealed;
  }
  /** Whether indexing or a content read found invalid JSON; unread value contents are not validated. */
  get invalid() {
    this.scan();
    return this.#mode === "invalid" || this.#invalidValue;
  }
  /**
  * Retain streamed argument text without scanning or comparing observed answers.
  * @param fragment - the text following every fragment appended before.
  */
  append(fragment) {
    if (this.sealed) throw new Error("PartialArguments: cannot append to a sealed view");
    if (fragment.length === 0) return;
    this.chunks.push(fragment);
    this.#size += fragment.length;
    this.#ends.push(this.#size);
  }
  /**
  * Reconcile a streamed prefix with authoritative complete text without joining the fragments.
  * @param text - the final argument text, which replaces missing or conflicting deltas.
  * @returns this view sealed with its caches retained when every character matches; otherwise a new sealed view.
  */
  settle(text) {
    if (this.object !== void 0 || text.length !== this.#size) return PartialArguments2.fromText(text);
    let offset = 0;
    for (const chunk of this.chunks) {
      if (!text.startsWith(chunk, offset)) return PartialArguments2.fromText(text);
      offset += chunk.length;
    }
    this.chunks = text.length === 0 ? [] : [text];
    this.#ends = text.length === 0 ? [] : [text.length];
    this.sealed = true;
    return this;
  }
  /**
  * Compare observed answers and advance their publication baseline. Unread views remain unscanned.
  * @returns whether any observed answer changed since its first read or the preceding refresh.
  */
  refresh() {
    if (this.#reads.size === 0) return false;
    this.scan();
    let changed = false;
    let completions = false;
    for (const read of this.#reads.values()) {
      if (read.completion) {
        completions = true;
        continue;
      }
      changed = this.refreshRead(read) || changed;
    }
    if (completions) {
      for (const read of this.#reads.values()) if (read.completion) changed = this.refreshRead(read) || changed;
    }
    if (this.sealed) this.#reads.clear();
    return changed;
  }
  refreshRead(read) {
    const now = read.answer();
    if (Object.is(now, read.last)) return false;
    read.last = now;
    return true;
  }
  /**
  * Check whether no further fields can arrive.
  * @returns whether the outer object closed, indexing failed, or the view is sealed; unread values are not validated.
  */
  closed() {
    return this.remember("closed", "", () => this.closedNow());
  }
  /**
  * List discovered fields in first-appearance order.
  * @returns top-level keys seen so far, in first-appearance order.
  */
  keys() {
    return this.remember("keys", "", () => this.keysNow(), (keys) => keys.length);
  }
  /**
  * Check whether a top-level field has appeared.
  * @param key - argument name.
  * @returns whether the field has appeared (a string opened or another value began).
  */
  has(key) {
    return this.remember("has", key, () => this.hasNow(key));
  }
  /**
  * Check whether a field's closing delimiter has arrived, without validating its contents.
  * @param key - argument name.
  * @returns whether its delimiter arrived and no content reader has reported an error for this value.
  */
  complete(key) {
    return this.remember("complete", key, () => this.completeNow(key));
  }
  /**
  * Read string length without materializing its text.
  * @param key - argument name.
  * @param options - change granularity for a streaming string.
  * @returns decoded UTF-16 length of the string field so far; undefined when absent or not a string.
  */
  stringLength(key, options) {
    const step = Math.max(1, Math.floor(options?.step ?? 1));
    const offset = options?.offset ?? 0;
    return this.remember(`length:${step}:${offset}`, key, () => this.lengthNow(key), (length) => length === void 0 ? void 0 : Math.ceil((length + offset) / step));
  }
  /**
  * Check a string against a decoded UTF-16 length limit without materializing it.
  * @param key - argument name.
  * @param maxLength - decoded UTF-16 limit, floored to at least zero.
  * @returns whether the string is longer than the limit; false when absent or not a string.
  */
  stringExceeds(key, maxLength) {
    const limit = Math.max(0, Math.floor(maxLength));
    return this.remember(`exceeds:${limit}`, key, () => (this.lengthNow(key, limit + 1) ?? 0) > limit);
  }
  /**
  * Read a decoded string, including a streaming prefix.
  * @param key - argument name.
  * @returns the string field's decoded text so far; undefined when absent or not a string.
  */
  text(key) {
    return this.remember("text", key, () => this.textNow(key));
  }
  /**
  * Read at most the first decoded UTF-16 units of a string.
  * @param key - argument name.
  * @param maxLength - maximum decoded UTF-16 length, floored to at least one.
  * @returns the bounded string prefix; undefined when absent or not a string.
  */
  textPrefix(key, maxLength) {
    const limit = Math.max(1, Math.floor(maxLength));
    return this.remember(`prefix:${limit}`, key, () => this.textPrefixNow(key, limit));
  }
  /**
  * Read a completed non-string argument.
  * @param key - argument name.
  * @returns the parsed non-string value once it closed; undefined while open, absent, or a string.
  */
  value(key) {
    return this.remember("value", key, () => this.valueNow(key));
  }
  /** Answer a question and, on a streaming view, remember it for change detection. */
  remember(kind, key, read, comparison) {
    this.scan();
    const result2 = read();
    if (!this.sealed) {
      const id = `${kind}/${key}`;
      if (!this.#reads.has(id)) this.#reads.set(id, {
        completion: kind === "complete",
        answer: comparison === void 0 ? read : () => comparison(read()),
        last: comparison === void 0 ? result2 : comparison(result2)
      });
    }
    return result2;
  }
  closedNow() {
    return this.sealed || this.#mode === "closed" || this.#mode === "invalid";
  }
  keysNow() {
    return this.object === void 0 ? this.#order : Object.keys(this.object);
  }
  hasNow(key) {
    return this.object === void 0 ? this.#entries.has(key) : Object.hasOwn(this.object, key);
  }
  completeNow(key) {
    if (this.object !== void 0) return Object.hasOwn(this.object, key);
    const entry = this.#entries.get(key);
    return entry !== void 0 && entry.end >= 0 && (entry.kind === "string" ? entry.invalidAt === void 0 : !entry.invalid);
  }
  lengthNow(key, limit = Number.POSITIVE_INFINITY) {
    if (this.object !== void 0) {
      const field = Object.hasOwn(this.object, key) ? this.object[key] : void 0;
      return typeof field === "string" ? field.length : void 0;
    }
    const entry = this.#entries.get(key);
    if (entry?.kind !== "string") return void 0;
    if (entry.text !== void 0 && entry.text.at === entry.end) return entry.text.length;
    const read = entry.length ??= {
      at: entry.start,
      length: 0,
      text: ""
    };
    this.readString(entry, read, limit, false);
    return read.length;
  }
  textNow(key) {
    if (this.object !== void 0) {
      const field = Object.hasOwn(this.object, key) ? this.object[key] : void 0;
      return typeof field === "string" ? field : void 0;
    }
    const entry = this.#entries.get(key);
    if (entry?.kind !== "string") return void 0;
    if (entry.text === void 0 && entry.end >= 0 && entry.needsDecoding && entry.invalidAt === void 0) {
      let text;
      try {
        text = JSON.parse(`"${this.slice(entry.start, entry.end)}"`);
      } catch (_error) {
      }
      if (text !== void 0) entry.text = {
        at: entry.end,
        length: text.length,
        text
      };
    }
    const read = entry.text ??= {
      at: entry.start,
      length: 0,
      text: ""
    };
    this.readString(entry, read, Number.POSITIVE_INFINITY, true);
    return read.text;
  }
  textPrefixNow(key, maxLength) {
    if (this.object !== void 0) {
      const field = Object.hasOwn(this.object, key) ? this.object[key] : void 0;
      return typeof field === "string" ? field.slice(0, maxLength) : void 0;
    }
    const entry = this.#entries.get(key);
    if (entry?.kind !== "string") return void 0;
    const prefixes = entry.prefixes ??= /* @__PURE__ */ new Map();
    let read = prefixes.get(maxLength);
    if (read === void 0) {
      read = {
        at: entry.start,
        length: 0,
        text: ""
      };
      prefixes.set(maxLength, read);
    }
    this.readString(entry, read, maxLength, true);
    return read.text;
  }
  valueNow(key) {
    if (this.object !== void 0) {
      if (!Object.hasOwn(this.object, key)) return void 0;
      const field = this.object[key];
      return typeof field === "string" ? void 0 : field;
    }
    const entry = this.#entries.get(key);
    if (entry?.kind !== "value" || entry.end < 0 || entry.invalid) return void 0;
    if (entry.parsed === void 0) try {
      entry.parsed = JSON.parse(this.slice(entry.start, entry.end));
    } catch (_error) {
      entry.invalid = true;
      this.#invalidValue = true;
    }
    return entry.parsed;
  }
  chunkAt(at) {
    let low = 0;
    let high = this.#ends.length;
    while (low < high) {
      const mid = low + high >>> 1;
      if (this.#ends[mid] <= at) low = mid + 1;
      else high = mid;
    }
    return low;
  }
  /** Materialize only a requested range, never the cumulative source. */
  slice(start, end) {
    if (start >= end) return "";
    const first = this.chunkAt(start);
    const last = this.chunkAt(end - 1);
    const base = first === 0 ? 0 : this.#ends[first - 1];
    if (first === last) return this.chunks[first].slice(start - base, end - base);
    const parts = [this.chunks[first].slice(start - base)];
    for (let i = first + 1; i < last; i++) parts.push(this.chunks[i]);
    parts.push(this.chunks[last].slice(0, end - this.#ends[last - 1]));
    return parts.join("");
  }
  readString(entry, read, limit, materialize) {
    const end = Math.min(entry.end < 0 ? this.#consumed : entry.end, entry.invalidAt ?? Number.POSITIVE_INFINITY, this.#invalidAt ?? Number.POSITIVE_INFINITY);
    if (!entry.needsDecoding) {
      const length = Math.min(end - read.at, limit - read.length);
      if (length <= 0) return;
      if (materialize) read.text += this.slice(read.at, read.at + length);
      read.at += length;
      read.length += length;
      return;
    }
    let chunkIndex = this.chunkAt(read.at);
    while (read.at < end && read.length < limit) {
      const base = chunkIndex === 0 ? 0 : this.#ends[chunkIndex - 1];
      const chunk = this.chunks[chunkIndex];
      const remaining = chunk.slice(read.at - base, Math.min(chunk.length, end - base));
      const boundary = remaining.search(CONTENT_ESCAPE);
      const length = Math.min(boundary < 0 ? remaining.length : boundary, limit - read.length);
      if (length > 0) {
        if (materialize) read.text += remaining.slice(0, length);
        read.at += length;
        read.length += length;
        if (read.at === base + chunk.length) chunkIndex++;
        continue;
      }
      const type = remaining.length > 1 ? remaining[1] : read.at + 1 < end ? this.chunks[chunkIndex + 1][0] : void 0;
      let decoded;
      let width = 2;
      if (remaining[0] === "\\" && type === void 0 && entry.end < 0) return;
      if (remaining[0] === "\\" && type === "u") {
        const hex = this.slice(read.at + 2, Math.min(end, read.at + 6));
        let valid = true;
        for (let i = 0; i < hex.length; i++) if (!isHex(hex[i])) valid = false;
        if (valid) {
          if (hex.length < 4 && entry.end < 0) return;
          if (hex.length === 4) decoded = String.fromCharCode(Number.parseInt(hex, 16));
        }
        width = 6;
      } else if (remaining[0] === "\\" && type !== void 0) decoded = SIMPLE_ESCAPES[type];
      if (decoded === void 0) {
        entry.invalidAt = read.at;
        this.#invalidValue = true;
        return;
      }
      if (materialize) read.text += decoded;
      read.length++;
      read.at += width;
      while (chunkIndex < this.chunks.length && read.at >= this.#ends[chunkIndex]) chunkIndex++;
    }
  }
  /** Locate new field ranges without decoding or parsing their contents. */
  scan() {
    if (this.object !== void 0 || this.#consumed === this.#size) return;
    for (let i = this.chunkAt(this.#consumed); i < this.chunks.length && this.#invalidAt === void 0; i++) {
      const pending = this.chunks[i];
      const base = i === 0 ? 0 : this.#ends[i - 1];
      for (let index = this.#consumed - base; index < pending.length && this.#mode !== "invalid"; index++) {
        if (this.#mode === "string" || this.#mode === "nested" && this.#nestedInString) {
          const end = this.stringBoundary(pending, index);
          this.#consumed += end - index;
          index = end;
          if (index === pending.length) break;
        }
        this.step(pending[index], this.#consumed);
        this.#consumed++;
      }
    }
  }
  /** Only raw quotes and their preceding backslash runs can terminate a string. */
  stringBoundary(fragment, start) {
    let at = start;
    while (true) {
      const quote = fragment.indexOf('"', at);
      const end = quote < 0 ? fragment.length : quote;
      if (this.#mode === "string") {
        const entry = this.#current;
        if (!entry.needsDecoding && CONTENT_ESCAPE.test(fragment.slice(at, end))) entry.needsDecoding = true;
      }
      let slashStart = end;
      while (slashStart > at && fragment[slashStart - 1] === "\\") slashStart--;
      const escaped = (end - slashStart) % 2 === 1 !== (slashStart === at && this.#escape);
      this.#escape = quote < 0 && escaped;
      if (quote < 0 || !escaped) return end;
      at = quote + 1;
    }
  }
  step(c, at) {
    switch (this.#mode) {
      case "root":
        if (isWhitespace(c)) return;
        if (c === "{") {
          this.#mode = "key-or-end";
          return;
        }
        this.fail();
        return;
      case "key-or-end":
        if (isWhitespace(c)) return;
        if (c === "}") {
          this.#mode = "closed";
          return;
        }
        if (c === '"') {
          this.beginKey(at);
          return;
        }
        this.fail();
        return;
      case "key-only":
        if (isWhitespace(c)) return;
        if (c === '"') {
          this.beginKey(at);
          return;
        }
        this.fail();
        return;
      case "key":
        this.stepKey(c, at);
        return;
      case "colon":
        if (isWhitespace(c)) return;
        if (c === ":") {
          this.#mode = "value";
          return;
        }
        this.fail();
        return;
      case "value":
        this.beginValue(c, at);
        return;
      case "string": {
        const entry = this.#current;
        entry.end = at;
        this.#current = null;
        this.#mode = "comma-or-end";
        return;
      }
      case "scalar":
        this.stepScalar(c, at);
        return;
      case "nested":
        this.stepNested(c, at);
        return;
      case "comma-or-end":
        if (isWhitespace(c)) return;
        if (c === ",") {
          this.#mode = "key-only";
          return;
        }
        if (c === "}") {
          this.#mode = "closed";
          return;
        }
        this.fail();
        return;
      case "closed":
        if (isWhitespace(c)) return;
        this.fail();
        return;
      /* v8 ignore next 2 -- scan() stops stepping once the view is invalid. */
      case "invalid":
        return;
      /* v8 ignore next 2 -- Every scanner mode has a handler above. */
      default:
        assertNever(this.#mode);
    }
  }
  fail() {
    this.#invalidAt = this.#consumed;
    this.#mode = "invalid";
    this.#current = null;
  }
  beginKey(at) {
    this.#mode = "key";
    this.#keyStart = at + 1;
    this.#keyEscaped = false;
    this.#escape = false;
  }
  stepKey(c, at) {
    if (c < " ") {
      this.fail();
      return;
    }
    if (this.#escape) {
      this.#escape = false;
      return;
    }
    if (c === "\\") {
      this.#escape = true;
      this.#keyEscaped = true;
      return;
    }
    if (c !== '"') return;
    const raw = this.slice(this.#keyStart, at);
    if (this.#keyEscaped) try {
      this.#key = JSON.parse(`"${raw}"`);
    } catch (_error) {
      this.fail();
      return;
    }
    else this.#key = raw;
    this.#mode = "colon";
  }
  open(entry) {
    if (!this.#entries.has(this.#key)) this.#order.push(this.#key);
    this.#entries.set(this.#key, entry);
    this.#current = entry;
  }
  beginValue(c, at) {
    if (isWhitespace(c)) return;
    if (c === '"') {
      this.open({
        kind: "string",
        start: at + 1,
        end: -1,
        needsDecoding: false,
        invalidAt: void 0,
        length: void 0,
        text: void 0,
        prefixes: void 0
      });
      this.#escape = false;
      this.#mode = "string";
      return;
    }
    if (c === "}" || c === "," || c === ":" || c === "]") {
      this.fail();
      return;
    }
    this.open({
      kind: "value",
      start: at,
      end: -1,
      parsed: void 0,
      invalid: false
    });
    if (c === "{" || c === "[") {
      this.#mode = "nested";
      this.#nestedEnds = [c === "{" ? "}" : "]"];
      this.#nestedInString = false;
      this.#escape = false;
      return;
    }
    this.#mode = "scalar";
  }
  stepScalar(c, at) {
    if (c !== "," && c !== "}" && !isWhitespace(c)) return;
    this.closeValue(at);
    this.#mode = c === "," ? "key-only" : c === "}" ? "closed" : "comma-or-end";
  }
  stepNested(c, at) {
    if (this.#nestedInString) {
      this.#nestedInString = false;
      return;
    }
    if (c === '"') {
      this.#nestedInString = true;
      return;
    }
    if (c === "{" || c === "[") {
      this.#nestedEnds.push(c === "{" ? "}" : "]");
      return;
    }
    if (c === "}" || c === "]") {
      if (this.#nestedEnds.pop() !== c) {
        this.fail();
        return;
      }
      if (this.#nestedEnds.length === 0) {
        this.closeValue(at + 1);
        this.#mode = "comma-or-end";
      }
    }
  }
  closeValue(end) {
    const entry = this.#current;
    entry.end = end;
    this.#current = null;
  }
};
function assertNever(value, context) {
  const rendered = JSON.stringify(value) ?? String(value);
  throw new Error(`unreachable variant${context ? ` in ${context}` : ""}: ${rendered}`);
}
function hasIntrinsicConstructor(prototype, name2) {
  const constructor = Object.getOwnPropertyDescriptor(prototype, "constructor")?.value;
  if (typeof constructor !== "function") return false;
  try {
    return constructor.name === name2 && constructor.prototype === prototype && Function.prototype.toString.call(constructor) === Function.prototype.toString.call(name2 === "Array" ? Array : Object);
  } catch {
    return false;
  }
}
function isIntrinsicObjectPrototype(value) {
  return value === Object.prototype || Object.getPrototypeOf(value) === null && hasIntrinsicConstructor(value, "Object");
}
function hasPlainArrayPrototype(value) {
  const prototype = Object.getPrototypeOf(value);
  if (prototype === Array.prototype) return true;
  if (!Array.isArray(prototype) || !hasIntrinsicConstructor(prototype, "Array")) return false;
  const objectPrototype = Object.getPrototypeOf(prototype);
  return typeof objectPrototype === "object" && objectPrototype !== null && isIntrinsicObjectPrototype(objectPrototype);
}
function hasPlainObjectPrototype(value) {
  const prototype = Object.getPrototypeOf(value);
  return prototype === null || typeof prototype === "object" && isIntrinsicObjectPrototype(prototype);
}
function enumerableStringKeys(value) {
  const keys = Reflect.ownKeys(value);
  if (keys.some((key) => typeof key !== "string" || !Object.prototype.propertyIsEnumerable.call(value, key))) return void 0;
  return keys;
}
function walkJsonValue(value, detach) {
  const ancestors = /* @__PURE__ */ new Set();
  let root;
  let parent;
  const assign = (item) => {
    if (parent === void 0) {
      if (detach) root = item;
    } else if (parent.kind === "array") {
      if (parent.target !== void 0) parent.target[parent.key] = item;
    } else if (parent.target !== void 0) Object.defineProperty(parent.target, parent.key, {
      value: item,
      enumerable: true,
      configurable: true,
      writable: true
    });
  };
  const frames = [];
  let current = value;
  for (; ; ) {
    if (current === null) assign(null);
    else if (typeof current === "boolean" || typeof current === "string") assign(current);
    else if (typeof current === "number") {
      if (!Number.isFinite(current) || Object.is(current, -0)) return void 0;
      assign(current);
    } else {
      if (typeof current !== "object") return void 0;
      if (ancestors.has(current)) return void 0;
      if (Array.isArray(current)) {
        if (!hasPlainArrayPrototype(current)) return void 0;
        const length = current.length;
        if (Reflect.ownKeys(current).length !== length + 1) return void 0;
        const target = detach ? [] : void 0;
        if (target !== void 0) assign(target);
        let indices;
        if (!Number.isInteger(length)) {
          indices = [];
          for (let index = length - 1; index >= 0; index--) indices.push(index);
        }
        frames.push({
          kind: "array",
          source: current,
          length: indices?.length ?? length,
          index: 0,
          key: 0,
          indices,
          target
        });
      } else {
        if (!hasPlainObjectPrototype(current)) return void 0;
        const keys = enumerableStringKeys(current);
        if (keys === void 0) return void 0;
        const target = detach ? {} : void 0;
        if (target !== void 0) assign(target);
        frames.push({
          kind: "object",
          source: current,
          keys,
          index: 0,
          key: "",
          target
        });
      }
      ancestors.add(current);
    }
    for (; ; ) {
      const frame = frames.at(-1);
      if (frame === void 0) return detach ? root : true;
      const length = frame.kind === "array" ? frame.length : frame.keys.length;
      if (frame.index >= length) {
        ancestors.delete(frame.source);
        frames.pop();
        continue;
      }
      const index = frame.index++;
      parent = frame;
      if (frame.kind === "array") {
        const key = frame.indices === void 0 ? index : frame.indices[frame.indices.length - index - 1];
        if (key === void 0) return void 0;
        if (!Object.prototype.hasOwnProperty.call(frame.source, key)) return void 0;
        frame.key = key;
        current = frame.source[key];
      } else {
        const key = frame.keys[index];
        if (key === void 0) return void 0;
        frame.key = key;
        current = frame.source[key];
      }
      break;
    }
  }
}
function snapshotJsonValue(value) {
  return walkJsonValue(value, true);
}
function isJsonValue(value) {
  return walkJsonValue(value, false) === true;
}
function deepFreeze(value) {
  const seen = /* @__PURE__ */ new WeakSet();
  const pending = [{
    kind: "visit",
    node: value
  }];
  while (pending.length > 0) {
    const task = pending.pop();
    if (task === void 0) continue;
    if (task.kind === "property") {
      pending.push({
        kind: "visit",
        node: task.source[task.key]
      });
      continue;
    }
    const node = task.node;
    if (node === null || typeof node !== "object") continue;
    if (node instanceof AbortSignal) continue;
    if (seen.has(node)) continue;
    seen.add(node);
    Object.freeze(node);
    const keys = Object.keys(node);
    for (let index = keys.length - 1; index >= 0; index--) {
      const key = keys[index];
      if (key === void 0) continue;
      pending.push({
        kind: "property",
        source: node,
        key
      });
    }
  }
  return value;
}

// ../../node_modules/.pnpm/@deepseek-ai+dsh-util-crypto@0.3.0-rc.4_@deepseek-ai+cordis@4.2.1/node_modules/@deepseek-ai/dsh-util-crypto/lib/index.js
function randomUUID() {
  const bytes = globalThis.crypto.getRandomValues(new Uint8Array(16));
  const hex = Array.from(bytes, (byte, index) => {
    return (index === 6 ? byte & 15 | 64 : index === 8 ? byte & 63 | 128 : byte).toString(16).padStart(2, "0");
  }).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

// ../../node_modules/.pnpm/@deepseek-ai+dsh-brand@0.3.0-rc.4_@deepseek-ai+cordis@4.2.1/node_modules/@deepseek-ai/dsh-brand/lib/index.js
function brandString(value) {
  return value;
}

// ../../node_modules/.pnpm/@deepseek-ai+dsh-error@0.3.0-rc.4_@deepseek-ai+cordis@4.2.1/node_modules/@deepseek-ai/dsh-error/lib/index.js
var HarnessError = class extends Error {
  /** Stable machine-routable failure class (e.g. `RATE_LIMIT`); route on this, never by parsing `message`. */
  code;
  constructor(message, code, options) {
    super(message, options);
    this.code = code;
    this.name = new.target.name;
  }
};
function errorMessage(error) {
  try {
    if (error instanceof Error) return error.message;
    if (typeof error === "object" && error !== null && "message" in error && typeof error.message === "string") return error.message;
    return renderValue(error);
  } catch {
    return "<unprintable thrown value>";
  }
}
function renderValue(value) {
  if (typeof value !== "object" || value === null) return String(value);
  let json;
  try {
    json = JSON.stringify(value);
  } catch (_unrepresentable) {
  }
  return typeof json === "string" ? json : "<unrepresentable thrown value>";
}

// ../../node_modules/.pnpm/@deepseek-ai+cosmokit@1.10.1/node_modules/@deepseek-ai/cosmokit/lib/index.js
function isNullable(value) {
  return value === null || value === void 0;
}
function isPlainObject(data) {
  return data && typeof data === "object" && !Array.isArray(data);
}
function filterKeys(object, filter) {
  return Object.fromEntries(Object.entries(object).filter(([key, value]) => filter(key, value)));
}
function mapValues(object, transform) {
  return Object.fromEntries(Object.entries(object).map(([key, value]) => [key, transform(value, key)]));
}
function pick(source, keys, forced) {
  if (!keys) return { ...source };
  const result2 = {};
  for (const key of keys) if (forced || source[key] !== void 0) result2[key] = source[key];
  return result2;
}
var write = Symbol.for("cosmokit.volatile.write");
function snapshot(value, ancestors = /* @__PURE__ */ new Set()) {
  if (typeof value === "function") throw new TypeError("volatile config cannot contain functions");
  if (value === null || typeof value !== "object") return value;
  if (ancestors.has(value)) throw new TypeError("volatile config cannot contain cycles");
  ancestors.add(value);
  try {
    if (Array.isArray(value)) return Object.freeze(value.map((item) => snapshot(item, ancestors)));
    if (Object.getPrototypeOf(value) !== Object.prototype && Object.getPrototypeOf(value) !== null) throw new TypeError("volatile config objects must be plain objects or arrays");
    return Object.freeze(Object.fromEntries(Object.entries(value).map(([key, item]) => [key, snapshot(item, ancestors)])));
  } finally {
    ancestors.delete(value);
  }
}
function createVolatile(value) {
  let current = snapshot(value);
  return Object.freeze({
    get: () => current,
    [write]: (value2) => {
      current = value2;
    }
  });
}
function isVolatile(value) {
  return typeof value === "object" && value !== null && write in value;
}
function is(type, value) {
  if (arguments.length === 1) return (value2) => is(type, value2);
  return type in globalThis && value instanceof globalThis[type] || Object.prototype.toString.call(value).slice(8, -1) === type;
}
function isArrayBufferLike(value) {
  return is("ArrayBuffer", value) || is("SharedArrayBuffer", value);
}
function isArrayBufferSource(value) {
  return isArrayBufferLike(value) || ArrayBuffer.isView(value);
}
var Binary;
(function(Binary2) {
  Binary2.is = isArrayBufferLike;
  Binary2.isSource = isArrayBufferSource;
  function fromSource(source) {
    if (ArrayBuffer.isView(source)) return source.buffer.slice(source.byteOffset, source.byteOffset + source.byteLength);
    else return source;
  }
  Binary2.fromSource = fromSource;
  function toBase64(source) {
    source = fromSource(source);
    if (typeof Buffer !== "undefined") return Buffer.from(source).toString("base64");
    let binary = "";
    const bytes = new Uint8Array(source);
    for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary);
  }
  Binary2.toBase64 = toBase64;
  function fromBase64(source) {
    if (typeof Buffer !== "undefined") return fromSource(Buffer.from(source, "base64"));
    return Uint8Array.from(atob(source), (c) => c.charCodeAt(0));
  }
  Binary2.fromBase64 = fromBase64;
  function toHex(source) {
    source = fromSource(source);
    if (typeof Buffer !== "undefined") return Buffer.from(source).toString("hex");
    return Array.from(new Uint8Array(source), (byte) => byte.toString(16).padStart(2, "0")).join("");
  }
  Binary2.toHex = toHex;
  function fromHex(source) {
    if (typeof Buffer !== "undefined") return fromSource(Buffer.from(source, "hex"));
    const hex = source.length % 2 === 0 ? source : source.slice(0, source.length - 1);
    const buffer = [];
    for (let i = 0; i < hex.length; i += 2) buffer.push(parseInt(`${hex[i]}${hex[i + 1]}`, 16));
    return Uint8Array.from(buffer).buffer;
  }
  Binary2.fromHex = fromHex;
})(Binary || (Binary = {}));
var base64ToArrayBuffer = Binary.fromBase64;
var arrayBufferToBase64 = Binary.toBase64;
var hexToArrayBuffer = Binary.fromHex;
var arrayBufferToHex = Binary.toHex;
function clone(source, refs = /* @__PURE__ */ new Map()) {
  if (!source || typeof source !== "object") return source;
  if (is("Date", source)) return new Date(source.valueOf());
  if (is("RegExp", source)) return new RegExp(source.source, source.flags);
  if (isArrayBufferLike(source)) return source.slice(0);
  if (ArrayBuffer.isView(source)) return source.buffer.slice(source.byteOffset, source.byteOffset + source.byteLength);
  const cached = refs.get(source);
  if (cached) return cached;
  if (Array.isArray(source)) {
    const result3 = [];
    refs.set(source, result3);
    source.forEach((value, index) => {
      result3[index] = Reflect.apply(clone, null, [value, refs]);
    });
    return result3;
  }
  const result2 = Object.create(Object.getPrototypeOf(source));
  refs.set(source, result2);
  for (const key of Reflect.ownKeys(source)) {
    const descriptor = { ...Reflect.getOwnPropertyDescriptor(source, key) };
    if ("value" in descriptor) descriptor.value = Reflect.apply(clone, null, [descriptor.value, refs]);
    Reflect.defineProperty(result2, key, descriptor);
  }
  return result2;
}
function deepEqual(a, b, strict) {
  const ancestors = /* @__PURE__ */ new Set();
  function compare(a2, b2) {
    if (a2 === b2) return true;
    if (isVolatile(a2) || isVolatile(b2)) return isVolatile(a2) && isVolatile(b2);
    if (!strict && isNullable(a2) && isNullable(b2)) return true;
    if (typeof a2 !== typeof b2 || typeof a2 !== "object" || !a2 || !b2) return false;
    if (ancestors.has(a2)) return false;
    function check(test, then) {
      return test(a2) ? test(b2) ? then(a2, b2) : false : test(b2) ? false : void 0;
    }
    ancestors.add(a2);
    try {
      return check(Array.isArray, (a3, b3) => {
        if (a3.length !== b3.length) return false;
        for (let index = 0; index < a3.length; index++) if (!compare(a3[index], b3[index])) return false;
        return true;
      }) ?? check(is("Date"), (a3, b3) => a3.valueOf() === b3.valueOf()) ?? check(is("URL"), (a3, b3) => a3.href === b3.href) ?? check(is("RegExp"), (a3, b3) => a3.source === b3.source && a3.flags === b3.flags) ?? check(isArrayBufferLike, (a3, b3) => {
        if (a3.byteLength !== b3.byteLength) return false;
        const viewA = new Uint8Array(a3);
        const viewB = new Uint8Array(b3);
        for (let i = 0; i < viewA.length; i++) if (viewA[i] !== viewB[i]) return false;
        return true;
      }) ?? ((!strict || [a2, b2].every((value) => Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null)) && Object.keys({
        ...a2,
        ...b2
      }).every((key) => compare(a2[key], b2[key])));
    } finally {
      ancestors.delete(a2);
    }
  }
  return compare(a, b);
}
var Time;
(function(Time2) {
  Time2.millisecond = 1;
  Time2.second = 1e3;
  Time2.minute = Time2.second * 60;
  Time2.hour = Time2.minute * 60;
  Time2.day = Time2.hour * 24;
  Time2.week = Time2.day * 7;
  let timezoneOffset = (/* @__PURE__ */ new Date()).getTimezoneOffset();
  function setTimezoneOffset(offset) {
    timezoneOffset = offset;
  }
  Time2.setTimezoneOffset = setTimezoneOffset;
  function getTimezoneOffset() {
    return timezoneOffset;
  }
  Time2.getTimezoneOffset = getTimezoneOffset;
  function getDateNumber(date2 = /* @__PURE__ */ new Date(), offset) {
    if (typeof date2 === "number") date2 = new Date(date2);
    if (offset === void 0) offset = timezoneOffset;
    return Math.floor((date2.valueOf() / Time2.minute - offset) / 1440);
  }
  Time2.getDateNumber = getDateNumber;
  function fromDateNumber(value, offset) {
    const date2 = new Date(value * Time2.day);
    if (offset === void 0) offset = timezoneOffset;
    return new Date(+date2 + offset * Time2.minute);
  }
  Time2.fromDateNumber = fromDateNumber;
  const numeric = /\d+(?:\.\d+)?/.source;
  const timeRegExp = new RegExp(`^${[
    "w(?:eek(?:s)?)?",
    "d(?:ay(?:s)?)?",
    "h(?:our(?:s)?)?",
    "m(?:in(?:ute)?(?:s)?)?",
    "s(?:ec(?:ond)?(?:s)?)?"
  ].map((unit) => `(${numeric}${unit})?`).join("")}$`);
  function parseTime(source) {
    const capture = timeRegExp.exec(source);
    if (!capture) return 0;
    return (parseFloat(capture[1]) * Time2.week || 0) + (parseFloat(capture[2]) * Time2.day || 0) + (parseFloat(capture[3]) * Time2.hour || 0) + (parseFloat(capture[4]) * Time2.minute || 0) + (parseFloat(capture[5]) * Time2.second || 0);
  }
  Time2.parseTime = parseTime;
  function parseDate(date2) {
    const parsed = parseTime(date2);
    if (parsed) date2 = Date.now() + parsed;
    else if (/^\d{1,2}(:\d{1,2}){1,2}$/.test(date2)) date2 = `${(/* @__PURE__ */ new Date()).toLocaleDateString()}-${date2}`;
    else if (/^\d{1,2}-\d{1,2}-\d{1,2}(:\d{1,2}){1,2}$/.test(date2)) date2 = `${(/* @__PURE__ */ new Date()).getFullYear()}-${date2}`;
    return date2 ? new Date(date2) : /* @__PURE__ */ new Date();
  }
  Time2.parseDate = parseDate;
  function format(ms) {
    const abs = Math.abs(ms);
    if (abs >= Time2.day - Time2.hour / 2) return Math.round(ms / Time2.day) + "d";
    else if (abs >= Time2.hour - Time2.minute / 2) return Math.round(ms / Time2.hour) + "h";
    else if (abs >= Time2.minute - Time2.second / 2) return Math.round(ms / Time2.minute) + "m";
    else if (abs >= Time2.second) return Math.round(ms / Time2.second) + "s";
    return ms + "ms";
  }
  Time2.format = format;
  function toDigits(source, length = 2) {
    return source.toString().padStart(length, "0");
  }
  Time2.toDigits = toDigits;
  function template(template2, time = /* @__PURE__ */ new Date()) {
    return template2.replace("yyyy", time.getFullYear().toString()).replace("yy", time.getFullYear().toString().slice(2)).replace("MM", toDigits(time.getMonth() + 1)).replace("dd", toDigits(time.getDate())).replace("hh", toDigits(time.getHours())).replace("mm", toDigits(time.getMinutes())).replace("ss", toDigits(time.getSeconds())).replace("SSS", toDigits(time.getMilliseconds(), 3));
  }
  Time2.template = template;
})(Time || (Time = {}));

// ../../node_modules/.pnpm/@deepseek-ai+schemastery@3.20.1/node_modules/@deepseek-ai/schemastery/lib/index.mjs
var kSchema = Symbol.for("schemastery");
var kValidationError = Symbol.for("ValidationError");
globalThis.__schemastery_index__ ??= 0;
globalThis.__schemastery_refs__ = void 0;
var ValidationError = class extends TypeError {
  options;
  name = "ValidationError";
  constructor(message, options) {
    let prefix = "$";
    for (const segment of options.path || []) if (typeof segment === "string") prefix += "." + segment;
    else if (typeof segment === "number") prefix += "[" + segment + "]";
    else if (typeof segment === "symbol") prefix += `[Symbol(${segment.toString()})]`;
    if (prefix.startsWith(".")) prefix = prefix.slice(1);
    super((prefix === "$" ? "" : `${prefix} `) + message);
    this.options = options;
  }
  static is(error) {
    return !!error?.[kValidationError];
  }
};
Object.defineProperty(ValidationError.prototype, kValidationError, { value: true });
var Schema = function(options) {
  const schema = function(data, options2 = {}) {
    return Schema.resolve(data, schema, options2)[0];
  };
  if (options.refs) {
    const refs = mapValues(options.refs, (options2) => new Schema(options2));
    const getRef = (uid) => refs[uid];
    for (const key in refs) {
      const options2 = refs[key];
      options2.sKey = getRef(options2.sKey);
      options2.inner = getRef(options2.inner);
      options2.list = options2.list && options2.list.map(getRef);
      options2.dict = options2.dict && mapValues(options2.dict, getRef);
    }
    return refs[options.uid];
  }
  Object.assign(schema, options);
  if (typeof schema.callback === "string") try {
    schema.callback = new Function("return " + schema.callback)();
  } catch {
  }
  Object.defineProperty(schema, "uid", { value: globalThis.__schemastery_index__++ });
  Object.setPrototypeOf(schema, Schema.prototype);
  schema.meta ||= {};
  schema.toString = schema.toString.bind(schema);
  return schema;
};
Schema.prototype = Object.create(Function.prototype);
Schema.prototype[kSchema] = true;
Object.defineProperty(Schema.prototype, "~standard", { get() {
  return {
    version: 1,
    vendor: "schemastery",
    validate: (value) => {
      try {
        return { value: Schema.resolve(value, this, {})[0] };
      } catch (error) {
        if (ValidationError.is(error)) return { issues: [{
          message: error.message,
          path: error.options.path
        }] };
        throw error;
      }
    }
  };
} });
Schema.ValidationError = ValidationError;
Schema.prototype.toJSON = function toJSON() {
  if (globalThis.__schemastery_refs__) {
    globalThis.__schemastery_refs__[this.uid] ??= JSON.parse(JSON.stringify({ ...this }));
    return this.uid;
  }
  globalThis.__schemastery_refs__ = { [this.uid]: { ...this } };
  globalThis.__schemastery_refs__[this.uid] = JSON.parse(JSON.stringify({ ...this }));
  const result2 = {
    uid: this.uid,
    refs: globalThis.__schemastery_refs__
  };
  globalThis.__schemastery_refs__ = void 0;
  return result2;
};
Schema.prototype.set = function set(key, value) {
  this.dict[key] = value;
  return this;
};
Schema.prototype.push = function push(value) {
  this.list.push(value);
  return this;
};
function mergeDesc(original, messages) {
  const result2 = typeof original === "string" ? { "": original } : { ...original };
  for (const locale in messages) {
    const value = messages[locale];
    if (value?.$description || value?.$desc) result2[locale] = value.$description || value.$desc;
    else if (typeof value === "string") result2[locale] = value;
  }
  return result2;
}
function getInner(value) {
  return value?.$value ?? value?.$inner;
}
function extractKeys(data) {
  return filterKeys(data ?? {}, (key) => !key.startsWith("$"));
}
Schema.prototype.i18n = function i18n(messages) {
  const schema = Schema(this);
  const desc = mergeDesc(schema.meta.description, messages);
  if (Object.keys(desc).length) schema.meta.description = desc;
  if (schema.dict) schema.dict = mapValues(schema.dict, (inner, key) => {
    return inner.i18n(mapValues(messages, (data) => getInner(data)?.[key] ?? data?.[key]));
  });
  if (schema.list) schema.list = schema.list.map((inner, index) => {
    return inner.i18n(mapValues(messages, (data = {}) => {
      if (Array.isArray(getInner(data))) return getInner(data)[index];
      if (Array.isArray(data)) return data[index];
      return extractKeys(data);
    }));
  });
  if (schema.inner) schema.inner = schema.inner.i18n(mapValues(messages, (data) => {
    if (getInner(data)) return getInner(data);
    return extractKeys(data);
  }));
  if (schema.sKey) schema.sKey = schema.sKey.i18n(mapValues(messages, (data) => data?.$key));
  return schema;
};
Schema.prototype.extra = function extra(key, value) {
  const schema = Schema(this);
  schema.meta = {
    ...schema.meta,
    [key]: value
  };
  return schema;
};
for (const key of [
  "required",
  "disabled",
  "collapse",
  "hidden",
  "loose"
]) Object.assign(Schema.prototype, { [key](value = true) {
  const schema = Schema(this);
  schema.meta = {
    ...schema.meta,
    [key]: value
  };
  return schema;
} });
Schema.prototype.deprecated = function deprecated() {
  const schema = Schema(this);
  schema.meta.badges ||= [];
  schema.meta.badges.push({
    text: "deprecated",
    type: "danger"
  });
  return schema;
};
Schema.prototype.experimental = function experimental() {
  const schema = Schema(this);
  schema.meta.badges ||= [];
  schema.meta.badges.push({
    text: "experimental",
    type: "warning"
  });
  return schema;
};
Schema.prototype.pattern = function pattern(regexp) {
  const schema = Schema(this);
  const pattern2 = pick(regexp, ["source", "flags"]);
  schema.meta = {
    ...schema.meta,
    pattern: pattern2
  };
  return schema;
};
Schema.prototype.simplify = function simplify(value) {
  if (isVolatile(value)) value = value.get();
  if (deepEqual(value, this.meta.default, this.type === "dict")) return null;
  if (isNullable(value)) return value;
  if (this.type === "object" || this.type === "dict") {
    const result2 = {};
    for (const key in value) {
      const item = (this.type === "object" ? this.dict[key] : this.inner)?.simplify(value[key]);
      if (this.type === "dict" || !isNullable(item)) result2[key] = item;
    }
    if (deepEqual(result2, this.meta.default, this.type === "dict")) return null;
    return result2;
  } else if (this.type === "array" || this.type === "tuple") {
    const result2 = [];
    value.forEach((value2, index) => {
      const schema = this.type === "array" ? this.inner : this.list[index];
      const item = schema ? schema.simplify(value2) : value2;
      result2.push(item);
    });
    return result2;
  } else if (this.type === "intersect") {
    const result2 = {};
    for (const item of this.list) Object.assign(result2, item.simplify(value));
    return result2;
  } else if (this.type === "union") for (const schema of this.list) try {
    Schema.resolve(value, schema, {});
    return schema.simplify(value);
  } catch {
  }
  return value;
};
Schema.prototype.toString = function toString(inline) {
  return formatters[this.type]?.(this, inline) ?? `Schema<${this.type}>`;
};
Schema.prototype.role = function role(role, extra2) {
  const schema = Schema(this);
  schema.meta = {
    ...schema.meta,
    role,
    extra: extra2
  };
  return schema;
};
for (const key of [
  "default",
  "link",
  "comment",
  "description",
  "max",
  "min",
  "step"
]) Object.assign(Schema.prototype, { [key](value) {
  const schema = Schema(this);
  schema.meta = {
    ...schema.meta,
    [key]: value
  };
  return schema;
} });
Schema.prototype.volatile = function volatile() {
  if (this.meta.volatile) throw new TypeError("volatile schema is already wrapped");
  return this.extra("volatile", true);
};
var resolvers = {};
var checkedVolatile = Symbol("checked-volatile-schema");
function validateVolatileSchema(schema, path = [], blocked = false, seen = /* @__PURE__ */ new Map()) {
  const states = seen.get(schema) ?? /* @__PURE__ */ new Set();
  if (states.has(blocked)) return;
  states.add(blocked);
  seen.set(schema, states);
  if (schema.meta?.volatile && blocked) throw new ValidationError("volatile fields require a fixed object path without an enclosing volatile field", { path });
  const nested = blocked || !!schema.meta?.volatile;
  if (schema.dict) for (const [key, child] of Object.entries(schema.dict)) validateVolatileSchema(child, [...path, key], nested, seen);
  if (schema.sKey) validateVolatileSchema(schema.sKey, [...path, "<key>"], true, seen);
  if (schema.inner && (schema.type !== "lazy" || schema.inner[kSchema])) validateVolatileSchema(schema.inner, [...path, "*"], true, seen);
  if (schema.list) for (let index = 0; index < schema.list.length; index++) validateVolatileSchema(schema.list[index], [...path, String(index)], true, seen);
}
Schema.extend = function extend(type, resolve4) {
  resolvers[type] = resolve4;
};
Schema.resolve = function resolve2(data, schema, options = {}, strict = false) {
  if (!schema) return [data];
  if (!options[checkedVolatile]) {
    validateVolatileSchema(schema, options.path);
    options = {
      ...options,
      [checkedVolatile]: true
    };
  }
  if (schema.meta?.volatile) {
    const inner = Schema(schema);
    inner.meta = {
      ...schema.meta,
      volatile: false
    };
    const [value, adapted] = Schema.resolve(data, inner, options, strict);
    try {
      return [createVolatile(value), adapted];
    } catch (error) {
      throw new ValidationError(error instanceof Error ? error.message : String(error), options);
    }
  }
  if (options.ignore?.(data, schema)) return [data];
  if (isNullable(data) && schema.type !== "lazy") {
    if (schema.meta.required) throw new ValidationError(`missing required value`, options);
    let current = schema;
    let fallback = schema.meta.default;
    while (current?.type === "intersect" && isNullable(fallback)) {
      current = current.list[0];
      fallback = current?.meta.default;
    }
    if (isNullable(fallback)) return [data];
    data = clone(fallback);
  }
  const callback = resolvers[schema.type];
  if (!callback) throw new ValidationError(`unsupported type "${schema.type}"`, options);
  try {
    return callback(data, schema, options, strict);
  } catch (error) {
    if (!schema.meta.loose) throw error;
    return [schema.meta.default];
  }
};
Schema.from = function from(source) {
  if (isNullable(source)) return Schema.any();
  else if ([
    "string",
    "number",
    "boolean"
  ].includes(typeof source)) return Schema.const(source).required();
  else if (source[kSchema]) return source;
  else if (typeof source === "function") switch (source) {
    case String:
      return Schema.string().required();
    case Number:
      return Schema.number().required();
    case Boolean:
      return Schema.boolean().required();
    case Function:
      return Schema.function().required();
    default:
      return Schema.is(source).required();
  }
  else throw new TypeError(`cannot infer schema from ${source}`);
};
Schema.lazy = function lazy(builder) {
  const toJSON2 = () => {
    if (!schema.inner[kSchema]) {
      schema.inner = schema.builder();
      schema.inner.meta = {
        ...schema.meta,
        ...schema.inner.meta
      };
    }
    return schema.inner.toJSON();
  };
  const schema = new Schema({
    type: "lazy",
    builder,
    inner: { toJSON: toJSON2 }
  });
  return schema;
};
Schema.natural = function natural() {
  return Schema.number().step(1).min(0);
};
Schema.percent = function percent() {
  return Schema.number().step(0.01).min(0).max(1).role("slider");
};
Schema.date = function date() {
  return Schema.union([Schema.is(Date), Schema.transform(Schema.string().role("datetime"), (value, options) => {
    const date2 = new Date(value);
    if (isNaN(+date2)) throw new ValidationError(`invalid date "${value}"`, options);
    return date2;
  }, true)]);
};
Schema.regExp = function regExp(flag = "") {
  return Schema.union([Schema.is(RegExp), Schema.transform(Schema.string().role("regexp", { flag }), (value, options) => {
    try {
      return new RegExp(value, flag);
    } catch (e) {
      throw new ValidationError(e.message, options);
    }
  }, true)]);
};
Schema.arrayBuffer = function arrayBuffer(encoding) {
  return Schema.union([
    Schema.is(ArrayBuffer),
    Schema.is(SharedArrayBuffer),
    Schema.transform(Schema.any(), (value, options) => {
      if (Binary.isSource(value)) return Binary.fromSource(value);
      throw new ValidationError(`expected ArrayBufferSource but got ${value}`, options);
    }, true),
    ...encoding ? [Schema.transform(Schema.string(), (value, options) => {
      try {
        return encoding === "base64" ? Binary.fromBase64(value) : Binary.fromHex(value);
      } catch (e) {
        throw new ValidationError(e.message, options);
      }
    }, true)] : []
  ]);
};
Schema.extend("lazy", (data, schema, options, strict) => {
  if (!schema.inner[kSchema]) {
    schema.inner = schema.builder();
    schema.inner.meta = {
      ...schema.meta,
      ...schema.inner.meta
    };
    validateVolatileSchema(schema.inner, options.path, true);
  }
  return Schema.resolve(data, schema.inner, options, strict);
});
Schema.extend("any", (data) => {
  return [data];
});
Schema.extend("never", (data, _, options) => {
  throw new ValidationError(`expected nullable but got ${data}`, options);
});
Schema.extend("const", (data, { value }, options) => {
  if (deepEqual(data, value)) return [value];
  throw new ValidationError(`expected ${value} but got ${data}`, options);
});
function checkWithinRange(data, meta, description, options, skipMin = false) {
  const { max = Infinity, min = -Infinity } = meta;
  if (data > max) throw new ValidationError(`expected ${description} <= ${max} but got ${data}`, options);
  if (data < min && !skipMin) throw new ValidationError(`expected ${description} >= ${min} but got ${data}`, options);
}
Schema.extend("string", (data, { meta }, options) => {
  if (typeof data !== "string") throw new ValidationError(`expected string but got ${data}`, options);
  if (meta.pattern) {
    const regexp = new RegExp(meta.pattern.source, meta.pattern.flags);
    if (!regexp.test(data)) throw new ValidationError(`expect string to match regexp ${regexp}`, options);
  }
  checkWithinRange(data.length, meta, "string length", options);
  return [data];
});
function decimalShift(data, digits) {
  const str = data.toString();
  if (str.includes("e")) return data * Math.pow(10, digits);
  const index = str.indexOf(".");
  if (index === -1) return data * Math.pow(10, digits);
  const frac = str.slice(index + 1);
  const integer = str.slice(0, index);
  if (frac.length <= digits) return +(integer + frac.padEnd(digits, "0"));
  return +(integer + frac.slice(0, digits) + "." + frac.slice(digits));
}
function isMultipleOf(data, min, step) {
  step = Math.abs(step);
  if (!/^\d+\.\d+$/.test(step.toString())) return (data - min) % step === 0;
  const index = step.toString().indexOf(".");
  const digits = step.toString().slice(index + 1).length;
  return Math.abs(decimalShift(data, digits) - decimalShift(min, digits)) % decimalShift(step, digits) === 0;
}
Schema.extend("number", (data, { meta }, options) => {
  if (typeof data !== "number") throw new ValidationError(`expected number but got ${data}`, options);
  checkWithinRange(data, meta, "number", options);
  const { step } = meta;
  if (step && !isMultipleOf(data, meta.min ?? 0, step)) throw new ValidationError(`expected number multiple of ${step} but got ${data}`, options);
  return [data];
});
Schema.extend("boolean", (data, _, options) => {
  if (typeof data === "boolean") return [data];
  throw new ValidationError(`expected boolean but got ${data}`, options);
});
Schema.extend("bitset", (data, { bits, meta }, options) => {
  let value = 0, keys = [];
  if (typeof data === "number") {
    value = data;
    for (const key in bits) if (data & bits[key]) keys.push(key);
  } else if (Array.isArray(data)) {
    keys = data;
    for (const key of keys) {
      if (typeof key !== "string") throw new ValidationError(`expected string but got ${key}`, options);
      if (key in bits) value |= bits[key];
    }
  } else throw new ValidationError(`expected number or array but got ${data}`, options);
  if (value === meta.default) return [value];
  return [value, keys];
});
Schema.extend("function", (data, _, options) => {
  if (typeof data === "function") return [data];
  throw new ValidationError(`expected function but got ${data}`, options);
});
Schema.extend("is", (data, { constructor }, options) => {
  if (typeof constructor === "function") {
    if (data instanceof constructor) return [data];
    throw new ValidationError(`expected ${constructor.name} but got ${data}`, options);
  } else {
    if (isNullable(data)) throw new ValidationError(`expected ${constructor} but got ${data}`, options);
    let prototype = Object.getPrototypeOf(data);
    while (prototype) {
      if (prototype.constructor?.name === constructor) return [data];
      prototype = Object.getPrototypeOf(prototype);
    }
    throw new ValidationError(`expected ${constructor} but got ${data}`, options);
  }
});
function property(data, key, schema, options) {
  try {
    const [value, adapted] = Schema.resolve(data[key], schema, {
      ...options,
      path: [...options.path || [], key]
    });
    if (adapted !== void 0) data[key] = adapted;
    return value;
  } catch (e) {
    if (!options?.autofix) throw e;
    delete data[key];
    return schema.meta.volatile ? createVolatile(schema.meta.default) : schema.meta.default;
  }
}
Schema.extend("array", (data, { inner, meta }, options) => {
  if (!Array.isArray(data)) throw new ValidationError(`expected array but got ${data}`, options);
  checkWithinRange(data.length, meta, "array length", options, !isNullable(inner.meta.default));
  return [data.map((_, index) => property(data, index, inner, options))];
});
Schema.extend("dict", (data, { inner, sKey }, options, strict) => {
  if (!isPlainObject(data)) throw new ValidationError(`expected object but got ${data}`, options);
  const result2 = {};
  for (const key in data) {
    let rKey;
    try {
      rKey = Schema.resolve(key, sKey, options)[0];
    } catch (error) {
      if (strict) continue;
      throw error;
    }
    result2[rKey] = property(data, key, inner, options);
    data[rKey] = data[key];
    if (key !== rKey) delete data[key];
  }
  return [result2];
});
Schema.extend("tuple", (data, { list }, options, strict) => {
  if (!Array.isArray(data)) throw new ValidationError(`expected array but got ${data}`, options);
  const result2 = list.map((inner, index) => property(data, index, inner, options));
  if (strict) return [result2];
  result2.push(...data.slice(list.length));
  return [result2];
});
function merge(result2, data) {
  for (const key in data) {
    if (key in result2) continue;
    result2[key] = data[key];
  }
}
Schema.extend("object", (data, { dict }, options, strict) => {
  if (!isPlainObject(data)) throw new ValidationError(`expected object but got ${data}`, options);
  const result2 = {};
  for (const key in dict) {
    const value = property(data, key, dict[key], options);
    if (!isNullable(value) || key in data) result2[key] = value;
  }
  if (!strict) merge(result2, data);
  return [result2];
});
Schema.extend("union", (data, { list, toString: toString2 }, options, strict) => {
  const messages = [];
  for (const inner of list) try {
    return Schema.resolve(data, inner, options, strict);
  } catch (error) {
    messages.push(error);
  }
  throw new ValidationError(`expected ${toString2()} but got ${JSON.stringify(data)}`, options);
});
Schema.extend("intersect", (data, { list, toString: toString2 }, options, strict) => {
  if (!list.length) return [data];
  let result2;
  for (const inner of list) {
    const value = Schema.resolve(data, inner, options, true)[0];
    if (isNullable(value)) continue;
    if (isNullable(result2)) result2 = value;
    else if (typeof result2 !== typeof value) throw new ValidationError(`expected ${toString2()} but got ${JSON.stringify(data)}`, options);
    else if (typeof value === "object") merge(result2 ??= {}, value);
    else if (result2 !== value) throw new ValidationError(`expected ${toString2()} but got ${JSON.stringify(data)}`, options);
  }
  if (!strict && isPlainObject(data)) merge(result2, data);
  return [result2];
});
Schema.extend("transform", (data, { inner, callback, preserve }, options) => {
  const [result2, adapted = data] = Schema.resolve(data, inner, options, true);
  if (preserve) return [callback(result2)];
  else return [callback(result2), callback(adapted)];
});
var formatters = {};
function defineMethod(name2, keys, format) {
  formatters[name2] = format;
  Object.assign(Schema, { [name2](...args) {
    const schema = new Schema({ type: name2 });
    keys.forEach((key, index) => {
      switch (key) {
        case "sKey":
          schema.sKey = args[index] ?? Schema.string();
          break;
        case "inner":
          schema.inner = Schema.from(args[index]);
          break;
        case "list":
          schema.list = args[index].map(Schema.from);
          break;
        case "dict":
          schema.dict = mapValues(args[index], Schema.from);
          break;
        case "bits":
          schema.bits = {};
          for (const key2 in args[index]) {
            if (typeof args[index][key2] !== "number") continue;
            schema.bits[key2] = args[index][key2];
          }
          break;
        case "callback": {
          const callback = schema.callback = args[index];
          callback["toJSON"] ||= () => callback.toString();
          break;
        }
        case "constructor": {
          const constructor = schema.constructor = args[index];
          if (typeof constructor === "function") constructor["toJSON"] ||= () => constructor["name"];
          break;
        }
        default:
          schema[key] = args[index];
      }
    });
    if (name2 === "object" || name2 === "dict") schema.meta.default = {};
    else if (name2 === "array" || name2 === "tuple") schema.meta.default = [];
    else if (name2 === "bitset") schema.meta.default = 0;
    return schema;
  } });
}
defineMethod("is", ["constructor"], ({ constructor }) => {
  if (typeof constructor === "function") return constructor.name;
  else return constructor;
});
defineMethod("any", [], () => "any");
defineMethod("never", [], () => "never");
defineMethod("const", ["value"], ({ value }) => typeof value === "string" ? JSON.stringify(value) : value);
defineMethod("string", [], () => "string");
defineMethod("number", [], () => "number");
defineMethod("boolean", [], () => "boolean");
defineMethod("bitset", ["bits"], () => "bitset");
defineMethod("function", [], () => "function");
defineMethod("array", ["inner"], ({ inner }) => `${inner.toString(true)}[]`);
defineMethod("dict", ["inner", "sKey"], ({ inner, sKey }) => `{ [key: ${sKey.toString()}]: ${inner.toString()} }`);
defineMethod("tuple", ["list"], ({ list }) => `[${list.map((inner) => inner.toString()).join(", ")}]`);
defineMethod("object", ["dict"], ({ dict }) => {
  if (Object.keys(dict).length === 0) return "{}";
  return `{ ${Object.entries(dict).map(([key, inner]) => {
    return `${key}${inner.meta.required ? "" : "?"}: ${inner.toString()}`;
  }).join(", ")} }`;
});
defineMethod("union", ["list"], ({ list }, inline) => {
  const result2 = list.map(({ toString: format }) => format()).join(" | ");
  return inline ? `(${result2})` : result2;
});
defineMethod("intersect", ["list"], ({ list }) => {
  return `${list.map((inner) => inner.toString(true)).join(" & ")}`;
});
defineMethod("transform", [
  "inner",
  "callback",
  "preserve"
], ({ inner }, isInner) => inner.toString(isInner));

// ../../node_modules/.pnpm/@deepseek-ai+dsh-timeout@0.3.0-rc.4_@deepseek-ai+cordis@4.2.1/node_modules/@deepseek-ai/dsh-timeout/lib/index.js
var MAX_TIMER_DELAY_MS = 2147483647;

// ../../node_modules/.pnpm/@deepseek-ai+dsh-llm@0.3.0-rc.4_@deepseek-ai+cordis@4.2.1_@deepseek-ai+dsh-error@0.3.0-rc.4_@deepseek-ai+cordis@4.2.1_/node_modules/@deepseek-ai/dsh-llm/lib/index.js
var LLM_FAILURE_CODES = {
  ABORTED: {},
  ACCOUNT_QUOTA: {},
  ACCOUNT_SIGN_IN_REQUIRED: {},
  ACCOUNT_TOKEN_INVALID: {},
  AUTH: {},
  CLIENT_UPGRADE_REQUIRED: {},
  CONTENT_REFUSED: {},
  CONTEXT_WINDOW_EXCEEDED: {},
  DISCOVERY_FAILED: {},
  DISCOVERY_UNSUPPORTED: {},
  DUPLICATE_ADAPTER: {},
  DUPLICATE_DIRECTORY: {},
  DUPLICATE_DISCOVERY: {},
  EMPTY_RESPONSE: { retryChoice: true },
  FILES_API: {},
  IMAGE_OFFLOAD_REQUIRED: {},
  INVALID_ADAPTER: {},
  INVALID_CATALOG: {},
  INVALID_CONFIG: {},
  INVALID_CREDENTIAL: {},
  INVALID_DIRECTORY: {},
  INVALID_DISCOVERY: {},
  INVALID_MODEL_CONTEXT: {},
  INVALID_MODEL_INFO: {},
  INVALID_MODEL_MAX_TOKENS: {},
  INVALID_MODEL_REASONING: {},
  INVALID_PREPARED_CALL: {},
  INVALID_REPLAY_STATE: {},
  INVALID_REQUEST: {},
  INVALID_RESPONSE: {},
  INVALID_TOOL_ARGUMENTS: { retryChoice: true },
  MALFORMED_RESPONSE: { retryChoice: true },
  MISSING_CREDENTIAL: {},
  MODEL_SWITCH_COMPACTION_FAILED: {},
  MODEL_UNSUPPORTED: {},
  NO_ADAPTER: {},
  NO_CREDENTIAL_STORE: {},
  NO_DISCOVERY: {},
  PI_AI_ERROR: {},
  QUOTA: { retryChoice: true },
  RATE_LIMIT: { retryChoice: true },
  REGISTRATION_DISPOSED: {},
  REQUEST_EXTENSION: {},
  REQUEST_HEADERS: {},
  SERVER: { retryChoice: true },
  STREAM_CLOSED: { retryChoice: true },
  TIMEOUT: { retryChoice: true },
  TRANSPORT: { retryChoice: true },
  UNKNOWN: {},
  UNKNOWN_MODEL: {},
  UNSTORABLE_PROVIDER_ID: {},
  UNSUPPORTED_CONTENT: {},
  UNSUPPORTED_OPTION: {},
  UNSUPPORTED_REASONING_EFFORT: {}
};
var RETRY_CODE_CHOICES = Object.freeze(Object.keys(LLM_FAILURE_CODES).filter((code) => "retryChoice" in LLM_FAILURE_CODES[code]));
var EMPTY_RESPONSE_CODE = "EMPTY_RESPONSE";
var STRUCTURED_CONTEXT_OVERFLOW = new RegExp(String.raw`(?:^|[^a-z0-9])context[\s_-](?:length|window)[\s_-]` + String.raw`(?:exceed(?:ed|s)?|overflow(?:ed)?|limit[\s_-]exceeded)(?:$|[^a-z0-9])`, "i");
var TOO_LARGE_FOR_CONTEXT = new RegExp(String.raw`\b(?:request|prompt|input|messages?)\s+(?:is\s+|are\s+)?` + String.raw`too\s+(?:large|long)\s+for\s+(?:(?:this|the)\s+)?` + String.raw`(?:model(?:'s)?\s+)?context(?:\s+window)?\b`, "i");
var EXCEEDS_MODEL_CONTEXT = new RegExp(String.raw`\b(?:input|prompt|request|messages?)\b.{0,40}` + String.raw`\b(?:exceed(?:s|ed)?|overflows?|is\s+larger\s+than)\b.{0,40}` + String.raw`\b(?:the\s+)?(?:model(?:'s)?\s+)?context(?:\s+(?:length|window))?\b`, "i");
function freezeMessage(message) {
  return deepFreeze(structuredClone(message));
}
function createMessage(input) {
  return deepFreeze(structuredClone({
    ...input,
    id: brandString(randomUUID())
  }));
}
function createToolResultMessage(input) {
  return createMessage({
    role: "tool",
    source: {
      kind: "tool",
      callId: input.callId
    },
    toolCallId: input.callId,
    content: input.content,
    isError: input.isError
  });
}
var DEFAULT_MAX_RETRIES = 5;
var DEFAULT_INITIAL_DELAY_MS = 500;
var DEFAULT_MAX_DELAY_MS = 1e4;
var DEFAULT_JITTER_RATIO = 0.1;
var DEFAULT_RETRYABLE_CODES = Object.freeze([
  EMPTY_RESPONSE_CODE,
  "INVALID_TOOL_ARGUMENTS",
  "RATE_LIMIT",
  "SERVER",
  "TIMEOUT",
  "TRANSPORT"
]);
var backoffSchema = Schema.object({
  initialDelayMs: Schema.number().min(Number.MIN_VALUE).max(MAX_TIMER_DELAY_MS).default(DEFAULT_INITIAL_DELAY_MS),
  maxDelayMs: Schema.number().min(Number.MIN_VALUE).max(MAX_TIMER_DELAY_MS).default(DEFAULT_MAX_DELAY_MS),
  jitterRatio: Schema.number().min(0).max(1).default(DEFAULT_JITTER_RATIO)
});
var normalPolicySchema = Schema.object({
  mode: Schema.const("normal").required(),
  maxRetries: Schema.number().step(1).min(0).max(Number.MAX_SAFE_INTEGER).default(DEFAULT_MAX_RETRIES),
  retryableCodes: Schema.array(Schema.union([...RETRY_CODE_CHOICES.map((code) => Schema.const(code)), Schema.string().min(1)])).min(1).default([...DEFAULT_RETRYABLE_CODES]),
  backoff: backoffSchema
});
var alwaysPolicySchema = Schema.object({
  mode: Schema.const("always").required(),
  backoff: backoffSchema
});
var RetryPolicySchema = Schema.union([normalPolicySchema, alwaysPolicySchema]);
var NORMAL_POLICY_KEYS = /* @__PURE__ */ new Set([
  "mode",
  "maxRetries",
  "retryableCodes",
  "backoff"
]);
var ALWAYS_POLICY_KEYS = /* @__PURE__ */ new Set([
  "mode",
  "maxRetries",
  "retryableCodes",
  "backoff"
]);
var BACKOFF_KEYS = /* @__PURE__ */ new Set([
  "initialDelayMs",
  "maxDelayMs",
  "jitterRatio"
]);
function validateKeys(value, allowed, path) {
  for (const key of Object.keys(value)) if (!allowed.has(key)) throw new Error(`${path}: unknown key "${key}"`);
}
function resolveBackoff(config, path) {
  if (config !== void 0) validateKeys(config, BACKOFF_KEYS, path);
  const initialDelayMs = config?.initialDelayMs ?? DEFAULT_INITIAL_DELAY_MS;
  const maxDelayMs = config?.maxDelayMs ?? DEFAULT_MAX_DELAY_MS;
  const jitterRatio = config?.jitterRatio ?? DEFAULT_JITTER_RATIO;
  if (!Number.isFinite(initialDelayMs) || initialDelayMs <= 0 || initialDelayMs > MAX_TIMER_DELAY_MS) throw new Error(`${path}.initialDelayMs must be a positive finite number no greater than ${MAX_TIMER_DELAY_MS}`);
  if (!Number.isFinite(maxDelayMs) || maxDelayMs <= 0 || maxDelayMs > MAX_TIMER_DELAY_MS) throw new Error(`${path}.maxDelayMs must be a positive finite number no greater than ${MAX_TIMER_DELAY_MS}`);
  if (initialDelayMs > maxDelayMs) throw new Error(`${path}.initialDelayMs must be less than or equal to maxDelayMs`);
  if (!Number.isFinite(jitterRatio) || jitterRatio < 0 || jitterRatio > 1) throw new Error(`${path}.jitterRatio must be between 0 and 1`);
  return Object.freeze({
    initialDelayMs,
    maxDelayMs,
    jitterRatio
  });
}
function resolveRetryPolicy(config, path) {
  if (config === void 0) return Object.freeze({
    mode: "normal",
    maxRetries: DEFAULT_MAX_RETRIES,
    retryableCodes: DEFAULT_RETRYABLE_CODES,
    ...resolveBackoff(void 0, `${path}.backoff`)
  });
  switch (config.mode) {
    case "normal": {
      validateKeys(config, NORMAL_POLICY_KEYS, path);
      const maxRetries = config.maxRetries ?? DEFAULT_MAX_RETRIES;
      const retryableCodes = config.retryableCodes ?? [...DEFAULT_RETRYABLE_CODES];
      if (!Number.isSafeInteger(maxRetries) || maxRetries < 0) throw new Error(`${path}.maxRetries must be a non-negative safe integer`);
      if (retryableCodes.length === 0) throw new Error(`${path}.retryableCodes must not be empty`);
      if (retryableCodes.some((code) => typeof code !== "string" || code.length === 0)) throw new Error(`${path}.retryableCodes must contain only non-empty strings`);
      if (new Set(retryableCodes).size !== retryableCodes.length) throw new Error(`${path}.retryableCodes must not contain duplicates`);
      return Object.freeze({
        mode: "normal",
        maxRetries,
        retryableCodes: Object.freeze([...retryableCodes]),
        ...resolveBackoff(config.backoff, `${path}.backoff`)
      });
    }
    case "always":
      validateKeys(config, ALWAYS_POLICY_KEYS, path);
      return Object.freeze({
        mode: "always",
        ...resolveBackoff(config.backoff, `${path}.backoff`)
      });
    default:
      throw new Error(`${path}.mode must be "normal" or "always"`);
  }
}
function callConfigEquals(a, b) {
  if (a.provider !== b.provider || a.model !== b.model || a.reasoningEffort !== b.reasoningEffort || a.temperature !== b.temperature || a.maxTokens !== b.maxTokens) return false;
  if (a.stop === void 0 || b.stop === void 0) return a.stop === b.stop;
  return a.stop.length === b.stop.length && a.stop.every((s, i) => s === b.stop?.[i]);
}
function normalizeLlmFailure(value) {
  const error = value instanceof Error ? value : new HarnessError(thrownMessage(value), "UNKNOWN", { cause: value });
  const carried = ownFailureSnapshot(error);
  if (carried !== void 0 && carried.code === ownErrorCode(error)) return carried;
  return Object.freeze({
    message: errorMessage2(error),
    code: harnessErrorCode(error)
  });
}
function thrownMessage(value) {
  try {
    const message = String(value);
    return message.length > 0 ? message : "LLM adapter failed";
  } catch (_hostileThrownValue) {
    return "LLM adapter failed";
  }
}
function ownErrorCode(error) {
  try {
    const descriptor = Object.getOwnPropertyDescriptor(error, "code");
    return descriptor !== void 0 && "value" in descriptor ? descriptor.value : void 0;
  } catch (_sdkPropertyTrap) {
    return;
  }
}
function ownFailureSnapshot(error) {
  try {
    const descriptor = Object.getOwnPropertyDescriptor(error, "failure");
    return descriptor !== void 0 && "value" in descriptor ? failureSnapshot(descriptor.value) : void 0;
  } catch (_sdkPropertyTrap) {
    return;
  }
}
function failureSnapshot(value) {
  if (typeof value !== "object" || value === null) return void 0;
  try {
    const candidate = value;
    const message = candidate.message;
    const code = candidate.code;
    const status = candidate.status;
    const providerRetryAfterMs = candidate.providerRetryAfterMs;
    const requestId = candidate.requestId;
    const offloadImages = candidate.offloadImages;
    if (typeof message !== "string" || message.length === 0 || typeof code !== "string" || code.length === 0 || status !== void 0 && (!Number.isInteger(status) || status < 100 || status > 599) || providerRetryAfterMs !== void 0 && (!Number.isFinite(providerRetryAfterMs) || providerRetryAfterMs <= 0) || requestId !== void 0 && (typeof requestId !== "string" || requestId.length === 0) || offloadImages !== void 0 && (!Number.isSafeInteger(offloadImages) || offloadImages <= 0)) return void 0;
    return Object.freeze({
      message,
      code,
      ...status === void 0 ? {} : { status },
      ...providerRetryAfterMs === void 0 ? {} : { providerRetryAfterMs },
      ...requestId === void 0 ? {} : { requestId },
      ...offloadImages === void 0 ? {} : { offloadImages }
    });
  } catch (_sdkFailureGetter) {
    return;
  }
}
function errorMessage2(error) {
  let message;
  try {
    message = error.message;
  } catch (_sdkMessageGetter) {
  }
  if (typeof message === "string" && message.length > 0) return message;
  return "LLM adapter failed";
}
function harnessErrorCode(error) {
  return error instanceof HarnessError ? error.code : "UNKNOWN";
}
function quoted(value) {
  return JSON.stringify(value);
}
function textOnlyImageText(ref) {
  return `[image omitted because this model accepts text only; attachment sha256:${String(ref.attachmentId).slice(7, 15)}]`;
}
function contentHasImage(content) {
  return content.some((block) => block.type === "image");
}
function contentHasFile(content) {
  for (const block of content) if (block.type === "file") return true;
  return false;
}
function fileHandleText(ref, readonlyPath) {
  const digest = String(ref.attachmentId).slice(7, 15);
  const identity = `File ${quoted(ref.name)} (${ref.bytes} bytes, sha256:${digest})`;
  if (readonlyPath === void 0) return `[${identity} was uploaded, but the current execution environment cannot access a readable path. Report that limitation if its contents are needed; do not claim to have read it.]`;
  return `[${identity}: verbatim read-only copy saved at ${quoted(readonlyPath)}. Read that path with your file tools when its contents are needed; copy it to a writable location before modifying it. When delegating file work, include this saved path in the delegation prompt; only subagents sharing this execution environment can read it.]`;
}
function replaceFilesWithHandles(blocks, resolvePath) {
  let next;
  for (const [index, block] of blocks.entries()) {
    if (block.type === "file") {
      next ??= blocks.slice(0, index);
      next.push({
        type: "text",
        text: fileHandleText(block.attachment, resolvePath(block.attachment))
      });
      continue;
    }
    next?.push(block);
  }
  return next ?? blocks;
}
function projectFilesToText(messages, resolvePath) {
  if (!messages.some((message) => contentHasFile(message.content))) return messages;
  return messages.map((message) => {
    const content = replaceFilesWithHandles(message.content, resolvePath);
    return content === message.content ? message : {
      ...message,
      content
    };
  });
}
function replaceImagesForTextModel(blocks) {
  let next;
  for (const [index, block] of blocks.entries()) {
    if (block.type === "image") {
      next ??= blocks.slice(0, index);
      next.push({
        type: "text",
        text: textOnlyImageText(block.attachment)
      });
      continue;
    }
    next?.push(block);
  }
  return next ?? blocks;
}
function projectImagesForTextModel(messages) {
  if (!messages.some((message) => contentHasImage(message.content))) return messages;
  return messages.map((message) => {
    const content = replaceImagesForTextModel(message.content);
    return content === message.content ? message : {
      ...message,
      content
    };
  });
}
function withoutDeveloperMessages(messages) {
  const retained = messages.filter((message) => message.role !== "developer");
  return retained.length === messages.length ? messages : retained;
}
function toolDeclarations(history) {
  const declarations = new Map(history.tools.map((tool) => [tool.name, tool]));
  for (const update of history.updates) for (const tool of update.additions) if (!declarations.has(tool.name)) declarations.set(tool.name, {
    ...tool,
    deferLoading: true
  });
  return declarations;
}
function rebaseAdditionOnlyHistory(history, messages) {
  const available = new Map(history.tools.map((tool) => [tool.name, tool]));
  let baseline = history.tools;
  let retainedFrom = 0;
  for (const [index, update] of history.updates.entries()) {
    const additions = new Map(update.additions.map((tool) => [tool.name, tool]));
    let reset = available.size === 0 && additions.size > 0;
    for (const block of messages.get(update.messageId)) if (block.type === "tool-addition") {
      const { deferLoading: _loading, ...tool } = additions.get(block.toolName);
      available.set(tool.name, tool);
    } else if (block.type === "tool-removal") {
      reset = true;
      available.delete(block.toolName);
    }
    if (reset) {
      baseline = [...available.values()];
      retainedFrom = index + 1;
    }
  }
  return retainedFrom === 0 ? history : {
    tools: baseline,
    updates: history.updates.slice(retainedFrom)
  };
}
function projectToolUpdates(messages, tools, toolUpdate, history) {
  if (toolUpdate === void 0) {
    let immediateTools = tools;
    if (tools?.some((tool) => tool.deferLoading === true)) immediateTools = tools.map(({ deferLoading: _loading, ...tool }) => tool);
    return {
      messages: withoutDeveloperMessages(messages),
      tools: immediateTools
    };
  }
  if (history === void 0) return {
    messages: withoutDeveloperMessages(messages),
    tools
  };
  const updates = new Map(messages.flatMap((message) => message.role === "developer" ? [[message.id, message.content]] : []));
  if (history.updates.some((update) => !updates.has(update.messageId))) return {
    messages: withoutDeveloperMessages(messages),
    tools
  };
  const projectedHistory = toolUpdate === "addition-only" ? rebaseAdditionOnlyHistory(history, updates) : history;
  const declarations = toolDeclarations(projectedHistory);
  const updateIds = new Set(history.updates.map((update) => update.messageId));
  const retainedUpdateIds = new Set(projectedHistory.updates.map((update) => update.messageId));
  const offered = new Set(projectedHistory.tools.filter((tool) => !tool.deferLoading).map((tool) => tool.name));
  const projectedMessages = [];
  for (const message of messages) {
    if (message.role !== "developer") {
      projectedMessages.push(message);
      continue;
    }
    if (!updateIds.has(message.id)) continue;
    const content = message.content.filter((block) => {
      switch (block.type) {
        case "tool-addition":
          if (!retainedUpdateIds.has(message.id)) return false;
          if (!declarations.has(block.toolName) || offered.has(block.toolName)) return false;
          offered.add(block.toolName);
          return true;
        case "tool-removal":
          if (toolUpdate !== "in-history") return false;
          return offered.delete(block.toolName);
        default:
          return true;
      }
    });
    if (content.length === 0) continue;
    if (content.length === message.content.length) projectedMessages.push(message);
    else projectedMessages.push({
      ...message,
      content
    });
  }
  return {
    messages: projectedMessages.length === messages.length && projectedMessages.every((message, index) => message === messages[index]) ? messages : projectedMessages,
    tools: [...declarations.values()]
  };
}
var { version } = createRequire(import.meta.url)("../package.json");
var __runInitializers2 = function(thisArg, initializers, value) {
  var useValue = arguments.length > 2;
  for (var i = 0; i < initializers.length; i++) value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
  return useValue ? value : void 0;
};
var __esDecorate = function(ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
  function accept(f) {
    if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected");
    return f;
  }
  var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
  var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
  var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
  var _, done = false;
  for (var i = decorators.length - 1; i >= 0; i--) {
    var context = {};
    for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
    for (var p in contextIn.access) context.access[p] = contextIn.access[p];
    context.addInitializer = function(f) {
      if (done) throw new TypeError("Cannot add initializers after decoration has completed");
      extraInitializers.push(accept(f || null));
    };
    var result2 = (0, decorators[i])(kind === "accessor" ? {
      get: descriptor.get,
      set: descriptor.set
    } : descriptor[key], context);
    if (kind === "accessor") {
      if (result2 === void 0) continue;
      if (result2 === null || typeof result2 !== "object") throw new TypeError("Object expected");
      if (_ = accept(result2.get)) descriptor.get = _;
      if (_ = accept(result2.set)) descriptor.set = _;
      if (_ = accept(result2.init)) initializers.unshift(_);
    } else if (_ = accept(result2)) if (kind === "field") initializers.unshift(_);
    else descriptor[key] = _;
  }
  if (target) Object.defineProperty(target, contextIn.name, descriptor);
  done = true;
};
var LlmError = class LlmError2 extends HarnessError {
  /** Serializable facts retained beside this live Error. */
  failure;
  /**
  * @param message - non-empty human-readable failure summary.
  * @param code - built-in stable provider-neutral machine code.
  * @param options - optional cause and validated serializable provider facts.
  */
  constructor(message, code, options) {
    if (typeof message !== "string" || message.length === 0) throw new Error("LlmError message must be a non-empty string");
    if (typeof code !== "string" || code.length === 0) throw new Error("LlmError code must be a non-empty string");
    if (options?.status !== void 0 && (!Number.isInteger(options.status) || options.status < 100 || options.status > 599)) throw new Error("LlmError status must be an integer from 100 through 599");
    if (options?.providerRetryAfterMs !== void 0 && (!Number.isFinite(options.providerRetryAfterMs) || options.providerRetryAfterMs <= 0)) throw new Error("LlmError providerRetryAfterMs must be a positive finite number");
    if (options?.requestId !== void 0 && (typeof options.requestId !== "string" || options.requestId.length === 0)) throw new Error("LlmError requestId must be a non-empty string");
    super(message, code, options);
    this.name = "LlmError";
    this.failure = Object.freeze({
      message,
      code,
      ...options?.status === void 0 ? {} : { status: options.status },
      ...options?.providerRetryAfterMs === void 0 ? {} : { providerRetryAfterMs: options.providerRetryAfterMs },
      ...options?.requestId === void 0 ? {} : { requestId: options.requestId },
      ...options?.offloadImages === void 0 ? {} : { offloadImages: options.offloadImages }
    });
  }
  /**
  * Raise an observed failure again with its own code, which any provider may have chosen.
  * @param failure - the serializable failure, typically from a stream's terminal chunk.
  * @param options - optional cause.
  * @returns an error carrying the failure's message, code, and provider facts.
  */
  static fromFailure(failure, options) {
    return new LlmError2(failure.message, failure.code, {
      ...failure,
      ...options
    });
  }
};
var LlmRuntime = (() => {
  let _classSuper = TypertRemoteService2;
  let _instanceExtraInitializers = [];
  let _listProviders_decorators;
  let _listConfigurableProviders_decorators;
  let _remoteDiscoverModels_decorators;
  return class LlmRuntime extends _classSuper {
    static {
      const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
      _listProviders_decorators = [Remote2];
      _listConfigurableProviders_decorators = [Remote2];
      _remoteDiscoverModels_decorators = [Remote2("discoverModels")];
      __esDecorate(this, null, _listProviders_decorators, {
        kind: "method",
        name: "listProviders",
        static: false,
        private: false,
        access: {
          has: (obj) => "listProviders" in obj,
          get: (obj) => obj.listProviders
        },
        metadata: _metadata
      }, null, _instanceExtraInitializers);
      __esDecorate(this, null, _listConfigurableProviders_decorators, {
        kind: "method",
        name: "listConfigurableProviders",
        static: false,
        private: false,
        access: {
          has: (obj) => "listConfigurableProviders" in obj,
          get: (obj) => obj.listConfigurableProviders
        },
        metadata: _metadata
      }, null, _instanceExtraInitializers);
      __esDecorate(this, null, _remoteDiscoverModels_decorators, {
        kind: "method",
        name: "remoteDiscoverModels",
        static: false,
        private: false,
        access: {
          has: (obj) => "remoteDiscoverModels" in obj,
          get: (obj) => obj.remoteDiscoverModels
        },
        metadata: _metadata
      }, null, _instanceExtraInitializers);
      if (_metadata) Object.defineProperty(this, Symbol.metadata, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: _metadata
      });
    }
    adapters = (__runInitializers2(this, _instanceExtraInitializers), /* @__PURE__ */ new Map());
    directory = /* @__PURE__ */ new Map();
    discoveries = /* @__PURE__ */ new Map();
    constructor(ctx) {
      super(ctx, "llm");
    }
    /** Notify topology observers without letting one broken listener veto the commit. */
    emitAdaptersUpdated() {
      for (const listener of this.ctx.events.dispatch("emit", ["llm/adapters-updated"])) try {
        const returned = listener();
        if (returned != null && typeof returned.then === "function") Promise.resolve(returned).then(void 0, (error) => {
          this.warnAdaptersListenerFailure(error);
        });
      } catch (error) {
        this.warnAdaptersListenerFailure(error);
      }
    }
    /** Contained-listener diagnostic shared by the sync and async failure paths. */
    warnAdaptersListenerFailure(error) {
      this.ctx.logger.warn("llm: an llm/adapters-updated listener failed");
      this.ctx.logger.warn(error);
    }
    /**
    * Register an adapter for the given provider routes. Throws `LlmError` with code
    * `DUPLICATE_ADAPTER` if any provider already has an adapter (all-or-nothing).
    * Disposed with the fiber.
    * @param providers - every provider route this adapter should serve.
    * @param adapter - the adapter that streams calls for those providers.
    * @returns the disposer, carrying {@link AdapterRegistrationHandle.replace}.
    */
    registerAdapter(providers, adapter) {
      const owned = /* @__PURE__ */ new Set();
      let released = false;
      const dispose = this.ctx.effect(function* () {
        if (providers.length === 0) throw new LlmError("an adapter must register at least one provider", "INVALID_ADAPTER");
        this.commitRoutes(owned, this.prepareRoutes(providers, adapter, owned));
        yield () => {
          released = true;
          for (const provider of owned) this.adapters.delete(provider);
          owned.clear();
          this.emitAdaptersUpdated();
        };
      }.bind(this), "llm.registerAdapter()");
      const handle = (() => void dispose());
      handle.replace = (next) => {
        if (released) throw new LlmError("a disposed adapter registration cannot replace its routes", "REGISTRATION_DISPOSED");
        this.commitRoutes(owned, this.prepareRoutes(next, adapter, owned));
      };
      return handle;
    }
    /**
    * Validate one candidate route set for `adapter`, treating routes this
    * registration already holds as available. Nothing is mutated: a rejected
    * candidate leaves the registry exactly as it was.
    */
    prepareRoutes(providers, adapter, owned) {
      const unique = /* @__PURE__ */ new Set();
      const registrations = [];
      for (const provider of providers) {
        if (provider.length === 0) throw new LlmError("adapter provider names must be non-empty", "INVALID_ADAPTER");
        if (unique.has(provider) || this.adapters.has(provider) && !owned.has(provider)) throw new LlmError(`an adapter for provider "${provider}" is already registered`, "DUPLICATE_ADAPTER");
        const info = adapter.providerInfo(provider);
        if (typeof info.id !== "string" || info.id !== provider || typeof info.name !== "string" || info.name.length === 0) throw new LlmError(`adapter metadata for provider "${provider}" must preserve its id and have a non-empty name`, "INVALID_ADAPTER");
        unique.add(provider);
        const retryPolicy = adapter.providerRetryPolicy(provider) ?? resolveRetryPolicy(void 0, `llm: provider "${provider}" retryPolicy`);
        registrations.push({
          adapter,
          provider: {
            id: info.id,
            name: info.name
          },
          retryPolicy
        });
      }
      return registrations;
    }
    /**
    * Swap this registration's routes for the prepared ones in one synchronous
    * section, so no observer can see the registry between the release and the
    * re-registration. The route set's one mutation point is also where
    * `llm/adapters-updated` is published, so a `replace` announces itself
    * exactly like a first registration.
    */
    commitRoutes(owned, registrations) {
      for (const provider of owned) this.adapters.delete(provider);
      owned.clear();
      for (const registration of registrations) {
        this.adapters.set(registration.provider.id, registration);
        owned.add(registration.provider.id);
      }
      this.emitAdaptersUpdated();
    }
    /**
    * Describe provider routes with a registered adapter.
    * @returns detached provider metadata in registration order.
    */
    listProviders() {
      return [...this.adapters.values()].map(({ provider }) => ({ ...provider }));
    }
    /**
    * Declare provider routes an adapter plugin can activate through
    * configuration. Registration is all-or-nothing: an empty list, invalid
    * entry, or a provider already declared by any registration throws
    * `LlmError` without registering the rest. Disposed with the fiber.
    * @param entries - every configurable provider this plugin owns.
    * @returns a handle that withdraws all of them, and can atomically replace them.
    */
    registerConfigurableProviders(entries) {
      let held = [];
      let disposed = false;
      const commit = (candidates) => {
        const detached = [];
        const own = new Set(held.map((entry) => entry.provider));
        for (const entry of candidates) {
          if (entry.provider.length === 0 || entry.displayName.length === 0 || entry.settingsNs.length === 0) throw new LlmError("configurable providers need a non-empty provider, displayName, and settingsNs", "INVALID_DIRECTORY");
          if (entry.settingsPath.some((segment) => segment.length === 0)) throw new LlmError(`configurable provider "${entry.provider}" has an empty settingsPath segment`, "INVALID_DIRECTORY");
          if (this.directory.has(entry.provider) && !own.has(entry.provider) || detached.some((seen) => seen.provider === entry.provider)) throw new LlmError(`configurable provider "${entry.provider}" is already declared`, "DUPLICATE_DIRECTORY");
          detached.push(detachDirectoryEntry(entry));
        }
        for (const entry of held) this.directory.delete(entry.provider);
        for (const entry of detached) this.directory.set(entry.provider, entry);
        held = detached;
        this.emitAdaptersUpdated();
      };
      const dispose = this.ctx.effect(function* () {
        if (entries.length === 0) throw new LlmError("a configurable-provider registration must declare at least one provider", "INVALID_DIRECTORY");
        commit(entries);
        yield () => {
          disposed = true;
          for (const entry of held) this.directory.delete(entry.provider);
          held = [];
          this.emitAdaptersUpdated();
        };
      }.bind(this), "llm.registerConfigurableProviders()");
      const handle = (() => void dispose());
      handle.replace = (next) => {
        if (disposed) throw new LlmError("this configurable-provider registration was disposed", "REGISTRATION_DISPOSED");
        commit(next);
      };
      return handle;
    }
    /**
    * List every declared configurable provider, registered or dormant.
    * @returns detached directory entries in declaration order.
    */
    listConfigurableProviders() {
      return [...this.directory.values()].map(detachDirectoryEntry);
    }
    /**
    * Offer to interrogate provider endpoints on behalf of the settings
    * namespace this plugin owns. The namespace is the key because that is what
    * a configuration surface already holds from the configurable-provider
    * directory, and because a provider being *added* has no route to name yet.
    * Disposed with the fiber.
    * @param settingsNs - the namespace whose profiles this discovery serves.
    * @param discover - interrogates one endpoint and must honor the supplied signal.
    * @returns the disposer that withdraws the offer.
    */
    registerModelDiscovery(settingsNs, discover) {
      const dispose = this.ctx.effect(function* () {
        if (settingsNs.length === 0) throw new LlmError("model discovery needs a non-empty settings namespace", "INVALID_DISCOVERY");
        if (this.discoveries.has(settingsNs)) throw new LlmError(`model discovery for "${settingsNs}" is already registered`, "DUPLICATE_DISCOVERY");
        this.discoveries.set(settingsNs, discover);
        yield () => {
          this.discoveries.delete(settingsNs);
        };
      }.bind(this), "llm.registerModelDiscovery()");
      return () => void dispose();
    }
    /**
    * Interrogate one provider endpoint for the models it advertises. The
    * request describes a draft, not a stored route, so nothing here reads or
    * writes settings or credentials — the caller owns both, and the reply is
    * candidate metadata a surface may offer for adoption.
    * @param settingsNs - namespace whose registered discovery serves this draft.
    * @param request - the endpoint, protocol, and one-shot credential to use.
    * @param signal - caller cancellation.
    * @returns the advertised models, deduplicated in endpoint order.
    */
    async discoverModels(settingsNs, request, signal) {
      const discover = this.discoveries.get(settingsNs);
      if (discover === void 0) throw new LlmError(`no model discovery is registered for "${settingsNs}"`, "NO_DISCOVERY");
      if ((request.provider ?? "").length === 0 && (request.baseURL ?? "").length === 0) throw new LlmError("model discovery needs a provider route or a baseURL", "INVALID_DISCOVERY");
      const discovered = signal === void 0 ? await discover(request) : await discover(request, signal);
      const seen = /* @__PURE__ */ new Set();
      const models = [];
      for (const model of discovered) {
        if (typeof model.id !== "string" || model.id.length === 0 || seen.has(model.id)) continue;
        seen.add(model.id);
        models.push({
          id: model.id,
          ...model.name === void 0 ? {} : { name: model.name },
          ...model.contextWindow === void 0 ? {} : { contextWindow: model.contextWindow },
          ...model.maxTokens === void 0 ? {} : { maxTokens: model.maxTokens },
          ...model.inputModalities === void 0 ? {} : { inputModalities: [...model.inputModalities] }
        });
      }
      return models;
    }
    /**
    * Remote adapter for one draft provider interrogation.
    * @param settingsNs - namespace whose registered discovery serves this draft.
    * @param request - endpoint, protocol, and one-shot credential to use.
    * @param signal - caller cancellation supplied by the Remote carrier.
    * @returns advertised models in endpoint order.
    * @throws RemoteError with `llm/model-discovery-rejected` when discovery refuses or fails.
    */
    async remoteDiscoverModels(settingsNs, request, signal) {
      try {
        return await this.discoverModels(settingsNs, request, signal);
      } catch (error) {
        throw new RemoteError("llm/model-discovery-rejected", error instanceof Error ? error.message : String(error), {
          settingsNs,
          ...request.baseURL === void 0 ? {} : { baseURL: request.baseURL }
        }, { cause: error });
      }
    }
    /**
    * Resolve the retry policy captured when one provider route was registered.
    * @param provider - registered provider route to inspect.
    * @returns the provider-owned policy, with normal defaults already resolved.
    */
    providerRetryPolicy(provider) {
      return this.registration(provider).retryPolicy;
    }
    /**
    * Resolve provider-side request-image pricing for one exact route, or
    * `undefined` when the provider is unregistered or declares none. Unknown
    * providers degrade to `undefined` rather than throwing because callers
    * price durable history whose route may no longer be mounted.
    * @param provider - provider route named by a request header.
    * @param model - exact model id named by the same header.
    * @returns the owning adapter's image pricing for the route, when declared.
    */
    imageRequestPricing(provider, model) {
      return this.adapters.get(provider)?.adapter.imageRequestPricing(provider, model);
    }
    /**
    * Resolve the image projection for an exact registered model route.
    * @param provider - registered provider route.
    * @param model - exact model id.
    * @param image - normalized image reference.
    * @returns maximum dimensions and byte budgets used by the request serializer; readImageRequest returns the actual encoded dimensions.
    */
    imageRequestTarget(provider, model, image) {
      return this.registration(provider).adapter.imageRequestTarget(provider, model, image);
    }
    /**
    * Resolve the exact text one durable file occurrence contributes to every
    * provider request in the current execution environment.
    * @param ref - durable verbatim file reference from model history.
    * @returns the same deterministic handle text used at adapter dispatch.
    */
    fileRequestText(ref) {
      return fileHandleText(ref, this.fileReadPath(ref));
    }
    /** Detach typed adapter-owned modality metadata. */
    detachedModalities(modalities) {
      return modalities === void 0 ? void 0 : [...modalities];
    }
    /**
    * Discover models advertised by one registered provider. Catalog membership
    * does not constrain core routing. Catalog-driven entry points may restrict
    * selection and submission to the advertised models.
    * @param provider - registered provider route to inspect.
    * @returns detached model metadata in adapter-preferred order.
    */
    async listModels(provider) {
      const models = await this.registration(provider).adapter.listModels(provider);
      const seen = /* @__PURE__ */ new Set();
      return models.map((model) => {
        if (typeof model.provider !== "string" || model.provider !== provider || typeof model.id !== "string" || model.id.length === 0 || typeof model.name !== "string" || model.name.length === 0 || model.description !== void 0 && typeof model.description !== "string" || seen.has(model.id)) throw new LlmError(`adapter returned invalid or duplicate model metadata for provider "${provider}"`, "INVALID_CATALOG");
        seen.add(model.id);
        const inputModalities = this.detachedModalities(model.inputModalities);
        const badge = model.badge;
        return {
          provider: model.provider,
          id: model.id,
          name: model.name,
          ...model.description === void 0 ? {} : { description: model.description },
          ...inputModalities === void 0 ? {} : { inputModalities },
          ...badge === void 0 ? {} : { badge: {
            text: typeof badge.text === "string" ? badge.text : { ...badge.text },
            tone: badge.tone
          } }
        };
      });
    }
    /**
    * Report whether a registered provider advertises a model in its current
    * catalog. Catalog-driven entry points use it to accept only listed models.
    * @param provider - provider route to inspect.
    * @param model - provider-owned model id.
    * @returns false when the provider is unregistered or its catalog omits the model.
    * @throws the provider's catalog failure, unchanged.
    */
    async isModelInCatalog(provider, model) {
      if (!this.adapters.has(provider)) return false;
      return (await this.listModels(provider)).some((entry) => entry.id === model);
    }
    /**
    * Resolve and validate all metadata from the adapter that owns one exact
    * route. The result is detached from adapter-owned objects; catalog
    * membership remains advisory and does not control request routing.
    * @param provider - registered provider route to inspect.
    * @param model - exact model id passed to the adapter.
    * @param signal - optional cancellation for adapter-owned asynchronous lookup.
    * @returns exact model identity plus available context and reasoning metadata.
    */
    async resolveModelInfo(provider, model, signal) {
      return this.resolveModelInfoFor(this.registration(provider), model, signal);
    }
    async resolveModelInfoFor(registration, model, signal) {
      const resolved = await registration.adapter.resolveModel(registration.provider.id, model, signal);
      return this.normalizeModelInfo(registration, model, resolved);
    }
    /** Validate and detach one adapter-returned exact model result. */
    normalizeModelInfo(registration, model, resolved) {
      const provider = registration.provider.id;
      if (typeof resolved.provider !== "string" || resolved.provider !== provider || typeof resolved.id !== "string" || resolved.id !== model || typeof resolved.name !== "string" || resolved.name.length === 0 || resolved.description !== void 0 && typeof resolved.description !== "string") throw new LlmError(`adapter returned invalid exact model metadata for provider "${provider}" model "${model}"`, "INVALID_MODEL_INFO");
      const context = resolved.context;
      if (context !== void 0 && (!Number.isInteger(context.contextWindow) || context.contextWindow <= 0)) throw new LlmError(`adapter returned invalid context metadata for provider "${provider}" model "${model}"`, "INVALID_MODEL_CONTEXT");
      const inputModalities = this.detachedModalities(resolved.inputModalities);
      const systemPromptUpdate = resolved.systemPromptUpdate;
      if (systemPromptUpdate !== void 0 && systemPromptUpdate !== "in-history") throw new LlmError(`adapter returned invalid system prompt update mode for provider "${provider}" model "${model}"`, "INVALID_MODEL_INFO");
      const toolUpdate = resolved.toolUpdate;
      if (toolUpdate !== void 0 && toolUpdate !== "in-history" && toolUpdate !== "addition-only") throw new LlmError(`adapter returned invalid tool update mode for provider "${provider}" model "${model}"`, "INVALID_MODEL_INFO");
      const defaultMaxTokens = resolved.defaultMaxTokens;
      if (defaultMaxTokens !== void 0 && (!Number.isSafeInteger(defaultMaxTokens) || defaultMaxTokens <= 0)) throw new LlmError(`adapter returned invalid default maxTokens for provider "${provider}" model "${model}"`, "INVALID_MODEL_MAX_TOKENS");
      const info = {
        provider,
        id: model,
        name: resolved.name,
        ...resolved.description === void 0 ? {} : { description: resolved.description },
        ...inputModalities === void 0 ? {} : { inputModalities },
        ...context === void 0 ? {} : { context: { contextWindow: context.contextWindow } },
        ...defaultMaxTokens === void 0 ? {} : { defaultMaxTokens },
        ...resolved.systemPromptUpdate === void 0 ? {} : { systemPromptUpdate: resolved.systemPromptUpdate },
        ...resolved.toolUpdate === void 0 ? {} : { toolUpdate: resolved.toolUpdate }
      };
      const reasoning = resolved.reasoning;
      if (reasoning === void 0) return info;
      if (reasoning.efforts.length === 0) throw new LlmError(`adapter returned invalid reasoning metadata for provider "${provider}" model "${model}"`, "INVALID_MODEL_REASONING");
      const seen = /* @__PURE__ */ new Set();
      const efforts = reasoning.efforts.map((effort) => {
        if (typeof effort.id !== "string" || effort.id.length === 0 || typeof effort.name !== "string" || effort.name.length === 0 || effort.description !== void 0 && typeof effort.description !== "string" || seen.has(effort.id)) throw new LlmError(`adapter returned invalid or duplicate reasoning effort metadata for provider "${provider}" model "${model}"`, "INVALID_MODEL_REASONING");
        seen.add(effort.id);
        return {
          id: effort.id,
          name: effort.name,
          ...effort.description === void 0 ? {} : { description: effort.description }
        };
      });
      if (reasoning.defaultEffort !== void 0 && !seen.has(reasoning.defaultEffort)) throw new LlmError(`adapter returned an unknown default reasoning effort for provider "${provider}" model "${model}"`, "INVALID_MODEL_REASONING");
      return {
        ...info,
        reasoning: {
          efforts,
          ...reasoning.defaultEffort === void 0 ? {} : { defaultEffort: reasoning.defaultEffort }
        }
      };
    }
    /**
    * Validate a conversation call config against its exact model capability and
    * materialize adapter-configured defaults. Unsupported explicit efforts
    * reject before provider I/O; no clamping or aliasing is performed. This
    * standalone query does not bind a later dispatch; use {@link prepareCall}
    * when logging and streaming must share one adapter registration.
    * @param config - provider/model route and optional request controls.
    * @param signal - optional cancellation for adapter-owned capability lookup.
    * @returns a detached config only when a default must be materialized.
    */
    async resolveCallConfig(config, signal) {
      return (await this.resolveCallFor(this.registration(config.provider), config, signal)).config;
    }
    async resolveCallFor(registration, config, signal) {
      const info = await this.resolveModelInfoFor(registration, config.model, signal);
      return this.resolveCallWithInfo(config, info);
    }
    /** Validate request controls against one already-bound exact model result. */
    resolveCallWithInfo(config, info) {
      const defaulted = config.maxTokens === void 0 && info.defaultMaxTokens !== void 0 ? {
        ...config,
        maxTokens: info.defaultMaxTokens
      } : config;
      const reasoning = info.reasoning;
      const requested = defaulted.reasoningEffort;
      let resolvedConfig = defaulted;
      if (reasoning === void 0) {
        if (requested !== void 0) throw new LlmError(`provider "${config.provider}" model "${config.model}" does not support reasoning effort "${requested}"`, "UNSUPPORTED_REASONING_EFFORT");
      } else {
        const effective = requested ?? reasoning.defaultEffort;
        if (effective !== void 0) {
          if (!reasoning.efforts.some((effort) => effort.id === effective)) throw new LlmError(`provider "${config.provider}" model "${config.model}" does not support reasoning effort "${effective}"`, "UNSUPPORTED_REASONING_EFFORT");
          if (requested !== effective) resolvedConfig = {
            ...defaulted,
            reasoningEffort: effective
          };
        }
      }
      return {
        config: resolvedConfig,
        ...info.context === void 0 ? {} : { context: info.context },
        modelInfo: info
      };
    }
    /**
    * Resolve one call under its current adapter registration. The returned
    * one-shot handle keeps that registration across header logging and dispatch,
    * so HMR cannot combine one adapter's capability result with another adapter.
    * An optional synchronous callback selects concrete controls using captured
    * model metadata. Defaults and validation apply to its result. Callback
    * failures and cancellation reject preparation before dispatch.
    * @param config - provider/model route and optional concrete request controls.
    * @param signal - optional cancellation for adapter-owned capability lookup.
    * @param configure - pure control selection, called once before defaults and validation.
    * @returns a prepared config and its registration-bound stream entry point.
    */
    async prepareCall(config, signal, configure) {
      signal?.throwIfAborted();
      const { provider, model, ...controls } = config;
      const registration = this.registration(provider);
      const adapterCall = await registration.adapter.prepareCall(provider, model, signal);
      signal?.throwIfAborted();
      const modelInfo = this.normalizeModelInfo(registration, model, adapterCall.model);
      const proposed = configure === void 0 ? config : {
        ...configure(deepFreeze(structuredClone(controls)), deepFreeze(modelInfo)),
        provider,
        model
      };
      signal?.throwIfAborted();
      const resolved = this.resolveCallWithInfo(proposed, modelInfo);
      const resolvedConfig = deepFreeze(structuredClone(resolved.config));
      const context = resolved.context === void 0 ? void 0 : deepFreeze(structuredClone(resolved.context));
      const adapterDefaults = deepFreeze({
        ...proposed.reasoningEffort === void 0 && resolvedConfig.reasoningEffort !== void 0 ? { reasoningEffort: true } : {},
        ...proposed.maxTokens === void 0 && resolvedConfig.maxTokens !== void 0 ? { maxTokens: true } : {}
      });
      let dispatched = false;
      return Object.freeze({
        config: resolvedConfig,
        retryPolicy: registration.retryPolicy,
        adapterDefaults,
        ...context === void 0 ? {} : { context },
        ...modelInfo.inputModalities === void 0 ? {} : { inputModalities: Object.freeze([...modelInfo.inputModalities]) },
        ...modelInfo.systemPromptUpdate === void 0 ? {} : { systemPromptUpdate: modelInfo.systemPromptUpdate },
        ...modelInfo.toolUpdate === void 0 ? {} : { toolUpdate: modelInfo.toolUpdate },
        stream: (options) => {
          if (dispatched) throw new LlmError("a prepared LLM call can only be dispatched once", "INVALID_PREPARED_CALL");
          if (!callConfigEquals(options, resolvedConfig)) throw new LlmError("prepared LLM call config changed before adapter dispatch", "INVALID_PREPARED_CALL");
          dispatched = true;
          return this.streamWithRegistration(options, {
            registration,
            config: resolvedConfig,
            modelInfo,
            dispatch: (options2) => adapterCall.stream(options2)
          });
        }
      });
    }
    registration(provider) {
      const registration = this.adapters.get(provider);
      if (!registration) throw new LlmError(`no adapter registered for provider "${provider}"`, "NO_ADAPTER");
      return registration;
    }
    /** Remove replay state whose historical route is owned by another adapter. */
    forAdapter(options, adapter) {
      const messages = options.messages.map((message) => {
        if (message.role !== "assistant") return message;
        const source = message.source;
        if (source.replayState === void 0) return message;
        if (this.adapters.get(source.provider)?.adapter === adapter) return message;
        return freezeMessage({
          ...message,
          source: {
            kind: "model",
            provider: source.provider,
            model: source.model
          }
        });
      });
      if (messages.every((message, index) => message === options.messages[index])) return options;
      const filtered = {
        ...options,
        messages
      };
      return Object.isFrozen(options) ? deepFreeze(filtered) : filtered;
    }
    /**
    * Resolve the current execution-world read path of one durable file
    * reference through the mounted attachment and filesystem providers.
    */
    fileReadPath(ref) {
      let hostPath;
      try {
        hostPath = this.ctx.get("attachments")?.fileHostPath(ref);
      } catch {
        return;
      }
      if (hostPath === void 0) return void 0;
      return this.ctx.get("fs")?.processPathFromHostPath(hostPath);
    }
    /**
    * Final adapter boundary. Adapter selection, dispatch, iterator construction,
    * and iteration failures become one terminal failure chunk. Middleware and
    * downstream consumer failures remain thrown plugin or consumer errors.
    */
    async *adapterStream(options, prepared) {
      let iterator;
      try {
        const registration = prepared?.registration ?? this.registration(options.provider);
        const adapter = registration.adapter;
        let modelInfo;
        let resolvedConfig;
        let dispatch;
        if (prepared === void 0) {
          const adapterCall = await adapter.prepareCall(options.provider, options.model, options.signal);
          modelInfo = this.normalizeModelInfo(registration, options.model, adapterCall.model);
          resolvedConfig = this.resolveCallWithInfo(options, modelInfo).config;
          dispatch = (options2) => adapterCall.stream(options2);
        } else {
          modelInfo = prepared.modelInfo;
          resolvedConfig = prepared.config;
          dispatch = prepared.dispatch;
        }
        if (prepared !== void 0 && !callConfigEquals(options, resolvedConfig)) throw new LlmError("prepared LLM call config changed before adapter dispatch", "INVALID_PREPARED_CALL");
        const resolvedOptions = callConfigEquals(options, resolvedConfig) ? options : Object.isFrozen(options) ? deepFreeze({
          ...options,
          ...resolvedConfig
        }) : {
          ...options,
          ...resolvedConfig
        };
        let projectedMessages = resolvedOptions.messages;
        if (projectedMessages.some((message) => contentHasFile(message.content))) projectedMessages = projectFilesToText(projectedMessages, (ref) => this.fileReadPath(ref));
        if (modelInfo.inputModalities !== void 0 && !modelInfo.inputModalities.includes("image") && projectedMessages.some((message) => contentHasImage(message.content))) projectedMessages = projectImagesForTextModel(projectedMessages);
        const projectedTools = projectToolUpdates(projectedMessages, resolvedOptions.tools, modelInfo.toolUpdate, resolvedOptions.toolHistory);
        projectedMessages = projectedTools.messages;
        let projectedOptions = resolvedOptions;
        if (projectedMessages !== resolvedOptions.messages || projectedTools.tools !== resolvedOptions.tools) {
          projectedOptions = {
            ...resolvedOptions,
            messages: projectedMessages,
            ...projectedTools.tools === void 0 ? {} : { tools: projectedTools.tools }
          };
          if (Object.isFrozen(resolvedOptions)) deepFreeze(projectedOptions);
        }
        iterator = dispatch(this.forAdapter(projectedOptions, adapter))[Symbol.asyncIterator]();
      } catch (error) {
        yield adapterFailureChunk(error, options.signal);
        return;
      }
      let completed = false;
      try {
        while (true) {
          let item;
          try {
            const next = await iterator.next();
            item = next.done ? { done: true } : {
              done: false,
              value: next.value
            };
          } catch (error) {
            completed = true;
            yield adapterFailureChunk(error, options.signal);
            return;
          }
          if (item.done) {
            completed = true;
            return;
          }
          yield item.value;
        }
      } finally {
        if (!completed) {
          const close = iterator.return?.bind(iterator);
          if (close) await close();
        }
      }
    }
    /**
    * Stream one model call as raw chunks (token-level deltas). Replay state is
    * retained only when the same adapter instance owns its historical provider
    * and the target provider. Final adapter selection remains fixed through
    * asynchronous exact-model resolution and dispatch. Adapter selection,
    * dispatch, and iteration failures become terminal `error` or `aborted`
    * finish chunks; middleware, nested-call, cleanup, and consumer failures
    * remain thrown.
    * @param options - the full request; `options.provider` selects the adapter.
    * @returns the chunk stream, possibly wrapped by `llm/stream` listeners.
    */
    stream(options) {
      return this.streamWithRegistration(options);
    }
    streamWithRegistration(options, prepared) {
      return this.ctx.waterfall(this, "llm/stream", options, () => this.adapterStream(options, prepared));
    }
  };
})();
function adapterFailureChunk(error, signal) {
  const failure = normalizeLlmFailure(error);
  return {
    type: "finish",
    reason: signal?.aborted || failure.code === "ABORTED" ? {
      kind: "aborted",
      failure
    } : {
      kind: "error",
      failure
    }
  };
}
function detachDirectoryEntry(entry) {
  const { nativeAuth } = entry;
  return {
    ...entry,
    settingsPath: [...entry.settingsPath],
    ...entry.baseURLEnv === void 0 ? {} : { baseURLEnv: [...entry.baseURLEnv] },
    ...nativeAuth === void 0 ? {} : { nativeAuth: {
      ...nativeAuth,
      env: [...nativeAuth.env]
    } }
  };
}

// ../../node_modules/.pnpm/@deepseek-ai+dsh-tools@0.3.0-rc.4_b8a041d0a9a8edd41f3c232aa289eade/node_modules/@deepseek-ai/dsh-tools/lib/shared-DQyaYz78.js
var ToolBatchExecutionError = class extends Error {
  partial;
  constructor(cause, partial) {
    super("Tool batch execution failed", { cause });
    this.partial = partial;
    this.name = "ToolBatchExecutionError";
  }
};
var ToolRegistryUnavailableError = class extends HarnessError {
  constructor() {
    super("The selected tool registry is unavailable. Load a native or PTC tool registry in this composition before running the agent.", "TOOL_REGISTRY_UNAVAILABLE");
    this.name = "ToolRegistryUnavailableError";
  }
};
var JsonSchemaError = class extends HarnessError {
  /** Individual schema violations in walk order. */
  violations;
  constructor(violations) {
    super(`unsupported JSON schema: ${violations.join("; ")}`, "UNSUPPORTED_SCHEMA");
    this.name = "JsonSchemaError";
    this.violations = violations;
  }
};
var CONSTRAINT_KEYWORDS = /* @__PURE__ */ new Set([
  "type",
  "oneOf",
  "properties",
  "required",
  "additionalProperties",
  "items",
  "enum",
  "const"
]);
var ANNOTATION_KEYWORDS = /* @__PURE__ */ new Set([
  "description",
  "title",
  "default",
  "examples"
]);
var SCHEMA_TYPES = [
  "object",
  "array",
  "string",
  "number",
  "integer",
  "boolean",
  "null"
];
function hasIntrinsicConstructor2(prototype, name2) {
  const constructor = Object.getOwnPropertyDescriptor(prototype, "constructor")?.value;
  if (typeof constructor !== "function") return false;
  try {
    return constructor.name === name2 && constructor.prototype === prototype && Function.prototype.toString.call(constructor) === `function ${name2}() { [native code] }`;
  } catch {
    return false;
  }
}
function isIntrinsicObjectPrototype2(value) {
  return Object.getPrototypeOf(value) === null && hasIntrinsicConstructor2(value, "Object");
}
function isPlainJsonRecord(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  try {
    const prototype = Object.getPrototypeOf(value);
    return prototype === null || typeof prototype === "object" && isIntrinsicObjectPrototype2(prototype);
  } catch {
    return false;
  }
}
function hasPlainArrayPrototype2(value) {
  const prototype = Object.getPrototypeOf(value);
  if (!Array.isArray(prototype) || !hasIntrinsicConstructor2(prototype, "Array")) return false;
  const objectPrototype = Object.getPrototypeOf(prototype);
  return typeof objectPrototype === "object" && objectPrototype !== null && isIntrinsicObjectPrototype2(objectPrototype);
}
function hasOnlyEnumerableStringKeys(value) {
  try {
    return Reflect.ownKeys(value).every((key) => typeof key === "string" && Object.prototype.propertyIsEnumerable.call(value, key));
  } catch {
    return false;
  }
}
function isJsonSchemaRecord(value) {
  return isPlainJsonRecord(value) && hasOnlyEnumerableStringKeys(value);
}
function isPlainJsonArray(value) {
  if (!Array.isArray(value)) return false;
  try {
    if (!hasPlainArrayPrototype2(value) || Reflect.ownKeys(value).length !== value.length + 1) return false;
    for (let index = 0; index < value.length; index++) if (!Object.hasOwn(value, index)) return false;
    return true;
  } catch {
    return false;
  }
}
function isJsonNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && !Object.is(value, -0);
}
function scalarMatches(type, value) {
  switch (type) {
    case "string":
      return typeof value === "string";
    case "number":
      return isJsonNumber(value);
    case "integer":
      return isJsonNumber(value) && Number.isInteger(value);
    case "boolean":
      return typeof value === "boolean";
    case "null":
      return value === null;
    /* v8 ignore next -- JsonSchemaScalarType is closed; this retains compile-time exhaustiveness. */
    default:
      return assertNever(type, "JsonSchemaType");
  }
}
var ONE_OF_SIBLING_KEYWORDS = [
  "properties",
  "required",
  "additionalProperties",
  "items",
  "enum",
  "const"
];
function checkObjectSchemaTail(node, path, properties, violations) {
  const hasRequired = Object.hasOwn(node, "required");
  const required = hasRequired ? node.required : void 0;
  if (hasRequired) if (!isPlainJsonArray(required) || required.some((entry) => typeof entry !== "string")) violations.push(`${path}.required must be an array of strings`);
  else {
    const declared = isJsonSchemaRecord(properties) ? properties : {};
    for (const key of required) if (!Object.hasOwn(declared, key)) violations.push(`${path}.required names "${key}" which is not in properties`);
  }
  if (Object.hasOwn(node, "additionalProperties") && typeof node.additionalProperties !== "boolean") violations.push(`${path}.additionalProperties must be a boolean`);
}
function checkSchemaNode(root, rootPath, violations, seen) {
  const tasks = [{
    kind: "enter",
    node: root,
    path: rootPath
  }];
  for (let task = tasks.pop(); task !== void 0; task = tasks.pop()) {
    if (task.kind === "leave") {
      seen.delete(task.node);
      continue;
    }
    if (task.kind === "one-of-tail") {
      for (const key of ONE_OF_SIBLING_KEYWORDS) if (Object.hasOwn(task.node, key)) violations.push(`${task.path}.${key} is not supported beside oneOf`);
      continue;
    }
    if (task.kind === "object-tail") {
      checkObjectSchemaTail(task.node, task.path, task.properties, violations);
      continue;
    }
    const { node, path } = task;
    if (!isJsonSchemaRecord(node)) {
      violations.push(`${path} must be a schema object`);
      continue;
    }
    if (seen.has(node)) {
      violations.push(`${path} is circular`);
      continue;
    }
    seen.add(node);
    tasks.push({
      kind: "leave",
      node
    });
    for (const key of Object.keys(node)) {
      if (CONSTRAINT_KEYWORDS.has(key)) continue;
      if (ANNOTATION_KEYWORDS.has(key)) {
        try {
          if (!isJsonValue(node[key])) violations.push(`${path}.${key} annotation must be lossless JSON data`);
        } catch {
          violations.push(`${path}.${key} annotation must be lossless JSON data`);
        }
        continue;
      }
      violations.push(`${path}.${key} is not a supported keyword (subset: type/oneOf/properties/required/additionalProperties/items/enum/const + annotations)`);
    }
    if (Object.hasOwn(node, "description") && typeof node.description !== "string") violations.push(`${path}.description must be a string`);
    if (Object.hasOwn(node, "title") && typeof node.title !== "string") violations.push(`${path}.title must be a string`);
    const hasType = Object.hasOwn(node, "type");
    const hasOneOf = Object.hasOwn(node, "oneOf");
    if (hasType && hasOneOf) {
      violations.push(`${path} cannot declare both type and oneOf`);
      continue;
    }
    if (!hasType && !hasOneOf) {
      for (const key of ONE_OF_SIBLING_KEYWORDS) if (Object.hasOwn(node, key)) violations.push(`${path}.${key} requires type or oneOf`);
      continue;
    }
    if (hasOneOf) {
      const oneOf = node.oneOf;
      tasks.push({
        kind: "one-of-tail",
        node,
        path
      });
      if (!isPlainJsonArray(oneOf) || oneOf.length < 2) violations.push(`${path}.oneOf must be an array of at least two schemas`);
      else for (let index = oneOf.length - 1; index >= 0; index--) tasks.push({
        kind: "enter",
        node: oneOf[index],
        path: `${path}.oneOf[${index}]`
      });
      continue;
    }
    const type = node.type;
    if (typeof type !== "string" || !SCHEMA_TYPES.includes(type)) {
      violations.push(Array.isArray(type) ? `${path}.type must be a single type string (type arrays are not supported)` : `${path}.type must be one of ${SCHEMA_TYPES.join("/")}`);
      continue;
    }
    const schemaType = type;
    for (const [key, types] of Object.entries({
      properties: ["object"],
      required: ["object"],
      additionalProperties: ["object"],
      items: ["array"],
      enum: [
        "string",
        "number",
        "integer",
        "boolean",
        "null"
      ],
      const: [
        "string",
        "number",
        "integer",
        "boolean",
        "null"
      ]
    })) if (Object.hasOwn(node, key) && !types.includes(schemaType)) violations.push(`${path}.${key} is not supported on type "${schemaType}"`);
    switch (schemaType) {
      case "object": {
        const properties = Object.hasOwn(node, "properties") ? node.properties : void 0;
        tasks.push({
          kind: "object-tail",
          node,
          path,
          properties
        });
        if (Object.hasOwn(node, "properties")) if (!isJsonSchemaRecord(properties)) violations.push(`${path}.properties must be an object of schemas`);
        else {
          const entries = Object.entries(properties);
          for (let index = entries.length - 1; index >= 0; index--) {
            const entry = entries[index];
            if (entry === void 0) continue;
            tasks.push({
              kind: "enter",
              node: entry[1],
              path: `${path}.properties.${entry[0]}`
            });
          }
        }
        break;
      }
      case "array":
        if (Object.hasOwn(node, "items")) tasks.push({
          kind: "enter",
          node: node.items,
          path: `${path}.items`
        });
        break;
      case "string":
      case "number":
      case "integer":
      case "boolean":
      case "null": {
        const hasEnum = Object.hasOwn(node, "enum");
        const allowed = hasEnum ? node.enum : void 0;
        const enumValid = isPlainJsonArray(allowed) && allowed.length > 0 && allowed.every((entry) => scalarMatches(schemaType, entry));
        if (hasEnum && !enumValid) violations.push(`${path}.enum must be a non-empty array of ${schemaType} values`);
        const hasConst = Object.hasOwn(node, "const");
        const declaredConst = hasConst ? node.const : void 0;
        const constValid = scalarMatches(schemaType, declaredConst);
        if (hasConst) {
          if (!constValid) violations.push(`${path}.const must be a ${schemaType} value`);
          else if (enumValid && !allowed.includes(declaredConst)) violations.push(`${path}.const must be one of ${path}.enum when both are declared`);
        }
        break;
      }
      /* v8 ignore next -- schemaType was narrowed from the closed SCHEMA_TYPES table above. */
      default:
        assertNever(schemaType, "JsonSchemaType");
    }
  }
}
function assertSupportedJsonSchema(schema) {
  const violations = [];
  checkSchemaNode(schema, "schema", violations, /* @__PURE__ */ new Set());
  if (violations.length > 0) throw new JsonSchemaError(violations);
}
function safelyIsJsonValue(value) {
  try {
    return isJsonValue(value);
  } catch {
    return false;
  }
}
function diagnosticPath(path) {
  return path === "" ? "arguments" : path;
}
function propertyPath(path, key) {
  return path === "" ? key : `${path}.${key}`;
}
function losslessValueViolation(path) {
  return [`"${diagnosticPath(path)}" must be a lossless JSON value`];
}
function appendViolations(target, source) {
  for (const violation of source) target.push(violation);
}
function valueFrame(node, value, path) {
  return {
    node,
    value,
    path,
    catches: false,
    phase: "start",
    children: [],
    childIndex: 0,
    violations: [],
    tailViolations: [],
    matches: 0
  };
}
function checkScalarValue(node, value, path) {
  const allowed = Object.hasOwn(node, "enum") ? node.enum : void 0;
  if (allowed !== void 0 && !allowed.includes(value)) return [`"${diagnosticPath(path)}" must be one of ${JSON.stringify(allowed)}`];
  if (Object.hasOwn(node, "const") && value !== node.const) return [`"${diagnosticPath(path)}" must be ${JSON.stringify(node.const)}`];
  return [];
}
function checkValue(schema, value, path) {
  const frames = [valueFrame(schema, value, path)];
  let rootResult;
  const receive = (result2) => {
    const parent = frames.at(-1);
    if (parent === void 0) {
      rootResult = result2;
      return;
    }
    if (parent.kind === "oneOf") {
      if (result2.length === 0) parent.matches++;
    } else appendViolations(parent.violations, result2);
  };
  const finish = (result2) => {
    frames.pop();
    receive(result2);
  };
  while (frames.length > 0) {
    const frame = frames.at(-1);
    if (frame === void 0) break;
    try {
      if (frame.phase === "children") {
        if (frame.childIndex < frame.children.length) {
          const child = frame.children[frame.childIndex];
          if (child === void 0) throw new Error("missing schema-value child frame");
          frame.childIndex++;
          frames.push(valueFrame(child.node, child.value, child.path));
          continue;
        }
        if (frame.kind === "oneOf") {
          finish(frame.matches === 1 ? [] : [`"${diagnosticPath(frame.path)}" must match exactly one oneOf branch (matched ${frame.matches})`]);
          continue;
        }
        appendViolations(frame.violations, frame.tailViolations);
        if (frame.violations.length > 0) finish(frame.violations);
        else if (frame.kind === "object") finish(safelyIsJsonValue(frame.value) ? [] : [`"${diagnosticPath(frame.path)}" must be a lossless JSON object`]);
        else finish(safelyIsJsonValue(frame.value) ? [] : [`"${diagnosticPath(frame.path)}" must be a dense lossless JSON array`]);
        continue;
      }
      const nodeType = Object.hasOwn(frame.node, "type") ? frame.node.type : void 0;
      frame.catches = !(nodeType !== void 0 && !SCHEMA_TYPES.includes(nodeType));
      const oneOf = Object.hasOwn(frame.node, "oneOf") ? frame.node.oneOf : void 0;
      if (oneOf !== void 0) {
        frame.kind = "oneOf";
        frame.children = Array.from(oneOf, (branch) => ({
          node: branch,
          value: frame.value,
          path: frame.path
        }));
        frame.childIndex = 0;
        frame.matches = 0;
        frame.phase = "children";
        continue;
      }
      if (nodeType === void 0) {
        finish(safelyIsJsonValue(frame.value) ? [] : losslessValueViolation(frame.path));
        continue;
      }
      switch (nodeType) {
        case "object": {
          if (!isPlainJsonRecord(frame.value)) {
            finish([`"${diagnosticPath(frame.path)}" must be an object`]);
            break;
          }
          const properties = Object.hasOwn(frame.node, "properties") ? frame.node.properties ?? {} : {};
          const violations = [];
          const required = Object.hasOwn(frame.node, "required") ? frame.node.required ?? [] : [];
          for (const key of required) if (!Object.hasOwn(frame.value, key) || frame.value[key] === void 0) violations.push(`missing required property "${propertyPath(frame.path, key)}"`);
          const children = [];
          for (const [key, child] of Object.entries(properties)) {
            if (!Object.hasOwn(frame.value, key) || frame.value[key] === void 0) continue;
            children.push({
              node: child,
              value: frame.value[key],
              path: propertyPath(frame.path, key)
            });
          }
          const tailViolations = [];
          if (Object.hasOwn(frame.node, "additionalProperties") && frame.node.additionalProperties === false) {
            for (const key of Object.keys(frame.value)) if (!Object.hasOwn(properties, key)) tailViolations.push(`"${propertyPath(frame.path, key)}" is not a declared property (additionalProperties: false)`);
          }
          frame.kind = "object";
          frame.children = children;
          frame.childIndex = 0;
          frame.violations = violations;
          frame.tailViolations = tailViolations;
          frame.phase = "children";
          break;
        }
        case "array": {
          if (!Array.isArray(frame.value)) {
            finish([`"${diagnosticPath(frame.path)}" must be an array`]);
            break;
          }
          const items = Object.hasOwn(frame.node, "items") ? frame.node.items : void 0;
          const children = items === void 0 ? [] : frame.value.flatMap((entry, index) => [{
            node: items,
            value: entry,
            path: `${frame.path}[${index}]`
          }]);
          frame.kind = "array";
          frame.children = children;
          frame.childIndex = 0;
          frame.violations = [];
          frame.phase = "children";
          break;
        }
        case "string":
          finish(typeof frame.value === "string" ? checkScalarValue(frame.node, frame.value, frame.path) : [`"${diagnosticPath(frame.path)}" must be a string`]);
          break;
        case "number":
          finish(typeof frame.value !== "number" ? [`"${diagnosticPath(frame.path)}" must be a number`] : !isJsonNumber(frame.value) ? [`"${diagnosticPath(frame.path)}" must be a finite JSON number`] : checkScalarValue(frame.node, frame.value, frame.path));
          break;
        case "integer":
          finish(!isJsonNumber(frame.value) || !Number.isInteger(frame.value) ? [`"${diagnosticPath(frame.path)}" must be an integer`] : checkScalarValue(frame.node, frame.value, frame.path));
          break;
        case "boolean":
          finish(typeof frame.value === "boolean" ? checkScalarValue(frame.node, frame.value, frame.path) : [`"${diagnosticPath(frame.path)}" must be a boolean`]);
          break;
        case "null":
          finish(frame.value === null ? checkScalarValue(frame.node, frame.value, frame.path) : [`"${diagnosticPath(frame.path)}" must be null`]);
          break;
        default:
          finish(assertNever(nodeType, "JsonSchemaType"));
      }
    } catch (error) {
      let failed = frames.pop();
      while (failed !== void 0 && !failed.catches) failed = frames.pop();
      if (failed === void 0) throw error;
      receive(losslessValueViolation(failed.path));
    }
  }
  return rootResult ?? losslessValueViolation(path);
}
function validateJsonSchemaValue(schema, value, path = "value") {
  return checkValue(schema, value, path);
}
var APPROVAL_ERROR_NAME = "ApprovalError";
var APPROVAL_REJECTED = "APPROVAL_REJECTED";
var APPROVAL_CANCELLED = "APPROVAL_CANCELLED";
var APPROVAL_UNAVAILABLE = "APPROVAL_UNAVAILABLE";
var HOST_UNSUPPORTED = "HOST_UNSUPPORTED";
var RUN_CODE_NAME = "run_code";
var ToolCompositionError = class extends HarnessError {
  /**
  * @param message - names the ambiguous tool or the inclusion cycle.
  */
  constructor(message) {
    super(message, "INVALID_TOOL_COMPOSITION");
    this.name = "ToolCompositionError";
  }
};
var HostUnsupportedError = class extends HarnessError {
  toolName;
  host;
  /**
  * @param toolName - called tool.
  * @param host - host the call targets.
  */
  constructor(toolName, host) {
    super(`tool "${toolName}" runs only on the local host, but this call targets host "${host}"; switch back to the local host or use a tool that supports execution hosts`, HOST_UNSUPPORTED);
    this.toolName = toolName;
    this.host = host;
    this.name = "HostUnsupportedError";
  }
};
var TOOL_ABORTED = "ABORTED";
var TOOL_ABORTED_BEFORE_DISPATCH = "ABORTED_BEFORE_DISPATCH";
var ToolNotFoundError = class extends HarnessError {
  /**
  * @param toolName - the name the caller asked for.
  * @param callable - the entries the caller can call directly, which the message
  *   lists; given when the name is a tool the caller can reach only from those
  *   entries, such as a program binding, and omitted otherwise. An empty list
  *   adds nothing to the message.
  */
  constructor(toolName, callable = []) {
    super(callable.length === 0 ? `unknown tool "${toolName}"` : `unknown tool "${toolName}"; tools you can call directly: ${callable.join(", ")}`, "UNKNOWN_TOOL");
    this.name = "ToolNotFoundError";
  }
};
var ToolOutputError = class extends HarnessError {
  /** Schema/value violations in validation order. */
  violations;
  constructor(toolName, violations) {
    super(`tool "${toolName}" returned invalid output: ${violations.join("; ")}`, "INVALID_TOOL_OUTPUT");
    this.name = "ToolOutputError";
    this.violations = violations;
  }
};
var AmbiguousCandidate = class {
  definitions;
  /** @param definitions - the conflicting definitions in the order the place offers them. */
  constructor(definitions) {
    this.definitions = definitions;
  }
};
function mergeToolCandidate(existing, definition) {
  if (existing === void 0 || existing === definition) return definition;
  const definitions = existing instanceof AmbiguousCandidate ? existing.definitions : [existing];
  return definitions.includes(definition) ? existing : new AmbiguousCandidate([...definitions, definition]);
}
function assertToolDefinition(definition) {
  const name2 = definition.name;
  const output = definition.output;
  if (output === void 0 || typeof output !== "object" || typeof output.render !== "function" || output.presentationMeta !== void 0 && typeof output.presentationMeta !== "function") throw new TypeError(`tool "${name2}" must declare output { schema, render, presentationMeta? }`);
  assertSupportedJsonSchema(output.schema);
  const timeoutMs = definition.timeoutMs;
  if (timeoutMs !== void 0 && (!Number.isFinite(timeoutMs) || timeoutMs <= 0)) throw new TypeError(`tool "${name2}" timeoutMs must be a positive finite number`);
  if (name2 === "run_code") throw new Error(`tool name "${RUN_CODE_NAME}" is reserved for the PTC program entry and cannot be registered or shadowed`);
}
function collectToolCandidates(own, sources, scope) {
  const candidates = /* @__PURE__ */ new Map();
  const add = (definition) => {
    candidates.set(definition.name, mergeToolCandidate(candidates.get(definition.name), definition));
  };
  for (const definition of own) add(definition);
  for (const source of sources) for (const definition of source.getAll(scope)) add(definition);
  return candidates;
}
function findToolCandidate(own, sources, name2, scope) {
  let found = own;
  for (const source of sources) {
    const definition = source.get(name2, scope);
    if (definition !== void 0) found = mergeToolCandidate(found, definition);
  }
  return found;
}
function resolveToolCandidate(name2, candidate) {
  if (candidate instanceof AmbiguousCandidate) throw ambiguousTool(name2, candidate);
  return candidate;
}
function resolveToolCandidates(candidates) {
  const definitions = [];
  for (const [name2, candidate] of candidates) {
    if (candidate instanceof AmbiguousCandidate) throw ambiguousTool(name2, candidate);
    definitions.push(candidate);
  }
  return definitions;
}
function listToolCandidates(candidates) {
  return [...candidates.values()].flatMap((candidate) => candidate instanceof AmbiguousCandidate ? candidate.definitions : [candidate]);
}
function resolveToolList(definitions) {
  return resolveToolCandidates(collectToolCandidates(definitions, [], void 0));
}
function ambiguousTool(name2, candidate) {
  return new ToolCompositionError(`tool "${name2}" has several definitions in the scope that decides it (described as ${candidate.definitions.map((definition) => JSON.stringify(summaryLine(definition.description))).join(", ")}); register or include one definition per name`);
}
function summaryLine(description) {
  const line = description.split("\n", 1).join("");
  return line.length > 80 ? `${line.slice(0, 79)}\u2026` : line;
}
async function executeToolBatch(input, pipeline) {
  const { calls: toolCalls, signal, agent, toolStep, maxParallelToolCalls } = input;
  if (maxParallelToolCalls !== void 0 && (!Number.isInteger(maxParallelToolCalls) || maxParallelToolCalls < 1)) throw new RangeError("maxParallelToolCalls must be a positive integer");
  const settlement = new BatchSettlement(input);
  try {
    const planned = toolCalls.map((block) => ({
      block,
      exec: {
        callId: block.id,
        name: block.name,
        arguments: parseArguments(block.arguments),
        ...agent === void 0 ? {} : { agent },
        ...toolStep === void 0 ? {} : { toolStep },
        signal
      }
    }));
    let next = 0;
    let concluded = false;
    while (next < planned.length) {
      const first = planned[next];
      const mode = pipeline.executionMode(first.exec).kind;
      const group = mode === "parallel" ? planned.slice(next) : [first];
      const outcome = await runGroup(pipeline, settlement, maxParallelToolCalls ?? 10, group, mode, signal);
      next += outcome.consumed;
      concluded ||= outcome.concluded;
      if (outcome.aborted) {
        for (const call of planned.slice(next)) settlement.skip(call.block);
        return settlement.result(concluded);
      }
    }
    return settlement.result(concluded);
  } catch (error) {
    throw new ToolBatchExecutionError(error, settlement.result());
  }
}
function parseArguments(raw) {
  try {
    return raw ? JSON.parse(raw) : {};
  } catch (_error) {
    return raw;
  }
}
async function runGroup(pipeline, settlement, maxParallelToolCalls, group, mode, signal) {
  const slots = group.map(() => void 0);
  const callSeqs = group.map(() => void 0);
  let nextToStart = 0;
  let committed = 0;
  let started = 0;
  let aborted = signal.aborted;
  let concluded = false;
  let schedulerFailure;
  const throwSchedulerFailure = () => {
    if (schedulerFailure !== void 0) throw schedulerFailure.error;
  };
  const commitReady = async () => {
    while (committed < group.length) {
      const slot = slots[committed];
      if (slot === void 0) break;
      const call = group[committed];
      const result2 = await pipeline.complete(slot.exec, slot);
      settlement.commit(call.block, result2, callSeqs[committed]);
      concluded ||= result2.concludesTurn === true;
      committed++;
    }
  };
  const inFlight = /* @__PURE__ */ new Map();
  const startCall = async (index) => {
    const call = group[index];
    callSeqs[index] = settlement.start(call.block);
    started++;
    const prepared = await pipeline.prepare(call.exec);
    throwSchedulerFailure();
    switch (prepared.kind) {
      case "dispatch": {
        const promise = pipeline.dispatch(prepared.exec).then((outcome) => {
          slots[index] = {
            ...outcome,
            exec: prepared.exec
          };
          return index;
        }, (error) => {
          schedulerFailure ??= { error };
          return index;
        });
        inFlight.set(index, promise);
        break;
      }
      case "post-result":
      case "final-result":
        slots[index] = prepared;
        break;
      /* v8 ignore next -- closed-union exhaustiveness guard */
      default:
        assertNever(prepared, "tool-call scheduler prepare result");
    }
  };
  const fillPool = async () => {
    while (!aborted && nextToStart < group.length && inFlight.size < maxParallelToolCalls) {
      const nextCall = group[nextToStart];
      if (nextToStart > 0 && mode === "parallel" && pipeline.executionMode(nextCall.exec).kind !== "parallel") break;
      await startCall(nextToStart);
      nextToStart++;
      throwSchedulerFailure();
      await commitReady();
      throwSchedulerFailure();
      if (signal.aborted) aborted = true;
    }
  };
  try {
    await fillPool();
    while (inFlight.size > 0) {
      const settledIndex = await Promise.race(inFlight.values());
      inFlight.delete(settledIndex);
      throwSchedulerFailure();
      await commitReady();
      throwSchedulerFailure();
      if (signal.aborted) aborted = true;
      await fillPool();
    }
  } catch (error) {
    schedulerFailure ??= { error };
    await Promise.allSettled(inFlight.values());
    throw schedulerFailure.error;
  }
  if (aborted) {
    for (const call of group.slice(started)) settlement.skip(call.block);
    return {
      consumed: group.length,
      aborted: true,
      concluded
    };
  }
  if (committed !== started) throw new Error("tool-call scheduler: uncommitted settled calls");
  return {
    consumed: started,
    aborted: false,
    concluded
  };
}
var BatchSettlement = class {
  input;
  results = [];
  contexts = [];
  constructor(input) {
    this.input = input;
  }
  start(block) {
    if (this.input.log === void 0) return void 0;
    const { agent, log: { turn, step } } = this.input;
    return agent.session.append("tool/call", {
      turn,
      step,
      callId: block.id,
      name: block.name,
      arguments: block.arguments
    }).seq;
  }
  commit(block, result2, callSeq) {
    if (this.input.log !== void 0) {
      const { agent, log: { turn, step } } = this.input;
      agent.session.append("tool/result", {
        turn,
        step,
        message: createToolResultMessage({
          callId: block.id,
          content: result2.content,
          isError: result2.isError
        }),
        ...result2.error?.info ? { error: result2.error.info } : {},
        ...result2.meta !== void 0 ? { meta: result2.meta } : {}
      }, {
        surfaceOp: "append",
        sourceEventSeqs: [callSeq]
      });
    }
    this.results.push({
      callId: block.id,
      result: result2
    });
    this.contexts.push(...result2.additionalContexts ?? []);
  }
  skip(block) {
    this.commit(block, {
      content: [{
        type: "text",
        text: "Error: tool call aborted before dispatch"
      }],
      isError: true,
      error: {
        message: "tool call aborted before dispatch",
        info: {
          name: "AbortError",
          code: TOOL_ABORTED_BEFORE_DISPATCH
        }
      }
    }, this.start(block));
  }
  result(concluded = this.results.some(({ result: result2 }) => result2.concludesTurn === true)) {
    return {
      results: this.results,
      additionalContexts: this.contexts,
      concluded
    };
  }
};
var ToolExecutionPipeline = class {
  ctx;
  source;
  tools;
  /**
  * @param ctx - registry context owning policy events and approval lookup.
  * @param source - registry lookup and refusals for every call this pipeline runs.
  */
  constructor(ctx, source) {
    this.ctx = ctx;
    this.source = source;
    this.tools = ctx.tools;
  }
  resolveExecution(exec) {
    return this.source.get(exec.name, exec.agent, exec.toolStep);
  }
  /**
  * Run one source lookup or refusal for a call being prepared or dispatched.
  * A composition failure, such as two definitions that appear under the
  * call's name during a step, is logged once with its message, and the call
  * fails with a message the model can act on.
  * @param call - name, call id, and Agent of the call the lookup serves.
  * @param lookup - source lookup or refusal.
  * @returns the lookup result.
  * @throws ToolCompositionError with the model-facing message when the lookup meets a composition failure.
  */
  lookup(call, lookup) {
    try {
      return lookup();
    } catch (error) {
      if (!(error instanceof ToolCompositionError)) throw error;
      const caller = call.agent === void 0 ? "" : ` from Agent ${call.agent.id}`;
      this.ctx.logger.warn(`tool "${call.name}" (call ${call.callId}${caller}) cannot run: ${error.message}`);
      throw new ToolCompositionError(`tool "${call.name}" cannot run because it is misconfigured in this environment; do not retry it; use another tool or tell the user`);
    }
  }
  /**
  * The definition prepare captured for one call, while the source still offers exactly it; checked as dispatch starts.
  * @throws ToolNotFoundError when prepare captured none or the source now resolves another definition or none.
  * @throws ToolCompositionError when the lookup meets a composition failure.
  */
  capturedDefinition(exec) {
    const definition = this.dispatchedDefinition(exec);
    if (this.lookup(exec, () => this.resolveExecution(exec)) !== definition) throw new ToolNotFoundError(exec.name);
    return definition;
  }
  /**
  * The definition whose output contract a dispatched call's result follows. A
  * call that started keeps it even if its source withdraws the tool meanwhile.
  * @throws ToolNotFoundError when prepare captured no definition.
  */
  dispatchedDefinition(exec) {
    const definition = exec.definition;
    if (definition === void 0) throw new ToolNotFoundError(exec.name);
    return definition;
  }
  /** Context deferred by a running tool body, keyed by its scheduler-owned execution. */
  deferredContexts = /* @__PURE__ */ new WeakMap();
  /** Executions whose tool body declared the current turn complete. */
  concludingExecutions = /* @__PURE__ */ new WeakSet();
  /** Original caller cancellation, kept outside the wrapper-mutable execution object. */
  cancellationStates = /* @__PURE__ */ new WeakMap();
  /** Definition-owned final content transform snapshotted before policy begins. */
  contentFinalizers = /* @__PURE__ */ new WeakMap();
  /** Execution-prepared content installed before post-execute policy. */
  contentProjectors = /* @__PURE__ */ new WeakMap();
  /**
  * Classify a pending call through the caller's visible tool definition. Only
  * an exact `true` is parallel; unknown, hidden, undeclared, invalid, or
  * throwing classifiers are exclusive, and so is a call whose lookup throws,
  * which preparation then fails alone.
  * @param exec - call name, parsed arguments, and optional agent scope.
  * @returns the fail-closed scheduling mode.
  */
  executionMode(exec) {
    try {
      const tool = this.resolveExecution(exec);
      if (!tool?.isConcurrencySafe) return { kind: "exclusive" };
      return tool.isConcurrencySafe(exec.arguments) === true ? { kind: "parallel" } : { kind: "exclusive" };
    } catch {
      return { kind: "exclusive" };
    }
  }
  createExecution(exec) {
    const deferredContexts = [];
    const token = createExecutionToken();
    const callId = exec.callId;
    const rootCallId = exec.rootCallId ?? callId;
    const name2 = exec.name;
    const agent = exec.agent;
    const parent = exec.parent;
    const signal = exec.signal;
    let visible;
    let refusal;
    try {
      const call = {
        name: name2,
        callId,
        ...agent !== void 0 ? { agent } : {}
      };
      visible = this.lookup(call, () => this.source.get(name2, agent, exec.toolStep));
      const rejection = this.lookup(call, () => this.source.reject?.(exec));
      if (rejection !== void 0) refusal = { error: rejection };
    } catch (error) {
      refusal = { error };
    }
    if (refusal !== void 0) visible = void 0;
    let capturedFinalizer = visible?.finalizeContent?.bind(visible);
    const capturedProjector = visible?.projectContent?.bind(visible);
    let args;
    try {
      const detached = snapshotJsonValue(exec.arguments);
      if (detached === void 0) throw new TypeError("tool execution arguments must be losslessly JSON-serializable");
      args = { value: deepFreeze(detached) };
    } catch (error) {
      args = { error };
    }
    let host;
    if (visible !== void 0 && "value" in args) try {
      host = this.resolveCallHost({
        callId,
        rootCallId,
        name: name2,
        signal,
        arguments: args.value,
        ...agent !== void 0 ? { agent } : {},
        ...exec.toolStep !== void 0 ? { toolStep: exec.toolStep } : {},
        ...parent !== void 0 ? { parent } : {}
      }, visible);
    } catch (error) {
      refusal = { error };
      visible = void 0;
      capturedFinalizer = void 0;
    }
    const concludingExecutions = this.concludingExecutions;
    const base = {
      token,
      callId,
      rootCallId,
      name: name2,
      signal,
      ...agent !== void 0 ? { agent } : {},
      ...exec.toolStep !== void 0 ? { toolStep: exec.toolStep } : {},
      ...visible !== void 0 ? { definition: visible } : {},
      ...parent !== void 0 ? { parent } : {},
      ...exec.schema !== void 0 ? { schema: exec.schema } : {},
      ...host !== void 0 ? { host } : {},
      deferContext(context) {
        deferredContexts.push(context);
      },
      concludeTurn() {
        concludingExecutions.add(this);
      }
    };
    if ("error" in args) {
      const execution2 = {
        ...base,
        arguments: void 0
      };
      this.contentFinalizers.set(execution2, capturedFinalizer);
      return {
        kind: "final-result",
        exec: execution2,
        result: toolErrorResult(args.error)
      };
    }
    const execution = {
      ...base,
      arguments: args.value
    };
    this.deferredContexts.set(execution, deferredContexts);
    this.contentFinalizers.set(execution, capturedFinalizer);
    this.cancellationStates.set(execution, {
      callerSignal: signal,
      bodyInvoked: false
    });
    if (refusal !== void 0) return {
      kind: "final-result",
      exec: execution,
      result: signal.aborted ? toolAbortedBeforeDispatchResult() : toolErrorResult(refusal.error)
    };
    this.contentProjectors.set(execution, capturedProjector);
    return {
      kind: "ready",
      exec: execution
    };
  }
  /**
  * The target one call runs on: none for an `'explicit'` or `'independent'`
  * tool; otherwise a program call inherits the target its enclosing execution
  * was prepared with, and a root call asks its definition. The definition must
  * support it.
  * @param exec - the call with its snapshotted arguments.
  * @param definition - the definition the call resolved.
  * @returns the target, or undefined for the local host.
  * @throws HostUnsupportedError when the definition does not support the host.
  */
  resolveCallHost(exec, definition) {
    if (definition.host === "explicit" || definition.host === "independent") return void 0;
    const host = exec.parent === void 0 ? definition.resolveHost?.(exec.arguments, exec) : exec.parent.host;
    if (host !== void 0 && definition.host !== "bound") throw new HostUnsupportedError(definition.name, host.id);
    return host;
  }
  /**
  * Snapshot input, assign its correlation token, settle a call the source
  * refuses, and run ordered pre-execute policy and guards for the others.
  * A refused call reaches no policy, approval, guard, or execution wrapper.
  * Cancellation skips a body that has not started and takes precedence over
  * a refusal.
  * @param input - the caller-supplied execution input.
  * @returns the prepared execution plus the next scheduler stage.
  */
  async prepare(input) {
    const created = this.createExecution(input);
    if (created.kind !== "ready") return created;
    const exec = created.exec;
    if (this.callerCancelled(exec)) return {
      kind: "final-result",
      exec,
      result: toolAbortedBeforeDispatchResult()
    };
    try {
      const carrier = scopeTarget(this.tools, exec.agent);
      const gate = await this.ctx.waterfall(carrier, "tools/pre-execute", exec, () => Promise.resolve({ kind: "allow" }));
      const askResolution = gate.kind === "ask" ? await this.serviceAsk(exec, gate) : {
        decision: gate,
        approvalCancelled: false
      };
      const { decision } = askResolution;
      if (this.callerCancelled(exec) && askResolution.approvalCancelled) return {
        kind: "post-result",
        exec,
        result: toolAbortedBeforeDispatchResult()
      };
      if (decision.kind === "cancel") return {
        kind: "post-result",
        exec,
        result: toolAbortedBeforeDispatchResult()
      };
      const denial = decision.kind === "allow" ? this.tools.checkGuards(exec) : decision;
      if (denial !== void 0) {
        const { reason: denialReason, info: denialInfo } = denial;
        return {
          kind: "post-result",
          exec,
          result: this.materializeFinalResult({
            content: [{
              type: "text",
              text: `Error: ${denialReason}`
            }],
            isError: true,
            error: {
              message: denialReason,
              ...denialInfo === void 0 ? {} : { info: denialInfo }
            }
          })
        };
      }
      if (this.callerCancelled(exec)) return {
        kind: "post-result",
        exec,
        result: toolAbortedBeforeDispatchResult()
      };
      return {
        kind: "dispatch",
        exec
      };
    } catch (error) {
      return {
        kind: "final-result",
        exec,
        result: toolErrorResult(error)
      };
    }
  }
  /** Whether the original caller signal is currently aborted. */
  callerCancelled(exec) {
    const state = this.cancellationStates.get(exec);
    if (state === void 0) throw new Error("tool registry scheduler invariant violated: missing cancellation state");
    return state.callerSignal.aborted;
  }
  /** Canonical cancellation outcome selected by whether the tool body started. */
  cancellationResult(exec, prior) {
    const state = this.cancellationStates.get(exec);
    if (state === void 0) throw new Error("tool registry scheduler invariant violated: missing cancellation state");
    return state.bodyInvoked ? toolAbortedResult(prior) : toolAbortedBeforeDispatchResult(prior);
  }
  /**
  * Dispatch the registered body with the original caller signal fused back
  * into any around-wrapper replacement. Cancellation never abandons the body:
  * a started promise reaches quiescence before its outcome becomes `ABORTED`.
  * After cancellation, a thrown signal reason or an `Error` named
  * `AbortError` without `HarnessError` identity keeps its message, or the
  * canonical abort message for a messageless reason object, and gains the
  * `ABORTED` identity, whichever operation inside the body aborted; a
  * thrown `HarnessError` and any other failure stay unchanged.
  */
  async dispatchToolBody(exec) {
    const state = this.cancellationStates.get(exec);
    if (state === void 0) throw new Error("tool registry scheduler invariant violated: missing cancellation state");
    const wrapperSignal = exec.signal;
    const fused = fuseToolSignals(state.callerSignal, wrapperSignal);
    const signal = fused.signal;
    if (isAborted(signal)) {
      fused.dispose();
      return toolAbortedBeforeDispatchResult();
    }
    exec.signal = signal;
    try {
      const tool = this.capturedDefinition(exec);
      state.bodyInvoked = true;
      const returned = await tool.execute(exec.arguments, exec);
      const result2 = this.createSuccessResult(exec, tool, returned);
      return isAborted(signal) ? toolAbortedResult(result2) : result2;
    } catch (error) {
      return isAborted(signal) && isUnclassifiedCancellation(error, signal) ? cancellationErrorResult(error, true) : toolErrorResult(error);
    } finally {
      fused.dispose();
      exec.signal = wrapperSignal;
    }
  }
  /**
  * Run around-dispatch and the tool body. Tool and unknown-tool failures still
  * receive post-execute; pipeline failures are already final. Started bodies
  * drain on cancellation before a successful outcome becomes `ABORTED`. After
  * caller cancellation, a wrapper that throws the caller signal's reason or an
  * `Error` named `AbortError` without `HarnessError` identity keeps its message,
  * or the canonical abort message for a messageless reason object, and gains
  * `ABORTED`, or `ABORTED_BEFORE_DISPATCH` when the body never started; a
  * wrapper's `HarnessError` and other failures stay unchanged.
  * @param exec - the execution returned by this pipeline's prepare stage.
  * @returns whether the result still needs post-execute.
  */
  async dispatch(exec) {
    try {
      const mutableExec = exec;
      const carrier = scopeTarget(this.tools, exec.agent);
      const result2 = await this.ctx.waterfall(carrier, "tools/execute", mutableExec, () => this.dispatchToolBody(mutableExec));
      const normalized = this.normalizeDispatchResult(exec, result2);
      const deferredContexts = this.deferredContexts.get(exec);
      if (deferredContexts === void 0) throw new Error("tool registry scheduler invariant violated: unprepared execution");
      const resultWithDeferredContexts = deferredContexts.length === 0 ? normalized : this.markCanonical(exec, {
        ...normalized,
        additionalContexts: [...deferredContexts, ...normalized.additionalContexts ?? []]
      });
      return {
        kind: "post-result",
        result: this.callerCancelled(exec) && !resultWithDeferredContexts.isError ? this.cancellationResult(exec, resultWithDeferredContexts) : resultWithDeferredContexts
      };
    } catch (error) {
      return {
        kind: "final-result",
        result: this.wrapperFailureResult(exec, error)
      };
    }
  }
  /** Classify a failure thrown around dispatch; see {@link dispatch}. */
  wrapperFailureResult(exec, error) {
    const state = this.cancellationStates.get(exec);
    if (state === void 0) throw new Error("tool registry scheduler invariant violated: missing cancellation state");
    if (!isAborted(state.callerSignal) || !isUnclassifiedCancellation(error, state.callerSignal)) return toolErrorResult(error);
    return cancellationErrorResult(error, state.bodyInvoked);
  }
  /**
  * Run post-execute when required, apply definition-owned content finalization,
  * and publish the lossless, frozen result. Policy and finalization failures
  * become error results. Cancellation replaces a successful outcome before
  * final materialization; tool-owned errors remain intact.
  * @param exec - the execution returned by this pipeline's prepare stage.
  * @param outcome - the preparation or dispatch result awaiting completion.
  * @returns the same materialized result delivered to final observers.
  */
  async complete(exec, outcome) {
    switch (outcome.kind) {
      case "final-result":
        return this.finish(exec, outcome.result);
      case "post-result":
        break;
      /* v8 ignore next -- closed-union exhaustiveness guard */
      default:
        return assertNever(outcome, "scheduled tool outcome");
    }
    const { result: result2 } = outcome;
    try {
      const project = this.contentProjectors.get(exec);
      this.contentProjectors.delete(exec);
      const content = project?.(exec, result2);
      const projected = content === void 0 ? result2 : this.markCanonical(exec, this.materializeFinalResult({
        ...result2,
        content
      }));
      const postResult = await this.postExecute(exec, projected);
      return this.finish(exec, this.callerCancelled(exec) && !postResult.isError ? this.cancellationResult(exec, postResult) : postResult);
    } catch (error) {
      return this.finish(exec, toolErrorResult(error));
    }
  }
  /**
  * Materialize the candidate, apply definition-owned content finalization,
  * then materialize and notify the authoritative result.
  * @param exec - the prepared execution.
  * @param result - final result.
  * @returns the materialized final result.
  * @internal
  */
  finish(exec, result2) {
    let materializedResult;
    try {
      materializedResult = this.materializeFinalResult(result2);
    } catch (error) {
      materializedResult = this.materializeFinalResult(toolErrorResult(error));
    }
    let finalResult;
    try {
      finalResult = this.materializeFinalResult(this.applyFinalContent(exec, materializedResult));
    } catch (error) {
      finalResult = this.materializeFinalResult(toolErrorResult(error));
    }
    this.notifyResult(exec, finalResult);
    return finalResult;
  }
  /** Apply the snapshotted tool-owned content transform without exposing other result fields. */
  applyFinalContent(exec, result2) {
    const finalizeContent = this.contentFinalizers.get(exec);
    if (finalizeContent === void 0) return result2;
    const content = finalizeContent(exec, result2);
    return content === void 0 ? result2 : {
      ...result2,
      content
    };
  }
  /** Notify observers without exposing a mutation or error channel into the outcome. */
  notifyResult(exec, result2) {
    Object.freeze(exec);
    const { name: toolName, callId } = exec;
    const reportFailure = (error) => {
      this.ctx.logger.warn(`tool "${toolName}" (${callId}): tools/result observer failed: ${errorMessage(error)}`);
    };
    const callbacks = this.ctx.events.dispatch("emit", [
      scopeTarget(this.tools, exec.agent),
      "tools/result",
      exec,
      result2
    ]);
    for (const callback of callbacks) try {
      const returned = callback(exec, result2);
      Promise.resolve(returned).catch(reportFailure);
    } catch (error) {
      reportFailure(error);
    }
  }
  /**
  * Resolve an `ask` decision to allow/deny through the approval seam. The
  * seam is consumed opportunistically with `ctx.get('approval')` — a
  * deployment that composes no ApprovalService keeps the historical degrade
  * to deny, and an unmount mid-session degrades the same way on the next ask.
  * An agent-less execution also degrades: without an agent there is no
  * session to audit to and no UI to route to. Otherwise the outcome maps
  * one-to-one — `allowed-once` proceeds; the three non-grants deny with
  * distinct reasons so the model can tell a human "no" from an absent
  * approval channel. Every denial carries `ApprovalError` with
  * `APPROVAL_REJECTED`, `APPROVAL_CANCELLED`, or `APPROVAL_UNAVAILABLE`.
  */
  async serviceAsk(exec, ask) {
    const approval = this.ctx.get("approval");
    if (approval === void 0) return {
      decision: approvalDenial(ask.reason ?? `tool "${exec.name}" requires approval (not yet supported)`, APPROVAL_UNAVAILABLE),
      approvalCancelled: false
    };
    if (exec.agent === void 0) return {
      decision: approvalDenial(`tool "${exec.name}" requires approval, but the call has no agent to route it through`, APPROVAL_UNAVAILABLE),
      approvalCancelled: false
    };
    const outcome = await approval.request({
      agent: exec.agent,
      toolName: exec.name,
      callId: exec.callId,
      ...ask.reason !== void 0 ? { reason: ask.reason } : {},
      ...ask.displayReason !== void 0 ? { displayReason: ask.displayReason } : {},
      signal: exec.signal
    });
    switch (outcome) {
      case "allowed-once":
        return {
          decision: { kind: "allow" },
          approvalCancelled: false
        };
      case "rejected":
        return {
          decision: approvalDenial(`the user rejected tool "${exec.name}"`, APPROVAL_REJECTED),
          approvalCancelled: false
        };
      case "cancelled":
        return {
          decision: approvalDenial(`approval for tool "${exec.name}" was cancelled`, APPROVAL_CANCELLED),
          approvalCancelled: true
        };
      case "unavailable":
        return {
          decision: approvalDenial(`tool "${exec.name}" requires approval, but no approval channel is available`, APPROVAL_UNAVAILABLE),
          approvalCancelled: false
        };
      default:
        return assertNever(outcome, "ApprovalOutcome");
    }
  }
  /**
  * Run the `tools/post-execute` waterfall over a dispatched `result` and apply
  * its {@link PostToolDecision}: `accept` keeps the call successful (replacing
  * `content` when given), `block` turns it into an `isError` whose content is
  * the corrective `feedback`. Either decision may attach `additionalContexts`,
  * which are ferried on the returned result for the loop's active-batch FIFO.
  * Context deferred by the tool body survives an accepted result but is
  * discarded when the outer call is blocked; a block exposes only context the
  * blocking decision explicitly supplied.
  * Runs inside `execute`'s outer try/catch (a throwing listener → isError).
  */
  async postExecute(exec, result2) {
    const decision = await this.ctx.waterfall(scopeTarget(this.tools, exec.agent), "tools/post-execute", exec, result2, () => Promise.resolve({ kind: "accept" }));
    const decisionContexts = decision.additionalContexts ?? [];
    if (decision.kind === "block") {
      const message = failureMessageFromContent(decision.feedback);
      return this.markCanonical(exec, {
        content: decision.feedback,
        isError: true,
        error: {
          message,
          ...decision.info === void 0 ? {} : { info: decision.info }
        },
        ...decisionContexts.length > 0 ? { additionalContexts: decisionContexts } : {}
      });
    }
    if (Object.hasOwn(decision, "content") && Object.hasOwn(decision, "value")) throw new TypeError("tools/post-execute accept decision cannot replace both value and content");
    const additionalContexts = [...result2.additionalContexts ?? [], ...decisionContexts];
    if (Object.hasOwn(decision, "value")) {
      if (result2.isError) throw new TypeError("tools/post-execute cannot replace the value of a failed result");
      const replaced = this.createSuccessResult(exec, this.dispatchedDefinition(exec), decision.value);
      return this.markCanonical(exec, {
        ...replaced,
        ...additionalContexts.length > 0 ? { additionalContexts } : {}
      });
    }
    return this.markCanonical(exec, {
      ...result2,
      ...decision.content !== void 0 ? { content: decision.content } : {},
      ...additionalContexts.length > 0 ? { additionalContexts } : {}
    });
  }
  /** Registry-normalized results and the exact dispatch that validated each value. */
  canonicalResults = /* @__PURE__ */ new WeakMap();
  /** Mark one registry-normalized result as canonical only for its owning dispatch. */
  markCanonical(exec, result2) {
    this.canonicalResults.set(result2, exec.token);
    return result2;
  }
  /** Snapshot, validate, render, and optionally project one successful body value. */
  createSuccessResult(exec, tool, candidate) {
    const detached = snapshotToolValue(tool.name, candidate);
    const violations = validateJsonSchemaValue(tool.output.schema, detached, "value");
    if (violations.length > 0) throw new ToolOutputError(tool.name, violations);
    const value = deepFreeze(detached);
    let rendered;
    try {
      rendered = tool.output.render(exec.arguments, value);
    } catch (error) {
      throw projectionError(tool.name, "render", error);
    }
    const content = snapshotProjection(tool.name, "render", rendered);
    let meta;
    if (tool.output.presentationMeta !== void 0) {
      let projected;
      try {
        projected = tool.output.presentationMeta(exec.arguments, value);
      } catch (error) {
        throw projectionError(tool.name, "presentationMeta", error);
      }
      meta = snapshotProjection(tool.name, "presentationMeta", projected);
    }
    const concludesTurn = this.concludingExecutions.has(exec);
    return this.markCanonical(exec, this.materializeFinalResult({
      isError: false,
      value,
      content,
      ...meta !== void 0 ? { meta } : {},
      ...concludesTurn ? { concludesTurn: true } : {}
    }));
  }
  /** Normalize an around-dispatch wrapper's authored result through the owning output contract. */
  normalizeDispatchResult(exec, result2) {
    if (this.canonicalResults.get(result2) === exec.token) return result2;
    if (result2.isError) return this.markCanonical(exec, {
      isError: true,
      error: result2.error,
      content: result2.content,
      ...result2.meta !== void 0 ? { meta: result2.meta } : {},
      ...result2.additionalContexts !== void 0 ? { additionalContexts: result2.additionalContexts } : {}
    });
    const normalized = this.createSuccessResult(exec, this.dispatchedDefinition(exec), result2.value);
    return this.markCanonical(exec, {
      ...normalized,
      ...result2.additionalContexts !== void 0 ? { additionalContexts: result2.additionalContexts } : {}
    });
  }
  /** Materialize the authoritative commit outcome once, immediately before `tools/result`. */
  materializeFinalResult(result2) {
    const presentation = {
      content: result2.content,
      ...result2.meta !== void 0 ? { meta: result2.meta } : {},
      ...result2.additionalContexts !== void 0 ? { additionalContexts: result2.additionalContexts } : {}
    };
    if (result2.isError) return materializePresentation({
      isError: true,
      error: result2.error,
      ...presentation
    });
    return deepFreeze({
      ...materializePresentation({
        isError: false,
        ...presentation,
        ...result2.concludesTurn === true ? { concludesTurn: true } : {}
      }),
      value: result2.value
    });
  }
};
function projectionError(toolName, projector, error) {
  return new ToolOutputError(toolName, [`output.${projector} failed: ${errorMessage(error)}`]);
}
function snapshotProjection(toolName, projector, candidate) {
  try {
    const detached = snapshotJsonValue(candidate);
    if (detached === void 0) throw new ToolOutputError(toolName, [`output.${projector} returned non-lossless JSON`]);
    return detached;
  } catch (error) {
    if (error instanceof ToolOutputError) throw error;
    throw projectionError(toolName, projector, error);
  }
}
function snapshotToolValue(toolName, candidate) {
  try {
    const detached = snapshotJsonValue(candidate);
    if (detached === void 0) throw new ToolOutputError(toolName, ["value is not lossless JSON"]);
    return detached;
  } catch (error) {
    if (error instanceof ToolOutputError) throw error;
    throw new ToolOutputError(toolName, [`value snapshot failed: ${errorMessage(error)}`]);
  }
}
function failureMessageFromContent(content) {
  const text = content.map((block) => block.type === "text" ? block.text : `[${block.type} content]`).join("\n");
  return text.length > 0 ? text : "tool result blocked by post-execute policy";
}
function materializePresentation(candidate) {
  const detached = snapshotJsonValue(candidate);
  if (detached === void 0) throw new TypeError("tool result must be losslessly JSON-serializable");
  return deepFreeze(detached);
}
function errorInfo(error) {
  try {
    return error instanceof HarnessError ? {
      name: error.name,
      code: error.code
    } : void 0;
  } catch {
    return;
  }
}
function approvalDenial(reason, code) {
  return {
    kind: "deny",
    reason,
    info: {
      name: APPROVAL_ERROR_NAME,
      code
    }
  };
}
function isUnclassifiedCancellation(error, signal) {
  if (errorInfo(error) !== void 0) return false;
  try {
    return error === signal.reason || error instanceof Error && error.name === "AbortError";
  } catch {
    return false;
  }
}
function cancellationErrorResult(error, bodyInvoked) {
  if (isMessagelessObject(error)) return bodyInvoked ? toolAbortedResult() : toolAbortedBeforeDispatchResult();
  return toolErrorResult(error, {
    name: "AbortError",
    code: bodyInvoked ? TOOL_ABORTED : TOOL_ABORTED_BEFORE_DISPATCH
  });
}
function isMessagelessObject(error) {
  try {
    return typeof error === "object" && error !== null && !(error instanceof Error) && !("message" in error && typeof error.message === "string");
  } catch {
    return false;
  }
}
function createExecutionToken() {
  return Symbol("dsh.tool.execution");
}
function toolErrorResult(error, info = errorInfo(error)) {
  const message = errorMessage(error);
  return {
    content: [{
      type: "text",
      text: `Error: ${message}`
    }],
    isError: true,
    error: {
      message,
      ...info ? { info } : {}
    }
  };
}
function isAborted(signal) {
  return signal.aborted;
}
function fuseToolSignals(caller, wrapper) {
  if (caller === wrapper) return {
    signal: caller,
    dispose() {
    }
  };
  const controller = new AbortController();
  let listening = false;
  const dispose = () => {
    if (!listening) return;
    listening = false;
    caller.removeEventListener("abort", abortFromCaller);
    wrapper.removeEventListener("abort", abortFromWrapper);
  };
  const abortFrom = (source) => {
    const reason = source.reason;
    controller.abort(reason);
    dispose();
  };
  const abortFromCaller = () => {
    abortFrom(caller);
  };
  const abortFromWrapper = () => {
    abortFrom(wrapper);
  };
  if (wrapper.aborted) abortFromWrapper();
  else if (caller.aborted) abortFromCaller();
  else {
    listening = true;
    caller.addEventListener("abort", abortFromCaller, { once: true });
    wrapper.addEventListener("abort", abortFromWrapper, { once: true });
  }
  return {
    signal: controller.signal,
    dispose
  };
}
function toolAbortedResult(prior) {
  const additionalContexts = prior?.additionalContexts ?? [];
  return {
    content: [{
      type: "text",
      text: "Error: tool call aborted"
    }],
    isError: true,
    error: {
      message: "tool call aborted",
      info: {
        name: "AbortError",
        code: TOOL_ABORTED
      }
    },
    ...additionalContexts.length > 0 ? { additionalContexts } : {}
  };
}
function toolAbortedBeforeDispatchResult(prior) {
  const additionalContexts = prior?.additionalContexts ?? [];
  return {
    content: [{
      type: "text",
      text: "Error: tool call aborted before dispatch"
    }],
    isError: true,
    error: {
      message: "tool call aborted before dispatch",
      info: {
        name: "AbortError",
        code: TOOL_ABORTED_BEFORE_DISPATCH
      }
    },
    ...additionalContexts.length > 0 ? { additionalContexts } : {}
  };
}

// ../../node_modules/.pnpm/@deepseek-ai+dsh-tools@0.3.0-rc.4_b8a041d0a9a8edd41f3c232aa289eade/node_modules/@deepseek-ai/dsh-tools/lib/index.js
import { Service } from "@deepseek-ai/cordis";
var ANNOTATION_KEYS = [
  "description",
  "title",
  "default",
  "examples"
];
function authorError(message) {
  throw new JsonSchemaError([message]);
}
function copyAnnotations(source, target) {
  if (Object.hasOwn(source, "description")) target.description = source.description;
  if (Object.hasOwn(source, "title")) target.title = source.title;
  if (Object.hasOwn(source, "default")) target.default = source.default;
  if (Object.hasOwn(source, "examples")) target.examples = source.examples;
}
function assertAuthorKeys(source, path, allowed) {
  for (const key of Object.keys(source)) if (!allowed.includes(key)) authorError(`${path}.${key} is not supported by the value schema DSL`);
}
function assignCompiledNode(destination, node) {
  switch (destination.kind) {
    case "root":
      destination.holder.value = node;
      break;
    case "property":
      Object.defineProperty(destination.target, destination.key, {
        value: node,
        enumerable: true,
        configurable: true,
        writable: true
      });
      break;
    case "item":
      destination.target.items = node;
      break;
    case "one-of":
      destination.target[destination.index] = node;
      break;
  }
}
function assignCompiledPropertyMap(destination, compiled) {
  if (destination.kind === "root") destination.holder.value = compiled;
  else destination.target.properties = compiled.properties;
}
function runSchemaCompiler(initial) {
  const seen = /* @__PURE__ */ new Set();
  const tasks = [initial];
  for (let task = tasks.pop(); task !== void 0; task = tasks.pop()) {
    if (task.kind === "leave") {
      seen.delete(task.input);
      continue;
    }
    if (task.kind === "property-map-tail") {
      if (task.required.length > 0) {
        task.compiled.required = task.required;
        if (task.destination.kind === "object") task.destination.target.required = task.required;
      }
      continue;
    }
    if (task.kind === "property") {
      if (!isJsonSchemaRecord(task.property)) authorError(`${task.path} must be a value schema object`);
      if (Object.hasOwn(task.property, "required") && task.property.required !== true) authorError(`${task.path}.required must be true when present`);
      if (Object.hasOwn(task.property, "required") && task.property.required === true) task.required.push(task.key);
      tasks.push({
        kind: "value",
        input: task.property,
        path: task.path,
        allowRequired: true,
        destination: {
          kind: "property",
          target: task.properties,
          key: task.key
        }
      });
      continue;
    }
    if (task.kind === "property-map") {
      if (!isJsonSchemaRecord(task.input)) authorError(`${task.path} must be an object of value schemas`);
      if (seen.has(task.input)) authorError(`${task.path} is circular`);
      seen.add(task.input);
      const compiled = { properties: {} };
      const required = [];
      assignCompiledPropertyMap(task.destination, compiled);
      tasks.push({
        kind: "leave",
        input: task.input
      });
      tasks.push({
        kind: "property-map-tail",
        compiled,
        required,
        destination: task.destination
      });
      const entries = Object.entries(task.input);
      for (let index = entries.length - 1; index >= 0; index--) {
        const entry = entries[index];
        if (entry === void 0) continue;
        tasks.push({
          kind: "property",
          property: entry[1],
          path: `${task.path}.${entry[0]}`,
          key: entry[0],
          properties: compiled.properties,
          required
        });
      }
      continue;
    }
    const { input, path } = task;
    if (!isJsonSchemaRecord(input)) authorError(`${path} must be a value schema object`);
    if (seen.has(input)) authorError(`${path} is circular`);
    seen.add(input);
    const authorKeys = [...ANNOTATION_KEYS, ...task.allowRequired ? ["required"] : []];
    const node = {};
    assignCompiledNode(task.destination, node);
    tasks.push({
      kind: "leave",
      input
    });
    if (Object.hasOwn(input, "oneOf")) {
      assertAuthorKeys(input, path, [
        ...authorKeys,
        "oneOf",
        "type"
      ]);
      if (Object.hasOwn(input, "type")) authorError(`${path} cannot declare both type and oneOf`);
      if (!isPlainJsonArray(input.oneOf)) authorError(`${path}.oneOf must be an array of at least two value schemas`);
      const branches = [];
      node.oneOf = branches;
      copyAnnotations(input, node);
      for (let index = input.oneOf.length - 1; index >= 0; index--) tasks.push({
        kind: "value",
        input: input.oneOf[index],
        path: `${path}.oneOf[${index}]`,
        allowRequired: false,
        destination: {
          kind: "one-of",
          target: branches,
          index
        }
      });
      continue;
    }
    const inputType = Object.hasOwn(input, "type") ? input.type : void 0;
    switch (inputType) {
      case "json":
        assertAuthorKeys(input, path, [...authorKeys, "type"]);
        copyAnnotations(input, node);
        break;
      case "object":
        assertAuthorKeys(input, path, [
          ...authorKeys,
          "type",
          "properties",
          "additionalProperties"
        ]);
        if (!Object.hasOwn(input, "additionalProperties") || typeof input.additionalProperties !== "boolean") authorError(`${path}.additionalProperties must be explicitly true or false`);
        node.type = "object";
        copyAnnotations(input, node);
        node.additionalProperties = input.additionalProperties;
        if (Object.hasOwn(input, "properties")) tasks.push({
          kind: "property-map",
          input: input.properties,
          path: `${path}.properties`,
          destination: {
            kind: "object",
            target: node
          }
        });
        break;
      case "array":
        assertAuthorKeys(input, path, [
          ...authorKeys,
          "type",
          "items"
        ]);
        node.type = "array";
        copyAnnotations(input, node);
        if (Object.hasOwn(input, "items")) tasks.push({
          kind: "value",
          input: input.items,
          path: `${path}.items`,
          allowRequired: false,
          destination: {
            kind: "item",
            target: node
          }
        });
        break;
      case "string":
      case "number":
      case "integer":
      case "boolean":
      case "null":
        assertAuthorKeys(input, path, [
          ...authorKeys,
          "type",
          "enum",
          "const"
        ]);
        node.type = inputType;
        copyAnnotations(input, node);
        if (Object.hasOwn(input, "enum")) {
          if (!isPlainJsonArray(input.enum)) authorError(`${path}.enum must be a non-empty array of scalar values`);
          node.enum = Array.from(input.enum, (entry) => entry);
        }
        if (Object.hasOwn(input, "const")) node.const = input.const;
        break;
      default:
        authorError(`${path}.type must be string/number/integer/boolean/null/array/object/json, or use oneOf`);
    }
  }
}
function compilePropertyMap(input, path) {
  const holder = {};
  runSchemaCompiler({
    kind: "property-map",
    input,
    path,
    destination: {
      kind: "root",
      holder
    }
  });
  return holder.value ?? authorError(`${path} did not compile`);
}
function compileValueSchema(input, path) {
  const holder = {};
  runSchemaCompiler({
    kind: "value",
    input,
    path,
    allowRequired: false,
    destination: {
      kind: "root",
      holder
    }
  });
  return holder.value ?? authorError(`${path} did not compile`);
}
function valueSchemaSpecToJsonSchema(spec) {
  const schema = compileValueSchema(spec, "schema");
  assertSupportedJsonSchema(schema);
  return schema;
}
function parameterSchemaSpecToJsonSchema(spec) {
  const compiled = compilePropertyMap(spec, "parameters");
  const schema = {
    type: "object",
    properties: compiled.properties,
    ...compiled.required === void 0 ? {} : { required: compiled.required }
  };
  assertSupportedJsonSchema(schema);
  return schema;
}
var ToolArgsError = class extends HarnessError {
  /** Individual violations in schema-walk order. */
  violations;
  constructor(violations) {
    super(`invalid arguments: ${violations.join("; ")}`, "INVALID_ARGS");
    this.name = "ToolArgsError";
    this.violations = violations;
  }
};
function defineTool(options) {
  const userExecute = options.execute;
  const userFinalizeContent = options.finalizeContent;
  const userProjectContent = options.projectContent;
  const userRender = options.output.render;
  const userPresentationMeta = options.output.presentationMeta;
  const userPresentCall = options.presentCall;
  const userPresentResult = options.presentResult;
  const userIsConcurrencySafe = options.isConcurrencySafe;
  if (options.timeoutMs !== void 0 && (!Number.isFinite(options.timeoutMs) || options.timeoutMs <= 0)) throw new Error(`defineTool(${options.name}): timeoutMs must be a positive finite number`);
  const parameters = parameterSchemaSpecToJsonSchema(options.parameters);
  const outputSchema = valueSchemaSpecToJsonSchema(options.output.schema);
  const validate = (args) => validateJsonSchemaValue(parameters, args, "");
  const tool = {
    name: options.name,
    description: options.description,
    parameters,
    output: {
      schema: outputSchema,
      render(args, value) {
        return userRender(args, value);
      },
      ...userPresentationMeta !== void 0 ? { presentationMeta(args, value) {
        return userPresentationMeta(args, value);
      } } : {}
    },
    ...options.deferLoading === true ? { deferLoading: options.deferLoading } : {},
    ...options.timeoutMs !== void 0 ? { timeoutMs: options.timeoutMs } : {},
    ...options.guidance !== void 0 ? { guidance: options.guidance } : {},
    ...options.host !== void 0 ? { host: options.host } : {},
    async execute(args, exec) {
      const violations = validate(args);
      if (violations.length > 0) throw new ToolArgsError(violations);
      return userExecute(args, exec);
    }
  };
  if (userProjectContent) tool.projectContent = (exec, result2) => userProjectContent(exec, result2);
  if (userFinalizeContent) tool.finalizeContent = (exec, result2) => userFinalizeContent(exec, result2);
  if (userPresentCall) tool.presentCall = (args) => {
    if (validate(args).length > 0) return void 0;
    return userPresentCall(args);
  };
  if (userPresentResult) tool.presentResult = (args, result2) => {
    if (validate(args).length > 0) return void 0;
    return userPresentResult(args, result2);
  };
  if (userIsConcurrencySafe) tool.isConcurrencySafe = (args) => {
    if (validate(args).length > 0) return false;
    return userIsConcurrencySafe(args);
  };
  return tool;
}
function projectToolSchema(definition, detachParameters) {
  const { name: name2, description, parameters, deferLoading } = definition;
  const detached = detachParameters ? snapshotJsonValue(parameters) : parameters;
  if (detached === void 0) throw new Error(`tool "${name2}" parameters must be lossless JSON before schema projection`);
  return {
    name: name2,
    description,
    parameters: detached,
    ...deferLoading === true ? { deferLoading } : {}
  };
}
var ToolLayer = class {
  tools;
  includes = new AnonymousEntries();
  restrictions = new AnonymousEntries();
  constructor(scope) {
    this.tools = new NamedEntries((name2) => /* @__PURE__ */ new Error(scope === void 0 ? `tool "${name2}" is already registered (for a per-agent variant, register through that agent's \`agent.ctx\` instead)` : `tool "${name2}" is already registered in this scope`));
  }
  /** Whether every contribution table in this layer is empty. */
  isEmpty() {
    return this.tools.isEmpty() && this.includes.isEmpty() && this.restrictions.isEmpty();
  }
  /** Whether every compiled restriction in this layer admits an inherited tool name. */
  admits(name2) {
    for (const filter of this.restrictions.values()) if (filter.allow !== void 0 && !filter.allow.has(name2) || filter.deny !== void 0 && filter.deny.has(name2)) return false;
    return true;
  }
  /** Registrations, then included entries, as the viewing scope resolves them. */
  candidates(scope) {
    return collectToolCandidates(this.tools.values(), this.includes.values(), scope);
  }
  /** The registration or included entry with one name, as the viewing scope resolves it. */
  candidate(name2, scope) {
    return findToolCandidate(this.tools.get(name2), this.includes.values(), name2, scope);
  }
  /** Every name this layer can offer: registrations plus each inclusion's unscoped entries. */
  names() {
    return [...this.tools.keys(), ...[...this.includes.values()].flatMap((source) => source.getAll().map((tool) => tool.name))];
  }
};
var GuardLayer = class {
  guards = new AnonymousEntries();
  isEmpty() {
    return this.guards.isEmpty();
  }
};
var ToolsService = class extends Service {
  static inject = ["systemPrompt"];
  static Config = Schema.object({
    mode: Schema.never().description("Removed. Mount a native or PTC root tool registry instead."),
    maxParallelSubCalls: Schema.never().description("Moved to the PTC tool registry configuration.")
  });
  /** Emit `tools/change` from this service's own context, which outlives a caller that unloads. */
  notifyChange = () => {
    this.ctx.emit("tools/change");
  };
  layers = new ScopedLayers((scope) => new ToolLayer(scope), this.notifyChange);
  /** Root selections by scope key; ended scopes release theirs, while an unloaded selection stays recorded. */
  roots = /* @__PURE__ */ new WeakMap();
  /** The `roots` key of the unscoped selection, which serves every scope without its own. */
  unscoped = {};
  /** Host registries by scope key, keyed like `roots`. */
  hosts = /* @__PURE__ */ new WeakMap();
  guards = new ScopedLayers(() => new GuardLayer(), () => {
  });
  viewing = false;
  /** Whether `ctx.tools` is calling into a root, which must not read `ctx.tools`. */
  callingRoot = false;
  /** Roots that already include the registrations, which serve every scope that selects them. */
  includedRoots = /* @__PURE__ */ new WeakSet();
  /** Registered tools with guidance by section name; their registrations render the shared section. */
  guidanceTools = /* @__PURE__ */ new Map();
  /** The registrations each scope sees, which every selected root includes. */
  registrations = {
    get: (name2, scope) => this.registered(name2, scope),
    getAll: (scope) => listToolCandidates(this.visible(scope))
  };
  constructor(ctx) {
    super(ctx, "tools");
    ctx.systemPrompt.tools(({ scope, toolStep }) => {
      const declared = toolStep !== void 0 && toolStep.agent === scope ? toolStep.declarations : this.getAll(scope);
      return {
        schemas: declared.map((definition) => projectToolSchema(definition, false)),
        knownNames: [.../* @__PURE__ */ new Set([...declared.map((definition) => definition.name), ...this.names(scope).known])]
      };
    });
  }
  /**
  * Register in the calling scope. The tool reaches the root the scope
  * selects and the roots its descendant scopes select: a native root offers
  * it as an entry, a PTC root binds it in programs. Nearer scopes shadow
  * farther ones; duplicates within one scope, a name an inclusion in the
  * scope already offers, and the reserved `run_code` name fail. A tool's
  * `guidance` registers its system prompt section in the same effect; the
  * section renders while the viewing scope's registrations resolve the tool.
  * @param tool - tool schema, execution, and optional finalization, presentation, or guidance.
  * @returns the exact disposer that unregisters the tool and its guidance.
  * @throws ToolCompositionError when the scope's inclusions already offer another definition with the name.
  */
  register(tool) {
    assertToolDefinition(tool);
    this.read(() => {
      const offered = findToolCandidate(void 0, this.ownLayer()?.includes.values() ?? [], tool.name, void 0);
      if (offered !== void 0) resolveToolCandidate(tool.name, mergeToolCandidate(offered, tool));
    });
    const guidance = tool.guidance;
    if (guidance === void 0) return this.layers.effect(this.ctx, (layer) => layer.tools.insert(tool.name, tool), { label: "tools.register()" });
    const section = guidance.section ?? `tool:${tool.name}`;
    return this.ctx.effect(function* () {
      yield this.layers.effect(this.ctx, (layer) => layer.tools.insert(tool.name, tool), { label: "tools.register()" });
      const tools = this.guidanceTools.get(section) ?? [];
      this.guidanceTools.set(section, tools);
      tools.push(tool);
      yield () => {
        tools.splice(tools.indexOf(tool), 1);
        if (tools.length === 0) this.guidanceTools.delete(section);
      };
      yield this.ctx.systemPrompt.section({
        name: section,
        order: this.ctx.systemPrompt.getSectionOrder(guidance.order),
        interpolate: false,
        ...guidance.retirement === void 0 ? {} : { retirement: guidance.retirement },
        text: (context) => this.guidanceText(tools, guidance, context)
      });
    }.bind(this), "tools.register()");
  }
  /**
  * Render a guidance section for the viewing scope.
  * @param tools - the tools that share the section.
  * @param guidance - guidance of the registration the system prompt renders.
  * @param context - the assembly context, whose scope views the tools.
  * @returns the section text, or empty text when the scope's registrations resolve none of the tools.
  * @throws ToolCompositionError when the deciding scope offers several definitions under one of the names.
  */
  guidanceText(tools, guidance, context) {
    const available = new Set(tools.filter((tool) => this.registered(tool.name, context.scope) === tool).map((tool) => tool.name));
    if (available.size === 0) return "";
    return typeof guidance.text === "string" ? guidance.text : guidance.text([...available].sort());
  }
  /**
  * Include another registry's entries in the calling scope; they reach roots
  * as registrations do. Each query reads the source for the viewing scope.
  * Descendant scopes inherit the entries, so their restrictions apply; the
  * including scope's own restrictions do not.
  * @param registry - source that keeps ownership of its definitions.
  * @returns the exact disposer that removes this inclusion.
  * @throws ToolCompositionError when the scope already offers another definition under one of the source's names,
  * when the source itself offers several definitions under one of them, or when the source includes this service.
  */
  include(registry) {
    this.read(() => {
      const layer = this.ownLayer();
      const sources = [...layer?.includes.values() ?? [], registry];
      for (const name2 of new Set(registry.getAll().map((definition) => definition.name))) resolveToolCandidate(name2, findToolCandidate(layer?.tools.get(name2), sources, name2, void 0));
    });
    return this.layers.effect(this.ctx, (layer) => layer.includes.append(registry), { label: "tools.include()" });
  }
  /**
  * The calling scope's existing layer; the global layer for an unscoped context.
  * Conflicts are checked against every name a contribution can offer, before it
  * publishes, so a conflicting plugin fails at load. Later changes inside an
  * included registry fail the queries that reach them.
  */
  ownLayer() {
    const scope = scopeOf(this.ctx);
    return scope === void 0 ? this.layers.global : this.layers.peek(scope);
  }
  /**
  * Run one read of contributions, rejecting a read that re-enters through an inclusion.
  * @param read - lookup over this service's layers and their inclusions.
  * @returns the lookup result.
  * @throws ToolCompositionError when an included registry reads this service again.
  */
  read(read) {
    if (this.viewing) throw inclusionCycle();
    this.viewing = true;
    try {
      return read();
    } finally {
      this.viewing = false;
    }
  }
  /**
  * Restrict inherited tools for the calling scope. Restrictions intersect;
  * the scope's own registrations and inclusions stay visible. `allow` names
  * must be ones an inherited registration or inclusion can offer; an
  * inclusion contributes its unscoped entries, so a tool a provider adds to
  * Agents later can be allowed in advance. `deny` accepts any name, so a
  * scope can deny a tool before anything offers it.
  * @param filter - inherited-tool mask: `allow` (keep only) and/or `deny` (remove).
  * @returns the exact disposer that lifts this restriction.
  * @throws Error when the context is unscoped, the filter is empty, a name is `run_code`, or an `allow` name is not inherited.
  */
  restrict(filter) {
    const scope = scopeOf(this.ctx);
    if (scope === void 0) throw new Error("tools.restrict() requires a scoped context (agent.ctx): a context-global restriction would mask every agent \u2014 deny the tool for the intended agent instead");
    const allow = filter.allow;
    const deny = filter.deny;
    if (allow === void 0 && deny === void 0) throw new Error("tools.restrict({}) is a no-op: pass `allow` and/or `deny` (an empty filter is almost always a materialized-empty-config bug)");
    const compiled = {
      ...allow !== void 0 ? { allow: new Set(allow) } : {},
      ...deny !== void 0 ? { deny: new Set(deny) } : {}
    };
    if ([...allow ?? [], ...deny ?? []].includes("run_code")) throw new Error(`tools.restrict() cannot name reserved PTC program entry "${RUN_CODE_NAME}"; restrict the tools programs call instead`);
    const known = this.names(scope).restrictable;
    const unknown = (allow ?? []).filter((name2) => !known.has(name2));
    if (unknown.length > 0) throw new Error(`tools.restrict() names unknown inherited tool${unknown.length > 1 ? "s" : ""} ${unknown.map((n) => `"${n}"`).join(", ")}; known inherited tools: ${[...known].sort().join(", ") || "(none)"}`);
    return this.layers.effect(this.ctx, (layer) => layer.restrictions.append(compiled), { label: "tools.restrict()" });
  }
  /**
  * Resolve the deciding candidates a scope sees. Restrictions across the scope
  * chain intersect over inherited tools; the viewing scope's own contributions
  * remain exempt. The nearest place offering a name decides it.
  * @param scope - the viewing scope, or undefined for the unscoped view.
  * @returns visible candidates by name.
  */
  visible(scope) {
    return this.read(() => {
      const layers = this.layers.chainLayers(scope);
      const own = this.layers.peek(scope);
      const inherited = this.layers.global.candidates(scope);
      for (const layer of layers) {
        if (layer === own) continue;
        for (const [name2, candidate] of layer.candidates(scope)) inherited.set(name2, candidate);
      }
      const visible = /* @__PURE__ */ new Map();
      for (const [name2, candidate] of inherited) if (layers.every((layer) => layer.admits(name2))) visible.set(name2, candidate);
      for (const [name2, candidate] of own?.candidates(scope) ?? []) visible.set(name2, candidate);
      return visible;
    });
  }
  /**
  * Collect the names a scope's contributions can offer before restrictions,
  * including every entry its inclusions offer to any Agent.
  * @param scope - the viewing scope, or undefined for the unscoped view.
  * @returns known and restrictable names.
  */
  names(scope) {
    return this.read(() => {
      const layers = this.layers.chainLayers(scope);
      const own = this.layers.peek(scope);
      const inheritedLayers = [this.layers.global, ...layers.filter((layer) => layer !== own)];
      const restrictable = new Set(inheritedLayers.flatMap((layer) => layer.names()));
      return {
        restrictable,
        known: /* @__PURE__ */ new Set([...restrictable, ...own?.names() ?? []])
      };
    });
  }
  /**
  * Resolve one registration as a scope sees it: nearer contributions shadow
  * farther ones, and a restricted inherited tool reads as absent.
  * @param name - the tool name as registered or included.
  * @param scope - the viewing scope (the agent); omitted selects the unscoped view.
  * @returns the registration the scope resolves, or undefined when none is visible.
  * @throws ToolCompositionError when the deciding scope offers several definitions.
  */
  registered(name2, scope) {
    return resolveToolCandidate(name2, this.read(() => {
      const layers = this.layers.chainLayers(scope);
      const own = this.layers.peek(scope);
      const owned = own?.candidate(name2, scope);
      if (owned !== void 0) return owned;
      if (!layers.every((layer) => layer.admits(name2))) return void 0;
      for (const layer of layers.toReversed()) {
        if (layer === own) continue;
        const inherited = layer.candidate(name2, scope);
        if (inherited !== void 0) return inherited;
      }
      return this.layers.global.candidate(name2, scope);
    }));
  }
  /**
  * Resolve one entry of the root a scope selects: a native root resolves the
  * scope's registrations, a PTC root only its program entry.
  * @param name - entry name.
  * @param scope - the viewing scope (the agent); omitted reads the root the unscoped context selects.
  * @returns the root's entry, or undefined when the root has none with that name.
  * @throws ToolRegistryUnavailableError when the scope's selected root is missing or unloaded.
  * @throws ToolCompositionError when the deciding scope offers several definitions, or when the root
  * or an included registry reads `ctx.tools`.
  */
  get(name2, scope) {
    return this.callRoot(() => this.selectRoot(scope).get(name2, scope));
  }
  /**
  * List the entries of the root a scope selects, which its model steps
  * declare: a native root lists the scope's registrations after shadowing and
  * restrictions, a PTC root only its program entry.
  * @param scope - the viewing scope (the agent); omitted reads the root the unscoped context selects.
  * @returns the root's entries.
  * @throws ToolRegistryUnavailableError when the scope's selected root is missing or unloaded.
  * @throws ToolCompositionError when a visible name has several definitions in its deciding scope, or
  * when the root or an included registry reads `ctx.tools`.
  */
  getAll(scope) {
    return this.callRoot(() => resolveToolList(this.selectRoot(scope).getAll(scope)));
  }
  /**
  * Run one call into a root registry. A root receives the registrations from
  * `setRoot()`, so a root that reads `ctx.tools` during the call would read
  * itself; that read fails instead of recursing. A read that arrives while the
  * registrations are being read comes from an included registry and fails as
  * an inclusion cycle.
  * @param call - lookup or inclusion on a root registry.
  * @returns the call's result.
  * @throws ToolCompositionError when the root or an included registry reads `ctx.tools` during the call.
  */
  callRoot(call) {
    if (this.viewing) throw inclusionCycle();
    if (this.callingRoot) throw new ToolCompositionError("a root tool registry must not include or read ctx.tools; ctx.tools.setRoot() gives the root the registrations each scope sees");
    this.callingRoot = true;
    try {
      return call();
    } finally {
      this.callingRoot = false;
    }
  }
  /**
  * Select the root registry for the calling scope; an unscoped call selects
  * the root for every scope without its own. Agents use the nearest selected root. The
  * root includes the registrations each viewing scope sees, and keeps them
  * after unloading so accepted batches settle their calls; selecting the
  * same registry again does not include them twice. A root must not include
  * or read `ctx.tools`: such a read fails with `ToolCompositionError` when
  * the root is selected or, for a root that reads it later, in the lookup or
  * batch that reaches it. Register tools through `ctx.tools`: a tool
  * registered directly in a root skips the scope's conflict check, so another
  * definition registered under its name through `ctx.tools` is accepted and
  * the next `ctx.tools.getAll()` throws. Selecting or unloading a root emits
  * `tools/change`; every observer runs, and an observer that throws fails the
  * selection, which restores the scope's earlier selection, or none, and
  * emits `tools/change` again.
  * @param registry - initialized root owned by the contributing plugin.
  * @returns the effect disposer. Unloading leaves the selection unavailable until it is replaced.
  * @throws Error when the calling scope already has a live root.
  * @throws ToolCompositionError when the root's own entries conflict with the registrations, or when the root reads `ctx.tools`.
  * @throws an `AggregateError` whose `errors` holds the observer failures when a `tools/change` observer fails the selection.
  */
  setRoot(registry) {
    const scope = scopeOf(this.ctx);
    const key = scope ?? this.unscoped;
    const existing = this.roots.get(key);
    if (existing?.registry !== void 0) throw new Error("Only one root tool registry may be installed in each scope");
    const record = { registry };
    const select = (selection) => {
      if (selection === void 0) this.roots.delete(key);
      else this.roots.set(key, selection);
    };
    return this.ctx.effect(function* () {
      const undo = this.callRoot(() => {
        const removeInclusion = this.includedRoots.has(registry) ? void 0 : registry.include(this.registrations);
        try {
          resolveToolList(registry.getAll(scope));
        } catch (error) {
          removeInclusion?.();
          throw error;
        }
        return removeInclusion;
      });
      select(record);
      let committed = false;
      yield () => {
        if (committed) record.registry = void 0;
        else {
          select(existing);
          undo?.();
        }
        this.notifyChange();
      };
      this.notifyChange();
      committed = true;
      this.includedRoots.add(registry);
    }.bind(this), "tools.setRoot()");
  }
  /**
  * Resolve the nearest root selected along the scope chain, ending with the unscoped selection.
  * @param scope - Agent or preset scope; omitted reads only the unscoped selection.
  * @returns the selected root; throws when it is missing or unloaded.
  */
  selectBaseRoot(scope) {
    const record = [...scopeChainOf(scope), this.unscoped].map((key) => this.roots.get(key)).find((found) => found !== void 0);
    if (record?.registry === void 0) throw new ToolRegistryUnavailableError();
    return record.registry;
  }
  /**
  * The registry that answers a scope's lookups: the nearest host
  * registry, which reads the scope's root, else the root itself.
  * @param scope - Agent or preset scope; omitted reads only the unscoped selections.
  * @throws ToolRegistryUnavailableError when the scope's root is missing or unloaded.
  */
  selectRoot(scope) {
    const root = this.selectBaseRoot(scope);
    return [...scopeChainOf(scope), this.unscoped].map((key) => this.hosts.get(key)).find((found) => found !== void 0) ?? root;
  }
  /**
  * Select the execution host registry for the calling scope and the scopes
  * below it without their own. `ctx.tools` includes the root each viewing
  * scope selects in it, resolved at every query, so it stays above any root
  * the scope selects, including one that loads later or reloads; lookups,
  * declarations, and calls then go through it. It offers the root's entries
  * on execution hosts, such as copies with `resolveHost` whose
  * `origin` names the root's definition, and must not read `ctx.tools`.
  * Selecting or removing it emits `tools/change`.
  * @param registry - the execution host registry; its `include()` receives, once, a view of the root each scope selects.
  * @returns the effect disposer that removes the registry and its inclusion.
  * @throws Error when the calling scope already has a host registry.
  * @throws ToolCompositionError when the registry reads `ctx.tools` or offers conflicting entries for the calling scope's root.
  */
  setHosts(registry) {
    const scope = scopeOf(this.ctx);
    const key = scope ?? this.unscoped;
    if (this.hosts.has(key)) throw new Error("Only one tool host registry may be set in each scope");
    return this.ctx.effect(function* () {
      const removeInclusion = this.callRoot(() => registry.include({
        get: (name2, viewer) => this.selectBaseRoot(viewer).get(name2, viewer),
        getAll: (viewer) => this.selectBaseRoot(viewer).getAll(viewer)
      }));
      this.hosts.set(key, registry);
      yield () => {
        this.hosts.delete(key);
        removeInclusion();
        this.notifyChange();
      };
      if ([...scopeChainOf(scope), this.unscoped].map((found) => this.roots.get(found)).find((found) => found !== void 0)?.registry !== void 0) this.callRoot(() => resolveToolList(registry.getAll(scope)));
      this.notifyChange();
    }.bind(this), "tools.setHosts()");
  }
  /**
  * Execute a complete batch of calls to the entries of the root the Agent
  * selects, or the unscoped context's root for a standalone call. Each call runs the entry the root
  * resolves for the Agent; with a model step, only the exact entry the step
  * declared, and any other call fails as `UNKNOWN_TOOL`. A call naming a
  * tool the Agent can reach only from the root's entries, such as a program
  * binding, fails as `UNKNOWN_TOOL` before `tools/pre-execute`, approval,
  * guards, and execution wrappers, and its message names the entries the
  * Agent can call directly. An accepted batch settles through the root it
  * started with even if that root unloads. With log, root call/result events are committed to
  * the Agent's Session; without log, they are omitted. One outcome is
  * returned per input call in input order, including skipped calls on abort,
  * and the batch never settles while started work is still running.
  * Internal failures reject with ToolBatchExecutionError after draining,
  * preserving committed outcomes and context; callers must stop dependent
  * work and repair missing log results.
  * @param input - original calls, cancellation, optional concurrency override, Agent, model step, and logging step.
  * @returns settled results, deferred context, and whether a success concludes the turn.
  * @throws ToolRegistryUnavailableError when the Agent's selected root is missing or unloaded.
  */
  async execute(input) {
    const root = this.selectRoot(input.agent);
    return executeToolBatch(input, new ToolExecutionPipeline(this.ctx, {
      get: (name2, scope, toolStep) => {
        const entry = this.callRoot(() => root.get(name2, scope));
        return entry !== void 0 && (toolStep?.declares(entry) ?? true) ? entry : void 0;
      },
      reject: (exec) => {
        if (this.callRoot(() => root.get(exec.name, exec.agent)) !== void 0) return void 0;
        if (this.registered(exec.name, exec.agent) === void 0) return void 0;
        const callable = exec.toolStep === void 0 ? this.callRoot(() => root.getAll(exec.agent)) : exec.toolStep.declarations.filter((entry) => this.callRoot(() => root.get(entry.name, exec.agent)) === entry);
        return new ToolNotFoundError(exec.name, [...new Set(callable.map((entry) => entry.name))]);
      }
    }));
  }
  /**
  * Register a monotonic denial in the calling scope.
  * @param guard - evaluated after extensible pre-execute policy by the shared pipeline.
  * @returns the effect disposer that removes this guard.
  */
  guard(guard) {
    return this.guards.effect(this.ctx, (layer) => layer.guards.append(guard), { label: "tools.guard()" });
  }
  /**
  * Check global and inherited guards after pre-execute policy and approval resolve.
  * @param exec - invocation whose guards are checked before dispatch.
  * @returns the first denial with its optional structured identity, or undefined when no guard denies.
  */
  checkGuards(exec) {
    for (const layer of [this.guards.global, ...this.guards.chainLayers(exec.agent)]) for (const guard of layer.guards.values()) {
      const denial = guard(exec);
      if (denial !== void 0) return typeof denial === "string" ? { reason: denial } : denial;
    }
  }
};
function inclusionCycle() {
  return new ToolCompositionError("tool registry inclusion cycle reaches ctx.tools");
}

// src/agent-capabilities.ts
import { lstat, readFile as readFile3 } from "node:fs/promises";
import { basename as basename3, resolve as resolve3 } from "node:path";
var OPERATIONS = ["status", "set_sound", "set_channel_enabled", "import_sound"];
function isChannel(value) {
  return SOUND_CHANNELS.includes(value);
}
function result(message, snapshot2) {
  return {
    ok: true,
    message,
    masterMute: snapshot2.config.masterMute,
    channels: SOUND_CHANNELS.map((id) => ({ id, ...snapshot2.config.channels[id] })),
    availableSounds: snapshot2.sounds.map(({ id, displayName, channels }) => ({ id, displayName, channels: [...channels] }))
  };
}
function registerSoundAgentCapabilities(ctx, controller) {
  ctx.systemPrompt.section({
    name: "tool:xy-deepseek-sounds",
    order: 146,
    text: "XY DeepSeek Sounds is installed. Use xy_pet_sounds when the user asks to inspect, enable, disable, select, or import task-complete/tool-success/tool-failure notification sounds. Import only a local audio file the user explicitly selected; sound settings also appear under Harness Settings > Desktop pet."
  });
  ctx.tools.register(defineTool({
    name: "xy_pet_sounds",
    description: "Inspect or safely configure XY DeepSeek Pet notification sounds.",
    parameters: {
      operation: { type: "string", required: true, enum: OPERATIONS, description: OPERATIONS.join(" | ") },
      channel: { type: "string", enum: SOUND_CHANNELS, description: "turnComplete | toolSuccess | toolFailure" },
      sound_id: { type: "string", description: "Exact available sound ID for set_sound." },
      enabled: { type: "boolean", description: "Whether the selected channel is enabled." },
      path: { type: "string", description: "Local WAV, MP3, or OGG path explicitly supplied or selected by the user." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          ok: { type: "boolean", required: true },
          message: { type: "string", required: true },
          masterMute: { type: "boolean", required: true },
          channels: { type: "array", required: true, items: { type: "json" } },
          availableSounds: { type: "array", required: true, items: { type: "json" } }
        }
      },
      render: (_args, value) => [{ type: "text", text: value.message }]
    },
    async execute(args, exec) {
      let message = "XY DeepSeek Sounds status.";
      if (args.operation === "set_sound") {
        if (!isChannel(args.channel) || !args.sound_id) throw new Error("channel and sound_id are required for set_sound");
        const snapshot2 = controller.snapshot();
        const sound = snapshot2.sounds.find((item) => item.id === args.sound_id && item.channels.includes(args.channel));
        if (!sound) throw new Error(`Sound ${args.sound_id} is not available for ${args.channel}`);
        const next = structuredClone(snapshot2.config);
        next.channels[args.channel].soundId = args.sound_id;
        await controller.update(next);
        message = `${args.channel} now uses ${sound.displayName}.`;
      } else if (args.operation === "set_channel_enabled") {
        if (!isChannel(args.channel) || args.enabled === void 0) throw new Error("channel and enabled are required for set_channel_enabled");
        const next = structuredClone(controller.config);
        next.channels[args.channel].enabled = args.enabled;
        await controller.update(next);
        message = `${args.channel} notifications ${args.enabled ? "enabled" : "disabled"}.`;
      } else if (args.operation === "import_sound") {
        if (!args.path) throw new Error("path is required for import_sound");
        const path = resolve3(args.path);
        const metadata = await lstat(path);
        if (!metadata.isFile() || metadata.isSymbolicLink() || metadata.size <= 0 || metadata.size > MAX_SOUND_BYTES) {
          throw new Error("Sound must be a regular file no larger than 10 MiB");
        }
        const before = new Set(controller.snapshot().sounds.map((sound2) => sound2.id));
        const imported = await controller.importSound(await readFile3(path, { signal: exec.signal }), basename3(path));
        const sound = imported.sounds.find((item) => !before.has(item.id));
        if (!sound) throw new Error("The sound was validated but no imported asset was found");
        if (isChannel(args.channel)) {
          const next = structuredClone(imported.config);
          next.channels[args.channel].soundId = sound.id;
          await controller.update(next);
          message = `${sound.displayName} was imported and selected for ${args.channel}.`;
        } else {
          message = `${sound.displayName} was imported with ID ${sound.id}.`;
        }
      }
      return result(message, controller.snapshot());
    }
  }));
}

// src/index.ts
var name = "xy-deepseek-sounds";
var inject = ["agents", "systemPrompt", "tools"];
function soundDiagnostic(message) {
  const path = join3(homedir2(), ".xy-deepseek-pet", "sound-diagnostic.log");
  const line = `${(/* @__PURE__ */ new Date()).toISOString()} ${message.replace(/[\r\n]+/g, " ").slice(0, 500)}
`;
  void mkdir3(dirname(path), { recursive: true, mode: 448 }).then(() => appendFile(path, line, { encoding: "utf8", mode: 384 })).catch(() => void 0);
}
var SoundNotificationRuntime = class _SoundNotificationRuntime {
  constructor(controller) {
    this.controller = controller;
  }
  static async create(config = {}, player = new PlatformSoundPlayer()) {
    return new _SoundNotificationRuntime(await SoundController.create(config, player));
  }
  get config() {
    return this.controller.config;
  }
  onSessionEvent(session, event) {
    return this.controller.onSessionEvent(session, event);
  }
  idle() {
    return this.controller.idle();
  }
  stop() {
    this.controller.stop();
  }
};
async function apply(ctx, config = {}) {
  const logger = ctx.logger("xy-deepseek-sounds");
  const diagnosticLogger = {
    debug(message) {
      logger.debug?.(message);
      soundDiagnostic(message);
    },
    warn(message) {
      logger.warn(message);
      soundDiagnostic(`warning: ${message}`);
    }
  };
  const controller = await SoundController.create(config, new PlatformSoundPlayer(process.platform, diagnosticLogger));
  registerSoundAgentCapabilities(ctx, controller);
  new SoundSettingsGateway(ctx, controller);
  ctx.on("session/event", (session, event) => {
    if (controller.config.rootSessionsOnly) {
      const agent = ctx.agents.get(session.id);
      if (!agent || !(ctx.agents.list?.() ?? []).filter((candidate) => {
        const header = candidate.session?.header;
        return header?.origin === void 0 && header?.parentSession === void 0;
      }).includes(agent)) {
        if (event.type === "turn/end") soundDiagnostic(`completion ignored reason=non-root turn=${event.data.turn} outcome=${event.data.reason.kind}`);
        return;
      }
    }
    const accepted = controller.onSessionEvent(session, event);
    if (event.type === "turn/end") {
      soundDiagnostic(`completion event turn=${event.data.turn} outcome=${event.data.reason.kind} accepted=${accepted}`);
    }
  });
  ctx.effect(() => () => controller.stop(), "xy-deepseek-sounds runtime");
  logger.info("sound notifications ready");
  soundDiagnostic(`runtime ready platform=${process.platform} muted=${controller.config.masterMute} completeEnabled=${controller.config.channels.turnComplete.enabled} rootOnly=${controller.config.rootSessionsOnly}`);
}
export {
  BUILTIN_SOUNDS,
  MAX_SOUND_BYTES,
  MAX_SOUND_SECONDS,
  PlatformSoundPlayer,
  SOUND_CHANNELS,
  SoundController,
  SoundEventRouter,
  SoundLibrary,
  SoundNotificationRuntime,
  SoundScheduler,
  apply,
  inject,
  name,
  platformLaunchSpec,
  resolveBuiltinSound,
  resolveSoundConfig
};
//# sourceMappingURL=index.js.map
