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
import { createUserMessage } from "@deepseek-ai/dsh-llm";
import { createHash, randomBytes, randomUUID, timingSafeEqual } from "node:crypto";
import { spawn } from "node:child_process";
import { existsSync as existsSync2 } from "node:fs";
import { createRequire } from "node:module";
import { lstat, mkdir as mkdir3, readFile as readFile3, rm, writeFile as writeFile3 } from "node:fs/promises";
import { homedir as homedir4 } from "node:os";
import { basename as basename2, dirname as dirname2, extname, join as join5, resolve as resolve4 } from "node:path";
import { WebSocket, WebSocketServer } from "ws";

// ../protocol/dist/index.js
var PET_SETTINGS_QUERY = "xyPet";
var DEFAULT_PET_ACCENT_COLOR = "#2c86f0";
function stripThinkBlocks(value) {
  let visible = "";
  let depth = 0;
  let index = 0;
  while (index < value.length) {
    if (value[index] === "<") {
      const remaining = value.slice(index);
      const tag = remaining.match(/^<\s*(\/?)\s*think(?:\s[^>]*)?>/i);
      if (tag) {
        depth = tag[1] ? Math.max(0, depth - 1) : depth + 1;
        index += tag[0].length;
        continue;
      }
      const lower = remaining.toLowerCase();
      const incompleteTag = "<think>".startsWith(lower) || "</think>".startsWith(lower) || /^<think(?:\s[^>]*)?$/i.test(remaining) || /^<\/think\s*$/i.test(remaining);
      if (incompleteTag)
        break;
    }
    if (depth === 0)
      visible += value[index];
    index += 1;
  }
  return visible;
}
function petSettingsUrl(clientUrl) {
  const url = new URL(clientUrl);
  url.searchParams.set(PET_SETTINGS_QUERY, "settings");
  return url.toString();
}
var PET_CHAT_IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp", "image/gif"];
var MAX_CHAT_IMAGES = 4;
var MAX_CHAT_IMAGE_BYTES = 8 * 1024 * 1024;
var MAX_CHAT_IMAGE_BASE64_LENGTH = Math.ceil(MAX_CHAT_IMAGE_BYTES / 3) * 4;
var MAX_STATUS_TEXT = 280;
function boundedStatusText(value) {
  if (typeof value !== "string")
    return void 0;
  const normalized = value.replace(/\s+/g, " ").trim();
  if (!normalized)
    return void 0;
  return normalized.slice(0, MAX_STATUS_TEXT);
}
function initialSnapshot(time = Date.now()) {
  return { state: "offline", connected: false, facing: "right", sequence: 0, time };
}
function reducePetEvent(previous, event) {
  const time = event.time ?? Date.now();
  const base = { ...previous, sequence: previous.sequence + 1, time };
  const { text: _previousText, ...baseWithoutText } = base;
  switch (event.type) {
    case "bridge/connected":
      return { ...baseWithoutText, connected: true, state: "idle" };
    case "bridge/disconnected":
      return { ...base, connected: false, state: "offline", text: "Harness disconnected" };
    case "agent/running":
      return {
        ...base,
        connected: true,
        sessionId: event.sessionId,
        state: "thinking",
        text: "Thinking",
        ...event.turn !== void 0 ? { turn: event.turn } : {}
      };
    case "agent/idle":
      return { ...baseWithoutText, connected: true, sessionId: event.sessionId, state: "idle" };
    case "step/working":
      return {
        ...base,
        connected: true,
        sessionId: event.sessionId,
        state: "working",
        text: boundedStatusText(event.text) ?? "Working"
      };
    case "assistant/text":
      const text = boundedStatusText(event.text);
      return {
        ...baseWithoutText,
        connected: true,
        sessionId: event.sessionId,
        state: previous.state === "working" ? "working" : "thinking",
        ...text ? { text } : {}
      };
    case "agent/needs-input":
      return {
        ...base,
        connected: true,
        sessionId: event.sessionId,
        state: "needsInput",
        text: boundedStatusText(event.text) ?? "Needs your input"
      };
    case "turn/complete":
      return {
        ...base,
        connected: true,
        sessionId: event.sessionId,
        state: "complete",
        text: boundedStatusText(event.text) ?? "Done"
      };
    case "agent/error":
      return {
        ...base,
        connected: true,
        sessionId: event.sessionId,
        state: "error",
        text: boundedStatusText(event.text) ?? "Something went wrong"
      };
  }
}
function isBridgeClientMessage(value) {
  if (!value || typeof value !== "object")
    return false;
  const message = value;
  if (message.type === "auth")
    return typeof message.token === "string" && message.token.length <= 256;
  if (message.type === "focus")
    return true;
  if (message.type === "shutdown-service")
    return true;
  if (message.type === "theme-import-result") {
    return typeof message.requestId === "string" && message.requestId.length <= 128 && typeof message.ok === "boolean" && (message.ok ? typeof message.themeId === "string" && message.themeId.length <= 64 : typeof message.error === "string" && message.error.length <= 500);
  }
  if (message.type === "acknowledge")
    return typeof message.sessionId === "string" && message.sessionId.length <= 256;
  if (message.type === "approval-decision") {
    return typeof message.requestId === "string" && message.requestId.length <= 128 && typeof message.sessionId === "string" && message.sessionId.length <= 256 && (message.outcome === "allowed-once" || message.outcome === "rejected");
  }
  if (message.type === "question-answer") {
    return typeof message.requestId === "string" && message.requestId.length <= 128 && typeof message.sessionId === "string" && message.sessionId.length <= 256 && validQuestionAnswers(message.answers);
  }
  if (message.type === "open-client") {
    return message.sessionId === void 0 || typeof message.sessionId === "string" && message.sessionId.length <= 256;
  }
  if (message.type === "treasure-found")
    return true;
  if (message.type !== "chat" || typeof message.requestId !== "string" || message.requestId.length > 128 || typeof message.text !== "string" || message.text.length > 8e3 || message.sessionId !== void 0 && (typeof message.sessionId !== "string" || message.sessionId.length > 256))
    return false;
  const images = message.images;
  if (images !== void 0 && (!Array.isArray(images) || images.length > MAX_CHAT_IMAGES || !images.every(validChatImage)))
    return false;
  if (images && images.reduce((total, image) => total + image.data.length, 0) > MAX_CHAT_IMAGE_BASE64_LENGTH)
    return false;
  return message.text.trim().length > 0 || Boolean(images?.length);
}
function validChatImage(value) {
  if (!value || typeof value !== "object")
    return false;
  const image = value;
  return typeof image.name === "string" && image.name.length > 0 && image.name.length <= 255 && PET_CHAT_IMAGE_TYPES.includes(image.mediaType) && typeof image.data === "string" && image.data.length > 0 && image.data.length <= MAX_CHAT_IMAGE_BASE64_LENGTH;
}
function validQuestionAnswers(value) {
  return Array.isArray(value) && value.length > 0 && value.length <= 8 && value.every((entry) => {
    if (!entry || typeof entry !== "object")
      return false;
    const answer = entry;
    return typeof answer.id === "string" && answer.id.length > 0 && answer.id.length <= 128 && Array.isArray(answer.selected) && answer.selected.length <= 12 && answer.selected.every((label) => typeof label === "string" && label.length > 0 && label.length <= 120) && (answer.custom === void 0 || typeof answer.custom === "string" && answer.custom.trim().length > 0 && answer.custom.length <= 2e3);
  });
}

// src/gateway.ts
import { Remote, TypertRemoteService } from "@deepseek-ai/dsh-typert-protocol";
var _createFinderQuickAction_dec, _createLauncher_dec, _closeDesktop_dec, _desktopStatus_dec, _openDesktop_dec, _importTheme_dec, _update_dec, _snapshot_dec, _a, _init;
var PetSettingsGateway = class extends (_a = TypertRemoteService, _snapshot_dec = [Remote], _update_dec = [Remote], _importTheme_dec = [Remote], _openDesktop_dec = [Remote], _desktopStatus_dec = [Remote], _closeDesktop_dec = [Remote], _createLauncher_dec = [Remote], _createFinderQuickAction_dec = [Remote], _a) {
  constructor(ctx, controller, runtime) {
    super(ctx, "xyPet");
    this.controller = controller;
    this.runtime = runtime;
    __runInitializers(_init, 5, this);
  }
  snapshot() {
    return this.controller.snapshot();
  }
  update(config) {
    return this.controller.update(config);
  }
  async importTheme(fileName, dataBase64) {
    const themeId = await this.runtime.importTheme(fileName, dataBase64);
    return this.controller.activateTheme(themeId);
  }
  openDesktop() {
    return this.runtime.openDesktop();
  }
  desktopStatus() {
    return this.runtime.desktopStatus();
  }
  closeDesktop() {
    return this.runtime.closeDesktop();
  }
  createLauncher(name2, iconId, fileName, dataBase64) {
    return this.runtime.createLauncher(name2, iconId, fileName, dataBase64);
  }
  createFinderQuickAction() {
    return this.runtime.createFinderQuickAction();
  }
};
_init = __decoratorStart(_a);
__decorateElement(_init, 1, "snapshot", _snapshot_dec, PetSettingsGateway);
__decorateElement(_init, 1, "update", _update_dec, PetSettingsGateway);
__decorateElement(_init, 1, "importTheme", _importTheme_dec, PetSettingsGateway);
__decorateElement(_init, 1, "openDesktop", _openDesktop_dec, PetSettingsGateway);
__decorateElement(_init, 1, "desktopStatus", _desktopStatus_dec, PetSettingsGateway);
__decorateElement(_init, 1, "closeDesktop", _closeDesktop_dec, PetSettingsGateway);
__decorateElement(_init, 1, "createLauncher", _createLauncher_dec, PetSettingsGateway);
__decorateElement(_init, 1, "createFinderQuickAction", _createFinderQuickAction_dec, PetSettingsGateway);
__decoratorMetadata(_init, PetSettingsGateway);

// src/menu-registry.ts
import { Service } from "@deepseek-ai/cordis";
import { mkdir as mkdir2, rename as rename2, writeFile as writeFile2 } from "node:fs/promises";
import { join as join2 } from "node:path";

// src/settings.ts
import { mkdir, readFile, readdir, rename, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
var PET_SCALE_MIN = 0.2;
var PET_SCALE_MAX = 2;
var PET_SCALE_STEP = 0.05;
var PET_MENU_ACTIONS = ["open-client", "chat", "settings"];
var PET_INTERACTION_ACTIONS = ["none", "voice", "openRecentChat", "openHarness"];
var DEFAULT_PET_STATS = { treasuresFound: 0 };
var DEFAULT_PET_SETTINGS = {
  themeId: "whale-default",
  accentColor: DEFAULT_PET_ACCENT_COLOR,
  reducedMotion: false,
  bubbleVisible: true,
  walkingEnabled: true,
  wanderFrequency: 70,
  wanderDistance: 35,
  mouseChaseEnabled: false,
  mouseChaseSpeed: 40,
  flingEnabled: true,
  flingResistance: 45,
  showOnFullScreen: true,
  teleportShortcutEnabled: false,
  teleportShortcut: "CommandOrControl+Shift+P",
  teleportOpensRecentChat: false,
  scale: 1,
  doubleClickAction: "openHarness",
  longPressAction: "voice",
  voiceInputEnabled: true,
  voiceProvider: "system",
  voiceLanguage: "system",
  locale: "system",
  autoLaunch: false,
  menuActions: [...PET_MENU_ACTIONS]
};
function petRuntimeRoot() {
  return join(homedir(), ".xy-deepseek-pet");
}
function petSettingsPath() {
  return join(petRuntimeRoot(), "pet-settings.json");
}
function petStatsPath() {
  return join(petRuntimeRoot(), "pet-stats.json");
}
function resolvePetStats(input = {}) {
  return {
    treasuresFound: typeof input.treasuresFound === "number" && Number.isSafeInteger(input.treasuresFound) && input.treasuresFound >= 0 ? input.treasuresFound : 0
  };
}
function resolvePetSettings(input = {}) {
  const scale = typeof input.scale === "number" && Number.isFinite(input.scale) && input.scale >= PET_SCALE_MIN && input.scale <= PET_SCALE_MAX ? Math.round(input.scale / PET_SCALE_STEP) * PET_SCALE_STEP : DEFAULT_PET_SETTINGS.scale;
  const menuActions = Array.isArray(input.menuActions) ? [...new Set(input.menuActions.filter((value) => typeof value === "string" && /^[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(value) && value.length <= 96))] : [...DEFAULT_PET_SETTINGS.menuActions];
  const movementLevel = (value, fallback) => typeof value === "number" && Number.isFinite(value) ? Math.round(Math.min(100, Math.max(0, value))) : fallback;
  const legacy = input;
  const action = (value) => PET_INTERACTION_ACTIONS.includes(value);
  const doubleClickAction = action(input.doubleClickAction) ? input.doubleClickAction : DEFAULT_PET_SETTINGS.doubleClickAction;
  const longPressAction = action(input.longPressAction) ? input.longPressAction : legacy.voiceInputEnabled === false && legacy.activationGesture === "longPress" ? "openHarness" : DEFAULT_PET_SETTINGS.longPressAction;
  return {
    themeId: typeof input.themeId === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(input.themeId) ? input.themeId : DEFAULT_PET_SETTINGS.themeId,
    accentColor: typeof input.accentColor === "string" && /^#[0-9a-f]{6}$/i.test(input.accentColor) ? input.accentColor.toLowerCase() : DEFAULT_PET_SETTINGS.accentColor,
    reducedMotion: input.reducedMotion === true,
    bubbleVisible: input.bubbleVisible !== false,
    walkingEnabled: input.walkingEnabled !== false,
    wanderFrequency: movementLevel(input.wanderFrequency, DEFAULT_PET_SETTINGS.wanderFrequency),
    wanderDistance: movementLevel(input.wanderDistance, DEFAULT_PET_SETTINGS.wanderDistance),
    mouseChaseEnabled: input.mouseChaseEnabled === true,
    mouseChaseSpeed: movementLevel(input.mouseChaseSpeed, DEFAULT_PET_SETTINGS.mouseChaseSpeed),
    flingEnabled: input.flingEnabled !== false,
    flingResistance: movementLevel(input.flingResistance, DEFAULT_PET_SETTINGS.flingResistance),
    showOnFullScreen: input.showOnFullScreen !== false,
    teleportShortcutEnabled: input.teleportShortcutEnabled === true,
    teleportShortcut: typeof input.teleportShortcut === "string" && /^(?:(?:CommandOrControl|Command|Control|Ctrl|Alt|Option|Shift|Super|Meta)\+)+[A-Z0-9]$/.test(input.teleportShortcut) ? input.teleportShortcut : DEFAULT_PET_SETTINGS.teleportShortcut,
    teleportOpensRecentChat: input.teleportOpensRecentChat === true,
    scale,
    doubleClickAction,
    longPressAction,
    voiceInputEnabled: doubleClickAction === "voice" || longPressAction === "voice",
    voiceProvider: "system",
    voiceLanguage: input.voiceLanguage === "zh-CN" || input.voiceLanguage === "en-US" ? input.voiceLanguage : "system",
    locale: "system",
    autoLaunch: input.autoLaunch === true,
    menuActions,
    ...input.position && Number.isFinite(input.position.x) && Number.isFinite(input.position.y) ? { position: input.position } : {}
  };
}
var PetSettingsController = class {
  constructor(repositoryRoot, menuRegistry) {
    this.repositoryRoot = repositoryRoot;
    this.menuRegistry = menuRegistry;
  }
  current = structuredClone(DEFAULT_PET_SETTINGS);
  stats = structuredClone(DEFAULT_PET_STATS);
  settingsPath = petSettingsPath();
  statsPath = petStatsPath();
  statsWrite = Promise.resolve();
  async initialize() {
    await mkdir(petRuntimeRoot(), { recursive: true, mode: 448 });
    try {
      this.current = resolvePetSettings(JSON.parse(await readFile(this.settingsPath, "utf8")));
    } catch {
      this.current = structuredClone(DEFAULT_PET_SETTINGS);
    }
    try {
      this.stats = resolvePetStats(JSON.parse(await readFile(this.statsPath, "utf8")));
    } catch {
      this.stats = structuredClone(DEFAULT_PET_STATS);
    }
    await this.persist();
    await this.persistStats();
  }
  get config() {
    return structuredClone(this.current);
  }
  async snapshot() {
    return {
      config: this.config,
      stats: structuredClone(this.stats),
      themes: await this.listThemes(),
      menuExtensions: this.menuRegistry?.list() ?? []
    };
  }
  async update(input) {
    this.current = resolvePetSettings(input);
    await this.persist();
    return this.snapshot();
  }
  async activateTheme(themeId) {
    const themes = await this.listThemes();
    if (!themes.some((theme) => theme.id === themeId)) throw new Error(`Unknown pet theme: ${themeId}`);
    this.current.themeId = themeId;
    await this.persist();
    return { config: this.config, stats: structuredClone(this.stats), themes, menuExtensions: this.menuRegistry?.list() ?? [] };
  }
  async recordTreasureFound() {
    this.stats.treasuresFound += 1;
    this.statsWrite = this.statsWrite.catch(() => void 0).then(() => this.persistStats());
    await this.statsWrite;
  }
  async listThemes() {
    const roots = [
      ...this.repositoryRoot ? [join(this.repositoryRoot, "themes")] : [],
      process.platform === "darwin" ? join(homedir(), "Library", "Application Support", "XY DeepSeek Pet", "themes") : join(process.env.APPDATA ?? join(homedir(), "AppData", "Roaming"), "XY DeepSeek Pet", "themes")
    ];
    const themes = /* @__PURE__ */ new Map();
    for (const root of roots) {
      try {
        for (const entry of await readdir(root, { withFileTypes: true })) {
          if (!entry.isDirectory()) continue;
          try {
            const manifest = JSON.parse(await readFile(join(root, entry.name, "theme.json"), "utf8"));
            if (typeof manifest.id !== "string" || typeof manifest.name !== "string" || typeof manifest.license !== "string") continue;
            themes.set(manifest.id, {
              id: manifest.id,
              name: manifest.name,
              license: manifest.license,
              ...typeof manifest.author === "string" ? { author: manifest.author } : {}
            });
          } catch {
          }
        }
      } catch {
      }
    }
    return [...themes.values()].sort((a, b) => a.name.localeCompare(b.name));
  }
  async persist() {
    const staging = `${this.settingsPath}.partial-${process.pid}`;
    await writeFile(staging, `${JSON.stringify(this.current, null, 2)}
`, { mode: 384 });
    await rename(staging, this.settingsPath);
  }
  async persistStats() {
    const staging = `${this.statsPath}.partial-${process.pid}`;
    await writeFile(staging, `${JSON.stringify(this.stats, null, 2)}
`, { mode: 384 });
    await rename(staging, this.statsPath);
  }
};
function repositoryRootFromDesktopEntry(entry) {
  return entry ? resolve(dirname(entry), "../../..") : void 0;
}

// src/menu-registry.ts
var SAFE_MENU_INVOCATIONS = ["open-client", "chat", "tap", "settings"];
function validateContribution(input) {
  if (!/^[a-z0-9]+(?:[.-][a-z0-9]+)+$/.test(input.id) || input.id.length > 96) throw new Error("Pet menu action id must be a namespaced lowercase id");
  if (!SAFE_MENU_INVOCATIONS.includes(input.invoke)) throw new Error("Pet menu action must reference a registered safe invocation");
  const zh = input.label?.["zh-CN"]?.trim();
  const en = input.label?.en?.trim();
  if (!zh || !en || zh.length > 40 || en.length > 60) throw new Error("Pet menu labels are required and must be short");
  return { id: input.id, label: { "zh-CN": zh, en }, invoke: input.invoke, order: Math.max(-1e3, Math.min(1e3, input.order ?? 0)) };
}
var PetMenuRegistry = class extends Service {
  static provide = "xyPetMenu";
  contributions = /* @__PURE__ */ new Map();
  outputPath = join2(petRuntimeRoot(), "menu-extensions.json");
  constructor(ctx) {
    super(ctx, "xyPetMenu");
  }
  register(input) {
    const contribution = validateContribution(input);
    if (this.contributions.has(contribution.id)) throw new Error(`Pet menu action already registered: ${contribution.id}`);
    this.contributions.set(contribution.id, contribution);
    void this.persist();
    return () => {
      this.contributions.delete(contribution.id);
      void this.persist();
    };
  }
  list() {
    return [...this.contributions.values()].sort((a, b) => (a.order ?? 0) - (b.order ?? 0) || a.id.localeCompare(b.id));
  }
  async persist() {
    await mkdir2(petRuntimeRoot(), { recursive: true, mode: 448 });
    const staging = `${this.outputPath}.partial-${process.pid}`;
    await writeFile2(staging, `${JSON.stringify(this.list(), null, 2)}
`, { mode: 384 });
    await rename2(staging, this.outputPath);
  }
};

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

// ../../node_modules/.pnpm/@deepseek-ai+dsh-tools@0.3.0-rc.4_b8a041d0a9a8edd41f3c232aa289eade/node_modules/@deepseek-ai/dsh-tools/lib/shared-DQyaYz78.js
import { HarnessError, createToolResultMessage } from "@deepseek-ai/dsh-llm";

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

// ../../node_modules/.pnpm/@deepseek-ai+dsh-error@0.3.0-rc.4_@deepseek-ai+cordis@4.2.1/node_modules/@deepseek-ai/dsh-error/lib/index.js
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
import { Service as Service2 } from "@deepseek-ai/cordis";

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
Schema.extend = function extend(type, resolve5) {
  resolvers[type] = resolve5;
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

// ../../node_modules/.pnpm/@deepseek-ai+dsh-tools@0.3.0-rc.4_b8a041d0a9a8edd41f3c232aa289eade/node_modules/@deepseek-ai/dsh-tools/lib/index.js
import { HarnessError as HarnessError2 } from "@deepseek-ai/dsh-llm";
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
var ToolArgsError = class extends HarnessError2 {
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
var ToolsService = class extends Service2 {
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
import { readFile as readFile2, stat } from "node:fs/promises";
import { basename } from "node:path";
var OPERATIONS = ["status", "open_pet", "open_settings", "set_theme", "import_theme", "set_scale", "set_movement", "set_summon", "set_voice", "create_launcher"];
function result(message, snapshot2) {
  return {
    ok: true,
    message,
    activeTheme: snapshot2.config.themeId,
    scale: snapshot2.config.scale,
    petAutoStart: snapshot2.config.autoLaunch,
    voiceInput: { enabled: snapshot2.config.voiceInputEnabled, provider: snapshot2.config.voiceProvider, language: snapshot2.config.voiceLanguage },
    installedThemes: snapshot2.themes.map(({ id, name: name2 }) => ({ id, name: name2 }))
  };
}
function registerPetAgentCapabilities(ctx, runtime, settings) {
  ctx.systemPrompt.section({
    name: "tool:xy-deepseek-pet",
    order: 145,
    text: "XY DeepSeek Pet is installed. It provides a desktop pet, replaceable theme/skin artwork, 20%-200% scaling, playful movement, system voice dictation on macOS and Windows, a configurable global shortcut that summons the pet to the pointer, a Desktop pet section under Harness Settings, and an optional desktop shortcut with a replaceable PNG icon. Use xy_pet when the user asks to inspect, open, resize, import, change, summon, or tune the pet/skin/voice input, or explicitly asks to create the desktop shortcut. Movement levels are approximate 0-100 fun levels. Voice input uses the operating system recognizer and never sends audio through the Harness bridge. When the user asks you to find or download a pet skin, you may download a licensed theme ZIP to a local path, report its source and license, then pass that local ZIP to xy_pet import_theme; never execute theme code or bypass validation. Pet appearance belongs to themes; shortcut artwork is configured separately. Optional notification sounds are managed by xy_pet_sounds only when that tool is available. Never request or reveal bridge credentials."
  });
  ctx.tools.register(defineTool({
    name: "xy_pet",
    description: "Inspect or safely configure the installed XY DeepSeek Pet. Import a local theme ZIP selected by the user or downloaded after the user explicitly requested it.",
    parameters: {
      operation: { type: "string", required: true, enum: OPERATIONS, description: OPERATIONS.join(" | ") },
      theme_id: { type: "string", description: "Exact installed theme ID for set_theme." },
      path: { type: "string", description: "Local .zip path supplied by the user or downloaded after the user explicitly requested a skin for import_theme. Native XY themes, Petdex packs, and data-only DSH character-pack repository ZIPs are supported." },
      scale: { type: "number", description: "Pet scale from 0.2 through 2.0 for set_scale." },
      walking_enabled: { type: "boolean", description: "Enable or disable automatic wandering for set_movement." },
      wander_frequency: { type: "number", description: "Approximate 0-100 level from occasional to frequent for set_movement." },
      wander_distance: { type: "number", description: "Approximate 0-100 random movement distance level for set_movement." },
      mouse_chase_enabled: { type: "boolean", description: "Enable or disable playful pointer chasing for set_movement." },
      mouse_chase_speed: { type: "number", description: "Approximate 0-100 chase speed level for set_movement." },
      fling_enabled: { type: "boolean", description: "Enable or disable throw inertia for set_movement." },
      fling_resistance: { type: "number", description: "Approximate 0-100 throw resistance; higher values stop sooner." },
      summon_enabled: { type: "boolean", description: "Enable or disable the global pet summon shortcut for set_summon." },
      summon_shortcut: { type: "string", description: "Electron accelerator such as CommandOrControl+Shift+P for set_summon." },
      summon_opens_chat: { type: "boolean", description: "Open the most recent reply panel after summoning for set_summon." },
      voice_enabled: { type: "boolean", description: "Enable or disable system speech recognition for set_voice." },
      voice_language: { type: "string", enum: ["system", "zh-CN", "en-US"], description: "System, Chinese, or English recognition language for set_voice." },
      double_click_action: { type: "string", enum: ["none", "voice", "openRecentChat", "openHarness"], description: "Do nothing, record voice, open the latest session details, or open Harness on double click for set_voice." },
      long_press_action: { type: "string", enum: ["none", "voice", "openRecentChat", "openHarness"], description: "Do nothing, record voice, open the latest session details, or open Harness on long press for set_voice." },
      launcher_name: { type: "string", description: "Desktop shortcut display name for create_launcher; defaults to DeepSeek Harness." },
      launcher_icon: { type: "string", enum: ["calm", "custom"], description: "Bundled cartoon whale icon or custom PNG for create_launcher." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          ok: { type: "boolean", required: true },
          message: { type: "string", required: true },
          activeTheme: { type: "string", required: true },
          scale: { type: "number", required: true },
          petAutoStart: { type: "boolean", required: true },
          voiceInput: {
            type: "object",
            required: true,
            additionalProperties: false,
            properties: {
              enabled: { type: "boolean", required: true },
              provider: { type: "string", required: true },
              language: { type: "string", required: true }
            }
          },
          installedThemes: {
            type: "array",
            required: true,
            items: {
              type: "object",
              additionalProperties: false,
              properties: {
                id: { type: "string", required: true },
                name: { type: "string", required: true }
              }
            }
          }
        }
      },
      render: (_args, value) => [{ type: "text", text: value.message }]
    },
    async execute(args, exec) {
      let message = "XY DeepSeek Pet status.";
      if (args.operation === "open_pet") {
        if (!runtime.openDesktop()) throw new Error("The desktop companion executable is unavailable");
        message = "XY DeepSeek Pet is open.";
      } else if (args.operation === "open_settings") {
        runtime.openSettings();
        message = "Harness Settings is open at the Desktop pet section.";
      } else if (args.operation === "set_theme") {
        if (!args.theme_id) throw new Error("theme_id is required for set_theme");
        await settings.activateTheme(args.theme_id);
        message = `Pet theme changed to ${args.theme_id}.`;
      } else if (args.operation === "import_theme") {
        if (!args.path) throw new Error("path is required for import_theme");
        const themeId = await runtime.importThemeArchive(args.path, exec.signal);
        await settings.activateTheme(themeId);
        message = `Pet theme ${themeId} was imported and activated.`;
      } else if (args.operation === "set_scale") {
        if (args.scale === void 0 || !Number.isFinite(args.scale) || args.scale < PET_SCALE_MIN || args.scale > PET_SCALE_MAX) {
          throw new Error("scale must be between 0.2 and 2.0");
        }
        const next = settings.config;
        next.scale = Math.round(args.scale / PET_SCALE_STEP) * PET_SCALE_STEP;
        await settings.update(next);
        message = `Pet scale changed to ${Math.round(next.scale * 100)}%.`;
      } else if (args.operation === "set_movement") {
        const levels = [args.wander_frequency, args.wander_distance, args.mouse_chase_speed, args.fling_resistance];
        if (levels.some((value) => value !== void 0 && (!Number.isFinite(value) || value < 0 || value > 100))) {
          throw new Error("movement levels must be between 0 and 100");
        }
        if (args.walking_enabled === void 0 && args.wander_frequency === void 0 && args.wander_distance === void 0 && args.mouse_chase_enabled === void 0 && args.mouse_chase_speed === void 0 && args.fling_enabled === void 0 && args.fling_resistance === void 0) {
          throw new Error("set_movement requires at least one movement setting");
        }
        const next = settings.config;
        if (args.walking_enabled !== void 0) next.walkingEnabled = args.walking_enabled;
        if (args.wander_frequency !== void 0) next.wanderFrequency = Math.round(args.wander_frequency);
        if (args.wander_distance !== void 0) next.wanderDistance = Math.round(args.wander_distance);
        if (args.mouse_chase_enabled !== void 0) next.mouseChaseEnabled = args.mouse_chase_enabled;
        if (args.mouse_chase_speed !== void 0) next.mouseChaseSpeed = Math.round(args.mouse_chase_speed);
        if (args.fling_enabled !== void 0) next.flingEnabled = args.fling_enabled;
        if (args.fling_resistance !== void 0) next.flingResistance = Math.round(args.fling_resistance);
        await settings.update(next);
        message = "Pet movement settings updated.";
      } else if (args.operation === "set_summon") {
        if (args.summon_enabled === void 0 && args.summon_shortcut === void 0 && args.summon_opens_chat === void 0) {
          throw new Error("set_summon requires at least one summon setting");
        }
        if (args.summon_shortcut !== void 0 && !/^(?:(?:CommandOrControl|Command|Control|Ctrl|Alt|Option|Shift|Super|Meta)\+)+[A-Z0-9]$/.test(args.summon_shortcut)) {
          throw new Error("summon_shortcut must be a valid accelerator such as CommandOrControl+Shift+P");
        }
        const next = settings.config;
        if (args.summon_enabled !== void 0) next.teleportShortcutEnabled = args.summon_enabled;
        if (args.summon_shortcut !== void 0) next.teleportShortcut = args.summon_shortcut;
        if (args.summon_opens_chat !== void 0) next.teleportOpensRecentChat = args.summon_opens_chat;
        await settings.update(next);
        message = "Pet summon shortcut updated.";
      } else if (args.operation === "set_voice") {
        if (args.voice_enabled === void 0 && args.voice_language === void 0 && args.double_click_action === void 0 && args.long_press_action === void 0) throw new Error("set_voice requires at least one voice setting");
        if (args.voice_language !== void 0 && !["system", "zh-CN", "en-US"].includes(args.voice_language)) throw new Error("voice_language is invalid");
        const next = settings.config;
        if (args.double_click_action === "none" || args.double_click_action === "voice" || args.double_click_action === "openRecentChat" || args.double_click_action === "openHarness") next.doubleClickAction = args.double_click_action;
        if (args.long_press_action === "none" || args.long_press_action === "voice" || args.long_press_action === "openRecentChat" || args.long_press_action === "openHarness") next.longPressAction = args.long_press_action;
        if (args.voice_enabled === false) {
          if (next.doubleClickAction === "voice") next.doubleClickAction = "openHarness";
          if (next.longPressAction === "voice") next.longPressAction = "openHarness";
        } else if (args.voice_enabled === true && next.doubleClickAction !== "voice" && next.longPressAction !== "voice") {
          next.longPressAction = "voice";
        }
        if (args.voice_language !== void 0) next.voiceLanguage = args.voice_language;
        next.voiceProvider = "system";
        next.voiceInputEnabled = next.doubleClickAction === "voice" || next.longPressAction === "voice";
        await settings.update(next);
        message = "Pet system voice input settings updated.";
      } else if (args.operation === "create_launcher") {
        const iconId = args.launcher_icon === "custom" ? "custom" : "calm";
        let fileName = "";
        let dataBase64 = "";
        if (iconId === "custom") {
          if (!args.path) throw new Error("path is required when launcher_icon is custom");
          const info = await stat(args.path);
          if (!info.isFile() || info.size < 24 || info.size > 5 * 1024 * 1024) throw new Error("Custom launcher PNG must be no larger than 5 MiB");
          fileName = basename(args.path);
          dataBase64 = (await readFile2(args.path)).toString("base64");
        }
        const created = await runtime.createLauncher(args.launcher_name || "DeepSeek Harness", iconId, fileName, dataBase64);
        message = `${created.displayName} desktop shortcut was created for ${created.platform}.`;
      }
      return result(message, await settings.snapshot());
    }
  }));
}

// src/desktop-launcher.ts
import { execFileSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { homedir as homedir2 } from "node:os";
import { join as join3 } from "node:path";
function sanitizeLauncherName(value) {
  const name2 = value.trim().replace(/[\u0000-\u001f\u007f]/g, "");
  if (!name2 || name2.length > 48 || /[\\/:*?"<>|]/.test(name2) || name2 === "." || name2 === "..") {
    throw new Error("Desktop shortcut name must be 1-48 characters without path separators.");
  }
  return name2;
}
function decodeLauncherPng(dataBase64) {
  if (!dataBase64 || dataBase64.length > 7e6) throw new Error("Desktop icon must be a PNG no larger than 5 MiB.");
  const bytes = Buffer.from(dataBase64, "base64");
  if (bytes.length < 24 || bytes.length > 5 * 1024 * 1024 || bytes.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") {
    throw new Error("Desktop icon must be a valid PNG no larger than 5 MiB.");
  }
  return bytes;
}
function xml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
function shellQuote(value) {
  return `'${value.replaceAll("'", "'\\''")}'`;
}
function iconPath(request) {
  const iconRoot = join3(request.packageRoot, "assets");
  if (request.iconId !== "custom") return join3(iconRoot, "whale-calm.png");
  if (!request.fileName?.toLowerCase().endsWith(".png")) throw new Error("Custom desktop icon must use a .png file.");
  const bytes = decodeLauncherPng(request.dataBase64 ?? "");
  const customRoot = join3(homedir2(), ".xy-deepseek-pet", "launcher-icons");
  mkdirSync(customRoot, { recursive: true, mode: 448 });
  const destination = join3(customRoot, `custom-${Date.now()}.png`);
  writeFileSync(destination, bytes, { mode: 384 });
  return destination;
}
function validateIcon(path) {
  if (!existsSync(path)) throw new Error("The selected desktop icon is unavailable.");
  const info = statSync(path);
  if (!info.isFile() || info.size < 24 || info.size > 5 * 1024 * 1024) throw new Error("Desktop icon must be a PNG no larger than 5 MiB.");
  if (readFileSync(path).subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") throw new Error("The selected desktop icon is not a valid PNG.");
}
function macLauncherScript(nodeExecutable, launchScript) {
  return `#!/bin/sh
umask 077
exec ${shellQuote(nodeExecutable)} ${shellQuote(launchScript)} >> "$HOME/.xy-deepseek-pet/launcher.log" 2>&1
`;
}
function launcherNodeExecutable() {
  if (process.platform === "darwin") {
    const stable = ["/opt/homebrew/bin/node", "/usr/local/bin/node"].find((candidate) => existsSync(candidate));
    if (stable) return stable;
  }
  return process.execPath;
}
function createMacLauncher(packageRoot, name2, icon) {
  const launchScript = join3(packageRoot, "runtime", "launch.mjs");
  if (!existsSync(launchScript)) throw new Error("The development launcher runtime is unavailable.");
  const target = join3(homedir2(), "Desktop", `${name2}.app`);
  const replacementId = `${process.pid}-${Date.now()}`;
  const staging = join3(homedir2(), "Desktop", `.${name2}.${replacementId}.app`);
  const contents = join3(staging, "Contents");
  const macos = join3(contents, "MacOS");
  const resources = join3(contents, "Resources");
  const iconset = join3(resources, "Pet.iconset");
  try {
    mkdirSync(macos, { recursive: true });
    mkdirSync(iconset, { recursive: true });
    for (const size of [16, 32, 128, 256, 512]) {
      execFileSync("sips", ["-z", String(size), String(size), icon, "--out", join3(iconset, `icon_${size}x${size}.png`)], { stdio: "ignore" });
      execFileSync("sips", ["-z", String(size * 2), String(size * 2), icon, "--out", join3(iconset, `icon_${size}x${size}@2x.png`)], { stdio: "ignore" });
    }
    execFileSync("iconutil", ["-c", "icns", iconset, "-o", join3(resources, "Pet.icns")], { stdio: "ignore" });
    rmSync(iconset, { recursive: true, force: true });
    const executable = join3(macos, "launch");
    writeFileSync(executable, macLauncherScript(launcherNodeExecutable(), launchScript));
    chmodSync(executable, 493);
    writeFileSync(join3(contents, "Info.plist"), `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict><key>CFBundleName</key><string>${xml(name2)}</string><key>CFBundleDisplayName</key><string>${xml(name2)}</string><key>CFBundleExecutable</key><string>launch</string><key>CFBundleIconFile</key><string>Pet</string><key>CFBundleIdentifier</key><string>dev.xy-deepseek-pet.launcher</string><key>CFBundlePackageType</key><string>APPL</string></dict></plist>
`);
    if (existsSync(target)) {
      const targetContents = join3(target, "Contents");
      mkdirSync(join3(targetContents, "MacOS"), { recursive: true });
      mkdirSync(join3(targetContents, "Resources"), { recursive: true });
      writeFileSync(join3(targetContents, "MacOS", "launch"), readFileSync(join3(contents, "MacOS", "launch")), { mode: 493 });
      writeFileSync(join3(targetContents, "Resources", "Pet.icns"), readFileSync(join3(contents, "Resources", "Pet.icns")));
      writeFileSync(join3(targetContents, "Info.plist"), readFileSync(join3(contents, "Info.plist")));
      rmSync(staging, { recursive: true, force: true });
    } else {
      renameSync(staging, target);
    }
  } catch (error) {
    rmSync(staging, { recursive: true, force: true });
    throw error;
  }
}
function pngAsIco(png) {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header.writeUInt16LE(1, 10);
  header.writeUInt16LE(32, 12);
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(22, 18);
  return Buffer.concat([header, png]);
}
function createWindowsLauncher(packageRoot, name2, icon) {
  const launchScript = join3(packageRoot, "runtime", "launch.mjs");
  if (!existsSync(launchScript)) throw new Error("The development launcher runtime is unavailable.");
  const shortcut = join3(homedir2(), "Desktop", `${name2}.lnk`);
  rmSync(shortcut, { force: true });
  const iconRoot = join3(homedir2(), ".xy-deepseek-pet", "launcher-icons");
  mkdirSync(iconRoot, { recursive: true, mode: 448 });
  const ico = join3(iconRoot, `${name2}.ico`);
  writeFileSync(ico, pngAsIco(readFileSync(icon)), { mode: 384 });
  const script = "$w=New-Object -ComObject WScript.Shell;$s=$w.CreateShortcut($env:XY_PET_SHORTCUT);$s.TargetPath=$env:XY_PET_NODE;$s.Arguments=$env:XY_PET_ARGUMENTS;$s.WorkingDirectory=$env:XY_PET_ROOT;$s.IconLocation=$env:XY_PET_ICON;$s.Save()";
  const quoteWindowsArgument = (value) => `"${value.replaceAll('"', '\\"')}"`;
  execFileSync("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", script], {
    stdio: "ignore",
    env: {
      ...process.env,
      XY_PET_SHORTCUT: shortcut,
      XY_PET_NODE: launcherNodeExecutable(),
      XY_PET_ARGUMENTS: quoteWindowsArgument(launchScript),
      XY_PET_ROOT: packageRoot,
      XY_PET_ICON: `${ico},0`
    }
  });
}
function createDesktopLauncher(request) {
  const name2 = sanitizeLauncherName(request.name);
  const icon = iconPath(request);
  validateIcon(icon);
  if (process.platform === "darwin") {
    createMacLauncher(request.packageRoot, name2, icon);
    return { displayName: name2, platform: "macOS" };
  }
  if (process.platform === "win32") {
    createWindowsLauncher(request.packageRoot, name2, icon);
    return { displayName: name2, platform: "Windows" };
  }
  throw new Error("Desktop shortcut creation currently supports macOS and Windows.");
}

// src/finder-quick-action.ts
import { execFileSync as execFileSync2 } from "node:child_process";
import { chmodSync as chmodSync2, mkdirSync as mkdirSync2, rmSync as rmSync2, writeFileSync as writeFileSync2 } from "node:fs";
import { homedir as homedir3 } from "node:os";
import { join as join4, resolve as resolve3 } from "node:path";
var ACTION_NAME = "\u53D1\u9001\u5230\u5C0F\u9CB8\u9C7C";
function xml2(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}
function shellQuote2(value) {
  return `'${value.replaceAll("'", "'\\''")}'`;
}
function finderQuickActionDocument(command) {
  const script = `exec ${shellQuote2(command)} "$@"`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>AMApplicationBuild</key><string>523</string>
<key>AMApplicationVersion</key><string>2.10</string>
<key>AMDocumentVersion</key><string>2</string>
<key>actions</key><array><dict><key>action</key><dict>
<key>AMAccepts</key><dict><key>Container</key><string>List</string><key>Optional</key><false/><key>Types</key><array><string>com.apple.cocoa.path</string></array></dict>
<key>AMActionVersion</key><string>2.0.3</string>
<key>AMParameterProperties</key><dict/>
<key>AMProvides</key><dict><key>Container</key><string>List</string><key>Types</key><array><string>com.apple.cocoa.path</string></array></dict>
<key>ActionBundlePath</key><string>/System/Library/Automator/Run Shell Script.action</string>
<key>ActionName</key><string>Run Shell Script</string>
<key>ActionParameters</key><dict><key>COMMAND_STRING</key><string>${xml2(script)}</string><key>CheckedForUserDefaultShell</key><false/><key>inputMethod</key><integer>1</integer><key>shell</key><string>/bin/zsh</string><key>source</key><string></string></dict>
<key>BundleIdentifier</key><string>com.apple.RunShellScript</string>
<key>CFBundleVersion</key><string>2.0.3</string>
<key>CanShowSelectedItemsWhenRun</key><false/><key>CanShowWhenRun</key><true/>
<key>Class Name</key><string>RunShellScriptAction</string>
<key>InputUUID</key><string>6D48E37A-47A8-42A4-8D09-11DEE0000001</string>
<key>OutputUUID</key><string>43D2BC25-BA6A-4410-8E81-11DEE0000002</string>
<key>UUID</key><string>C6D38B8B-774D-4BF7-A180-11DEE0000003</string>
</dict><key>isViewVisible</key><true/></dict></array>
<key>connectors</key><dict/>
<key>workflowMetaData</key><dict>
<key>serviceApplicationBundleID</key><string>com.apple.finder</string>
<key>serviceApplicationPath</key><string>/System/Library/CoreServices/Finder.app</string>
<key>serviceInputTypeIdentifier</key><string>com.apple.Automator.fileSystemObject</string>
<key>serviceOutputTypeIdentifier</key><string>com.apple.Automator.nothing</string>
<key>serviceProcessesInput</key><integer>0</integer>
<key>workflowTypeIdentifier</key><string>com.apple.Automator.servicesMenu</string>
</dict></dict></plist>
`;
}
function finderQuickActionInfo() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>CFBundleDevelopmentRegion</key><string>zh_CN</string>
<key>CFBundleIdentifier</key><string>com.xy-deepseek-pet.send-to-whale</string>
<key>CFBundleName</key><string>${ACTION_NAME}</string>
<key>CFBundleShortVersionString</key><string>1.0</string>
<key>NSServices</key><array><dict>
<key>NSMenuItem</key><dict><key>default</key><string>${ACTION_NAME}</string></dict>
<key>NSMessage</key><string>runWorkflowAsService</string>
<key>NSRequiredContext</key><dict><key>NSApplicationIdentifier</key><string>com.apple.finder</string></dict>
<key>NSSendFileTypes</key><array><string>public.item</string></array>
</dict></array>
</dict></plist>
`;
}
function installFinderQuickAction(packageRoot, nodeExecutable) {
  const runtimeRoot = join4(homedir3(), ".xy-deepseek-pet");
  const command = join4(runtimeRoot, "send-files-to-pet");
  const workflow = join4(homedir3(), "Library", "Services", `${ACTION_NAME}.workflow`);
  const contents = join4(workflow, "Contents");
  const resources = join4(contents, "Resources");
  mkdirSync2(runtimeRoot, { recursive: true, mode: 448 });
  writeFileSync2(command, `#!/bin/sh
umask 077
exec ${shellQuote2(nodeExecutable)} ${shellQuote2(join4(packageRoot, "runtime", "launch.mjs"))} --finder-compose "$@"
`, { mode: 448 });
  chmodSync2(command, 448);
  rmSync2(workflow, { recursive: true, force: true });
  mkdirSync2(resources, { recursive: true, mode: 448 });
  writeFileSync2(join4(contents, "Info.plist"), finderQuickActionInfo(), { mode: 384 });
  writeFileSync2(join4(resources, "document.wflow"), finderQuickActionDocument(command), { mode: 384 });
  try {
    execFileSync2("/System/Library/CoreServices/pbs", ["-update"], { stdio: "ignore" });
  } catch {
  }
  return { displayName: ACTION_NAME, platform: "macOS" };
}
function windowsSendToArguments(launchScript) {
  return `"${launchScript.replaceAll('"', '\\"')}" --finder-compose`;
}
function fileQuickActionPackageRoot(packageRoot) {
  return resolve3(packageRoot);
}
function installWindowsSendTo(packageRoot, nodeExecutable) {
  const launchScript = join4(packageRoot, "runtime", "launch.mjs");
  const sendToRoot = process.env.APPDATA ? join4(process.env.APPDATA, "Microsoft", "Windows", "SendTo") : join4(homedir3(), "AppData", "Roaming", "Microsoft", "Windows", "SendTo");
  const shortcut = join4(sendToRoot, `${ACTION_NAME}.lnk`);
  mkdirSync2(sendToRoot, { recursive: true });
  const script = "$w=New-Object -ComObject WScript.Shell;$s=$w.CreateShortcut($env:XY_PET_SENDTO);$s.TargetPath=$env:XY_PET_NODE;$s.Arguments=$env:XY_PET_ARGUMENTS;$s.WorkingDirectory=$env:XY_PET_ROOT;$s.Save()";
  execFileSync2("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", script], {
    stdio: "ignore",
    windowsHide: true,
    env: {
      ...process.env,
      XY_PET_SENDTO: shortcut,
      XY_PET_NODE: nodeExecutable,
      XY_PET_ARGUMENTS: windowsSendToArguments(launchScript),
      XY_PET_ROOT: packageRoot
    }
  });
  return { displayName: ACTION_NAME, platform: "Windows" };
}
function installFileQuickAction(packageRoot, nodeExecutable) {
  const absolutePackageRoot = fileQuickActionPackageRoot(packageRoot);
  if (process.platform === "darwin") return installFinderQuickAction(absolutePackageRoot, nodeExecutable);
  if (process.platform === "win32") return installWindowsSendTo(absolutePackageRoot, nodeExecutable);
  throw new Error("File quick actions currently support macOS and Windows.");
}

// src/electron-env.ts
function cleanElectronRuntimeEnv(source = process.env, extra2 = {}) {
  const env = { ...source, ...extra2 };
  delete env.ELECTRON_RUN_AS_NODE;
  delete env.ELECTRON_NO_ATTACH_CONSOLE;
  return env;
}

// src/harness-adapter.ts
var DeepSeekHarnessAdapter = class {
  constructor(ctx) {
    this.ctx = ctx;
  }
  roots() {
    const registry = this.ctx.agents;
    const agents = registry.list?.() ?? registry.roots?.() ?? [];
    return agents.filter((agent) => this.isRoot(agent));
  }
  getAgent(id) {
    return this.ctx.agents.get(id);
  }
  isRoot(agent) {
    const header = agent.session?.header;
    if (!header) return true;
    return header.origin === void 0 && header.parentSession === void 0;
  }
  apiProxy() {
    return this.ctx.apiProxy;
  }
  bind(events) {
    this.ctx.on("agent/created", ({ agent }) => {
      events.onAgentCreated(agent);
      return void 0;
    });
    this.ctx.on("agent/disposed", ({ agent }) => {
      events.onAgentDisposed(agent);
    });
    this.ctx.on("agent/status", ({ agent, status }) => {
      events.onAgentStatus(agent, status);
    });
    this.ctx.on("session/event", (session, event) => {
      events.onSessionEvent(session, event);
    });
    this.ctx.on("agent/assistant-stream", ({ agent, frame }) => {
      events.onAssistantStream?.(agent, frame);
    });
    this.ctx.on("agent/error", ({ agent, error }) => {
      if (error === void 0) events.onAgentError(agent);
      else events.onAgentError(agent, error);
    });
    this.ctx.on("approval/request", (request, next) => Promise.resolve(events.onApprovalRequest?.(request, next) ?? next()));
    this.ctx.on("user-questions/request", (request, next) => Promise.resolve(events.onUserQuestionRequest?.(request, next) ?? next()));
  }
};

// src/index.ts
var name = "xy-deepseek-pet";
var inject = ["agents", "apiProxy", "approval", "commands", "systemPrompt", "tools"];
var MAX_WIRE_BYTES = 12 * 1024 * 1024;
var REACTION_MS = 2800;
var COMPLETION_SETTLE_MS = 500;
var MAX_SESSION_ACTIVITIES = 16;
var MAX_ACTIVITY_TEXT = 8e3;
function boundedActivityText(value) {
  if (typeof value !== "string") return void 0;
  const normalized = value.replace(/\r\n?/g, "\n").replace(/[\t ]+\n/g, "\n").replace(/\n[\t ]+/g, "\n").trim();
  return normalized ? normalized.slice(0, MAX_ACTIVITY_TEXT) : void 0;
}
function boundedVisibleString(value, maxLength) {
  if (typeof value !== "string") return void 0;
  const normalized = value.replace(/\s+/g, " ").trim();
  if (!normalized) return void 0;
  return normalized.slice(0, maxLength);
}
function sanitizeQuestions(value) {
  if (!Array.isArray(value) || value.length === 0 || value.length > 8) return void 0;
  const ids = /* @__PURE__ */ new Set();
  const questions = [];
  for (const entry of value) {
    if (!entry || typeof entry !== "object") return void 0;
    const input = entry;
    const id = boundedVisibleString(input.id, 128);
    const question = boundedVisibleString(input.question, 600);
    if (!id || !question || ids.has(id)) return void 0;
    ids.add(id);
    let options;
    if (input.options !== void 0) {
      if (!Array.isArray(input.options) || input.options.length > 12) return void 0;
      const labels = /* @__PURE__ */ new Set();
      options = [];
      for (const entry2 of input.options) {
        if (!entry2 || typeof entry2 !== "object") return void 0;
        const option = entry2;
        const label = boundedVisibleString(option.label, 120);
        if (!label || labels.has(label)) return void 0;
        labels.add(label);
        const description = boundedVisibleString(option.description, 500);
        options.push({ label, ...description ? { description } : {} });
      }
    }
    const header = boundedVisibleString(input.header, 80);
    const detail = boundedVisibleString(input.detail, 4e3);
    questions.push({
      id,
      question,
      ...header ? { header } : {},
      ...detail ? { detail } : {},
      ...options !== void 0 ? { options } : {},
      ...typeof input.multiSelect === "boolean" ? { multiSelect: input.multiSelect } : {}
    });
  }
  return questions;
}
var require2 = createRequire(import.meta.url);
function installedDesktop() {
  try {
    const packageRoot = dirname2(require2.resolve("xy-deepseek-desktop/package.json"));
    const cli = join5(packageRoot, "bin", "cli.mjs");
    const resourceRoot = join5(packageRoot, "dist", "resources");
    if (!existsSync2(cli) || !existsSync2(join5(resourceRoot, "schemas", "theme.schema.json"))) return void 0;
    return { command: process.execPath, args: [cli], resourceRoot };
  } catch {
    return void 0;
  }
}
function authMatches(actual, expected) {
  const actualHash = createHash("sha256").update(actual).digest();
  const expectedHash = createHash("sha256").update(expected).digest();
  return timingSafeEqual(actualHash, expectedHash);
}
function processAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}
function visibleAssistantText(event) {
  if (event.type !== "assistant/message") return void 0;
  const text = event.data.message.content.filter((block) => block.type === "text").map((block) => block.text).join("\n\n").trim();
  return boundedActivityText(stripThinkBlocks(text));
}
function safeToolName(value) {
  if (typeof value !== "string") return "tool";
  return boundedStatusText(value)?.slice(0, 80) || "tool";
}
function toolResultCallId(event) {
  if (event.type !== "tool/result") return void 0;
  const message = event.data.message;
  const callId = message.toolCallId ?? message.content?.[0]?.toolCallId;
  return callId === void 0 ? void 0 : String(callId);
}
function sessionEvents(session) {
  const current = session;
  if (typeof session.snapshotEvents === "function") return session.snapshotEvents();
  return current.events ?? [];
}
function streamText(frame) {
  return frame.type === "chunk" && frame.chunk.type === "text-delta" ? frame.chunk.text : void 0;
}
function approvalAuditEvent(event) {
  const candidate = event;
  if (typeof candidate.time !== "number" || !candidate.data) return void 0;
  if (candidate.type === "approval/asked" && typeof candidate.data.id === "string") {
    return {
      type: "approval/asked",
      time: candidate.time,
      data: { id: candidate.data.id, toolName: safeToolName(candidate.data.toolName) }
    };
  }
  if (candidate.type === "approval/decided" && typeof candidate.data.id === "string") {
    return { type: "approval/decided", time: candidate.time, data: { id: candidate.data.id } };
  }
  return void 0;
}
var RESOLVED_APPROVAL_TTL_MS = 10 * 60 * 1e3;
var MAX_RESOLVED_APPROVALS = 256;
function visibleSessionTitle(event) {
  const candidate = event;
  if (candidate.type !== "session/title" || typeof candidate.data?.title !== "string") return void 0;
  const title = candidate.data.title.replace(/\s+/g, " ").trim();
  return title ? title.slice(0, 120) : void 0;
}
function latestVisibleSessionTitle(session) {
  const events = sessionEvents(session);
  for (let index = events.length - 1; index >= 0; index -= 1) {
    const event = events[index];
    const title = visibleSessionTitle(event);
    if (title) return { title, updatedAt: event.time };
  }
  return void 0;
}
function desktopLaunch(config) {
  const configuredCommand = config.desktopCommand ?? process.env.XY_DEEPSEEK_PET_DESKTOP_COMMAND;
  const configuredEntry = config.desktopEntry ?? process.env.XY_DEEPSEEK_PET_DESKTOP_ENTRY;
  if (configuredCommand) return { command: configuredCommand, args: configuredEntry ? [configuredEntry] : [] };
  const installed = installedDesktop();
  if (installed) return installed;
  if (process.platform !== "darwin") return void 0;
  const repositoryRoot = resolve4(import.meta.dirname, "../../..");
  const command = resolve4(repositoryRoot, "packages/desktop/node_modules/electron/dist/Electron.app/Contents/MacOS/Electron");
  const entry = resolve4(repositoryRoot, "packages/desktop/dist/main.js");
  return existsSync2(command) && existsSync2(entry) ? { command, args: [entry] } : void 0;
}
function desktopResourceRoot(config) {
  return repositoryRootFromDesktopEntry(config.desktopEntry ?? process.env.XY_DEEPSEEK_PET_DESKTOP_ENTRY) ?? installedDesktop()?.resourceRoot;
}
var HarnessPetRuntime = class {
  constructor(ctx, config = {}, settings, harness = new DeepSeekHarnessAdapter(ctx)) {
    this.ctx = ctx;
    this.config = config;
    this.settings = settings;
    this.harness = harness;
    this.logger = ctx.logger("xy-deepseek-pet");
  }
  logger;
  token = randomBytes(32).toString("hex");
  authenticated = /* @__PURE__ */ new WeakSet();
  touched = /* @__PURE__ */ new Map();
  server;
  desktop;
  selected;
  snapshot = initialSnapshot();
  sessions = /* @__PURE__ */ new Map();
  lastAssistantText = /* @__PURE__ */ new Map();
  assistantStreams = /* @__PURE__ */ new Map();
  activeToolCalls = /* @__PURE__ */ new Map();
  pendingQuestionCalls = /* @__PURE__ */ new Map();
  pendingApprovals = /* @__PURE__ */ new Map();
  pendingApprovalAnswers = /* @__PURE__ */ new Map();
  resolvedApprovals = /* @__PURE__ */ new Map();
  pendingQuestionAnswers = /* @__PURE__ */ new Map();
  sessionActivities = /* @__PURE__ */ new Map();
  pendingCompletions = /* @__PURE__ */ new Map();
  activitySequence = 0;
  apiEventsAbort;
  apiEventsTask;
  sequence = 0;
  reactionTimer;
  stopped = false;
  lastClientOpen;
  pendingThemeImports = /* @__PURE__ */ new Map();
  async start() {
    if (this.server || this.stopped) return;
    this.selectLatest();
    for (const agent of this.harness.roots()) this.restoreSessionTitle(agent);
    this.server = new WebSocketServer({ host: "127.0.0.1", port: 0, maxPayload: MAX_WIRE_BYTES });
    this.server.on("connection", (socket) => this.accept(socket));
    await new Promise((resolveReady, reject) => {
      this.server?.once("listening", resolveReady);
      this.server?.once("error", reject);
    });
    this.snapshot = reducePetEvent(this.snapshot, { type: "bridge/connected" });
    this.startApiEventMirror();
    await this.writeRendezvous();
    if (this.config.autoLaunch === true || this.settings?.config.autoLaunch === true) this.openDesktop();
    this.logger.info("local desktop bridge ready");
  }
  async stop() {
    this.stopped = true;
    if (this.reactionTimer) clearTimeout(this.reactionTimer);
    for (const pending of this.pendingCompletions.values()) {
      if (pending.timer) clearTimeout(pending.timer);
    }
    this.pendingCompletions.clear();
    for (const pending of this.pendingThemeImports.values()) {
      clearTimeout(pending.timeout);
      pending.reject(new Error("Pet runtime stopped"));
    }
    this.pendingThemeImports.clear();
    this.apiEventsAbort?.abort();
    this.apiEventsAbort = void 0;
    await this.apiEventsTask;
    this.apiEventsTask = void 0;
    this.pendingApprovalAnswers.clear();
    this.resolvedApprovals.clear();
    this.pendingQuestionAnswers.clear();
    this.desktop?.kill();
    this.desktop = void 0;
    const server = this.server;
    this.server = void 0;
    const closeServer = server ? new Promise((resolveClosed) => {
      for (const client of server.clients) client.close(1001, "Plugin unloaded");
      server.close(() => resolveClosed());
    }) : Promise.resolve();
    await Promise.all([closeServer, this.removeRendezvous()]);
  }
  openDesktop() {
    if (!this.server) return false;
    if (this.authenticatedDesktop()) return true;
    if (this.desktop && this.desktop.exitCode === null && !this.desktop.killed) return true;
    const launch = desktopLaunch(this.config);
    if (!launch) {
      this.logger.warn("desktop executable is not installed for this platform");
      return false;
    }
    const address = this.server.address();
    if (!address || typeof address === "string") return false;
    const child = spawn(launch.command, launch.args, {
      stdio: ["pipe", "ignore", "pipe"],
      env: cleanElectronRuntimeEnv(process.env, { XY_DEEPSEEK_PET_CHILD: "1" })
    });
    let stderr = "";
    child.stderr?.setEncoding("utf8");
    child.stderr?.on("data", (chunk) => {
      stderr = `${stderr}${chunk}`.slice(-4096);
    });
    child.stdin?.end(`${JSON.stringify({ port: address.port, token: this.token })}
`);
    child.once("exit", (code, signal) => {
      if (this.desktop === child) this.desktop = void 0;
      if (code && code !== 0) {
        const detail = stderr.replace(/\s+/g, " ").trim().slice(-1e3);
        this.logger.warn(`desktop exited with code ${code}${detail ? `: ${detail}` : ""}`);
      } else if (signal && !child.killed) {
        this.logger.warn(`desktop exited after signal ${signal}`);
      }
    });
    child.once("error", (error) => this.logger.warn(`desktop launch failed: ${String(error)}`));
    this.desktop = child;
    return true;
  }
  desktopStatus() {
    return Boolean(this.authenticatedDesktop()) || Boolean(this.desktop && this.desktop.exitCode === null && !this.desktop.killed);
  }
  closeDesktop() {
    const socket = this.authenticatedDesktop();
    if (socket) {
      this.send(socket, { type: "quit" });
      return true;
    }
    if (this.desktop && this.desktop.exitCode === null && !this.desktop.killed) {
      return this.desktop.kill();
    }
    return false;
  }
  async importTheme(fileName, dataBase64) {
    if (extname(fileName).toLowerCase() !== ".zip" || dataBase64.length > 28e6) {
      throw new Error("Pet package must be a ZIP no larger than 20 MiB");
    }
    const bytes = Buffer.from(dataBase64, "base64");
    if (bytes.length < 4 || bytes.length > 20 * 1024 * 1024 || bytes.subarray(0, 2).toString("hex") !== "504b") {
      throw new Error("The selected file is not a valid ZIP package");
    }
    if (!this.authenticatedDesktop()) {
      this.openDesktop();
      await this.waitForDesktop(5e3);
    }
    const socket = this.authenticatedDesktop();
    if (!socket) throw new Error("Open the desktop pet before importing a pet package");
    const requestId = randomUUID();
    const directory = resolve4(homedir4(), ".xy-deepseek-pet", "imports");
    const archivePath = resolve4(directory, `${requestId}.zip`);
    await mkdir3(directory, { recursive: true, mode: 448 });
    await writeFile3(archivePath, bytes, { mode: 384 });
    return new Promise((resolveTheme, reject) => {
      const timeout = setTimeout(() => {
        this.pendingThemeImports.delete(requestId);
        void rm(archivePath, { force: true });
        reject(new Error("Desktop pet did not finish importing the package"));
      }, 2e4);
      this.pendingThemeImports.set(requestId, {
        resolve: (themeId) => {
          void rm(archivePath, { force: true });
          resolveTheme(themeId);
        },
        reject: (error) => {
          void rm(archivePath, { force: true });
          reject(error);
        },
        timeout
      });
      this.send(socket, { type: "theme-import", requestId, path: archivePath });
    });
  }
  async createLauncher(name2, iconId, fileName, dataBase64) {
    const packageRoot = resolve4(import.meta.dirname, "..");
    const reopenDesktop = process.platform === "darwin" && this.desktopStatus();
    try {
      if (reopenDesktop) {
        this.closeDesktop();
        await this.waitForDesktopClosed(5e3);
      }
      return createDesktopLauncher({ packageRoot, name: name2, iconId, fileName, dataBase64 });
    } finally {
      if (reopenDesktop) this.openDesktop();
    }
  }
  createFinderQuickAction() {
    const packageRoot = resolve4(import.meta.dirname, "..");
    return installFileQuickAction(packageRoot, launcherNodeExecutable());
  }
  async importThemeArchive(path, signal) {
    const archivePath = resolve4(path);
    if (extname(archivePath).toLowerCase() !== ".zip") throw new Error("Pet theme must be a ZIP file");
    const metadata = await lstat(archivePath);
    if (!metadata.isFile() || metadata.isSymbolicLink() || metadata.size <= 0 || metadata.size > 20 * 1024 * 1024) {
      throw new Error("Pet theme must be a regular ZIP file no larger than 20 MiB");
    }
    const bytes = await readFile3(archivePath, { signal });
    return this.importTheme(basename2(archivePath), bytes.toString("base64"));
  }
  onAgentCreated(agent) {
    this.touch(agent);
    this.selectLatest();
    this.restoreSessionTitle(agent);
  }
  onAgentDisposed(agent) {
    const sessionId = String(agent.id);
    this.cancelPendingCompletion(sessionId);
    this.clearApprovalAnswers((pending) => pending.sessionId === sessionId);
    this.clearQuestionAnswers((pending) => pending.sessionId === sessionId);
    this.touched.delete(String(agent.id));
    this.sessions.delete(String(agent.id));
    this.lastAssistantText.delete(String(agent.id));
    this.assistantStreams.delete(String(agent.id));
    this.activeToolCalls.delete(String(agent.id));
    this.pendingQuestionCalls.delete(String(agent.id));
    this.pendingApprovals.delete(String(agent.id));
    this.clearResolvedApprovals(String(agent.id));
    this.sessionActivities.delete(String(agent.id));
    if (this.selected === agent) this.selectLatest();
    this.publishAggregate();
  }
  onAgentStatus(agent, status) {
    if (!this.isRoot(agent)) return;
    this.touch(agent);
    this.selected = agent;
    if (this.reconcileApprovalAudit(agent.session)) this.publishCurrentActivity(String(agent.id), Date.now());
    if (status === "running") {
      this.cancelPendingCompletion(String(agent.id));
      this.cancelReaction();
      return;
    }
    const pendingCompletion = this.pendingCompletions.get(String(agent.id));
    if (pendingCompletion) {
      pendingCompletion.idleObserved = true;
      if (!pendingCompletion.timer) this.confirmCompletion(String(agent.id));
      return;
    }
    const summary = this.sessions.get(String(agent.id));
    if (summary?.state === "complete" || summary?.state === "error" || summary?.state === "needsInput") return;
    this.updateSession(String(agent.id), { state: "idle", unread: false, text: void 0 });
    this.publishAggregate();
  }
  onSessionEvent(session, event) {
    const agent = this.harness.getAgent(session.id);
    if (!agent || !this.isRoot(agent)) return;
    this.touch(agent);
    this.selected = agent;
    const sessionId = String(session.id);
    if (this.reconcileApprovalAudit(session)) this.publishCurrentActivity(sessionId, event.time);
    const legacyEvent = event;
    if (legacyEvent.type === "assistant/chunk") {
      if (legacyEvent.data?.chunk?.type === "text-delta" && typeof legacyEvent.data.chunk.text === "string" && typeof legacyEvent.time === "number") {
        this.onAssistantTextChunk(sessionId, legacyEvent.data.chunk.text, legacyEvent.time);
      }
      return;
    }
    const title = visibleSessionTitle(event);
    if (title) {
      this.updateSession(sessionId, { title, updatedAt: event.time });
      this.publishAggregate();
      return;
    }
    if (!this.sessions.get(sessionId)?.title) {
      const historicalTitle = latestVisibleSessionTitle(session);
      if (historicalTitle) this.updateSession(sessionId, historicalTitle);
    }
    const approval = approvalAuditEvent(event);
    if (approval?.type === "approval/asked") {
      if (this.wasApprovalResolved(sessionId, approval.data.id)) return;
      const approvals = this.pendingApprovals.get(sessionId) ?? /* @__PURE__ */ new Map();
      approvals.set(approval.data.id, approval.data.toolName);
      this.pendingApprovals.set(sessionId, approvals);
      this.publishAttentionState(sessionId, approval.time);
      return;
    }
    if (approval?.type === "approval/decided") {
      this.rememberResolvedApproval(sessionId, approval.data.id);
      this.pendingApprovals.get(sessionId)?.delete(approval.data.id);
      this.clearApprovalAnswers((pending) => pending.sessionId === sessionId && pending.approvalId === approval.data.id);
      this.publishCurrentActivity(sessionId, approval.time);
      return;
    }
    switch (event.type) {
      case "turn/start":
        this.cancelPendingCompletion(sessionId);
        this.cancelReaction();
        this.lastAssistantText.delete(sessionId);
        this.assistantStreams.delete(sessionId);
        this.activeToolCalls.delete(sessionId);
        this.pendingQuestionCalls.delete(sessionId);
        this.pendingApprovals.delete(sessionId);
        this.clearQuestionAnswers((pending) => pending.sessionId === sessionId);
        if (!this.isContinuingRound(sessionId)) this.sessionActivities.set(sessionId, []);
        this.appendActivity(sessionId, "thinking", "Thinking", event.time);
        this.updateSession(sessionId, { state: "thinking", unread: false, text: "Thinking", turn: event.data.turn, approval: void 0, question: void 0 });
        this.publish({ type: "agent/running", sessionId, turn: event.data.turn, time: event.time });
        break;
      case "tool/call":
        {
          this.cancelPendingCompletion(sessionId);
          this.assistantStreams.delete(sessionId);
          const callId = String(event.data.callId);
          const toolName = safeToolName(event.data.name);
          if (toolName === "ask_user_question" || toolName === "request_user_input") {
            const questions = this.pendingQuestionCalls.get(sessionId) ?? /* @__PURE__ */ new Set();
            questions.add(callId);
            this.pendingQuestionCalls.set(sessionId, questions);
            this.publishAttentionState(sessionId, event.time);
            break;
          }
          const tools = this.activeToolCalls.get(sessionId) ?? /* @__PURE__ */ new Map();
          tools.set(callId, toolName);
          this.activeToolCalls.set(sessionId, tools);
          const text = boundedStatusText(`Using ${toolName}`) ?? "Working";
          this.appendActivity(sessionId, "tool", text, event.time, `tool:${callId}`);
          this.updateSession(sessionId, { state: "working", text, turn: event.data.turn });
          this.publish({ type: "step/working", sessionId, text, time: event.time });
        }
        break;
      case "tool/result": {
        this.cancelPendingCompletion(sessionId);
        const callId = toolResultCallId(event);
        if (callId) {
          this.activeToolCalls.get(sessionId)?.delete(callId);
          this.pendingQuestionCalls.get(sessionId)?.delete(callId);
        }
        this.publishCurrentActivity(sessionId, event.time);
        break;
      }
      case "assistant/message": {
        this.cancelPendingCompletion(sessionId);
        const activityText = visibleAssistantText(event);
        const text = boundedStatusText(activityText);
        if (text && activityText) {
          this.lastAssistantText.set(sessionId, text);
          this.upsertAssistantActivity(sessionId, activityText, event.time);
          this.updateSession(sessionId, { text });
          this.publish({ type: "assistant/text", sessionId, text, time: event.time });
        }
        break;
      }
      case "turn/end":
        if (event.data.reason.kind === "completed") {
          if (this.hasPendingContinuation(sessionId)) {
            this.publishCurrentActivity(sessionId, event.time);
            break;
          }
          const text = this.lastAssistantText.get(sessionId) ?? "Done";
          this.queueCompletion(agent, text, event.time);
        } else if (event.data.reason.kind === "blocked") {
          this.appendActivity(sessionId, "needsInput", "Needs your input", event.time);
          this.updateSession(sessionId, { state: "needsInput", unread: true, text: "Needs your input" });
          this.publish({ type: "agent/needs-input", sessionId, text: "Needs your input", time: event.time });
        } else if (event.data.reason.kind === "error") {
          this.clearSessionContinuation(sessionId);
          this.appendActivity(sessionId, "error", "Something went wrong", event.time);
          this.updateSession(sessionId, { state: "error", unread: true, text: "Something went wrong" });
          this.publish({ type: "agent/error", sessionId, text: "Something went wrong", time: event.time });
        } else {
          this.clearSessionContinuation(sessionId);
          this.updateSession(sessionId, { state: "idle", unread: false, text: void 0 });
          this.publishAggregate();
        }
        break;
    }
  }
  onAssistantStream(agent, frame) {
    if (!this.isRoot(agent)) return;
    this.touch(agent);
    this.selected = agent;
    const sessionId = String(agent.id);
    if (frame.type === "start") {
      this.assistantStreams.delete(sessionId);
      this.cancelPendingCompletion(sessionId);
      return;
    }
    if (frame.type !== "chunk") return;
    const delta = streamText(frame);
    if (!delta) return;
    this.onAssistantTextChunk(sessionId, delta, frame.time);
  }
  onAssistantTextChunk(sessionId, delta, time) {
    this.cancelPendingCompletion(sessionId);
    const stream = `${this.assistantStreams.get(sessionId) ?? ""}${delta}`.slice(0, MAX_ACTIVITY_TEXT);
    this.assistantStreams.set(sessionId, stream);
    const visibleStream = stripThinkBlocks(stream);
    const activityText = boundedActivityText(visibleStream);
    const text = boundedStatusText(visibleStream);
    if (!text || !activityText) return;
    this.lastAssistantText.set(sessionId, text);
    this.upsertAssistantActivity(sessionId, activityText, time);
    this.updateSession(sessionId, { text });
    this.publish({ type: "assistant/text", sessionId, text, time });
  }
  publishAttentionState(sessionId, time) {
    const answer = [...this.pendingApprovalAnswers.values()].reverse().find((pending) => pending.sessionId === sessionId);
    const approval = answer?.toolName ?? [...this.pendingApprovals.get(sessionId)?.values() ?? []].at(-1);
    const pendingQuestion = [...this.pendingQuestionAnswers.values()].reverse().find((pending) => pending.sessionId === sessionId);
    const text = approval ? `Approval required: ${approval}` : pendingQuestion ? "Choice required" : "Waiting for your answer";
    this.appendActivity(sessionId, "needsInput", text, time);
    this.updateSession(sessionId, {
      state: "needsInput",
      unread: true,
      text,
      approval: answer ? { requestId: answer.requestId, toolName: answer.toolName } : void 0,
      question: !approval && pendingQuestion ? { requestId: pendingQuestion.requestId, questions: pendingQuestion.questions } : void 0
    });
    this.publish({ type: "agent/needs-input", sessionId, text, time });
  }
  publishCurrentActivity(sessionId, time) {
    const hasQuestions = Boolean(this.pendingQuestionCalls.get(sessionId)?.size);
    const hasApprovals = Boolean(this.pendingApprovals.get(sessionId)?.size);
    const hasQuestionAnswer = [...this.pendingQuestionAnswers.values()].some((pending) => pending.sessionId === sessionId);
    if (hasQuestions || hasApprovals || hasQuestionAnswer) return this.publishAttentionState(sessionId, time);
    const activeTool = [...this.activeToolCalls.get(sessionId)?.values() ?? []].at(-1);
    if (activeTool) {
      const text = boundedStatusText(`Using ${activeTool}`) ?? "Working";
      this.updateSession(sessionId, { state: "working", unread: false, text });
      this.publish({ type: "step/working", sessionId, text, time });
      return;
    }
    const turn = this.sessions.get(sessionId)?.turn;
    this.appendActivity(sessionId, "thinking", "Thinking", time);
    this.updateSession(sessionId, { state: "thinking", unread: false, text: "Thinking", approval: void 0, question: void 0 });
    this.publish({ type: "agent/running", sessionId, ...turn !== void 0 ? { turn } : {}, time });
  }
  startApiEventMirror() {
    const apiProxy = this.harness.apiProxy();
    if (!apiProxy || this.apiEventsTask) return;
    const controller = new AbortController();
    this.apiEventsAbort = controller;
    this.apiEventsTask = this.consumeApiEvents(apiProxy, controller.signal);
  }
  async consumeApiEvents(apiProxy, signal) {
    try {
      const request = { rpcId: randomUUID(), payload: {} };
      for await (const frame of apiProxy.events.mux(request, signal)) this.onApiFrame(frame);
    } catch {
      if (!signal.aborted && !this.stopped) this.logger.warn("official Harness interaction mirror stopped");
    }
  }
  onApiFrame(frame) {
    const payload = frame.payload;
    if (payload.type === "approval/requested") {
      if (typeof payload.sessionId !== "string" || typeof payload.approvalId !== "string") return;
      const sessionId = payload.sessionId;
      if (this.wasApprovalResolved(sessionId, payload.approvalId)) return;
      const agent = this.harness.roots().find((candidate) => String(candidate.id) === sessionId);
      if (!agent || !this.isRoot(agent)) return;
      const requestId = String(frame.rpcId);
      this.pendingApprovalAnswers.set(requestId, {
        requestId,
        sessionId,
        approvalId: payload.approvalId,
        rpcId: frame.rpcId,
        toolName: safeToolName(payload.toolName)
      });
      const approvals = this.pendingApprovals.get(sessionId) ?? /* @__PURE__ */ new Map();
      approvals.set(String(payload.approvalId), safeToolName(payload.toolName));
      this.pendingApprovals.set(sessionId, approvals);
      this.publishAttentionState(sessionId, Date.now());
      return;
    }
    if (payload.type === "approval/resolved") {
      if (typeof payload.sessionId !== "string" || typeof payload.approvalId !== "string") return;
      const sessionId = payload.sessionId;
      this.rememberResolvedApproval(sessionId, payload.approvalId);
      this.pendingApprovals.get(sessionId)?.delete(payload.approvalId);
      this.clearApprovalAnswers((pending) => pending.sessionId === sessionId && pending.approvalId === payload.approvalId);
      this.publishCurrentActivity(sessionId, Date.now());
      return;
    }
    if (payload.type === "question/requested") {
      if (typeof payload.sessionId !== "string") return;
      const questions = sanitizeQuestions(payload.questions);
      if (!questions) return;
      const sessionId = payload.sessionId;
      const agent = this.harness.roots().find((candidate) => String(candidate.id) === sessionId);
      if (!agent || !this.isRoot(agent)) return;
      const requestId = String(frame.rpcId);
      this.pendingQuestionAnswers.set(requestId, { requestId, sessionId, rpcId: frame.rpcId, questions });
      this.publishAttentionState(sessionId, Date.now());
      return;
    }
    if (payload.type === "question/resolved") {
      if (typeof payload.sessionId !== "string" || typeof payload.questionRpcId !== "string") return;
      const sessionId = payload.sessionId;
      this.clearQuestionAnswers((pending) => pending.sessionId === sessionId && pending.rpcId === payload.questionRpcId);
      this.pendingQuestionCalls.delete(sessionId);
      this.publishCurrentActivity(sessionId, Date.now());
    }
  }
  async answerQuestion(socket, message) {
    const pending = this.pendingQuestionAnswers.get(message.requestId);
    if (!pending || this.authenticatedDesktop() !== socket || pending.sessionId !== message.sessionId || !this.validQuestionAnswers(pending.questions, message.answers)) {
      this.send(socket, { type: "question-result", requestId: message.requestId, ok: false, error: "Question is no longer available or the answer is invalid." });
      return;
    }
    try {
      const answers = message.answers.map((answer) => ({
        id: answer.id,
        selected: [...answer.selected],
        ...answer.custom ? { custom: answer.custom.trim() } : {}
      }));
      if (pending.resolve) {
        pending.resolve({ answers });
        this.clearQuestionAnswers((entry) => entry.requestId === pending.requestId);
        this.pendingQuestionCalls.delete(pending.sessionId);
        this.publishCurrentActivity(pending.sessionId, Date.now());
        this.send(socket, { type: "question-result", requestId: message.requestId, ok: true });
        return;
      }
      const apiProxy = this.harness.apiProxy();
      if (!apiProxy) throw new Error("official API Proxy is unavailable");
      if (!pending.rpcId) throw new Error("legacy API request is unavailable");
      const receipt = await apiProxy.respond({
        type: "client-response",
        rpcId: pending.rpcId,
        result: { ok: true, value: { sessionId: pending.sessionId, answer: { answers } } }
      });
      if (!receipt.accepted) throw new Error("not pending");
      this.clearQuestionAnswers((entry) => entry.requestId === pending.requestId);
      this.pendingQuestionCalls.delete(pending.sessionId);
      this.publishCurrentActivity(pending.sessionId, Date.now());
      this.send(socket, { type: "question-result", requestId: message.requestId, ok: true });
    } catch {
      this.send(socket, { type: "question-result", requestId: message.requestId, ok: false, error: "Question is no longer available." });
    }
  }
  validQuestionAnswers(questions, answers) {
    if (answers.length !== questions.length) return false;
    return questions.every((question, index) => {
      const answer = answers[index];
      if (!answer || answer.id !== question.id || new Set(answer.selected).size !== answer.selected.length) return false;
      const labels = new Set((question.options ?? []).map((option) => option.label));
      if (answer.selected.some((label) => !labels.has(label))) return false;
      const custom = answer.custom?.trim();
      if (!question.multiSelect && answer.selected.length > 1) return false;
      if (!question.multiSelect && answer.selected.length > 0 && custom) return false;
      return answer.selected.length > 0 || Boolean(custom);
    });
  }
  async decideApproval(socket, message) {
    const pending = this.pendingApprovalAnswers.get(message.requestId);
    if (!pending || this.authenticatedDesktop() !== socket || pending.sessionId !== message.sessionId) {
      this.send(socket, { type: "approval-result", requestId: message.requestId, ok: false, error: "Approval request is no longer available." });
      return;
    }
    try {
      if (pending.resolve) {
        pending.resolve(message.outcome);
        this.rememberResolvedApproval(pending.sessionId, pending.approvalId);
        this.clearApprovalAnswers((entry) => entry.requestId === pending.requestId);
        this.pendingApprovals.get(pending.sessionId)?.delete(String(pending.approvalId));
        this.publishCurrentActivity(pending.sessionId, Date.now());
        this.send(socket, { type: "approval-result", requestId: message.requestId, ok: true });
        return;
      }
      const apiProxy = this.harness.apiProxy();
      if (!apiProxy) throw new Error("official API Proxy is unavailable");
      if (!pending.rpcId) throw new Error("legacy API request is unavailable");
      const receipt = await apiProxy.respond({
        type: "client-response",
        rpcId: pending.rpcId,
        result: {
          ok: true,
          value: {
            sessionId: pending.sessionId,
            approvalId: pending.approvalId,
            outcome: message.outcome
          }
        }
      });
      if (!receipt.accepted) throw new Error("not pending");
      this.rememberResolvedApproval(pending.sessionId, pending.approvalId);
      this.clearApprovalAnswers((entry) => entry.requestId === pending.requestId);
      this.pendingApprovals.get(pending.sessionId)?.delete(String(pending.approvalId));
      this.publishCurrentActivity(pending.sessionId, Date.now());
      this.send(socket, { type: "approval-result", requestId: message.requestId, ok: true });
    } catch {
      this.send(socket, { type: "approval-result", requestId: message.requestId, ok: false, error: "Approval request is no longer available." });
    }
  }
  clearApprovalAnswers(predicate) {
    for (const pending of [...this.pendingApprovalAnswers.values()]) {
      if (predicate(pending)) this.pendingApprovalAnswers.delete(pending.requestId);
    }
  }
  reconcileApprovalAudit(session) {
    const sessionId = String(session.id);
    const pendingIds = new Set(this.pendingApprovals.get(sessionId)?.keys() ?? []);
    for (const pending of this.pendingApprovalAnswers.values()) {
      if (pending.sessionId === sessionId) pendingIds.add(pending.approvalId);
    }
    if (pendingIds.size === 0) return false;
    const decided = /* @__PURE__ */ new Set();
    for (const event of sessionEvents(session)) {
      const approval = approvalAuditEvent(event);
      if (approval?.type === "approval/decided" && pendingIds.has(approval.data.id)) decided.add(approval.data.id);
    }
    if (decided.size === 0) return false;
    const approvals = this.pendingApprovals.get(sessionId);
    for (const approvalId of decided) {
      this.rememberResolvedApproval(sessionId, approvalId);
      approvals?.delete(approvalId);
    }
    if (approvals?.size === 0) this.pendingApprovals.delete(sessionId);
    this.clearApprovalAnswers((pending) => pending.sessionId === sessionId && decided.has(pending.approvalId));
    return true;
  }
  approvalKey(sessionId, approvalId) {
    return `${sessionId}\0${approvalId}`;
  }
  rememberResolvedApproval(sessionId, approvalId, time = Date.now()) {
    const key = this.approvalKey(sessionId, approvalId);
    this.resolvedApprovals.delete(key);
    this.resolvedApprovals.set(key, time);
    while (this.resolvedApprovals.size > MAX_RESOLVED_APPROVALS) {
      const oldest = this.resolvedApprovals.keys().next().value;
      if (oldest === void 0) break;
      this.resolvedApprovals.delete(oldest);
    }
  }
  wasApprovalResolved(sessionId, approvalId, now = Date.now()) {
    const key = this.approvalKey(sessionId, approvalId);
    const resolvedAt = this.resolvedApprovals.get(key);
    if (resolvedAt === void 0) return false;
    if (now - resolvedAt <= RESOLVED_APPROVAL_TTL_MS) return true;
    this.resolvedApprovals.delete(key);
    return false;
  }
  clearResolvedApprovals(sessionId) {
    const prefix = `${sessionId}\0`;
    for (const key of this.resolvedApprovals.keys()) {
      if (key.startsWith(prefix)) this.resolvedApprovals.delete(key);
    }
  }
  clearQuestionAnswers(predicate) {
    for (const pending of [...this.pendingQuestionAnswers.values()]) {
      if (predicate(pending)) this.pendingQuestionAnswers.delete(pending.requestId);
    }
  }
  onAgentError(agent) {
    if (agent !== this.selected && !this.isRoot(agent)) return;
    this.selected = agent;
    this.updateSession(String(agent.id), { state: "error", unread: true, text: "Something went wrong" });
    this.publish({ type: "agent/error", sessionId: String(agent.id), text: "Something went wrong" });
  }
  async onApprovalRequest(request, next) {
    const agent = request.agent;
    if (!agent || !this.isRoot(agent) || !this.server) return next();
    const sessionId = String(agent.id);
    const requestId = randomUUID();
    let resolvePending;
    const answer = new Promise((resolve5) => {
      resolvePending = resolve5;
    });
    const pending = {
      requestId,
      sessionId,
      approvalId: requestId,
      toolName: safeToolName(request.toolName),
      ...resolvePending ? { resolve: resolvePending } : {}
    };
    this.pendingApprovalAnswers.set(requestId, pending);
    const approvals = this.pendingApprovals.get(sessionId) ?? /* @__PURE__ */ new Map();
    approvals.set(requestId, pending.toolName);
    this.pendingApprovals.set(sessionId, approvals);
    this.publishAttentionState(sessionId, Date.now());
    const onAbort = () => resolvePending?.("cancelled");
    request.signal?.addEventListener("abort", onAbort, { once: true });
    try {
      const delegated = Promise.resolve().then(next).catch(() => "unavailable");
      const outcome = await delegated.then((value) => value === "unavailable" ? answer : value);
      return outcome;
    } finally {
      request.signal?.removeEventListener("abort", onAbort);
      this.clearApprovalAnswers((entry) => entry.requestId === requestId);
      this.pendingApprovals.get(sessionId)?.delete(requestId);
      if (this.pendingApprovals.get(sessionId)?.size === 0) this.pendingApprovals.delete(sessionId);
      this.publishCurrentActivity(sessionId, Date.now());
    }
  }
  async onUserQuestionRequest(request, next) {
    const agent = request.agent;
    if (!agent || !this.isRoot(agent) || !this.server) return next();
    const questions = sanitizeQuestions(request.questions);
    if (!questions) return next();
    const sessionId = String(agent.id);
    const requestId = randomUUID();
    let resolvePending;
    const answer = new Promise((resolve5) => {
      resolvePending = resolve5;
    });
    const pending = { requestId, sessionId, questions, ...resolvePending ? { resolve: resolvePending } : {} };
    this.pendingQuestionAnswers.set(requestId, pending);
    const callId = request.wait?.callId;
    if (callId) {
      const calls = this.pendingQuestionCalls.get(sessionId) ?? /* @__PURE__ */ new Set();
      calls.add(String(callId));
      this.pendingQuestionCalls.set(sessionId, calls);
    }
    this.publishAttentionState(sessionId, Date.now());
    const onAbort = () => resolvePending?.({ answers: [] });
    request.signal?.addEventListener("abort", onAbort, { once: true });
    try {
      const delegated = Promise.resolve().then(next).catch(() => void 0);
      return await delegated.then((value) => value ?? answer);
    } finally {
      request.signal?.removeEventListener("abort", onAbort);
      this.clearQuestionAnswers((entry) => entry.requestId === requestId);
      if (callId) this.pendingQuestionCalls.get(sessionId)?.delete(String(callId));
      this.publishCurrentActivity(sessionId, Date.now());
    }
  }
  accept(socket) {
    const authTimer = setTimeout(() => socket.close(1008, "Authentication required"), 2e3);
    socket.on("message", (data) => {
      const byteLength = Array.isArray(data) ? data.reduce((total, part) => total + part.byteLength, 0) : data.byteLength;
      if (byteLength > MAX_WIRE_BYTES) return socket.close(1009, "Message too large");
      let value;
      try {
        value = JSON.parse(data.toString());
      } catch {
        return socket.close(1003, "Invalid JSON");
      }
      if (!isBridgeClientMessage(value)) return socket.close(1008, "Invalid message");
      if (!this.authenticated.has(socket)) {
        if (value.type !== "auth" || !authMatches(value.token, this.token)) return socket.close(1008, "Authentication failed");
        clearTimeout(authTimer);
        this.authenticated.add(socket);
        this.send(socket, { type: "snapshot", snapshot: this.snapshot });
        return;
      }
      if (value.type === "chat") void this.submitChat(socket, value.requestId, value.text, value.sessionId, value.images);
      if (value.type === "approval-decision") void this.decideApproval(socket, value);
      if (value.type === "question-answer") void this.answerQuestion(socket, value);
      if (value.type === "focus") this.openDesktop();
      if (value.type === "acknowledge") this.acknowledge(value.sessionId);
      if (value.type === "open-client") this.openClient(value.sessionId);
      if (value.type === "treasure-found") {
        void this.settings?.recordTreasureFound().catch(() => this.logger.warn("could not persist treasure count"));
      }
      if (value.type === "shutdown-service") this.shutdownOwnedService();
      if (value.type === "theme-import-result") this.resolveThemeImport(value);
    });
    socket.once("close", () => {
      clearTimeout(authTimer);
    });
  }
  async submitChat(socket, requestId, text, sessionId, images = []) {
    const agent = sessionId ? this.harness.roots().find((candidate) => String(candidate.id) === sessionId) : this.selectLatest();
    if (agent && !this.isRoot(agent)) {
      this.send(socket, { type: "chat-result", requestId, ok: false, error: "The selected session is not eligible." });
      return;
    }
    if (!agent) {
      this.send(socket, { type: "chat-result", requestId, ok: false, error: "No active Harness session." });
      return;
    }
    try {
      if (images.length) {
        const apiProxy = this.harness.apiProxy();
        if (!apiProxy) throw new Error("official API Proxy is unavailable");
        const content = [
          ...text.trim() ? [{ type: "text", text: text.trim() }] : [],
          ...images
        ];
        const response = await apiProxy.sessions.prompt({
          rpcId: randomUUID(),
          payload: { sessionId: String(agent.id), mode: "queue", content }
        });
        if (!response.result.ok) throw new Error(response.result.error.message);
      } else {
        agent.followup(createUserMessage({
          content: [{ type: "text", text: text.trim() }],
          source: { kind: "user" }
        }));
      }
      this.touch(agent);
      this.acknowledge(String(agent.id));
      this.send(socket, { type: "chat-result", requestId, ok: true });
    } catch (error) {
      this.send(socket, {
        type: "chat-result",
        requestId,
        ok: false,
        error: error instanceof Error ? error.message : "Harness rejected the message."
      });
    }
  }
  publish(event) {
    const reduced = reducePetEvent(this.snapshot, event);
    if ("sessionId" in event) {
      const { turn: _staleTurn, ...withoutTurn } = reduced;
      const turn = this.sessions.get(event.sessionId)?.turn;
      this.snapshot = {
        ...withoutTurn,
        ...turn !== void 0 ? { turn } : {},
        sessions: this.sortedSessions()
      };
    } else {
      this.snapshot = { ...reduced, sessions: this.sortedSessions() };
    }
    this.broadcast();
  }
  publishAggregate() {
    const summaries = this.sortedSessions();
    const active = summaries.find((entry) => entry.state === "needsInput") ?? summaries.find((entry) => entry.state === "error" && entry.unread) ?? summaries.find((entry) => entry.state === "working") ?? summaries.find((entry) => entry.state === "thinking");
    const nextState = active?.state ?? "idle";
    const { sessionId: _sessionId, text: _text, turn: _turn, ...snapshotBase } = this.snapshot;
    const activeFields = active ? {
      sessionId: active.id,
      ...active.text ? { text: active.text } : {},
      ...active.turn !== void 0 ? { turn: active.turn } : {}
    } : {};
    this.snapshot = {
      ...snapshotBase,
      state: nextState,
      connected: true,
      sequence: this.snapshot.sequence + 1,
      time: Date.now(),
      sessions: summaries,
      ...activeFields
    };
    this.broadcast();
  }
  broadcast() {
    const message = { type: "snapshot", snapshot: this.snapshot };
    for (const client of this.server?.clients ?? []) {
      if (client.readyState === WebSocket.OPEN && this.authenticated.has(client)) this.send(client, message);
    }
  }
  updateSession(id, patch) {
    const previous = this.sessions.get(id);
    this.sessions.set(id, {
      id,
      title: patch.title ?? previous?.title ?? "",
      state: patch.state ?? previous?.state ?? "idle",
      unread: patch.unread ?? previous?.unread ?? false,
      updatedAt: patch.updatedAt ?? Date.now(),
      ...patch.text !== void 0 ? { text: patch.text } : previous?.text ? { text: previous.text } : {},
      ...patch.turn !== void 0 ? { turn: patch.turn } : previous?.turn !== void 0 ? { turn: previous.turn } : {},
      ...this.sessionActivities.get(id)?.length ? { activities: [...this.sessionActivities.get(id)] } : {},
      ...patch.approval !== void 0 ? { approval: patch.approval } : previous?.approval ? { approval: previous.approval } : {},
      ...patch.question !== void 0 ? { question: patch.question } : previous?.question ? { question: previous.question } : {}
    });
    if (patch.text === void 0 && Object.prototype.hasOwnProperty.call(patch, "text")) {
      const current = this.sessions.get(id);
      delete current.text;
    }
    if (patch.approval === void 0 && Object.prototype.hasOwnProperty.call(patch, "approval")) {
      const current = this.sessions.get(id);
      delete current.approval;
    }
    if (patch.question === void 0 && Object.prototype.hasOwnProperty.call(patch, "question")) {
      const current = this.sessions.get(id);
      delete current.question;
    }
  }
  appendActivity(sessionId, kind, text, time, id = `${kind}:${++this.activitySequence}`) {
    const bounded = boundedActivityText(text);
    if (!bounded) return;
    const activities = this.sessionActivities.get(sessionId) ?? [];
    const previous = activities.at(-1);
    if (previous?.kind === kind && previous.text === bounded && kind !== "tool") return;
    const next = [...activities.filter((activity) => activity.id !== id), { id, kind, text: bounded, time }].slice(-MAX_SESSION_ACTIVITIES);
    this.sessionActivities.set(sessionId, next);
  }
  isContinuingRound(sessionId) {
    const state = this.sessions.get(sessionId)?.state;
    return state === "thinking" || state === "working" || state === "needsInput";
  }
  hasPendingContinuation(sessionId) {
    return Boolean(this.activeToolCalls.get(sessionId)?.size) || Boolean(this.pendingQuestionCalls.get(sessionId)?.size) || Boolean(this.pendingApprovals.get(sessionId)?.size) || [...this.pendingApprovalAnswers.values()].some((entry) => entry.sessionId === sessionId) || [...this.pendingQuestionAnswers.values()].some((entry) => entry.sessionId === sessionId);
  }
  clearSessionContinuation(sessionId) {
    this.clearApprovalAnswers((pending) => pending.sessionId === sessionId);
    this.clearQuestionAnswers((pending) => pending.sessionId === sessionId);
    this.activeToolCalls.delete(sessionId);
    this.pendingQuestionCalls.delete(sessionId);
    this.pendingApprovals.delete(sessionId);
    this.updateSession(sessionId, { approval: void 0, question: void 0 });
  }
  queueCompletion(agent, text, time) {
    const sessionId = String(agent.id);
    this.cancelPendingCompletion(sessionId);
    const pending = {
      agent,
      text,
      time,
      idleObserved: agent.status === "idle",
      timer: void 0
    };
    pending.timer = setTimeout(() => this.confirmCompletion(sessionId), COMPLETION_SETTLE_MS);
    this.pendingCompletions.set(sessionId, pending);
  }
  confirmCompletion(sessionId) {
    const pending = this.pendingCompletions.get(sessionId);
    if (!pending) return;
    pending.timer = void 0;
    if (this.stopped) {
      this.pendingCompletions.delete(sessionId);
      return;
    }
    if (!pending.idleObserved && pending.agent.status !== "idle") return;
    this.pendingCompletions.delete(sessionId);
    if (this.hasPendingContinuation(sessionId)) return;
    this.appendActivity(sessionId, "complete", "Done", pending.time);
    this.updateSession(sessionId, { state: "complete", unread: true, text: pending.text });
    this.publish({ type: "turn/complete", sessionId, text: pending.text, time: pending.time });
    this.scheduleIdle(pending.agent);
  }
  cancelPendingCompletion(sessionId) {
    const pending = this.pendingCompletions.get(sessionId);
    if (!pending) return;
    if (pending.timer) clearTimeout(pending.timer);
    this.pendingCompletions.delete(sessionId);
  }
  upsertAssistantActivity(sessionId, text, time) {
    const previous = this.sessionActivities.get(sessionId)?.at(-1);
    const id = previous?.kind === "assistant" ? previous.id : `assistant:${++this.activitySequence}`;
    this.appendActivity(sessionId, "assistant", text, time, id);
  }
  sortedSessions() {
    const priority = {
      needsInput: 6,
      error: 5,
      complete: 4,
      working: 3,
      thinking: 2,
      walk: 1,
      idle: 0,
      sleep: 0,
      offline: 0
    };
    return [...this.sessions.values()].sort((a, b) => priority[b.state] - priority[a.state] || b.updatedAt - a.updatedAt).slice(0, 64).map((entry, index) => {
      if (index < 3 || !entry.activities) return entry;
      const { activities: _activities, ...summary } = entry;
      return summary;
    });
  }
  acknowledge(sessionId) {
    const summary = this.sessions.get(sessionId);
    if (!summary) return;
    this.updateSession(sessionId, {
      unread: false,
      ...summary.state === "complete" || summary.state === "error" ? { state: "idle", text: void 0 } : {}
    });
    this.publishAggregate();
  }
  openClient(sessionId) {
    if (sessionId) this.acknowledge(sessionId);
    const now = Date.now();
    const target = sessionId ?? "";
    if (this.lastClientOpen?.target === target && now - this.lastClientOpen.at < 5e3) return;
    this.lastClientOpen = { target, at: now };
    const url = this.config.clientUrl ?? process.env.XY_DEEPSEEK_PET_CLIENT_URL ?? "http://127.0.0.1:3080";
    const launch = process.platform === "darwin" ? { command: "open", args: [url] } : process.platform === "win32" ? { command: "cmd.exe", args: ["/d", "/s", "/c", "start", "", url] } : { command: "xdg-open", args: [url] };
    const child = spawn(launch.command, launch.args, { stdio: "ignore", windowsHide: true });
    child.unref();
  }
  openSettings() {
    const now = Date.now();
    if (this.lastClientOpen?.target === "settings" && now - this.lastClientOpen.at < 5e3) return;
    this.lastClientOpen = { target: "settings", at: now };
    const url = petSettingsUrl(this.config.clientUrl ?? process.env.XY_DEEPSEEK_PET_CLIENT_URL ?? "http://127.0.0.1:3080");
    const launch = process.platform === "darwin" ? { command: "open", args: [url] } : process.platform === "win32" ? { command: "cmd.exe", args: ["/d", "/s", "/c", "start", "", url] } : { command: "xdg-open", args: [url] };
    const child = spawn(launch.command, launch.args, { stdio: "ignore", windowsHide: true });
    child.unref();
  }
  shutdownOwnedService() {
    if (process.env.XY_DEEPSEEK_PET_SERVICE_OWNER !== "launcher") {
      this.logger.warn("ignored service shutdown request for an externally owned process");
      return;
    }
    this.logger.info("launcher-owned Harness service is stopping");
    setTimeout(() => process.kill(process.pid, "SIGTERM"), 50).unref();
  }
  send(socket, message) {
    socket.send(JSON.stringify(message));
  }
  authenticatedDesktop() {
    return [...this.server?.clients ?? []].find((socket) => socket.readyState === WebSocket.OPEN && this.authenticated.has(socket));
  }
  waitForDesktop(timeoutMs) {
    if (this.authenticatedDesktop()) return Promise.resolve();
    return new Promise((resolveWait, reject) => {
      const startedAt = Date.now();
      const interval = setInterval(() => {
        if (this.authenticatedDesktop()) {
          clearInterval(interval);
          resolveWait();
        } else if (Date.now() - startedAt >= timeoutMs) {
          clearInterval(interval);
          reject(new Error("Desktop pet could not be opened"));
        }
      }, 100);
    });
  }
  waitForDesktopClosed(timeoutMs) {
    if (!this.desktopStatus()) return Promise.resolve();
    return new Promise((resolveWait, reject) => {
      const deadline = Date.now() + timeoutMs;
      const interval = setInterval(() => {
        if (!this.desktopStatus()) {
          clearInterval(interval);
          resolveWait();
        } else if (Date.now() >= deadline) {
          clearInterval(interval);
          reject(new Error("Close the desktop pet before replacing its macOS shortcut."));
        }
      }, 50);
    });
  }
  resolveThemeImport(message) {
    const pending = this.pendingThemeImports.get(message.requestId);
    if (!pending) return;
    clearTimeout(pending.timeout);
    this.pendingThemeImports.delete(message.requestId);
    if (message.ok) pending.resolve(message.themeId);
    else pending.reject(new Error(message.error));
  }
  scheduleIdle(agent) {
    this.cancelReaction();
    this.reactionTimer = setTimeout(() => {
      if (!this.stopped && this.selected === agent && agent.status === "idle") {
        this.publishAggregate();
      }
    }, REACTION_MS);
  }
  cancelReaction() {
    if (this.reactionTimer) clearTimeout(this.reactionTimer);
    this.reactionTimer = void 0;
  }
  touch(agent) {
    this.touched.set(String(agent.id), ++this.sequence);
  }
  restoreSessionTitle(agent) {
    const title = latestVisibleSessionTitle(agent.session);
    if (title) this.updateSession(String(agent.id), title);
  }
  isRoot(agent) {
    return this.harness.isRoot(agent);
  }
  selectLatest() {
    const roots = this.harness.roots();
    roots.sort((a, b) => (this.touched.get(String(a.id)) ?? 0) - (this.touched.get(String(b.id)) ?? 0));
    this.selected = roots.at(-1);
    return this.selected;
  }
  rendezvousPath() {
    return this.config.rendezvousPath ?? resolve4(homedir4(), ".xy-deepseek-pet", "bridge.json");
  }
  async writeRendezvous() {
    const address = this.server?.address();
    if (!address || typeof address === "string") return;
    const path = this.rendezvousPath();
    await mkdir3(dirname2(path), { recursive: true, mode: 448 });
    try {
      const existing = JSON.parse(await readFile3(path, "utf8"));
      const ownedByThisRuntime = existing.pid === process.pid && existing.token === this.token;
      if (!ownedByThisRuntime && processAlive(existing.pid)) {
        this.logger.warn("kept rendezvous descriptor owned by another live Harness process");
        return;
      }
    } catch {
    }
    await writeFile3(path, `${JSON.stringify({
      version: 1,
      pid: process.pid,
      port: address.port,
      token: this.token,
      serviceOwned: process.env.XY_DEEPSEEK_PET_SERVICE_OWNER === "launcher",
      clientUrl: this.config.clientUrl ?? "http://127.0.0.1:3080"
    })}
`, { mode: 384 });
  }
  async removeRendezvous() {
    const path = this.rendezvousPath();
    try {
      const existing = JSON.parse(await readFile3(path, "utf8"));
      if (existing.pid !== process.pid || existing.token !== this.token) return;
      await rm(path, { force: true });
    } catch {
    }
  }
};
async function apply(ctx, config = {}) {
  const menuRegistry = new PetMenuRegistry(ctx);
  const settings = new PetSettingsController(desktopResourceRoot(config), menuRegistry);
  await settings.initialize();
  const harness = new DeepSeekHarnessAdapter(ctx);
  const runtime = new HarnessPetRuntime(ctx, config, settings, harness);
  registerPetAgentCapabilities(ctx, runtime, settings);
  new PetSettingsGateway(ctx, settings, runtime);
  harness.bind(runtime);
  ctx.effect(
    () => ctx.commands.register({
      name: "pet",
      description: "Open or focus XY DeepSeek Pet",
      recordInput: false,
      handler: () => runtime.openDesktop() ? { kind: "success", text: "XY DeepSeek Pet is open." } : { kind: "error", text: "The desktop companion is not installed for this platform." }
    }),
    "xy-deepseek-pet command"
  );
  ctx.effect(() => {
    void runtime.start().catch((error) => ctx.logger("xy-deepseek-pet").error(`startup failed: ${String(error)}`));
    return () => runtime.stop();
  }, "xy-deepseek-pet runtime");
}
export {
  HarnessPetRuntime,
  PetMenuRegistry,
  apply,
  inject,
  name
};
//# sourceMappingURL=index.js.map
