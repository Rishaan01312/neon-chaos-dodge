(() => {
function getSafe(id) {
  const el = document.getElementById(id);
  if (el) return el;
  return {
    textContent: "",
    classList: { add: () => {}, remove: () => {}, toggle: () => {} },
    style: {},
  };
}
const gameContainer = document.getElementById("game-container");
const playerCustomLayer = document.getElementById("player-custom-layer");
const gameWorld = document.getElementById("game-world");
const player = document.getElementById("player");
const playerWrap = document.getElementById("player-wrap");
const scoreEl = document.getElementById("score");
const bestScoreEl = document.getElementById("best-score");
const speedLevelEl = document.getElementById("speed-level");
const flash = document.getElementById("flash");
const gameOverScreen = document.getElementById("game-over-screen");
const finalScoreEl = document.getElementById("final-score");
const finalBestScoreEl = document.getElementById("final-best-score");
const restartBtn = document.getElementById("restart-btn");
const reviveBtn = document.getElementById("revive-btn");
const skipReviveBtn = document.getElementById("skip-revive-btn");
const reviveCountdown = document.getElementById("revive-countdown");
const reviveCountdownFill = document.getElementById("revive-countdown-fill");
const pauseRestartBtn = document.getElementById("pause-restart-btn");
const coinCountEl = document.getElementById("coin-count");
const rollBtn = document.getElementById("roll-btn");
const rollResult = document.getElementById("roll-result");
const totalDeathsEl = document.getElementById("total-deaths");
const highestSpeedEl = document.getElementById("highest-speed");
const totalRollsEl = document.getElementById("total-rolls");
const timePlayedEl = document.getElementById("time-played");
const shieldStatus = getSafe("shield-status");
const slowStatus = getSafe("slow-status");
const multiplierStatus = getSafe("multiplier-status");
const shieldIndicator = getSafe("shield-indicator");
const slowIndicator = getSafe("slow-indicator");
const multiplierIndicator = getSafe("multiplier-indicator");
const shieldTimer = getSafe("shield-timer");
const slowTimer = getSafe("slow-timer");
const multiplierTimer = getSafe("multiplier-timer");
const voidIndicator = getSafe("void-indicator");
const voidTimer = getSafe("void-timer");
const phantomIndicator = getSafe("phantom-indicator");
const phantomTimer = getSafe("phantom-timer");
const celestialIndicator = getSafe("celestial-indicator");
const celestialTimer = getSafe("celestial-timer");
const gummyIndicator = getSafe("gummy-indicator");
const gummyTimer = getSafe("gummy-timer");
const tripleIndicator = getSafe("triple-indicator");
const tripleTimer = getSafe("triple-timer");
const homeScreen = document.getElementById("home-screen");
const startGameBtn = document.getElementById("start-game-btn");
const worldSelectBtn = document.getElementById("world-select-btn");
const worldSelectIcon = document.getElementById("world-select-icon");
const worldSelectName = document.getElementById("world-select-name");
const worldSelectOverlay = document.getElementById("world-select-overlay");
const worldMapList = document.getElementById("world-map-list");
const closeWorldSelectBtn = document.getElementById("close-world-select-btn");
const mobileAbilityBtn = document.getElementById("mobile-ability-btn");
const mobileFireBtn = document.getElementById("mobile-fire-btn");
const homeBestScore = document.getElementById("home-best-score");
const homeCoins = document.getElementById("home-coins");
const homeGems = document.getElementById("home-gems");
const musicToggleBtn = document.getElementById("music-toggle-btn");
const musicToggleLabel = document.querySelector("#music-toggle-btn .music-toggle-label");
const fullscreenBtn = document.getElementById("fullscreen-btn");
const pauseBtn = document.getElementById("pause-btn");
const homeBtn = document.getElementById("home-btn");
const pauseOverlay = document.getElementById("pause-overlay") || {classList: {add: () => {},remove: () => {}}};
const bossHud = document.getElementById("boss-hud");
const bossHealthTrack = document.getElementById("boss-health-track");
const bossHealthFill = document.getElementById("boss-health-fill");
const bossHealthText = document.getElementById("boss-health-text");
const bossNameEl = document.getElementById("boss-name");
const bossEntity = document.getElementById("boss-entity");
const bossWarning = document.getElementById("boss-warning");
const bossWarningTitle = document.getElementById("boss-warning-title");
const bossWarningMessage = document.getElementById("boss-warning-message");
const bossAttackWarning = document.getElementById("boss-attack-warning");
const bossVictoryBanner = document.getElementById("boss-victory");
const bossVictoryTitle = document.getElementById("boss-victory-title");
const gameAchievementsBtn = document.getElementById("game-achievements-btn");
const sidebarAchievementsBtn = document.getElementById("achievements-btn");
const gameplayAchievementsBtn = document.getElementById("gameplay-achievements-btn");
const achievementsOverlay = document.getElementById("achievements-overlay");
const achievementsList = document.getElementById("achievements-list");
const achievementCompletion = document.getElementById("achievement-progress-text");
const closeAchievementsBtn = document.getElementById("close-achievements-btn");
const settingsBtn = document.getElementById("settings-btn");
const settingsOverlay = document.getElementById("settings-overlay");
const closeSettingsBtn = document.getElementById("close-settings-btn");
const musicVolumeSlider = document.getElementById("music-volume");
const sfxVolumeSlider = document.getElementById("sfx-volume");
const graphicsModeSelect = document.getElementById("graphics-mode");
const reducedEffectsToggle = document.getElementById("reduced-effects");
const highContrastToggle = document.getElementById("high-contrast");
const controlBindingButtons = document.querySelectorAll("[data-control-binding]");
const controlBindingStatus = document.getElementById("control-binding-status");
const resetControlBindingsBtn = document.getElementById("reset-control-bindings-btn");
const prestigeOverlay = document.getElementById("prestige-overlay");
const prestigeConfirmBtn = document.getElementById("prestige-confirm-btn");
const prestigeCloseBtn = document.getElementById("prestige-close-btn");
const prestigeConfirmInput = document.getElementById("prestige-confirm-input");
const prestigeBtn = document.getElementById("prestige-btn");
const prestigeShopBtn = document.getElementById("prestige-shop-btn");
const prestigeShopOverlay = document.getElementById("prestige-shop-overlay");
const prestigeShopTokensEl = document.getElementById("prestige-shop-tokens");
const prestigeShopList = document.getElementById("prestige-shop-list");
const prestigeShopBackBtn = document.getElementById("prestige-shop-back-btn");
const prestigeShopCloseBtn = document.getElementById("prestige-shop-close-btn");


function getSavedSetting(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : value;
  } catch (error) {
    console.warn(`Could not read setting "${key}":`, error);
    return fallback;
  }
}

function saveSetting(key, value) {
  try {
    localStorage.setItem(key, String(value));
  } catch (error) {
    console.warn(`Could not save setting "${key}":`, error);
  }
}

const CONTROL_BINDINGS_KEY = "neonChaosControlBindings";
const DEFAULT_CONTROL_BINDINGS = {
  left: "KeyA",
  right: "KeyD",
  fire: "KeyQ",
  ability: "Space",
};
const CONTROL_ACTIONS = Object.keys(DEFAULT_CONTROL_BINDINGS);

function isBindableControlCode(code) {
  return code === "Space" ||
    /^(Key[A-Z]|Digit[0-9]|Arrow(Left|Right|Up|Down)|Numpad([0-9]|Add|Subtract|Multiply|Divide|Decimal))$/.test(code);
}

function loadControlBindings() {
  const savedBindings = getSavedSetting(CONTROL_BINDINGS_KEY, "");
  if (!savedBindings) return { ...DEFAULT_CONTROL_BINDINGS };

  let parsed;
  try {
    parsed = JSON.parse(savedBindings);
  } catch (error) {
    console.warn("Could not read saved keyboard controls:", error);
    return { ...DEFAULT_CONTROL_BINDINGS };
  }
  if (!parsed || typeof parsed !== "object") {
    console.warn("Saved keyboard controls were invalid; using the defaults.");
    return { ...DEFAULT_CONTROL_BINDINGS };
  }

  const codes = CONTROL_ACTIONS.map((action) => parsed[action]);
  if (
    codes.every(isBindableControlCode) &&
    new Set(codes).size === CONTROL_ACTIONS.length
  ) {
    return Object.fromEntries(CONTROL_ACTIONS.map((action) => [action, parsed[action]]));
  }

  console.warn("Saved keyboard controls were invalid; using the defaults.");
  return { ...DEFAULT_CONTROL_BINDINGS };
}

function getControlActionForCode(code) {
  const assignedAction = CONTROL_ACTIONS.find((action) => controlBindings[action] === code);
  if (assignedAction) return assignedAction;
  if (code === "ArrowLeft") return "left";
  if (code === "ArrowRight") return "right";
  return null;
}

function formatControlCode(code) {
  if (code === "Space") return "Space";
  if (code.startsWith("Key")) return code.slice(3);
  if (code.startsWith("Digit")) return code.slice(5);
  if (code.startsWith("Arrow")) return code.slice(5);
  if (code.startsWith("Numpad")) return `Num ${code.slice(6)}`;
  return code;
}

let controlBindings = loadControlBindings();
let pendingControlBinding = null;

function updateControlBindingButtons() {
  controlBindingButtons.forEach((button) => {
    const action = button.dataset.controlBinding;
    button.textContent = pendingControlBinding === action
      ? "Press a key..."
      : formatControlCode(controlBindings[action]);
    button.setAttribute("aria-label", `${action} control: ${button.textContent}`);
    button.classList.toggle("is-listening", pendingControlBinding === action);
  });
}

function cancelControlBinding(message = "") {
  pendingControlBinding = null;
  updateControlBindingButtons();
  if (controlBindingStatus) controlBindingStatus.textContent = message;
}

function getSavedVolume(key, fallback) {
  const value = Number(getSavedSetting(key, fallback));
  return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : fallback;
}

const WORLDS = [
  {
    id: "neon-city",
    title: "Neon City",
    icon: "🌆",
    mechanic: "Follow coin trails through the city.",
    guardian: "CITY GUARDIAN",
    bossIcon: "👾",
  },
  {
    id: "circuit-foundry",
    title: "Circuit Foundry",
    icon: "🏭",
    mechanic: "Conveyor orbs drift sideways as they fall.",
    guardian: "FORGE TITAN",
    bossIcon: "🤖",
  },
  {
    id: "glitch-zone",
    title: "Glitch Zone",
    icon: "🌀",
    mechanic: "Phase-shifting hazards guard the final boss.",
    guardian: "GLITCH OVERLORD",
    bossIcon: "👹",
  },
];
const WORLD_UNLOCK_KEY = "neonChaosUnlockedWorldIndex";
const WORLD_SELECTION_KEY = "neonChaosSelectedWorld";
const CAMPAIGN_COMPLETE_KEY = "neonChaosCampaignCompleted";
const savedWorldUnlock = Number(getSavedSetting(WORLD_UNLOCK_KEY, "0"));
let unlockedWorldIndex = Number.isInteger(savedWorldUnlock)
  ? Math.max(0, Math.min(WORLDS.length - 1, savedWorldUnlock))
  : 0;
const savedWorldId = getSavedSetting(WORLD_SELECTION_KEY, WORLDS[0].id);
let selectedWorldId = WORLDS.some((world, index) =>
  world.id === savedWorldId && index <= unlockedWorldIndex
)
  ? savedWorldId
  : WORLDS[0].id;
let activeWorldId = selectedWorldId;
let campaignCompleted = getSavedSetting(CAMPAIGN_COMPLETE_KEY, "false") === "true";

let musicVolume = getSavedVolume("neonChaosMusicVolume", 0.22);
let sfxVolume = getSavedVolume("neonChaosSfxVolume", 0.75);
const savedGraphicsMode = getSavedSetting("neonChaosGraphicsMode", "high");
let graphicsMode = savedGraphicsMode === "low" ? "low" : "high";
let reducedEffects = getSavedSetting("neonChaosReducedEffects", "false") === "true";
let highContrast = getSavedSetting("neonChaosHighContrast", "false") === "true";

document.body.dataset.graphicsMode = graphicsMode;
document.body.dataset.reducedEffects = String(reducedEffects);
document.body.dataset.highContrast = String(highContrast);

let sfxAudioContext = null;
let musicDuckTimeout = null;

function updateBackgroundMusicVolume() {
  if (typeof bgMusic === "undefined") return;
  bgMusic.volume = musicVolume * (musicDuckTimeout ? 0.45 : 1);
}

function duckBackgroundMusic(duration) {
  if (!musicEnabled || musicVolume <= 0) return;
  clearTimeout(musicDuckTimeout);
  musicDuckTimeout = window.setTimeout(() => {
    musicDuckTimeout = null;
    updateBackgroundMusicVolume();
  }, duration);
  updateBackgroundMusicVolume();
}

function playSoundEffect(type) {
  if (sfxVolume <= 0) return;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;

  try {
    if (!sfxAudioContext) sfxAudioContext = new AudioContextClass();
    if (sfxAudioContext.state === "suspended") {
      void sfxAudioContext.resume();
    }

    const now = sfxAudioContext.currentTime;
    const oscillator = sfxAudioContext.createOscillator();
    const gain = sfxAudioContext.createGain();
    const isHit = type === "hit";
    oscillator.type = isHit ? "triangle" : "sine";
    oscillator.frequency.setValueAtTime(isHit ? 220 : 880, now);
    oscillator.frequency.exponentialRampToValueAtTime(isHit ? 90 : 1320, now + 0.12);
    gain.gain.setValueAtTime(sfxVolume * (isHit ? 0.3 : 0.22), now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (isHit ? 0.22 : 0.09));
    oscillator.connect(gain);
    gain.connect(sfxAudioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + (isHit ? 0.23 : 0.1));
    duckBackgroundMusic(isHit ? 900 : 350);
  } catch (error) {
    console.warn("Could not play sound effect:", error);
  }
}

prestigeBtn && prestigeBtn.addEventListener("click", () => {
  updatePrestigeRequirementsUI();
  prestigeOverlay.classList.add("show");
});

prestigeShopBtn && prestigeShopBtn.addEventListener("click", () => {
  prestigeOverlay.classList.remove("show");
  openPrestigeShopOverlay();
});

prestigeCloseBtn && prestigeCloseBtn.addEventListener("click", () => {
  prestigeOverlay.classList.remove("show");
});

prestigeShopBackBtn && prestigeShopBackBtn.addEventListener("click", () => {
  closePrestigeShopOverlay();
  prestigeOverlay.classList.add("show");
});

prestigeShopCloseBtn && prestigeShopCloseBtn.addEventListener("click", () => {
  closePrestigeShopOverlay();
});

prestigeShopOverlay && prestigeShopOverlay.addEventListener("click", (event) => {
  if (event.target === prestigeShopOverlay) {
    closePrestigeShopOverlay();
  }
});

function updatePrestigeRequirementsUI() {
  const allSkinsUnlocked =
    ownedSkins.length >= 11 &&
    ["void","phantom","celestial"].every(s => localStorage.getItem(`${s}Verified`) === "true");

  const hasEnoughCoins = coinCount >= 1000;
  const typed = (document.getElementById("prestige-confirm-input") && document.getElementById("prestige-confirm-input").value || "") === "PRESTIGE";
  const hasEnoughPlayTime = totalPlaySeconds >= 1800;

  const reqSkins = document.getElementById("req-skins");
  const reqCoins = document.getElementById("req-coins");
  const reqType  = document.getElementById("req-type");
  const statusSkins = document.getElementById("req-skins-status");
  const statusCoins = document.getElementById("req-coins-status");
  const statusType  = document.getElementById("req-type-status");
  const reqPlay = document.getElementById("req-playtime");
  const statusPlay = document.getElementById("req-playtime-status");
  

  if (reqSkins) reqSkins.classList.toggle("req-met", allSkinsUnlocked);
  if (reqCoins) reqCoins.classList.toggle("req-met", hasEnoughCoins);
  if (reqType)  reqType.classList.toggle("req-met", typed);
  if (reqPlay) reqPlay.classList.toggle("req-met", hasEnoughPlayTime);

  if (statusSkins) statusSkins.textContent = allSkinsUnlocked ? "✓" : "✗";
  if (statusCoins) statusCoins.textContent = hasEnoughCoins  ? "✓" : "✗";
  if (statusType)  statusType.textContent  = typed           ? "✓" : "✗";
  if (statusPlay)  statusPlay.textContent = hasEnoughPlayTime ? "✓" : "✗";
}

document.getElementById("prestige-confirm-input") && document.getElementById("prestige-confirm-input").addEventListener("input", updatePrestigeRequirementsUI);

prestigeConfirmBtn && prestigeConfirmBtn.addEventListener("click", () => {

  // REQUIREMENT 1 — All skins unlocked
  const allSkinsUnlocked =
    1 &&
    ["void","phantom","celestial"].every(s => localStorage.getItem(`${s}Verified`) === "true");

  // REQUIREMENT 2 — 1000 coins
  const hasEnoughCoins = coinCount >= 1000;

  // REQUIREMENT 3 — Type PRESTIGE
  const typedCorrectly = prestigeConfirmInput.value === "PRESTIGE";

  // REQUIREMENT 4 - Play for 30 minutes
  const hasEnoughPlayTime = totalPlaySeconds >= 1800;

  if (
  !allSkinsUnlocked || !hasEnoughCoins || !hasEnoughPlayTime || !typedCorrectly) {

    if (!allSkinsUnlocked) {
      const row = document.getElementById("req-skins");
      row && row.classList.add("req-error");
      setTimeout(() => row && row.classList.remove("req-error"), 600);
    }

    if (!hasEnoughCoins) {
      const row = document.getElementById("req-coins");
      row && row.classList.add("req-error");
      setTimeout(() => row && row.classList.remove("req-error"), 600);
    }

    if (!typedCorrectly) {
      prestigeConfirmInput.value = "";
      prestigeConfirmInput.classList.add("prestige-input-error");
      setTimeout(() => prestigeConfirmInput.classList.remove("prestige-input-error"), 600);
    }

    if (!hasEnoughPlayTime) {
      const row = document.getElementById("req-playtime");
      row && row.classList.add("req-error");
      setTimeout(() => row && row.classList.remove("req-error"), 600);
    }
    return;
  }

  // RESET STATS
  coinCount = 0;
  authState.coins = coinCount;
  score = 0;
  bestScore = 0;
  authState.bestScore = bestScore;
  highestSpeed = 1;
  authState.highestSpeed = highestSpeed;
  totalRolls = 0;
  authState.totalRolls = totalRolls;

  // RESET SKINS
  ownedSkins = [];
  equippedSkin = "default";
  customSkinSlots = [];
  ownedCustomAccessories = [];
  activeCustomSkinSlot = 0;
  customSkinDraft = null;
  ownedTrails = ["off"];
  equippedTrail = "off";

  localStorage.setItem("neonChaosSkins", "[]");
  localStorage.setItem("neonChaosSkin", "default");
  localStorage.setItem("neonChaosTrails", JSON.stringify(ownedTrails));
  localStorage.setItem("neonChaosTrail", equippedTrail);

  ["void","phantom","celestial"].forEach(s => {
    localStorage.removeItem(`${s}Verified`);
  });

  // APPLY PRESTIGE
  prestigeLevel++;
  prestigeTokens++;
  authState.prestigeLevel = prestigeLevel;
  authState.prestigeTokens = prestigeTokens;
  localStorage.setItem("neonChaosPrestige", prestigeLevel.toString());

  // Reset daily challenges
  localStorage.removeItem("neonChaosDailyDate");
  localStorage.removeItem("neonChaosDailyChallenges");
  localStorage.removeItem("neonChaosDailyCompleted");
  localStorage.removeItem("neonChaosDailyClaimed");

  // Flag for toast after reload
  localStorage.setItem("neonChaosPrestigeToast", "1");

  saveGame();

  prestigeConfirmInput.value = "";
  prestigeOverlay.classList.remove("show");

  location.reload();
});

function getWorldById(worldId) {
  return WORLDS.find((world) => world.id === worldId) || WORLDS[0];
}

function applyWorldAppearance(worldId) {
  activeWorldId = getWorldById(worldId).id;
  gameContainer.dataset.world = activeWorldId;
  document.body.dataset.activeWorld = activeWorldId;
}

function updateWorldSelectionUI() {
  const selectedWorld = getWorldById(selectedWorldId);
  if (worldSelectBtn) {
    worldSelectBtn.dataset.world = selectedWorld.id;
    worldSelectBtn.setAttribute("aria-label", `Change world. Current world: ${selectedWorld.title}`);
    worldSelectBtn.title = `Change world from ${selectedWorld.title}`;
  }
  if (worldSelectIcon) {
    worldSelectIcon.textContent = selectedWorld.icon;
  }
  if (worldSelectName) {
    worldSelectName.textContent = selectedWorld.title.toUpperCase();
  }
  if (startGameBtn) {
    startGameBtn.textContent =
      score > 0 && activeWorldId === selectedWorldId
        ? "RESUME RUN"
        : `START ${selectedWorld.title.toUpperCase()}`;
  }
  if (!worldMapList) return;

  while (worldMapList.firstChild) worldMapList.removeChild(worldMapList.firstChild);
  WORLDS.forEach((world, index) => {
    const unlocked = index <= unlockedWorldIndex;
    const card = document.createElement("button");
    card.type = "button";
    card.className = "world-map-option";
    card.classList.toggle("is-selected", world.id === selectedWorldId);
    card.disabled = !unlocked;
    card.setAttribute("aria-pressed", String(world.id === selectedWorldId));

    const icon = document.createElement("span");
    icon.className = "world-map-icon";
    icon.textContent = world.icon;

    const details = document.createElement("span");
    details.className = "world-map-details";
    const name = document.createElement("strong");
    name.textContent = world.title;
    const mechanic = document.createElement("span");
    mechanic.textContent = world.mechanic;
    details.append(name, mechanic);

    const status = document.createElement("span");
    status.className = "world-map-status";
    status.textContent = !unlocked
      ? "LOCKED"
      : world.id === selectedWorldId
        ? "SELECTED"
        : index === WORLDS.length - 1 && campaignCompleted
          ? "CLEARED"
          : "UNLOCKED";
    card.append(icon, details, status);

    if (unlocked) {
      card.addEventListener("click", () => {
        selectedWorldId = world.id;
        saveSetting(WORLD_SELECTION_KEY, selectedWorldId);
        updateWorldSelectionUI();
        closeWorldSelect();
      });
    }

    worldMapList.appendChild(card);
  });
  if (typeof updateSidebarProgress === "function") updateSidebarProgress();
}

function updateSidebarProgress() {
  const worldNameEl = document.getElementById("sidebar-world-name");
  const unlockedEl = document.getElementById("sidebar-world-unlocked");
  const campaignEl = document.getElementById("sidebar-campaign-status");
  if (!worldNameEl && !unlockedEl && !campaignEl) return;

  const selectedWorld = typeof getWorldById === "function" ? getWorldById(selectedWorldId) : null;
  const totalWorlds = Array.isArray(WORLDS) ? WORLDS.length : 0;
  const unlockedCount = typeof unlockedWorldIndex === "number" ? Math.max(1, Math.min(totalWorlds || 1, unlockedWorldIndex + 1)) : 1;

  if (worldNameEl) {
    worldNameEl.textContent = selectedWorld ? `${selectedWorld.icon} ${selectedWorld.title}` : "—";
  }
  if (unlockedEl) {
    unlockedEl.textContent = totalWorlds ? `${unlockedCount} / ${totalWorlds}` : "—";
  }
  if (campaignEl) {
    campaignEl.textContent = campaignCompleted ? "Cleared" : "In progress";
  }
}

function openWorldSelect() {
  if (!worldSelectOverlay) return;
  updateWorldSelectionUI();
  worldSelectOverlay.classList.add("show");
  worldSelectOverlay.setAttribute("aria-hidden", "false");
  closeWorldSelectBtn && closeWorldSelectBtn.focus();
}

function closeWorldSelect() {
  if (!worldSelectOverlay) return;
  worldSelectOverlay.classList.remove("show");
  worldSelectOverlay.setAttribute("aria-hidden", "true");
  worldSelectBtn && worldSelectBtn.focus();
}

worldSelectBtn && worldSelectBtn.addEventListener("click", openWorldSelect);
closeWorldSelectBtn && closeWorldSelectBtn.addEventListener("click", closeWorldSelect);
worldSelectOverlay && worldSelectOverlay.addEventListener("click", (event) => {
  if (event.target === worldSelectOverlay) closeWorldSelect();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && worldSelectOverlay?.classList.contains("show")) {
    closeWorldSelect();
  }
});

settingsBtn && settingsBtn.addEventListener("click", () => {
  settingsOverlay && settingsOverlay.classList.add("show");
});

closeSettingsBtn && closeSettingsBtn.addEventListener("click", () => {
  settingsOverlay && settingsOverlay.classList.remove("show");
  cancelControlBinding();
});

settingsOverlay && settingsOverlay.addEventListener("click", (event) => {
  if (event.target === settingsOverlay) {
    settingsOverlay.classList.remove("show");
    cancelControlBinding();
  }
});

if (typeof window.showNameOverlay === "function" && !localStorage.getItem("playerName")) {
  window.showNameOverlay();
}

if (musicVolumeSlider) {
  musicVolumeSlider.value = String(musicVolume);
  const volumeOutput = document.getElementById("music-volume-value");
  if (volumeOutput) volumeOutput.value = `${Math.round(musicVolume * 100)}%`;
  musicVolumeSlider.addEventListener("input", (event) => {
    musicVolume = Number(event.target.value);
    updateBackgroundMusicVolume();
    saveSetting("neonChaosMusicVolume", musicVolume);
    if (volumeOutput) volumeOutput.value = `${Math.round(musicVolume * 100)}%`;
  });
}

if (sfxVolumeSlider) {
  sfxVolumeSlider.value = String(sfxVolume);
  const volumeOutput = document.getElementById("sfx-volume-value");
  if (volumeOutput) volumeOutput.value = `${Math.round(sfxVolume * 100)}%`;
  sfxVolumeSlider.addEventListener("input", (event) => {
    sfxVolume = Number(event.target.value);
    saveSetting("neonChaosSfxVolume", sfxVolume);
    if (volumeOutput) volumeOutput.value = `${Math.round(sfxVolume * 100)}%`;
  });
}

if (graphicsModeSelect) {
  graphicsModeSelect.value = graphicsMode;
  graphicsModeSelect.addEventListener("change", (event) => {
    graphicsMode = event.target.value;
    document.body.dataset.graphicsMode = graphicsMode;
    saveSetting("neonChaosGraphicsMode", graphicsMode);
  });
}


let playerX = 0;
let playerSpeed = 8;

let keys = {};

let obstacles = [];
let powerUps = [];
let coins = [];
let moneyBags = [];
let playerBullets = [];
let bossProjectiles = [];
let bossPhase = "normal";
let nextBossScore = 500;
let nextBossScoreGap = 500;
let bossesDefeatedThisRun = 0;
let bossIsFinal = false;
let bossHealth = 0;
let bossMaxHealth = 0;
let bossFightElapsed = 0;
let bossMoveElapsed = 0;
let bossAttackCooldown = 0;
let bossTelegraphRemaining = 0;
let bossShotCooldown = 0;
let bossWarningRemaining = 0;
let bossVictoryRemaining = 0;
let bossGraceRemaining = 0;
let bossBurstDamage = 0;
let bossBurstStartedAt = 0;

let achievementQueue = [];
let achievementShowing = false;

let score = 0;
let coinCount = 0;
let gemCount = parseInt(localStorage.getItem("neonChaosGems") || "0", 10);
if (!Number.isFinite(gemCount) || gemCount < 0) gemCount = 0;
let reviveCost = 5;
let reviveCountdownTimer = null;
let reviveDeadline = 0;
let reviveInvulnerableUntil = 0;
let pendingBestScoreUpload = false;

const SAVE_KEY = "neonChaosSecureSave";
const SECRET_KEY = "NEON_SECRET_2026";
const STARTER_BALANCE_KEY = "neonChaosStarterBalance";
const hadExistingProgressBeforeLoad = [
  SAVE_KEY,
  "neonChaosCoins",
  "neonChaosGems",
  "neonChaosBest",
  "neonChaosDeaths",
  "neonChaosHighestSpeed",
  "neonChaosRolls",
  "neonChaosPlayTime",
  "neonChaosLifetimePlayTime",
  "neonChaosSkins",
  "neonChaosSkin",
  "neonChaosTrails",
  "neonChaosTrail",
  "neonChaosAchievements",
  "neonChaosPrestige",
  "neonChaosUsedPowerups",
  "neonChaosPowerupsCollected",
  "neonChaosDailyDate",
  "neonChaosDailyChallenges",
  "neonChaosDailyCompleted",
  "neonChaosDailyClaimed",
  "neonChaosDailyStreakClaim",
  "neonChaosUnlockedWorldIndex",
  "neonChaosSelectedWorld",
  "neonChaosCampaignCompleted"
].some((key) => localStorage.getItem(key) !== null) ||
  Object.keys(localStorage).some((key) => key.startsWith("claim_"));

function createChecksum(data) {
  return btoa(JSON.stringify(data) + SECRET_KEY);
}

function saveGame() {
  // Tamper detection: ensure public variables match authoritative snapshot.
  if (
    coinCount !== authState.coins ||
    gemCount !== authState.gems ||
    bestScore !== authState.bestScore ||
    totalDeaths !== authState.totalDeaths ||
    highestSpeed !== authState.highestSpeed ||
    totalRolls !== authState.totalRolls ||
    prestigeLevel !== authState.prestigeLevel ||
    prestigeTokens !== authState.prestigeTokens ||
    JSON.stringify(prestigeBoosts) !==
      JSON.stringify(authState.prestigeBoosts)
  ) {
    triggerCheatDetection("In-memory tampering detected. Save blocked.");
    return false;
  }
  const data = {
    coins: coinCount,
    gems: gemCount,
    bestScore,
    totalDeaths,
    highestSpeed,
    totalRolls,
    totalPlaySeconds,
    ownedSkins,
    equippedSkin,
    customSkinSlots,
    ownedCustomAccessories,
    ownedTrails,
    equippedTrail,
    prestigeLevel,
    prestigeTokens,
    prestigeBoosts,
    theme,
    voidVerified: localStorage.getItem("voidVerified") === "true",
    phantomVerified:
      localStorage.getItem("phantomVerified") === "true",
    celestialVerified:
      localStorage.getItem("celestialVerified") === "true"
  };

  const save = { data, checksum: createChecksum(data) };
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  return true;
}

function loadGame() {

  const raw =
    localStorage.getItem(SAVE_KEY);

  if (!raw) {
    if (getSavedSetting(STARTER_BALANCE_KEY, "") !== "complete") {
      if (!hadExistingProgressBeforeLoad) {
        coinCount = 50;
        gemCount = 20;
        authState.coins = coinCount;
        authState.gems = gemCount;
        localStorage.setItem("neonChaosCoins", String(coinCount));
        localStorage.setItem("neonChaosGems", String(gemCount));
        saveGame();
      }
      saveSetting(STARTER_BALANCE_KEY, "complete");
    }
    return;
  }

  try {

    const save = JSON.parse(raw);

    const valid =
      save.checksum ===
      createChecksum(save.data);

    if (!valid) {

      triggerCheatDetection(
        "Save tampering detected."
      );

      return;
    }

    saveSetting(STARTER_BALANCE_KEY, "complete");

    coinCount =
      save.data.coins || 0;
    gemCount = Number.isFinite(Number(save.data.gems))
      ? Math.max(0, Number(save.data.gems))
      : gemCount;

    bestScore =
      save.data.bestScore || 0;

    totalDeaths =
      save.data.totalDeaths || 0;

    highestSpeed =
      save.data.highestSpeed || 1;

    totalRolls =
      save.data.totalRolls || 0;
    totalPlaySeconds = save.data.totalPlaySeconds || totalPlaySeconds;
    prestigeTokens = save.data.prestigeTokens || 0;
    const defaultPrestigeBoosts = {
      coinSpawnRate: 0,
      coinValue: 0,
      scoreGain: 0,
      moneyBagValue: 0,
      speedGain: 0,
      slowDuration: 0,
      multiplierDuration: 0,
      tripleDuration: 0
    };
    prestigeBoosts = {
      ...defaultPrestigeBoosts,
      ...(save.data.prestigeBoosts || {})
    };

    prestigeLevel = save.data.prestigeLevel || 0;

    // Sync authoritative snapshot after loading
    authState.coins = coinCount;
    authState.gems = gemCount;
    authState.bestScore = bestScore;
    authState.totalDeaths = totalDeaths;
    authState.highestSpeed = highestSpeed;
    authState.totalRolls = totalRolls;
    authState.totalPlaySeconds = totalPlaySeconds;
    authState.prestigeLevel = prestigeLevel;
    authState.prestigeTokens = prestigeTokens;
    authState.prestigeBoosts = prestigeBoosts;
    
    theme = save.data.theme || "neonBlue";
    applyTheme(theme);

    ownedSkins =
      save.data.ownedSkins || [];

    equippedSkin =
      save.data.equippedSkin || "default";

    ownedCustomAccessories = normalizeOwnedCustomAccessories(save.data.ownedCustomAccessories);
    customSkinSlots = normalizeCustomSkinSlots(save.data.customSkinSlots);

    ownedTrails = Array.isArray(save.data.ownedTrails)
      ? save.data.ownedTrails
      : ownedTrails;
    equippedTrail = save.data.equippedTrail || equippedTrail;

    if (save.data.voidVerified) {

  localStorage.setItem(
    "voidVerified",
    "true"
  );
}

if (save.data.phantomVerified) {

  localStorage.setItem(
    "phantomVerified",
    "true"
  );
}

if (save.data.celestialVerified) {

  localStorage.setItem(
    "celestialVerified",
    "true"
  );
}

  }

  catch {

    triggerCheatDetection(
      "Corrupted save detected."
    );
  }
}

const TRANSFER_FORMAT = "neon-chaos-dodge-save";
const TRANSFER_VERSION = 1;
const TRANSFER_EXACT_KEYS = new Set([
  "playerName",
  "voidVerified",
  "phantomVerified",
  "celestialVerified",
  "voidVersion",
  "leaderboardLegacyBestMigrated"
]);

function isTransferableStorageKey(key) {
  return key.startsWith("neonChaos") ||
    key.startsWith("claim_") ||
    TRANSFER_EXACT_KEYS.has(key);
}

function getTransferableStorageEntries() {
  const entries = [];
  for (let index = 0; index < localStorage.length; index++) {
    const key = localStorage.key(index);
    if (key && isTransferableStorageKey(key)) {
      const value = localStorage.getItem(key);
      if (value !== null) entries.push([key, value]);
    }
  }
  return entries;
}

function exportProgress() {
  try {
    if (!saveGame()) {
      window.alert("Progress could not be exported because the current save was blocked.");
      return;
    }

    const bundle = {
      format: TRANSFER_FORMAT,
      version: TRANSFER_VERSION,
      exportedAt: new Date().toISOString(),
      entries: getTransferableStorageEntries()
    };
    const blob = new Blob([JSON.stringify(bundle, null, 2)], {
      type: "application/json"
    });
    const downloadUrl = URL.createObjectURL(blob);
    const downloadLink = document.createElement("a");
    downloadLink.href = downloadUrl;
    downloadLink.download = "neon-chaos-dodge-save.json";
    downloadLink.click();
    setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
  } catch (error) {
    console.error("Could not export game progress:", error);
    window.alert("Your progress could not be exported. Check browser storage and try again.");
  }
}

function validateProgressImport(bundle) {
  if (
    !bundle ||
    bundle.format !== TRANSFER_FORMAT ||
    bundle.version !== TRANSFER_VERSION ||
    !Array.isArray(bundle.entries) ||
    bundle.entries.length > 500
  ) {
    throw new Error("This is not a supported Neon Chaos Dodge save file.");
  }

  const entries = new Map();
  for (const entry of bundle.entries) {
    if (
      !Array.isArray(entry) ||
      entry.length !== 2 ||
      typeof entry[0] !== "string" ||
      !isTransferableStorageKey(entry[0]) ||
      typeof entry[1] !== "string" ||
      entries.has(entry[0])
    ) {
      throw new Error("The save file contains invalid or duplicate data.");
    }
    entries.set(entry[0], entry[1]);
  }

  const savedProgress = entries.get(SAVE_KEY);
  if (typeof savedProgress !== "string") {
    throw new Error("The save file does not contain game progress.");
  }

  let save;
  try {
    save = JSON.parse(savedProgress);
  } catch {
    throw new Error("The save file's game progress is damaged.");
  }
  if (
    !save ||
    !save.data ||
    typeof save.data !== "object" ||
    save.checksum !== createChecksum(save.data)
  ) {
    throw new Error("The save file's game progress failed its integrity check.");
  }

  return entries;
}

function restoreTransferableStorage(entries) {
  const existingKeys = [];
  for (let index = 0; index < localStorage.length; index++) {
    const key = localStorage.key(index);
    if (key && isTransferableStorageKey(key)) existingKeys.push(key);
  }
  for (const key of existingKeys) localStorage.removeItem(key);
  for (const [key, value] of entries) {
    localStorage.setItem(key, value);
  }
}

async function importProgressFile(file) {
  if (!file) return;
  if (file.size > 1024 * 1024) {
    window.alert("That save file is too large to import.");
    return;
  }

  let importedEntries;
  try {
    importedEntries = validateProgressImport(JSON.parse(await file.text()));
  } catch (error) {
    console.error("Could not validate imported game progress:", error);
    window.alert(error instanceof Error ? error.message : "The save file could not be read.");
    return;
  }

  if (!window.confirm(
    "Import this save and replace the progress and player name in this browser profile?"
  )) {
    return;
  }

  const previousEntries = getTransferableStorageEntries();
  try {
    restoreTransferableStorage([...importedEntries.entries()]);
  } catch (error) {
    console.error("Could not import game progress:", error);
    try {
      restoreTransferableStorage(previousEntries);
    } catch (restoreError) {
      console.error("Could not restore the previous game progress:", restoreError);
    }
    window.alert("The save could not be imported. Your previous progress was restored where possible.");
    return;
  }

  window.alert("Progress imported. The game will now reload.");
  location.reload();
}

const exportSaveBtn = document.getElementById("export-save-btn");
const importSaveBtn = document.getElementById("import-save-btn");
const importSaveFile = document.getElementById("import-save-file");

exportSaveBtn && exportSaveBtn.addEventListener("click", exportProgress);
importSaveBtn && importSaveBtn.addEventListener("click", () => importSaveFile.click());
importSaveFile && importSaveFile.addEventListener("change", event => {
  const file = event.target.files && event.target.files[0];
  importProgressFile(file).finally(() => {
    event.target.value = "";
  });
});

let bestScore = parseInt(
  localStorage.getItem("neonChaosBest") || "0",
  10
);

let lastCoinCount = coinCount;
let lastScore = score;

let gameRunning = false;
let tabHidden = false;
let paused = false;
let pauseStartTime = 0;
let chaosMode = false;

window.addEventListener("neonChaosModerationStateChange", (event) => {
  if (event.detail && event.detail.blocked) {
    gameRunning = false;
    paused = false;
  }
});

let t1 = 0;
let gate = false;
let gateTimer;
let tapCount = 0;
let tapTimer;
let flux = false;
let internalState = false;

let _t = 0;     // hold timer
let _g = false; // gate
let _gt;        // gate timeout
let _holdTimer;
let _c = 0;     // esc count
let _ct;        // esc timer
let _f = false; // flux state

const HOLD_MS = 1200;

let spawnInterval = 700;
let lastSpawn = 0;
let lastTime = 0;

let speedLevel = 1;

let powerUpInterval = 6000;
let lastPowerUp = 0;

let coinInterval = 2500;
let lastCoin = 0;

/* VOID */

let voidBlastCooldown = false;
let voidBlastReady = true;

let voidBlastActive = false;
let voidBlastEndTime = 0;

let voidBlastCooldownEndTime = 0;

/* PHANTOM */

let phantomShiftActive = false;
let phantomCooldown = false;
let phantomReady = true;
let phantomEndTime = 0;
let phantomCooldownEndTime = 0;

/* CELESTIAL */

let celestialSurgeActive = false;
let celestialCooldown = false;
let celestialReady = true;
let celestialEndTime = 0;
let celestialCooldownEndTime = 0;

/* GUMMY */

let gummyBoostActive = false;
let gummyCooldown = false;
let gummyReady = true;
let gummyEndTime = 0;
let gummyCooldownEndTime = 0;

let slowEndTime = 0;
let multiplierEndTime = 0;
let shieldStacks = 0;

let slowTimeout = null;
let multiplierTimeout = null;

let shieldActive = false;
let slowActive = false;
let multiplierActive = false;

let tripleEndTime = 0;
let tripleTimeout = null;
let tripleActive = false;

/* ACHIEVEMENT TRACKING */
let lastPlayerXPosition = 0;
let lastHorizontalMoveTime = Date.now();
let lastHitTime = 0;
let shieldDamageTaken = false;
let narrowEscapeCount = 0;

let totalPowerupsCollected =
  parseInt(
    localStorage.getItem("neonChaosPowerupsCollected") || "0",
    10
  );

let totalDeaths =
  parseInt(
    localStorage.getItem("neonChaosDeaths") || "0",
    10
  );

let highestSpeed =
  parseInt(
    localStorage.getItem("neonChaosHighestSpeed") || "1"
  );

let totalRolls =
  parseInt(
    localStorage.getItem("neonChaosRolls") || "0"
  );

let totalPlaySeconds =
  parseInt(
    localStorage.getItem("neonChaosPlayTime") || "0"
  );
let activePlaytimeSessionSeconds = 0;
let lifetimePlaytimeSeconds = 0;

// Powerup activation tracking for achievements
let totalGummyBoosts =
  parseInt(
    localStorage.getItem("neonChaosGummyBoosts") || "0",
    10
  );

let totalVoidBlasts =
  parseInt(
    localStorage.getItem("neonChaosVoidBlasts") || "0",
    10
  );

let totalPhantomShifts =
  parseInt(
    localStorage.getItem("neonChaosPhantomShifts") || "0",
    10
  );

let totalCelestialSurges =
  parseInt(
    localStorage.getItem("neonChaosCelestialSurges") || "0",
    10
  );

let coinsInCurrentRun = 0;

let prestigeLevel = parseInt(localStorage.getItem("neonChaosPrestige") || "0", 10);
let prestigeTokens = 0;
let prestigeBoosts = {
  coinSpawnRate: 0,
  coinValue: 0,
  scoreGain: 0,
  moneyBagValue: 0,
  speedGain: 0,
  slowDuration: 0,
  multiplierDuration: 0,
  tripleDuration: 0
};

// Authoritative in-memory snapshot of critical fields to detect console tampering.
const authState = {
  coins: coinCount,
  gems: gemCount,
  bestScore: bestScore || 0,
  totalDeaths: totalDeaths || 0,
  highestSpeed: highestSpeed || 1,
  totalRolls: totalRolls || 0,
  prestigeLevel: prestigeLevel || 0,
  prestigeTokens: prestigeTokens,
  prestigeBoosts: prestigeBoosts
};

const prestigeShopItems = [
  {
    id: "coinSpawnRate",
    label: "Coin Spawn Rate",
    description: "Coins appear faster for every +5% boost."
  },
  {
    id: "coinValue",
    label: "Coin Value",
    description: "Each coin is worth more neon credit."
  },
  {
    id: "scoreGain",
    label: "Score Gain",
    description: "Earn score faster from every action."
  },
  {
    id: "moneyBagValue",
    label: "Money Bag Reward",
    description: "Money bags pay out bigger bonuses."
  },
  {
    id: "speedGain",
    label: "Speed Progress",
    description: "Reach higher speed milestones more quickly."
  },
  {
    id: "slowDuration",
    label: "Slow Duration",
    description: "Slow powerups last longer for each token purchased."
  },
  {
    id: "multiplierDuration",
    label: "Multiplier Duration",
    description: "Multiplier boosts last longer for every token purchased."
  },
  {
    id: "tripleDuration",
    label: "Triple Duration",
    description: "Triple score boosts last longer for every token purchased."
  }
];

function formatTime(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;

  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

let ownedSkins = JSON.parse(
  localStorage.getItem("neonChaosSkins") || "[]"
);

const CUSTOM_SKIN_SLOT_PRICES = [10, 40, 60, 90, 130];
const CUSTOM_SKIN_EMBLEMS = {
  none: "",
  star: "★",
  bolt: "⚡",
  heart: "♥",
  diamond: "◆"
};
const CUSTOM_SKIN_ACCESSORIES = [
  { id: "antenna", name: "Antenna", category: "head", price: 100, icon: "📡" },
  { id: "satellite", name: "Tiny satellite", category: "head", price: 200, icon: "🛰️" },
  { id: "ears", name: "Ears", category: "head", price: 150, icon: "⌃" },
  { id: "horns", name: "Horns", category: "head", price: 200, icon: "♨" },
  { id: "crown", name: "Crown", category: "head", price: 250, icon: "♛" },
  { id: "halo", name: "Halo", category: "head", price: 300, icon: "◯" },
  { id: "sunglasses", name: "Sunglasses", category: "face", price: 100, icon: "▰" },
  { id: "visor", name: "Visor", category: "face", price: 150, icon: "▰" },
  { id: "side-fins", name: "Side fins", category: "sides", price: 200, icon: "◀▶" },
  { id: "wings", name: "Wings", category: "sides", price: 350, icon: "◀✦▶" }
];
const CUSTOM_SKIN_ACCESSORY_BY_ID = new Map(
  CUSTOM_SKIN_ACCESSORIES.map((accessory) => [accessory.id, accessory])
);

let customSkinSlots = [];
let ownedCustomAccessories = [];
let activeCustomSkinSlot = 0;
let customSkinDraft = null;

function isCustomSkinColor(value) {
  return typeof value === "string" && /^#[\da-f]{6}$/i.test(value);
}

function normalizeOwnedCustomAccessories(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((id) => CUSTOM_SKIN_ACCESSORY_BY_ID.has(id)))];
}

function createDefaultCustomSkin(slotNumber) {
  return {
    id: `custom-${slotNumber}`,
    slot: slotNumber,
    primary: "#00eaff",
    accent: "#8b5cff",
    glow: "#00eaff",
    emblem: "none",
    accessories: { head: null, face: null, sides: null }
  };
}

function normalizeCustomSkinSlots(value) {
  if (!Array.isArray(value)) return [];
  return value.slice(0, CUSTOM_SKIN_SLOT_PRICES.length).map((storedSkin, index) => {
    const slotNumber = index + 1;
    const defaults = createDefaultCustomSkin(slotNumber);
    const accessories = storedSkin && typeof storedSkin.accessories === "object"
      ? storedSkin.accessories
      : {};
    const normalizedAccessories = { head: null, face: null, sides: null };
    Object.keys(normalizedAccessories).forEach((category) => {
      const accessory = CUSTOM_SKIN_ACCESSORY_BY_ID.get(accessories[category]);
      if (accessory && accessory.category === category && ownedCustomAccessories.includes(accessory.id)) {
        normalizedAccessories[category] = accessory.id;
      }
    });

    return {
      ...defaults,
      primary: isCustomSkinColor(storedSkin?.primary) ? storedSkin.primary : defaults.primary,
      accent: isCustomSkinColor(storedSkin?.accent) ? storedSkin.accent : defaults.accent,
      glow: isCustomSkinColor(storedSkin?.glow) ? storedSkin.glow : defaults.glow,
      emblem: Object.prototype.hasOwnProperty.call(CUSTOM_SKIN_EMBLEMS, storedSkin?.emblem)
        ? storedSkin.emblem
        : defaults.emblem,
      accessories: normalizedAccessories
    };
  });
}

function getCustomSkinById(skinId) {
  const match = /^custom-(\d+)$/.exec(skinId || "");
  if (!match) return null;
  const slot = Number(match[1]);
  return customSkinSlots[slot - 1]?.id === skinId ? customSkinSlots[slot - 1] : null;
}

const TRAIL_OPTIONS = [
  { id: "spark", name: "Spark", cost: 100, description: "Soft neon particles." },
  { id: "comet", name: "Comet", cost: 200, description: "A bright streak behind you." },
  { id: "orbit", name: "Orbit", cost: 350, description: "Glowing rings fade as you move." }
];

let ownedTrails = JSON.parse(
  localStorage.getItem("neonChaosTrails") || '["off"]'
);
if (!ownedTrails.includes("off")) ownedTrails.unshift("off");

let equippedTrail = localStorage.getItem("neonChaosTrail") || "off";
let lastTrailParticleTime = 0;
let lastTrailDirection = 1;
let playerMovingThisFrame = false;

let equippedSkin =
  localStorage.getItem("neonChaosSkin") || "default";

const themeClasses = [
  "neonBlue",
  "neonPurple",
  "neonRed",
  "neonGreen",
  "neonGold",
  "neonCyber"
];

let theme =
  localStorage.getItem("neonChaosTheme") || "neonBlue";

function applyTheme(selectedTheme) {
  if (!themeClasses.includes(selectedTheme)) {
    selectedTheme = "neonBlue";
  }
  theme = selectedTheme;
  document.body.classList.remove(...themeClasses);
  document.body.classList.add(theme);
  localStorage.setItem("neonChaosTheme", theme);
}

applyTheme(theme);

let unlockedAchievements = JSON.parse(
  localStorage.getItem(
    "neonChaosAchievements"
  ) || "[]"
);

let usedPowerups = JSON.parse(
  localStorage.getItem(
    "neonChaosUsedPowerups"
  ) || "[]"
);

const achievements = [

{
  id: "first_death",
  title: "First Death",
  desc: "Die for the first time",
  reward: 15
},

{
  id: "speed_5",
  title: "Speed Runner I",
  desc: "Reach Speed 5",
  reward: 18
},

{
  id: "coins_50",
  title: "Coin Collector I",
  desc: "Collect 50 Coins",
  reward: 20
},

{
  id: "survive_1",
  title: "Still Standing",
  desc: "Survive 1 Minute",
  reward: 25
},

{
  id: "speed_15",
  title: "Speed Runner II",
  desc: "Reach Speed 15",
  reward: 40
},

{
  id: "coins_500",
  title: "Coin Collector II",
  desc: "Collect 500 Coins",
  reward: 60
},

{
  id: "roll_25",
  title: "Lucky Spinner",
  desc: "Roll 25 Times",
  reward: 50
},

{
  id: "all_powerups",
  title: "Power Master",
  desc: "Use Every Powerup",
  reward: 75
},

{
  id: "speed_20",
  title: "Speed Runner III",
  desc: "Reach Speed 20",
  reward: 90,
  extreme: true,
  gemReward: 1
},

{
  id: "speed_30",
  title: "Beyond Human",
  desc: "Reach Speed 30",
  reward: 150,
  extreme: true,
  gemReward: 3
},

{
  id: "score_1000",
  title: "Champion",
  desc: "Reach Score 1000",
  reward: 125
},

{
  id: "rare_skin",
  title: "Mythical Luck",
  desc: "Win a Rare Skin",
  reward: 125
},

{
  id: "gummy_owner",
  title: "Bubble Trouble",
  desc: "Purchase the Gummy Skin",
  reward: 100
},

{
  id: "survive_5",
  title: "Unbreakable",
  desc: "Survive 5 Minutes",
  reward: 200,
  extreme: true,
  gemReward: 2
},

{
  id: "coins_10000",
  title: "Wealth God",
  desc: "Collect 10000 Coins",
  reward: 350,
  extreme: true,
  gemReward: 2
},

{
  id: "perfect_dodger",
  title: "Perfect Dodger",
  desc: "Survive 30 seconds without moving left or right",
  reward: 35
},

{
  id: "thread_needle",
  title: "Thread the Needle",
  desc: "Pass between two obstacles with less than 10px clearance",
  reward: 40,
  extreme: true,
  gemReward: 1
},

{
  id: "clutch_save",
  title: "Clutch Save",
  desc: "Activate a powerup within 0.2 seconds of being hit",
  reward: 50,
  extreme: true,
  gemReward: 1
},

{
  id: "zero_damage_run",
  title: "Zero Damage Run",
  desc: "Reach Speed 10 without taking shield damage",
  reward: 60,
  extreme: true,
  gemReward: 1
},

{
  id: "money_machine",
  title: "Money Machine",
  desc: "Collect 500 Coins in a single run",
  reward: 100,
  extreme: true,
  gemReward: 1
},


{
  id: "power_hungry",
  title: "Power Hungry",
  desc: "Collect 100 Powerups",
  reward: 75,
  extreme: true,
  gemReward: 1
},


{
  id: "sweet_escape",
  title: "Sweet Escape",
  desc: "Activate Gummy Boost 200 times",
  reward: 200,
  extreme: true,
  gemReward: 2
},


{
  id: "void_walker",
  title: "Void Walker",
  desc: "Activate Void Blast 200 times",
  reward: 200,
  extreme: true,
  gemReward: 2
},


{
  id: "shadow_walker",
  title: "Shadow Walker",
  desc: "Activate Phantom Shift 200 times",
  reward: 200,
  extreme: true,
  gemReward: 2
},


{
  id: "celestial_being",
  title: "Celestial Being",
  desc: "Activate Celestial Surge 200 times",
  reward: 200,
  extreme: true,
  gemReward: 2
},


{
  id: "mythical_collector",
  title: "Mythical Collector",
  desc: "Own all 3 Mythical Skins",
  reward: 250,
  extreme: true,
  gemReward: 3
},

{
  id: "hidden",
  title: "???",
  desc: "Unlock condition unknown",
  reward: 300,
  extreme: true,
  gemReward: 3,
  hidden: true
}

];

  const rareSkins = [
  "void",
  "phantom",
  "celestial"
];

function hasVerifiedRareSkin(skin) {

  return localStorage.getItem(
    `${skin}Verified`
  ) === "true";
}

function ownsVerifiedRareSkin(skin) {

  return (
    ownedSkins.includes(skin) &&
    hasVerifiedRareSkin(skin)
  );
}

function remainingRareSkins() {

  return rareSkins.filter(
    skin => !ownsVerifiedRareSkin(skin)
  );
}

const VOID_VERSION = "v2";

const savedVoidVersion =
  localStorage.getItem("voidVersion");

if (savedVoidVersion !== VOID_VERSION) {

  ownedSkins =
    ownedSkins.filter(
      skin => skin !== "void"
    );

    

  if (equippedSkin === "void") {

    equippedSkin = "default";

    localStorage.setItem(
      "neonChaosSkin",
      "default"
    );
  }

  localStorage.setItem(
    "neonChaosSkins",
    JSON.stringify(ownedSkins)
  );

  localStorage.removeItem(
    "voidVerified"
  );

  totalRolls = 0;

  localStorage.setItem(
    "neonChaosRolls",
    "0"
  );

  localStorage.setItem(
    "voidVersion",
    VOID_VERSION
  );
}

loadGame();
applyWorldAppearance(selectedWorldId);
updateWorldSelectionUI();
const savedLifetimePlaytimeSeconds = parseInt(
  localStorage.getItem("neonChaosLifetimePlayTime") || "0",
  10
);
lifetimePlaytimeSeconds = Math.max(
  totalPlaySeconds || 0,
  savedLifetimePlaytimeSeconds || 0
);
localStorage.setItem("neonChaosLifetimePlayTime", String(lifetimePlaytimeSeconds));
window.getLifetimePlaytimeSeconds = () => lifetimePlaytimeSeconds;
window.getBestScore = () => bestScore;
// SAFETY FIX: Ensure rare skins are always verified if owned
["void", "phantom", "celestial"].forEach(skin => {
  if (ownedSkins.includes(skin)) {
    localStorage.setItem(`${skin}Verified`, "true");
  }
});

lastCoinCount = coinCount;
lastScore = score;

bestScoreEl.textContent = bestScore;
coinCountEl.textContent = coinCount;
totalDeathsEl.textContent = totalDeaths;
highestSpeedEl.textContent = highestSpeed;
totalRollsEl.textContent = totalRolls;
timePlayedEl.textContent = formatTime(totalPlaySeconds);
updateAchievementBadge();

/* INPUT */

/* ACCESS HANDLER (DEVELOPER MODE) */

let devStatusHideTimer = null;
let devCommandFeedbackTimer = null;
let devConsoleLastXPress = 0;
let devAccessStage = 0; // 0 idle, 1 waiting for Shift+Z release, 2 awaiting Escape x3
let devAccessTimeout = null;
let devAccessEscCount = 0;
let devDisableEscCount = 0;
let devDisableEscTimer = null;
const DEV_ACCESS_ESC_INTERVAL_MS = 2500;

function clearDevCommandFeedback() {
  const feedbackEl = document.getElementById("dev-mode-status-feedback");
  if (!feedbackEl) return;
  feedbackEl.textContent = "";
  feedbackEl.classList.remove("success", "error");
}

function showDevCommandFeedback(success, message) {
  const card = document.getElementById("dev-mode-status-card");
  const feedbackEl = document.getElementById("dev-mode-status-feedback");
  if (!card || !feedbackEl) return;

  clearTimeout(devCommandFeedbackTimer);
  card.classList.remove("hidden");
  card.classList.add("show");
  feedbackEl.textContent = message || (success ? "Command succeeded." : "Command failed.");
  feedbackEl.classList.toggle("success", !!success);
  feedbackEl.classList.toggle("error", !success);

  devCommandFeedbackTimer = setTimeout(() => {
    clearDevCommandFeedback();
  }, 3500);
}

function showDevModeStatus(enabled, message = "") {
  const card = document.getElementById("dev-mode-status-card");
  const titleEl = document.getElementById("dev-mode-status-title");
  const detailEl = document.getElementById("dev-mode-status-detail");
  if (!card || !titleEl || !detailEl) return;

  clearTimeout(devStatusHideTimer);
  clearTimeout(devCommandFeedbackTimer);
  clearDevCommandFeedback();
  card.classList.remove("hidden");
  card.classList.toggle("enabled", enabled);
  card.classList.toggle("disabled", !enabled);
  card.classList.add("show");

  titleEl.textContent = enabled ? "Developer Mode Enabled" : "Developer Mode Disabled";
  detailEl.textContent = message || (enabled
    ? "Developer access is active. Press X twice for Dev Console. This notification stays until Developer Mode is disabled."
    : "Developer tools are now turned off.");

  if (!enabled) {
    devStatusHideTimer = setTimeout(() => {
      card.classList.remove("show");
      card.classList.add("hidden");
      card.classList.remove("disabled");
      clearDevCommandFeedback();
    }, 4000);
  }
}

function openDevShortcutsPopup() {
  const overlay = document.getElementById("dev-shortcuts-overlay");
  if (!overlay) return;
  overlay.classList.add("show");
  overlay.setAttribute("aria-hidden", "false");
  document.getElementById("dev-shortcuts-ok-btn")?.focus();
}

function closeDevShortcutsPopup() {
  const overlay = document.getElementById("dev-shortcuts-overlay");
  if (!overlay) return;
  overlay.classList.remove("show");
  overlay.setAttribute("aria-hidden", "true");
}

function openAdminContactForm() {
  const category = document.getElementById("suggestion-category");
  if (category) category.value = "admin_contact";
  if (typeof window.openSuggestionForm === "function") {
    window.openSuggestionForm({ category: "admin_contact" });
  } else {
    document.getElementById("suggestion-open-btn")?.click();
    if (category) category.value = "admin_contact";
  }
  const message = document.getElementById("suggestion-message");
  message && message.focus();
}

function resetDevAccessState() {
  devAccessStage = 0;
  _g = false;
  _t = 0;
  _c = 0;
  devAccessEscCount = 0;
  devDisableEscCount = 0;
  clearTimeout(_holdTimer);
  clearTimeout(_gt);
  clearTimeout(_ct);
  clearTimeout(devAccessTimeout);
  clearTimeout(devDisableEscTimer);
  _holdTimer = undefined;
  devAccessTimeout = null;
  devDisableEscTimer = null;
}

function beginDevAccessEscapeWindow() {
  devAccessStage = 2;
  devAccessEscCount = 0;
  clearTimeout(devAccessTimeout);
  devAccessTimeout = setTimeout(resetDevAccessState, 2000);
}

function setDeveloperMode(enabled) {
  internalState = enabled;
  _f = enabled;
  resetDevAccessState();

  if (enabled) {
    rollResult.textContent = "⚠ Developer Mode Enabled";
    resetRollResult();
    showDevModeStatus(true, "Developer access is active. Alt shortcuts enabled. Press X twice for Dev Console.");
    openDevShortcutsPopup();
  } else {
    devConsoleLastXPress = 0;
    closeDevShortcutsPopup();
    rollResult.textContent = "Developer Mode Disabled";
    resetRollResult();
    showDevModeStatus(false, "Developer mode and Dev Console access have been disabled.");
  }
}

window.addEventListener("keydown", (e) => {
  if (e.repeat) return;

  if (e.code === "KeyZ") keys.z = true;
  if (e.code === "ShiftLeft" || e.code === "ShiftRight") keys.shift = true;

  // Hold Shift+Z for 3 seconds, then wait for both keys to be released.
  if (keys.z && keys.shift && _t === 0 && devAccessStage === 0 && !e.ctrlKey && !e.altKey && !e.metaKey) {
    _t = Date.now();
    clearTimeout(_holdTimer);
    clearTimeout(devAccessTimeout);
    _holdTimer = setTimeout(() => {
      if (keys.z && keys.shift && devAccessStage === 0) {
        devAccessStage = 1;
        devAccessEscCount = 0;
      }
    }, 3000);
  }

  const isEscape = e.code === "Escape" || e.key === "Escape";
  if (isEscape && !e.ctrlKey && !e.altKey && !e.metaKey) {
    // Quick disable: while Developer Mode is enabled, press Esc 3 times
    if (internalState && devAccessStage === 0) {
      devDisableEscCount++;
      clearTimeout(devDisableEscTimer);
      devDisableEscTimer = setTimeout(() => { devDisableEscCount = 0; }, DEV_ACCESS_ESC_INTERVAL_MS);
      if (devDisableEscCount >= 3) {
        devDisableEscCount = 0;
        setDeveloperMode(false);
        return;
      }
    }

    // After releasing Shift+Z, press Escape three times within two seconds.
    if (devAccessStage === 2) {
      devAccessEscCount++;
      if (devAccessEscCount >= 3) {
        setDeveloperMode(!internalState);
      }
      return;
    }
  }
});

window.addEventListener("keyup", (e) => {
  if (e.code === "KeyZ") keys.z = false;
  if (e.code === "ShiftLeft" || e.code === "ShiftRight") {
    keys.shift = e.shiftKey;
  }

  if (!keys.z || !keys.shift) {
    _t = 0;
    clearTimeout(_holdTimer);
    _holdTimer = undefined;

    if (devAccessStage === 1 && !keys.z && !keys.shift) {
      beginDevAccessEscapeWindow();
    }
  }
});

/* KEY STATE LISTENER */
function isSuggestionOverlayOpen() {
  return document.getElementById("suggestion-overlay")?.classList.contains("show") === true;
}

function isTextInputTarget(target) {
  return target instanceof Element &&
    Boolean(target.closest("input, textarea, select, [contenteditable='true']"));
}

function clearHeldKeys() {
  Object.keys(keys).forEach(key => {
    keys[key] = false;
  });
  keys.fire = false;
  _t = 0;
  _g = false;
  _c = 0;
  clearTimeout(_holdTimer);
  clearTimeout(_gt);
  clearTimeout(_ct);
  _holdTimer = undefined;

  if (devAccessStage === 1) {
    beginDevAccessEscapeWindow();
  }
}

function captureControlBinding(event) {
  if (!pendingControlBinding) return;

  if (event.code === "Escape") {
    event.preventDefault();
    event.stopImmediatePropagation();
    cancelControlBinding("Control change cancelled.");
    return;
  }

  if (event.ctrlKey || event.altKey || event.metaKey || !isBindableControlCode(event.code)) {
    event.stopImmediatePropagation();
    if (controlBindingStatus) {
      controlBindingStatus.textContent = "Choose a letter, number, arrow, numpad key, or Space.";
    }
    return;
  }

  const conflict = CONTROL_ACTIONS.find((action) =>
    action !== pendingControlBinding && controlBindings[action] === event.code
  );
  if (conflict) {
    event.preventDefault();
    event.stopImmediatePropagation();
    if (controlBindingStatus) {
      controlBindingStatus.textContent = `${formatControlCode(event.code)} is already assigned. Choose another key.`;
    }
    return;
  }

  event.preventDefault();
  event.stopImmediatePropagation();
  const action = pendingControlBinding;
  controlBindings[action] = event.code;
  saveSetting(CONTROL_BINDINGS_KEY, JSON.stringify(controlBindings));
  cancelControlBinding(`${action} is now ${formatControlCode(event.code)}.`);
}

window.addEventListener("keydown", captureControlBinding, true);

document.addEventListener("neonChaosSuggestionOverlayChange", (event) => {
  if (event.detail?.open) {
    clearHeldKeys();
  }
});

window.addEventListener("keydown", (e) => {
  if (
    pendingControlBinding ||
    e.ctrlKey || e.altKey || e.metaKey ||
    isSuggestionOverlayOpen() ||
    isTextInputTarget(e.target)
  ) return;

  const action = getControlActionForCode(e.code);
  if (!action) return;
  if (action === "ability") {
    if (gameRunning && !e.repeat) {
      e.preventDefault();
      activateEquippedAbility();
    }
  } else {
    keys[action] = true;
    if (e.code.startsWith("Arrow")) e.preventDefault();
  }
});

window.addEventListener("keyup", (e) => {
  const action = getControlActionForCode(e.code);
  if (action && action !== "ability") keys[action] = false;
});

function updateMobileAbilityButton() {
  if (!mobileAbilityBtn) return;
  const hasAbility = ["void", "phantom", "celestial", "gummy"].includes(equippedSkin);
  mobileAbilityBtn.disabled = !hasAbility;
  mobileAbilityBtn.textContent = hasAbility ? "⚡ USE ABILITY" : "⚡ NO ABILITY";
  mobileAbilityBtn.setAttribute(
    "aria-label",
    hasAbility ? `Activate ${equippedSkin} ability` : "Equip an ability skin to use an ability"
  );
}

function activateEquippedAbility() {
  if (!gameRunning) return false;

  if (equippedSkin === "void" && !voidBlastCooldown) {
    activateVoidBlast();
  } else if (equippedSkin === "phantom" && !phantomCooldown) {
    activatePhantomShift();
  } else if (equippedSkin === "celestial" && !celestialCooldown) {
    activateCelestialSurge();
  } else if (equippedSkin === "gummy" && !gummyCooldown) {
    activateGummyBoost();
  } else {
    return false;
  }
  return true;
}

mobileAbilityBtn && mobileAbilityBtn.addEventListener("pointerdown", (event) => {
  event.stopPropagation();
});
mobileAbilityBtn && mobileAbilityBtn.addEventListener("click", activateEquippedAbility);

if (mobileFireBtn) {
  const stopMobileFire = () => {
    keys.fire = false;
  };
  mobileFireBtn.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    keys.fire = true;
  });
  mobileFireBtn.addEventListener("pointerup", stopMobileFire);
  mobileFireBtn.addEventListener("pointercancel", stopMobileFire);
  mobileFireBtn.addEventListener("pointerleave", stopMobileFire);
}

window.addEventListener("blur", () => {
  clearHeldKeys();
});

/* DEVTOOLS SHORTCUT BLOCKER */
window.addEventListener("keydown", (e) => {

  if (e.key === "F12") {
    e.preventDefault();
    return false;
  }

  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "i") {
    e.preventDefault();
    return false;
  }

  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "j") {
    e.preventDefault();
    return false;
  }

  if (e.ctrlKey && e.key.toLowerCase() === "u") {
    e.preventDefault();
    return false;
  }
});

document.addEventListener("contextmenu", (e) => e.preventDefault());

/* TAB VISIBILITY PROTECTION */

document.addEventListener("visibilitychange", () => {

  if (document.hidden) {

    tabHidden = true;

    if (
      gameRunning &&
      !gameOverScreen.classList.contains("show")
    ) {

      gameRunning = false;

      paused = true;

      pauseBtn.innerHTML = "<span>▶</span>";

      gameContainer.classList.add("paused");
      pauseOverlay.classList.add("show");
    }
  }

  else {

    tabHidden = false;

    if (
      !gameOverScreen.classList.contains("show") &&
      homeScreen.style.display === "none"
    ) {

      gameRunning = false;

      paused = true;

      pauseBtn.innerHTML = "<span>▶</span>";

      gameContainer.classList.add("paused");
    }
  }
});

/* SKINS */

const skinCosts = {
  cyan: 20,
  pink: 35,
  gold: 50,
  galaxy: 120,
  lava: 150,
  matrix: 180,
  rainbow: 220,
  gummy: 500,
};

function applySkin(skin) {

  player.classList.remove(
  "galaxy-skin",
  "lava-skin",
  "matrix-skin",
  "rainbow-skin",
  "phantom-skin",
  "phantom-shift",
  "celestial-surge",
  "custom-player-skin"
);

  player.style.boxShadow = "";
  player.style.outline = "";
  renderCustomSkinLayer(playerCustomLayer, null);
  updateMobileAbilityButton();

  const customSkin = getCustomSkinById(skin);
  if (customSkin) {
    player.classList.add("custom-player-skin");
    applyCustomSkinAppearance(player, playerCustomLayer, customSkin);
  }

  else if (skin === "cyan") {

    player.style.background =
      "linear-gradient(135deg, #00ffff, #0088ff)";
  }

  else if (skin === "gold") {

    player.style.background =
      "linear-gradient(135deg, #ffdd33, #ffaa00)";
  }

  else if (skin === "pink") {

    player.style.background =
      "linear-gradient(135deg, #ff00ff, #ff66cc)";
  }

  else if (skin === "galaxy") {

    player.style.background =
      "linear-gradient(135deg, #2b1055, #7597de, #ff00ff)";

    player.classList.add("galaxy-skin");
  }

  else if (skin === "lava") {

    player.style.background =
      "linear-gradient(135deg, #ff2200, #ff8800, #ffff00)";

    player.classList.add("lava-skin");
  }

  else if (skin === "matrix") {

    player.style.background =
      "linear-gradient(135deg, #001100, #00ff66, #003300)";

    player.classList.add("matrix-skin");
  }

  else if (skin === "rainbow") {

    player.style.background =
      "linear-gradient(135deg, red, orange, yellow, green, cyan, blue, violet)";

    player.classList.add("rainbow-skin");
  }

  else if (skin === "gummy") {

    player.style.background =
      "linear-gradient(135deg, #ff4fa3, #ff8fcf, #6fdcff, #8ee8ff)";

    player.style.boxShadow =
      "0 0 20px #ff69b4, 0 0 40px #6fdcff";
  }

  else if (skin === "void") {

    player.style.background =
      "linear-gradient(135deg, #000000, #220044, #00ffff, #ffffff, #6600ff)";

    player.style.boxShadow =
      "0 0 25px #00ffff, 0 0 50px #ffffff";
  }

  else if (skin === "phantom") {

  player.style.background =
    "linear-gradient(135deg, #111111, #5500aa, #00ffee)";

  player.style.boxShadow =
    "0 0 25px #5500aa, 0 0 50px #00ffee";
  player.classList.add("phantom-skin");
}

else if (skin === "celestial") {

  player.style.background =
    "linear-gradient(135deg, #ffffff, #88ccff, #ffee88)";

  player.style.boxShadow =
    "0 0 25px #88ccff, 0 0 50px #ffee88";
}

else {

  player.style.background =
    "linear-gradient(135deg, #8e9191, #4e474e)";

  player.style.boxShadow =
    "0 0 15px #8e9191, 0 0 30px #4e474e";
      }
  if (typeof updateLoadoutCard === "function") updateLoadoutCard();
}

function renderCustomSkinLayer(layer, customSkin) {
  if (!layer) return;
  layer.replaceChildren();
  if (!customSkin) return;

  const emblem = CUSTOM_SKIN_EMBLEMS[customSkin.emblem];
  if (emblem) {
    const emblemElement = document.createElement("span");
    emblemElement.className = "custom-skin-emblem";
    emblemElement.textContent = emblem;
    layer.appendChild(emblemElement);
  }

  Object.entries(customSkin.accessories).forEach(([category, accessoryId]) => {
    const accessory = CUSTOM_SKIN_ACCESSORY_BY_ID.get(accessoryId);
    if (!accessory) return;
    const accessoryElement = document.createElement("span");
    accessoryElement.className = `custom-skin-accessory custom-skin-accessory--${category}`;
    accessoryElement.textContent = accessory.icon;
    accessoryElement.setAttribute("aria-hidden", "true");
    layer.appendChild(accessoryElement);
  });
}

function applyCustomSkinAppearance(element, layer, customSkin) {
  element.style.background = `linear-gradient(135deg, ${customSkin.primary}, ${customSkin.accent})`;
  element.style.boxShadow = `0 0 16px ${customSkin.glow}, 0 0 30px ${customSkin.glow}`;
  element.style.outline = `1px solid ${customSkin.accent}`;
  renderCustomSkinLayer(layer, customSkin);
}

function updateSkinButtons() {

  document.querySelectorAll(".skin").forEach((skinEl) => {

    const skin =
      skinEl.dataset.skin;

    const status =
      skinEl.querySelector(".skin-status");

    skinEl.classList.remove("selected");

    /* VISUAL PREVIEW */

    if (skin === "cyan") {

      skinEl.style.background =
        "linear-gradient(135deg, #00ffff22, #0088ff22)";
    }

    if (skin === "pink") {

      skinEl.style.background =
        "linear-gradient(135deg, #ff00ff22, #ff66cc22)";
    }

    if (skin === "gold") {

      skinEl.style.background =
        "linear-gradient(135deg, #ffdd3322, #ffaa0022)";
    }

    if (skin === "galaxy") {

      skinEl.style.background =
        "linear-gradient(135deg, #2b1055, #7597de55, #ff00ff33)";
    }

    if (skin === "lava") {

      skinEl.style.background =
        "linear-gradient(135deg, #ff220055, #ff880055, #ffff0033)";
    }

    if (skin === "matrix") {

      skinEl.style.background =
        "linear-gradient(135deg, #001100, #00ff6633, #003300)";
    }

    if (skin === "rainbow") {

      skinEl.style.background =
        "linear-gradient(135deg, red, orange, yellow, green, cyan, blue, violet)";
    }

    if (skin === "gummy") {

      skinEl.style.background =
        "linear-gradient(135deg, #ff4fa355, #ff8fcf55, #6fdcff55, #8ee8ff55)";
    }

    if (skin === "void") {

      skinEl.style.background =
        "linear-gradient(135deg, #000000, #220044, #00ffff, #ffffff, #6600ff)";
    }

    if (skin === "phantom") {

  skinEl.style.background =
    "linear-gradient(135deg, #111111, #5500aa, #00ffee)";
  }

  if (skin === "celestial") {

  skinEl.style.background =
    "linear-gradient(135deg, #ffffff, #88ccff, #ffee88)";
  }

    if (ownedSkins.includes(skin)) {

      if (equippedSkin === skin) {

        status.textContent = "Selected";

        skinEl.classList.add("selected");
      }

      else {

        status.textContent = "Select";
      }
    }

    else {

      if (
  skin === "void" ||
  skin === "phantom" ||
  skin === "celestial"
) {

  const verified =
    localStorage.getItem(
      `${skin}Verified`
    ) === "true";

  if (
    ownedSkins.includes(skin) &&
    verified
  ) {

    status.textContent = "Select";
  }

  else {

    if (skin === "void") {
      status.textContent =
        "3% Roll Chance";
    }

    if (skin === "phantom") {
      status.textContent =
        "1% Roll Chance";
    }

    if (skin === "celestial") {
      status.textContent =
        "2% Roll Chance";
    }
  }
}

else {

  status.textContent =
    `${skinCosts[skin]} Coins`;
    }
    }
  });
}

function getTrailColorForSkin(skin = equippedSkin) {
  const customSkin = getCustomSkinById(skin);
  if (customSkin) return customSkin.accent;
  const colors = {
    cyan: "#00eaff",
    pink: "#ff4fd8",
    gold: "#ffd447",
    galaxy: "#b77aff",
    lava: "#ff542e",
    matrix: "#32ff83",
    rainbow: "#ff4bc8",
    gummy: "#ff70bb",
    celestial: "#ffe58a",
    phantom: "#00ffee",
    void: "#00eaff"
  };
  return colors[skin] || "#a8b2c0";
}

function selectTrail(trailId) {
  const status = document.getElementById("trail-shop-status");
  const trail = TRAIL_OPTIONS.find(option => option.id === trailId);

  if (trailId === "off") {
    equippedTrail = "off";
  } else if (!trail) {
    return;
  } else if (!ownedTrails.includes(trailId)) {
    if (coinCount < trail.cost) {
      if (status) status.textContent = `You need ${trail.cost - coinCount} more coins.`;
      return;
    }

    coinCount -= trail.cost;
    authState.coins = coinCount;
    ownedTrails.push(trailId);
    localStorage.setItem("neonChaosCoins", String(coinCount));
    localStorage.setItem("neonChaosTrails", JSON.stringify(ownedTrails));
    equippedTrail = trailId;
  } else {
    equippedTrail = trailId;
  }

  localStorage.setItem("neonChaosTrail", equippedTrail);
  saveGame();
  coinCountEl.textContent = coinCount;
  updateHomeStats();
  updateRollButton();
  renderTrailShop();
  if (typeof updateLoadoutCard === "function") updateLoadoutCard();
  if (trailId !== "off" && trail && ownedTrails.includes(trailId)) {
    window.showToast && window.showToast(`${trail.name} equipped!`);
  }
}

function renderTrailShop() {
  const list = document.getElementById("trail-shop-list");
  const status = document.getElementById("trail-shop-status");
  if (!list) return;

  if (status) status.textContent = "";
  while (list.firstChild) list.removeChild(list.firstChild);

  const options = [
    { id: "off", name: "No Trail", cost: 0, description: "Turn off your trail." },
    ...TRAIL_OPTIONS
  ];
  const trailColor = getTrailColorForSkin();

  options.forEach(trail => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `trail-option${equippedTrail === trail.id ? " selected" : ""}`;
    button.dataset.trail = trail.id;
    button.style.setProperty("--trail-color", trailColor);

    const preview = document.createElement("span");
    preview.className = `trail-option-preview${trail.id === "off" ? " trail-option-preview--off" : ""}`;
    preview.setAttribute("aria-hidden", "true");

    const copy = document.createElement("span");
    copy.className = "trail-option-copy";

    const name = document.createElement("span");
    name.className = "trail-option-name";
    name.textContent = trail.name;

    const description = document.createElement("span");
    description.className = "trail-option-description";
    description.textContent = trail.description;

    const itemStatus = document.createElement("span");
    itemStatus.className = "trail-option-status";
    itemStatus.textContent = equippedTrail === trail.id
      ? "Equipped"
      : trail.id === "off" || ownedTrails.includes(trail.id)
        ? "Equip"
        : `${trail.cost} Coins`;

    copy.append(name, description, itemStatus);
    button.append(preview, copy);
    button.addEventListener("click", () => selectTrail(trail.id));
    list.appendChild(button);
  });
}

function getSkinDisplayName(skin = equippedSkin) {
  const customSkin = getCustomSkinById(skin);
  if (customSkin) return `Custom Skin ${customSkin.slot}`;
  const names = {
    default: "Default",
    cyan: "Cyan Skin",
    pink: "Pink Skin",
    gold: "Gold Skin",
    galaxy: "Galaxy Skin",
    lava: "Lava Skin",
    matrix: "Matrix Skin",
    rainbow: "Rainbow Skin",
    gummy: "Gummy Skin",
    void: "Void Skin",
    celestial: "Celestial Skin",
    phantom: "Phantom Skin"
  };
  return names[skin] || (skin ? skin.charAt(0).toUpperCase() + skin.slice(1) : "Default");
}

function getTrailDisplayName(trailId = equippedTrail) {
  if (!trailId || trailId === "off") return "No Trail";
  const trail = (typeof TRAIL_OPTIONS !== "undefined" ? TRAIL_OPTIONS : []).find(option => option.id === trailId);
  return trail ? trail.name : (trailId.charAt(0).toUpperCase() + trailId.slice(1));
}

function getSkinAbilityLabel(skin = equippedSkin) {
  const abilities = {
    gummy: "Score Surge (10s)",
    void: "Void Pulse",
    phantom: "Phase Shift (10s)",
    celestial: "Coin Magnet (10s)"
  };
  return abilities[skin] || "None";
}

function updateLoadoutCard() {
  const skinEl = document.getElementById("loadout-skin");
  const trailEl = document.getElementById("loadout-trail");
  const abilityEl = document.getElementById("loadout-ability");
  const swatchEl = document.getElementById("loadout-skin-swatch");
  if (skinEl) skinEl.textContent = getSkinDisplayName(equippedSkin);
  if (trailEl) trailEl.textContent = getTrailDisplayName(equippedTrail);
  if (abilityEl) abilityEl.textContent = getSkinAbilityLabel(equippedSkin);
  if (swatchEl) {
    const styles = {
      default: "linear-gradient(135deg, #8e9191, #4e474e)",
      cyan: "linear-gradient(135deg, #00ffff, #0088ff)",
      pink: "linear-gradient(135deg, #ff00ff, #ff66cc)",
      gold: "linear-gradient(135deg, #ffdd33, #ffaa00)",
      galaxy: "linear-gradient(135deg, #2b1055, #7597de, #ff00ff)",
      lava: "linear-gradient(135deg, #ff2200, #ff8800, #ffff00)",
      matrix: "linear-gradient(135deg, #001100, #00ff66, #003300)",
      rainbow: "linear-gradient(135deg, red, orange, yellow, green, cyan, blue, violet)",
      gummy: "linear-gradient(135deg, #ff4fa3, #ff8fcf, #6fdcff, #8ee8ff)",
      void: "linear-gradient(135deg, #000000, #220044, #00ffff, #ffffff, #6600ff)",
      celestial: "linear-gradient(135deg, #ffffff, #88ccff, #ffee88)",
      phantom: "linear-gradient(135deg, #111111, #5500aa, #00ffee)"
    };
    const customSkin = getCustomSkinById(equippedSkin);
    swatchEl.style.background = customSkin
      ? `linear-gradient(135deg, ${customSkin.primary}, ${customSkin.accent})`
      : styles[equippedSkin] || styles.default;
  }
}

function setShopTab(tab = "skins") {
  const tabs = document.querySelectorAll(".shop-tab[data-shop-tab]");
  const panels = document.querySelectorAll(".shop-panel[data-shop-panel]");
  tabs.forEach(btn => {
    const active = btn.dataset.shopTab === tab;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });
  panels.forEach(panel => {
    const active = panel.dataset.shopPanel === tab;
    panel.classList.toggle("active", active);
    panel.hidden = !active;
  });
  if (tab === "trails") renderTrailShop();
}

function openShop(tab = "skins") {
  const overlay = document.getElementById("shop-overlay");
  if (!overlay) return;
  setShopTab(tab);
  overlay.classList.add("show");
  overlay.setAttribute("aria-hidden", "false");
  const closeBtn = document.getElementById("shop-close-btn");
  closeBtn && closeBtn.focus();
}

function closeShop() {
  const overlay = document.getElementById("shop-overlay");
  if (!overlay) return;
  overlay.classList.remove("show");
  overlay.setAttribute("aria-hidden", "true");
  const openBtn = document.getElementById("shop-open-btn");
  openBtn && openBtn.focus();
}

function openTrailShop() {
  openShop("trails");
}

function closeTrailShop() {
  closeShop();
}

function setCustomOverlayVisible(overlayId, visible) {
  const overlay = document.getElementById(overlayId);
  if (!overlay) return;
  overlay.classList.toggle("show", visible);
  overlay.setAttribute("aria-hidden", visible ? "false" : "true");
}

function renderCustomSkinSlots() {
  const container = document.getElementById("custom-skin-slots");
  const balance = document.getElementById("custom-skins-gem-balance");
  if (!container) return;
  container.replaceChildren();
  if (balance) balance.textContent = `💎 ${gemCount.toLocaleString()}`;

  CUSTOM_SKIN_SLOT_PRICES.forEach((price, index) => {
    const slotNumber = index + 1;
    const skin = customSkinSlots[index];
    const card = document.createElement("article");
    card.className = `custom-skin-slot-card${skin ? " is-owned" : " is-locked"}`;

    if (skin) {
      const preview = document.createElement("div");
      preview.className = "custom-skin-slot-preview";
      const layer = document.createElement("div");
      layer.className = "custom-skin-layer";
      applyCustomSkinAppearance(preview, layer, skin);
      preview.appendChild(layer);

      const title = document.createElement("h4");
      title.textContent = `Custom Skin ${slotNumber}`;
      const state = document.createElement("p");
      state.className = "custom-skin-slot-state";
      state.textContent = equippedSkin === skin.id ? "Currently equipped" : "Slot purchased";

      const actions = document.createElement("div");
      actions.className = "custom-skin-slot-actions";
      const editButton = document.createElement("button");
      editButton.type = "button";
      editButton.className = "custom-skin-action-btn";
      editButton.textContent = "Customize";
      editButton.addEventListener("click", () => openCustomSkinEditor(slotNumber));
      const equipButton = document.createElement("button");
      equipButton.type = "button";
      equipButton.className = "custom-skin-action-btn";
      equipButton.textContent = equippedSkin === skin.id ? "Equipped" : "Equip";
      equipButton.disabled = equippedSkin === skin.id;
      equipButton.addEventListener("click", () => equipCustomSkin(slotNumber));
      actions.append(editButton, equipButton);
      card.append(preview, title, state, actions);
    } else {
      const lockIcon = document.createElement("span");
      lockIcon.className = "custom-skin-slot-lock";
      lockIcon.textContent = "＋";
      lockIcon.setAttribute("aria-hidden", "true");
      const title = document.createElement("h4");
      title.textContent = `Custom Slot ${slotNumber}`;
      const state = document.createElement("p");
      state.className = "custom-skin-slot-state";
      const isNextSlot = slotNumber === customSkinSlots.length + 1;
      state.textContent = isNextSlot
        ? slotNumber === 1
          ? "First slot · 75% off"
          : "Unlock your next design slot"
        : "Unlock the previous slot first";

      const buyButton = document.createElement("button");
      buyButton.type = "button";
      buyButton.className = "custom-skin-action-btn custom-skin-buy-slot-btn";
      buyButton.textContent = isNextSlot ? `Unlock · ${price} Gems` : "Locked";
      buyButton.disabled = !isNextSlot;
      buyButton.addEventListener("click", () => buyCustomSkinSlot(slotNumber));
      card.append(lockIcon, title, state, buyButton);
    }

    container.appendChild(card);
  });
}

function openCustomSkinSlots() {
  closeShop();
  renderCustomSkinSlots();
  setCustomOverlayVisible("custom-skins-overlay", true);
  document.getElementById("custom-skins-close-btn")?.focus();
}

function closeCustomSkinSlots() {
  setCustomOverlayVisible("custom-skins-overlay", false);
  openShop("skins");
}

function openCustomSkinEditor(slotNumber) {
  const skin = customSkinSlots[slotNumber - 1];
  if (!skin) return;

  activeCustomSkinSlot = slotNumber;
  customSkinDraft = {
    ...skin,
    accessories: { ...skin.accessories }
  };
  document.getElementById("custom-skin-editor-title").textContent = `CUSTOM SKIN ${slotNumber}`;
  document.getElementById("custom-skin-preview-name").textContent = `Custom Skin ${slotNumber}`;
  document.getElementById("custom-skin-primary").value = customSkinDraft.primary;
  document.getElementById("custom-skin-accent").value = customSkinDraft.accent;
  document.getElementById("custom-skin-glow").value = customSkinDraft.glow;
  document.getElementById("custom-skin-emblem").value = customSkinDraft.emblem;
  document.getElementById("custom-skin-editor-status").textContent =
    "Unsaved edits are discarded if you leave without saving.";
  updateCustomSkinDraftPreview();

  setCustomOverlayVisible("custom-skins-overlay", false);
  setCustomOverlayVisible("custom-skin-editor-overlay", true);
  document.getElementById("custom-skin-editor-back-btn")?.focus();
}

function closeCustomSkinEditor() {
  customSkinDraft = null;
  setCustomOverlayVisible("custom-skin-editor-overlay", false);
  setCustomOverlayVisible("custom-skins-overlay", true);
  renderCustomSkinSlots();
  document.getElementById("custom-skins-close-btn")?.focus();
}

function updateCustomSkinDraftFromControls() {
  if (!customSkinDraft) return;
  customSkinDraft.primary = document.getElementById("custom-skin-primary").value;
  customSkinDraft.accent = document.getElementById("custom-skin-accent").value;
  customSkinDraft.glow = document.getElementById("custom-skin-glow").value;
  customSkinDraft.emblem = document.getElementById("custom-skin-emblem").value;
  updateCustomSkinDraftPreview();
}

function updateCustomSkinDraftPreview() {
  if (!customSkinDraft) return;
  applyCustomSkinAppearance(
    document.getElementById("custom-skin-preview"),
    document.getElementById("custom-skin-preview-layer"),
    customSkinDraft
  );
  renderCustomAccessoryCatalog();
}

function setCustomSkinEditorStatus(message, isError = false) {
  const status = document.getElementById("custom-skin-editor-status");
  if (!status) return;
  status.textContent = message;
  status.classList.toggle("is-error", isError);
  status.classList.toggle("is-success", !isError);
}

function renderCustomAccessoryCatalog() {
  const list = document.getElementById("custom-accessory-list");
  if (!list || !customSkinDraft) return;
  list.replaceChildren();
  const coinBalance = document.getElementById("custom-skin-coin-balance");
  if (coinBalance) coinBalance.textContent = `🪙 ${coinCount.toLocaleString()}`;

  const categories = [
    { id: "head", label: "Head" },
    { id: "face", label: "Face" },
    { id: "sides", label: "Sides" }
  ];

  categories.forEach((category) => {
    const group = document.createElement("section");
    group.className = "custom-accessory-group";
    const heading = document.createElement("h5");
    heading.textContent = category.label;
    const options = document.createElement("div");
    options.className = "custom-accessory-options";

    CUSTOM_SKIN_ACCESSORIES
      .filter((accessory) => accessory.category === category.id)
      .forEach((accessory) => {
        const owned = ownedCustomAccessories.includes(accessory.id);
        const equipped = customSkinDraft.accessories[category.id] === accessory.id;
        const button = document.createElement("button");
        button.type = "button";
        button.className = `custom-accessory-option${owned ? " is-owned" : " is-locked"}${equipped ? " is-equipped" : ""}`;
        button.setAttribute("aria-pressed", equipped ? "true" : "false");

        const icon = document.createElement("span");
        icon.className = "custom-accessory-icon";
        icon.textContent = accessory.icon;
        icon.setAttribute("aria-hidden", "true");
        const name = document.createElement("span");
        name.className = "custom-accessory-name";
        name.textContent = accessory.name;
        const status = document.createElement("span");
        status.className = "custom-accessory-price";
        status.textContent = !owned
          ? `${accessory.price} Coins`
          : equipped
            ? "Equipped"
            : "Owned · Equip";
        button.append(icon, name, status);
        button.addEventListener("click", () => selectCustomAccessory(accessory));
        options.appendChild(button);
      });

    group.append(heading, options);
    list.appendChild(group);
  });
}

function selectCustomAccessory(accessory) {
  if (!customSkinDraft) return;
  if (!ownedCustomAccessories.includes(accessory.id)) {
    if (coinCount < accessory.price) {
      setCustomSkinEditorStatus(
        `You need ${accessory.price - coinCount} more coins to buy ${accessory.name}.`,
        true
      );
      return;
    }

    const previousCoins = coinCount;
    coinCount -= accessory.price;
    authState.coins = coinCount;
    ownedCustomAccessories.push(accessory.id);
    if (!saveGame()) {
      coinCount = previousCoins;
      authState.coins = previousCoins;
      ownedCustomAccessories = ownedCustomAccessories.filter((id) => id !== accessory.id);
      setCustomSkinEditorStatus("Purchase could not be saved. Your coins were not spent.", true);
      return;
    }
    localStorage.setItem("neonChaosCoins", String(coinCount));
    coinCountEl.textContent = coinCount;
    updateHomeStats();
    customSkinDraft.accessories[accessory.category] = accessory.id;
    setCustomSkinEditorStatus(`${accessory.name} bought and equipped in this preview. Save to keep the design.`);
  } else {
    customSkinDraft.accessories[accessory.category] =
      customSkinDraft.accessories[accessory.category] === accessory.id ? null : accessory.id;
    setCustomSkinEditorStatus(
      customSkinDraft.accessories[accessory.category]
        ? `${accessory.name} selected. Save to keep the design.`
        : `${accessory.name} removed from this design. Save to keep the change.`
    );
  }
  updateCustomSkinDraftPreview();
}

function buyCustomSkinSlot(slotNumber) {
  const expectedSlot = customSkinSlots.length + 1;
  if (slotNumber !== expectedSlot || slotNumber > CUSTOM_SKIN_SLOT_PRICES.length) return;
  const price = CUSTOM_SKIN_SLOT_PRICES[slotNumber - 1];
  const status = document.getElementById("custom-skin-slots-status");
  if (gemCount < price) {
    if (status) {
      status.textContent = `You need ${price - gemCount} more gems to unlock this slot.`;
      status.classList.add("is-error");
    }
    return;
  }

  const previousGems = gemCount;
  gemCount -= price;
  authState.gems = gemCount;
  customSkinSlots.push(createDefaultCustomSkin(slotNumber));
  if (!saveGame()) {
    gemCount = previousGems;
    authState.gems = previousGems;
    customSkinSlots.pop();
    if (status) {
      status.textContent = "Slot purchase could not be saved. Your gems were not spent.";
      status.classList.add("is-error");
    }
    return;
  }

  localStorage.setItem("neonChaosGems", String(gemCount));
  updateHomeStats();
  renderCustomSkinSlots();
  if (status) {
    status.textContent = `Custom Slot ${slotNumber} unlocked.`;
    status.classList.remove("is-error");
  }
  openCustomSkinEditor(slotNumber);
}

function equipCustomSkin(slotNumber) {
  const skin = customSkinSlots[slotNumber - 1];
  if (!skin) return;
  const previousSkin = equippedSkin;
  equippedSkin = skin.id;
  if (!saveGame()) {
    equippedSkin = previousSkin;
    const status = document.getElementById("custom-skin-slots-status");
    if (status) {
      status.textContent = "Skin could not be equipped because the save did not complete.";
      status.classList.add("is-error");
    }
    return;
  }
  localStorage.setItem("neonChaosSkin", equippedSkin);
  applySkin(equippedSkin);
  updateSkinButtons();
  updateLoadoutCard();
  renderCustomSkinSlots();
}

function saveCustomSkinDraft(equipAfterSave = false) {
  if (!customSkinDraft || !activeCustomSkinSlot) return;
  updateCustomSkinDraftFromControls();
  const slotIndex = activeCustomSkinSlot - 1;
  const previousSkin = customSkinSlots[slotIndex];
  const previousEquippedSkin = equippedSkin;
  const savedSkin = normalizeCustomSkinSlots([
    ...customSkinSlots.slice(0, slotIndex),
    customSkinDraft,
    ...customSkinSlots.slice(slotIndex + 1)
  ])[slotIndex];
  customSkinSlots[slotIndex] = savedSkin;
  if (equipAfterSave) equippedSkin = savedSkin.id;

  if (!saveGame()) {
    customSkinSlots[slotIndex] = previousSkin;
    equippedSkin = previousEquippedSkin;
    setCustomSkinEditorStatus("Skin could not be saved. Your last saved design is unchanged.", true);
    return;
  }

  localStorage.setItem("neonChaosSkin", equippedSkin);
  if (equipAfterSave) applySkin(equippedSkin);
  updateSkinButtons();
  updateLoadoutCard();
  closeCustomSkinEditor();
  const slotsStatus = document.getElementById("custom-skin-slots-status");
  if (slotsStatus) {
    slotsStatus.textContent = equipAfterSave
      ? `Custom Skin ${activeCustomSkinSlot} saved and equipped.`
      : `Custom Skin ${activeCustomSkinSlot} saved.`;
    slotsStatus.classList.remove("is-error");
  }
}

document.getElementById("custom-skins-open-btn")?.addEventListener("click", openCustomSkinSlots);
document.getElementById("custom-skins-close-btn")?.addEventListener("click", closeCustomSkinSlots);
document.getElementById("custom-skins-overlay")?.addEventListener("click", (event) => {
  if (event.target === event.currentTarget) closeCustomSkinSlots();
});
document.getElementById("custom-skin-editor-back-btn")?.addEventListener("click", closeCustomSkinEditor);
document.getElementById("custom-skin-editor-overlay")?.addEventListener("click", (event) => {
  if (event.target === event.currentTarget) closeCustomSkinEditor();
});
["custom-skin-primary", "custom-skin-accent", "custom-skin-glow", "custom-skin-emblem"]
  .forEach((id) => {
    document.getElementById(id)?.addEventListener("input", updateCustomSkinDraftFromControls);
    document.getElementById(id)?.addEventListener("change", updateCustomSkinDraftFromControls);
  });
document.getElementById("custom-skin-save-btn")?.addEventListener("click", () => saveCustomSkinDraft(false));
document.getElementById("custom-skin-save-equip-btn")?.addEventListener("click", () => saveCustomSkinDraft(true));
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const editor = document.getElementById("custom-skin-editor-overlay");
  const slots = document.getElementById("custom-skins-overlay");
  if (editor?.classList.contains("show")) {
    event.preventDefault();
    event.stopImmediatePropagation();
    closeCustomSkinEditor();
  } else if (slots?.classList.contains("show")) {
    event.preventDefault();
    event.stopImmediatePropagation();
    closeCustomSkinSlots();
  }
}, true);

if (
  equippedSkin === "void" &&
  localStorage.getItem("voidVerified") !== "true"
) {

  equippedSkin = "default";
}

if (
  equippedSkin === "phantom" &&
  localStorage.getItem("phantomVerified") !== "true"
) {

  equippedSkin = "default";
}

if (
  equippedSkin === "celestial" &&
  localStorage.getItem("celestialVerified") !== "true"
) {

  equippedSkin = "default";
}

if (
  equippedSkin !== "default" &&
  equippedSkin !== "void" &&
  !ownedSkins.includes(equippedSkin) &&
  !getCustomSkinById(equippedSkin)
) {

  equippedSkin = "default";
}

applySkin(equippedSkin);

updateSkinButtons();
updateRollButton();
if (typeof updateLoadoutCard === "function") updateLoadoutCard();

    document.querySelectorAll(".skin").forEach((skinEl) => {

  skinEl.addEventListener("click", () => {

    const skin =
      skinEl.dataset.skin;

    /* VOID SPECIAL CASE */

    if (skin === "void") {

      if (
        !ownedSkins.includes("void") ||
        localStorage.getItem("voidVerified") !== "true"
      ) {

        rollResult.textContent =
          "Unlock Void Skin from rolling!";
          resetRollResult();

        return;
      }
    }

    /* CELESTIAL SPECIAL CASE */

    if (skin === "celestial") {

      if (
        !ownedSkins.includes("celestial") ||
        localStorage.getItem("celestialVerified") !== "true"
      ) {

        rollResult.textContent =
          "Unlock Celestial Skin from rolling!";
          resetRollResult();

        return;
      }
    }

    /* PHANTOM SPECIAL CASE */

    if (skin === "phantom") {

      if (
        !ownedSkins.includes("phantom") ||
        localStorage.getItem("phantomVerified") !== "true"
      ) {

        rollResult.textContent =
          "Unlock Phantom Skin from rolling!";
          resetRollResult();

        return;
      }
    }

    const cost =
      skinCosts[skin];

    if (!ownedSkins.includes(skin)) {

      if (coinCount >= cost) {

        coinCount -= cost;
        authState.coins = coinCount;

        ownedSkins.push(skin);
      
      if (skin === "gummy") {
          unlockAchievement("gummy_owner");
        }

        saveGame();

        localStorage.setItem(
          "neonChaosCoins",
          coinCount.toString()
        );

        localStorage.setItem(
          "neonChaosSkins",
          JSON.stringify(ownedSkins)
        );

        coinCountEl.textContent =
          coinCount;
      }

      else {

        alert("Not enough coins!");

        return;
      }
    }

    equippedSkin = skin;

    localStorage.setItem(
      "neonChaosSkin",
      skin
    );

    saveGame();

    applySkin(equippedSkin);

    updateSkinButtons();

    updateRollButton();

    updateHomeStats();

    renderAchievements();

  });

});


document.getElementById("dev-shortcuts-close-btn")?.addEventListener("click", closeDevShortcutsPopup);
document.getElementById("dev-shortcuts-ok-btn")?.addEventListener("click", closeDevShortcutsPopup);
document.getElementById("dev-shortcuts-contact-btn")?.addEventListener("click", () => {
  closeDevShortcutsPopup();
  openAdminContactForm();
});
document.getElementById("dev-shortcuts-overlay")?.addEventListener("click", (event) => {
  if (event.target === event.currentTarget) closeDevShortcutsPopup();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.getElementById("dev-shortcuts-overlay")?.classList.contains("show")) {
    closeDevShortcutsPopup();
  }
});
document.getElementById("home-message-owner-btn")?.addEventListener("click", openAdminContactForm);
window.openAdminContactForm = openAdminContactForm;

document.getElementById("shop-open-btn") && document.getElementById("shop-open-btn").addEventListener("click", () => openShop("skins"));
document.getElementById("shop-close-btn") && document.getElementById("shop-close-btn").addEventListener("click", closeShop);
document.getElementById("shop-overlay") && document.getElementById("shop-overlay").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) closeShop();
});
document.querySelectorAll(".shop-tab[data-shop-tab]").forEach((tabBtn) => {
  tabBtn.addEventListener("click", () => setShopTab(tabBtn.dataset.shopTab));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const shopOverlay = document.getElementById("shop-overlay");
    if (shopOverlay && shopOverlay.classList.contains("show")) {
      event.preventDefault();
      closeShop();
      return;
    }
  }
});

/*  internalState FUNCTIONS */

function fluxCoins(amount) {

  if (!internalState) return;
  coinCount += amount;
  coinsInCurrentRun += amount;
  authState.coins = coinCount;
  checkAchievements();

  coinCountEl.textContent =
    coinCount;

  saveGame();
}

function fluxScore(amount) {

  if (!internalState) return;

  score += amount;

  scoreEl.textContent =
    score;
}

function fluxRareUnlock() {

  if (!internalState) return;

  ["void", "phantom", "celestial"]
    .forEach((skin) => {

      if (!ownedSkins.includes(skin)) {

        ownedSkins.push(skin);
      }

      localStorage.setItem(
        `${skin}Verified`,
        "true"
      );
    });

  localStorage.setItem(
    "neonChaosSkins",
    JSON.stringify(ownedSkins)
  );

  updateSkinButtons();

  saveGame();
}

function fluxUnlockEverything() {

  if (!internalState) return;

  const allSkins = [

    "cyan",
    "pink",
    "gold",
    "galaxy",
    "lava",
    "matrix",
    "rainbow",
    "gummy",
    "void",
    "phantom",
    "celestial"
  ];

  allSkins.forEach((skin) => {

    if (!ownedSkins.includes(skin)) {

      ownedSkins.push(skin);
    }
  });

  localStorage.setItem(
    "voidVerified",
    "true"
  );

  localStorage.setItem(
    "phantomVerified",
    "true"
  );

  localStorage.setItem(
    "celestialVerified",
    "true"
  );

  localStorage.setItem(
    "neonChaosSkins",
    JSON.stringify(ownedSkins)
  );

  updateSkinButtons();
  updateRollButton();
  saveGame();
}

function fluxMaxStats() {

  if (!internalState) return;

  bestScore = 999999;

  highestSpeed = 999;

  totalRolls = 99999;

  totalDeaths = 0;
  authState.bestScore = bestScore;
  authState.highestSpeed = highestSpeed;
  authState.totalRolls = totalRolls;
  authState.totalDeaths = totalDeaths;

  bestScoreEl.textContent =
    bestScore;

  highestSpeedEl.textContent =
    highestSpeed;

  totalRollsEl.textContent =
    totalRolls;

  totalDeathsEl.textContent =
    totalDeaths;

  saveGame();
}

/* ROLL SYSTEM */

function updateRollButton() {

  const remaining =
    remainingRareSkins();

  /* ALL RARES OWNED */

  if (remaining.length === 0) {

    rollBtn.disabled = true;

    rollBtn.textContent =
      "ALL RARE SKINS UNLOCKED";

    rollBtn.style.opacity = "0.5";

    rollBtn.style.cursor = "default";

    rollBtn.classList.add(
      "void-unlocked"
    );

    return;
  }

  /* CAN STILL ROLL */

  rollBtn.disabled = false;

  rollBtn.textContent =
    "ROLL FOR RARE SKINS — 15 COINS";

  rollBtn.style.opacity = "1";

  rollBtn.style.cursor = "pointer";

  rollBtn.classList.remove(
    "void-unlocked"
  );
}

let _rrt; // roll-result timer

function resetRollResult() {
  clearTimeout(_rrt);
  _rrt = setTimeout(() => {
    // If the player owns all rare skins, clear the status text instead
    const rareSkins = ["void", "phantom", "celestial"];
    const hasAllRare = typeof ownedSkins !== "undefined" && rareSkins.every(s => ownedSkins.includes(s));
    rollResult.textContent = hasAllRare ? "" : "Roll for ultra rare mythical skins...";
  }, 3000);
}

/* internalState PANEL HOTKEYS */

window.addEventListener("keydown", (e) => {

  if (!internalState) return;

  /* A1=MxS */

  if (
    e.altKey &&
    e.key === "1"
  ) {

    e.preventDefault();

    fluxMaxStats();

    rollResult.textContent = "📊 STATS BOOST";
    resetRollResult();
    showDevCommandFeedback(true, "Max stats successfully applied.");
  }

  /* A2=Co */

  if (
    e.altKey &&
    e.key === "2"
  ) {

    e.preventDefault();

    fluxCoins(500);

    rollResult.textContent = "💰 +500";
    resetRollResult();
    showDevCommandFeedback(true, "500 coins successfully added.");
  }

  /* A3=Sc */

  if (
    e.altKey &&
    e.key === "3"
  ) {

    e.preventDefault();

    fluxScore(100000);

    rollResult.textContent = "SCORE +100000";
    resetRollResult();
    showDevCommandFeedback(true, "100,000 score successfully added.");
  }

  /* A4=Sk */

  if (
    e.altKey &&
    e.key === "4"
  ) {

    e.preventDefault();

    fluxUnlockEverything();

    rollResult.textContent = "ALL SKINS UNLOCKED";
    resetRollResult();
    showDevCommandFeedback(true, "All skins successfully unlocked.");
  }
});

window.addEventListener("keydown", (e) => {
  if (!internalState) return;
  if (isSuggestionOverlayOpen() || isTextInputTarget(e.target)) return;
  if (e.repeat) return;

  const isXKey = e.code === "KeyX" || e.key === "x" || e.key === "X";
  if (!isXKey || e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return;

  const now = Date.now();
  if (now - devConsoleLastXPress > 450) {
    devConsoleLastXPress = now;
    return;
  }
  devConsoleLastXPress = 0;
  e.preventDefault();

  const command = prompt("Dev Console");
  if (!command) return;

  // --- direct stat assignment ---
  const match = command.match(/^(\w+)\s*=\s*(\d+)$/);
  if (match) {
    const field = match[1].toLowerCase();
    const value = Number(match[2]);

    let devCommandSuccess = true;
    let devCommandMessage = "";

    switch (field) {
      case "coins":
            coinCount = value;
            coinCountEl.textContent = coinCount;
            authState.coins = coinCount;
            saveGame();
        rollResult.textContent = `Coins set to ${value}`;
        devCommandMessage = `Coins set to ${value.toLocaleString()} successfully.`;
        break;

      case "gems":
        gemCount = value;
        authState.gems = gemCount;
        localStorage.setItem("neonChaosGems", String(gemCount));
        updateHomeStats();
        saveGame();
        rollResult.textContent = `Gems set to ${value}`;
        devCommandMessage = `Gems set to ${value.toLocaleString()} successfully.`;
        break;

      case "prestigetokens":
      case "tokens":
        if (!Number.isSafeInteger(value)) {
          devCommandSuccess = false;
          devCommandMessage = "Command failed: Prestige Tokens must be a safe whole number.";
          rollResult.textContent = "Invalid Prestige Token amount";
          break;
        }
        prestigeTokens = value;
        authState.prestigeTokens = prestigeTokens;
        renderPrestigeShop();
        updatePrestigeShopSummary();
        updateHomeStats();
        saveGame();
        rollResult.textContent = `Prestige Tokens set to ${value}`;
        devCommandMessage = `${value.toLocaleString()} Prestige Tokens successfully set.`;
        break;

      case "score":
        score = value;
        scoreEl.textContent = score;
        rollResult.textContent = `Score set to ${value}`;
        devCommandMessage = `Score set to ${value.toLocaleString()} successfully.`;
        break;

      case "best":
      case "bestscore":
        bestScore = value;
        bestScoreEl.textContent = bestScore;
        authState.bestScore = bestScore;
        saveGame();
        rollResult.textContent = `Best Score set to ${value}`;
        devCommandMessage = `Best Score set to ${value.toLocaleString()} successfully.`;
        break;

      case "deaths":
        totalDeaths = value;
        totalDeathsEl.textContent = totalDeaths;
        authState.totalDeaths = totalDeaths;
        saveGame();
        rollResult.textContent = `Deaths set to ${value}`;
        devCommandMessage = `Deaths set to ${value.toLocaleString()} successfully.`;
        break;

      case "speed":
      case "highestspeed":
        highestSpeed = value;
        highestSpeedEl.textContent = highestSpeed;
        authState.highestSpeed = highestSpeed;
        saveGame();
        rollResult.textContent = `Highest Speed set to ${value}`;
        devCommandMessage = `Highest Speed set to ${value.toLocaleString()} successfully.`;
        break;

      case "rolls":
        totalRolls = value;
        totalRollsEl.textContent = totalRolls;
        authState.totalRolls = totalRolls;
        saveGame();
        rollResult.textContent = `Rolls set to ${value}`;
        devCommandMessage = `Rolls set to ${value.toLocaleString()} successfully.`;
        break;

      case "playtime":
      case "time":
        totalPlaySeconds = value;
        authState.totalPlaySeconds = totalPlaySeconds;
        timePlayedEl.textContent = formatTime(totalPlaySeconds);
        updatePrestigeRequirementsUI();
        saveGame();
        rollResult.textContent = `Play Time set to ${value}s`;
        devCommandMessage = `Play time set to ${value.toLocaleString()}s successfully.`;
        break;

      default:
        devCommandSuccess = false;
        devCommandMessage = `Command failed: unknown stat "${field}".`;
        rollResult.textContent = "Unknown stat name";
    }

    showDevCommandFeedback(devCommandSuccess, devCommandMessage);

    resetRollResult();
    return;
  }

  // --- legacy commands still work ---
  if (command === "coins") {
    fluxCoins(5000);
    rollResult.textContent = "💰 +5000 COINS";
    resetRollResult();
    showDevCommandFeedback(true, "5,000 coins successfully added.");
  }

  else if (command === "score") {
    fluxScore(500000);
    rollResult.textContent = "+500000 SCORE";
    resetRollResult();
    showDevCommandFeedback(true, "500,000 score successfully added.");
  }

  else if (command === "skins") {
    fluxRareUnlock();
    rollResult.textContent = "UNLOCK ALL RARE SKINS";
    resetRollResult();
    showDevCommandFeedback(true, "Rare skins unlocked successfully.");
  }

  else if (command === "max") {
    fluxMaxStats();
    rollResult.textContent = "📊 MAX STATS";
    resetRollResult();
    showDevCommandFeedback(true, "Max stats successfully applied.");
  }

  else {
    rollResult.textContent = "UNKNOWN COMMAND";
    resetRollResult();
    showDevCommandFeedback(false, `Command failed: unknown command "${command}".`);
  }
});

function unlockAchievement(id) {
  if (unlockedAchievements.includes(id)) return;

  unlockedAchievements.push(id);

  localStorage.setItem(
    "neonChaosAchievements",
    JSON.stringify(unlockedAchievements)
  );

  const achievement = achievements.find(a => a.id === id);
  if (!achievement) return;

  // SHOW POPUP OF UNLOCKED ACHIEVEMENT
  showAchievementPopup(
    achievement.title,
    achievement.reward,
    achievement.gemReward || 0
  );

  renderAchievements();
  updateAchievementBadge();
}

function resetAchievements() {
  localStorage.removeItem("neonChaosAchievements");

  achievements.forEach(a => {
    localStorage.removeItem("claim_" + a.id);
  });

  unlockedAchievements = [];

  renderAchievements();
  updateAchievementBadge();
}

/* ACHIEVEMENTS */

function checkAchievements() {

  if (totalDeaths >= 1) {
    unlockAchievement("first_death");
  }

  if (highestSpeed >= 5) {
    unlockAchievement("speed_5");
  }

  if (highestSpeed >= 15) {
    unlockAchievement("speed_15");
  }

  if (highestSpeed >= 20) {
    unlockAchievement("speed_20");
  }

  if (highestSpeed >= 30) {
    unlockAchievement("speed_30");
  }

  if (coinCount >= 50) {
    unlockAchievement("coins_50");
  }

  if (coinCount >= 500) {
    unlockAchievement("coins_500");
  }

  if (coinCount >= 10000) {
    unlockAchievement("coins_10000");
  }

  if (totalRolls >= 25) {
    unlockAchievement("roll_25");
  }

  if (
    score >= 1000 ||
    bestScore >= 1000
  ) {
    unlockAchievement("score_1000");
  }

  if (totalPlaySeconds >= 60) {
    unlockAchievement("survive_1");
  }

  if (totalPlaySeconds >= 300) {
    unlockAchievement("survive_5");
  }

  if (
    ownsVerifiedRareSkin("void") ||
    ownsVerifiedRareSkin("phantom") ||
    ownsVerifiedRareSkin("celestial")
  ) {

    unlockAchievement("rare_skin");
  }

  const allPowerups =
    [
      "shield",
      "slow",
      "multiplier",
      "triple"
    ];

  const usedAll =
    allPowerups.every(
      p => usedPowerups.includes(p)
    );

  if (usedAll) {
    unlockAchievement("all_powerups");
  }

  if (
    highestSpeed >= 25 &&
    score >= 2500
  ) {

    unlockAchievement("hidden");
  }

  if ((Date.now() - lastHorizontalMoveTime) >= 30000 && gameRunning) {
    unlockAchievement("perfect_dodger");
  }

  if (highestSpeed >= 10 && !shieldDamageTaken) {
    unlockAchievement("zero_damage_run");
  }

  if ((Date.now() - lastHitTime) <= 200 && lastHitTime > 0) {
    unlockAchievement("clutch_save");
  }

  if (narrowEscapeCount > 0) {
    unlockAchievement("thread_needle");
  }
}

function getAchievementProgress(achievementId) {
  // Returns { current, target, hasProgress } for achievements that track progress
  switch (achievementId) {
    case "roll_25":
      return { current: totalRolls, target: 25, hasProgress: true };
    case "coins_50":
      return { current: coinCount, target: 50, hasProgress: true };
    case "coins_500":
      return { current: coinCount, target: 500, hasProgress: true };
    case "coins_10000":
      return { current: coinCount, target: 10000, hasProgress: true };
    case "power_hungry":
      return { current: totalPowerupsCollected, target: 100, hasProgress: true };
    case "sweet_escape":
      return { current: totalGummyBoosts, target: 200, hasProgress: true };
    case "void_walker":
      return { current: totalVoidBlasts, target: 200, hasProgress: true };
    case "shadow_walker":
      return { current: totalPhantomShifts, target: 200, hasProgress: true };
    case "celestial_being":
      return { current: totalCelestialSurges, target: 200, hasProgress: true };
    case "money_machine":
      return { current: coinsInCurrentRun, target: 500, hasProgress: true };
    default:
      return { current: 0, target: 0, hasProgress: false };
  }
}

function renderAchievements() {
  achievementsList.innerHTML = "";

  // Sort achievements: unlocked not claimed → locked → claimed
  const sorted = achievements.sort((a, b) => {
    const aUnlocked = unlockedAchievements.includes(a.id);
    const bUnlocked = unlockedAchievements.includes(b.id);
    const aClaimed = localStorage.getItem("claim_" + a.id) === "true";
    const bClaimed = localStorage.getItem("claim_" + b.id) === "true";

    // Unlocked not claimed (priority 1)
    if (aUnlocked && !aClaimed && !(bUnlocked && !bClaimed)) return -1;
    if (!(aUnlocked && !aClaimed) && bUnlocked && !bClaimed) return 1;

    // Locked (priority 2)
    if (!aUnlocked && bUnlocked) return -1;
    if (aUnlocked && !bUnlocked) return 1;

    // Claimed (priority 3)
    if (aClaimed && !bClaimed) return 1;
    if (!aClaimed && bClaimed) return -1;

    return 0;
  });

  // Separate achievements into categories
  let currentCategory = null;
  
  sorted.forEach((a) => {
    const unlocked = unlockedAchievements.includes(a.id);
    const claimed = localStorage.getItem("claim_" + a.id) === "true";
    
    // Determine current category
    let category;
    if (claimed) {
      category = "claimed";
    } else if (unlocked) {
      category = "available";
    } else {
      category = "locked";
    }
    
    // Add subheading if category changed
    if (category !== currentCategory) {
      currentCategory = category;
      
      if (category === "locked") {
        const heading = document.createElement("div");
        heading.className = "achievement-subheading";
        heading.textContent = "LOCKED";
        achievementsList.appendChild(heading);
      } else if (category === "claimed") {
        const heading = document.createElement("div");
        heading.className = "achievement-subheading";
        heading.textContent = "CLAIMED";
        achievementsList.appendChild(heading);
      }
      // No subheading for "available" category (top of list)
    }

    const card = document.createElement("div");
    card.className = "achievement";
    if (a.extreme) card.classList.add("extreme");

    if (!unlocked) card.classList.add("locked");
    if (claimed) card.classList.add("claimed");

    // Get progress info if available - show for locked and available (not claimed) achievements
    let progressText = "";
    if (!claimed) {
      const progress = getAchievementProgress(a.id);
      progressText = progress.hasProgress 
        ? `<div class="achievement-progress">${progress.current}/${progress.target}</div>`
        : "";
    }

    card.innerHTML = `
    <div class="achievement-left">
      <div class="achievement-lock"></div>

      <div class="achievement-text">
        <div class="achievement-title">
          ${unlocked || !a.hidden ? a.title : "???"}
          ${a.extreme ? '<span class="extreme-achievement-label">EXTREME</span>' : ""}
        </div>

        <div class="achievement-desc">
          ${unlocked || !a.hidden ? a.desc : "Unlock condition unknown"}
        </div>
      </div>
    </div>

    <div class="achievement-right">
      ${progressText}
      <div class="achievement-actions">
        <div class="achievement-reward-text">+${a.reward} Coins</div>
        ${a.gemReward ? `<div class="achievement-gem-reward">+${a.gemReward} Gems</div>` : ""}

        <button class="claim-btn" ${unlocked && !claimed ? "" : "disabled"}>
          ${claimed ? "CLAIMED" : "CLAIM"}
        </button>
      </div>
    </div>
  `;

    const claimBtn = card.querySelector(".claim-btn");

    if (unlocked && !claimed) {
      claimBtn.addEventListener("click", () => {
        const claimKey = "claim_" + a.id;
        if (localStorage.getItem(claimKey) === "true") return;

        localStorage.setItem(claimKey, "true");
        coinCount += a.reward;
        coinCountEl.textContent = coinCount;
        authState.coins = coinCount;
        lastCoinCount = coinCount;
        if (a.gemReward) {
          gemCount += a.gemReward;
          authState.gems = gemCount;
          localStorage.setItem("neonChaosGems", String(gemCount));
        }

        saveGame();
        updateHomeStats();
        renderAchievements();
        updateAchievementBadge();
      });
    }

    achievementsList.appendChild(card);
  });

  const completion = Math.floor((unlockedAchievements.length / achievements.length) * 100);
  achievementCompletion.textContent = `${completion}% COMPLETE`;

  // progress bar fill
  const fill = document.getElementById("achievement-progress-fill");
  fill.style.width = completion + "%";
  updateAchievementBadge();
}

/*ACHIEVEMENT BADGE UPDATE*/

function updateAchievementBadge() {
  const badge = document.getElementById("achievement-badge");

  // Count achievements that are unlocked but not claimed
  const unclaimed = achievements.filter(a =>
    unlockedAchievements.includes(a.id) &&
    !localStorage.getItem("claim_" + a.id)
  ).length;

  if (unclaimed > 0) {
    badge.textContent = unclaimed;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}


/* STATS FORMATTING */

function formatPlayTime(seconds) {

  const days =
    Math.floor(seconds / 86400);

  const hours =
    Math.floor((seconds % 86400) / 3600);

  const mins =
    Math.floor((seconds % 3600) / 60);

  if (days > 0) {

    return `${days}d ${hours}h ${mins}m`;
  }

  if (hours > 0) {

    return `${hours}h ${mins}m`;
  }

  return `${mins} mins`;
}

timePlayedEl.textContent =
  formatPlayTime(totalPlaySeconds);

/* TOAST */

function showToast(message, duration = 2800) {
  const toast = document.getElementById("neon-toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("show"), duration);
}

window.showToast = showToast;

/* HOME SCREEN STATS */

function updateHomeStats() {

  homeBestScore.textContent =
    bestScore;

  homeCoins.textContent =
    coinCount;

  if (homeGems) {
    homeGems.textContent = gemCount;
  }

  const homePrestigeEl = document.getElementById("home-prestige-level");

  if (homePrestigeEl) {
    homePrestigeEl.textContent = prestigeTokens;
  }
}

function changeGems(amount) {
  if (!Number.isSafeInteger(amount) || gemCount + amount < 0) {
    return false;
  }

  gemCount += amount;
  authState.gems = gemCount;
  localStorage.setItem("neonChaosGems", String(gemCount));
  updateHomeStats();
  saveGame();
  return true;
}

function migrateClaimedExtremeAchievementGems() {
  const migrationKey = "neonChaosExtremeGemCompensationV1";
  let migrationState = localStorage.getItem(migrationKey);

  if (migrationState === "complete") return;

  if (!migrationState) {
    const compensation = achievements.reduce((total, achievement) => {
      const wasClaimed = unlockedAchievements.includes(achievement.id) &&
        localStorage.getItem(`claim_${achievement.id}`) === "true";
      return wasClaimed && achievement.extreme && achievement.gemReward
        ? total + achievement.gemReward
        : total;
    }, 0);

    if (compensation === 0) {
      localStorage.setItem(migrationKey, "complete");
      return;
    }

    migrationState = `pending:${gemCount}:${compensation}`;
    localStorage.setItem(migrationKey, migrationState);
  }

  const [state, baselineText, compensationText] = migrationState.split(":");
  const baselineGems = Number(baselineText);
  const compensation = Number(compensationText);
  if (
    state !== "pending" ||
    !Number.isSafeInteger(baselineGems) ||
    !Number.isSafeInteger(compensation) ||
    compensation <= 0
  ) {
    console.warn("Extreme achievement gem compensation state is invalid.");
    return;
  }

  if (gemCount === baselineGems) {
    if (!changeGems(compensation)) {
      console.warn("Could not apply Extreme achievement gem compensation.");
      return;
    }
  } else if (gemCount !== baselineGems + compensation) {
    console.warn("Extreme achievement gem balance changed during compensation; leaving it unchanged.");
    return;
  }

  localStorage.setItem(migrationKey, "complete");
  showToast(`Your gem balance has been updated! +${compensation} gems for previously claimed Extreme achievements.`);
}

function getBoostDisplay(id) {
  if (id.endsWith("Duration")) {
    const value = prestigeBoosts[id] || 0;
    return `${value >= 0 ? "+" : ""}${value}s`;
  }
  const value = (prestigeBoosts[id] || 0) * 5;
  return `${value >= 0 ? "+" : ""}${value}%`;
}

function getPrestigeBoostFactor(id) {
  return 1 + 0.05 * (prestigeBoosts[id] || 0);
}

function getCoinSpawnInterval() {
  return Math.max(
    250,
    coinInterval * Math.max(0.25, 1 - 0.05 * (prestigeBoosts.coinSpawnRate || 0))
  );
}

function getCoinValueReward(reward) {
  return Math.ceil(reward * getPrestigeBoostFactor("coinValue"));
}

function getMoneyBagReward(reward) {
  return Math.ceil(reward * getPrestigeBoostFactor("moneyBagValue"));
}

function getScoreGain(delta) {
  return delta * (chaosMode ? 0.02 : 0.01) * getPrestigeBoostFactor("scoreGain");
}

function getSpeedThreshold(level) {
  return (25 * level * (level + 1)) / getPrestigeBoostFactor("speedGain");
}

function updatePrestigeShopSummary() {
  const boostFields = {
    coinSpawnRate: "boost-coinSpawn",
    coinValue: "boost-coinValue",
    scoreGain: "boost-scoreGain",
    moneyBagValue: "boost-moneyBagValue",
    speedGain: "boost-speedGain",
    slowDuration: "boost-slowDuration",
    multiplierDuration: "boost-multiplierDuration",
    tripleDuration: "boost-tripleDuration"
  };

  if (prestigeShopTokensEl) {
    prestigeShopTokensEl.textContent = prestigeTokens;
  }

  Object.entries(boostFields).forEach(([key, id]) => {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = getBoostDisplay(key);
    }
  });
}

function renderPrestigeShop() {
  if (!prestigeShopList) return;

  prestigeShopList.innerHTML = "";

  prestigeShopItems.forEach((item) => {
    const card = document.createElement("div");
    card.className = "prestige-shop-item";

    const header = document.createElement("div");
    header.className = "prestige-shop-item-header";

    const label = document.createElement("div");
    label.className = "prestige-shop-item-label";
    label.textContent = item.label;

    const button = document.createElement("button");
    button.className = "prestige-shop-buy-btn";
    button.textContent = "Buy 1 Token";
    button.disabled = prestigeTokens <= 0;
    button.addEventListener("click", () => {
      if (prestigeTokens <= 0) {
        showToast("Need at least 1 Prestige Token.");
        return;
      }
      prestigeTokens -= 1;
      prestigeBoosts[item.id] = (prestigeBoosts[item.id] || 0) + 1;
      authState.prestigeTokens = prestigeTokens;
      authState.prestigeBoosts = { ...prestigeBoosts };
      saveGame();
      renderPrestigeShop();
      updatePrestigeShopSummary();
      updateHomeStats();
      const boostLabel = item.id.endsWith("Duration") ? "+1s" : "+5%";
      showToast(`Purchased ${item.label} ${boostLabel}`);
    });

    header.appendChild(label);
    header.appendChild(button);

    const desc = document.createElement("div");
    desc.className = "prestige-shop-item-desc";
    desc.textContent = item.description;

    const current = document.createElement("div");
    current.className = "prestige-shop-item-current";
    current.textContent = `Current: ${getBoostDisplay(item.id)}`;

    card.appendChild(header);
    card.appendChild(desc);
    card.appendChild(current);

    prestigeShopList.appendChild(card);
  });
}

function openPrestigeShopOverlay() {
  renderPrestigeShop();
  updatePrestigeShopSummary();
  prestigeShopOverlay && prestigeShopOverlay.classList.add("show");
}

function closePrestigeShopOverlay() {
  prestigeShopOverlay && prestigeShopOverlay.classList.remove("show");
}

/* TOUCH STEERING */
let touchPointerId = null;
let touchIdentifier = null;
let touchSteering = false;

function steerPlayerToX(clientX) {
  const rect = gameContainer.getBoundingClientRect();
  const playerWidth = player.offsetWidth;
  const nextX = Math.max(0, Math.min(rect.width - playerWidth, clientX - rect.left - playerWidth / 2));
  if (Math.abs(nextX - playerX) > 0.5) {
    lastTrailDirection = nextX < playerX ? -1 : 1;
    playerX = nextX;
    touchSteering = true;
    lastHorizontalMoveTime = Date.now();
  }
}

// Touch events are kept for older iOS Safari, which predates Pointer Events.
gameContainer.addEventListener("touchstart", (event) => {
  if (!gameRunning || (event.target.closest && event.target.closest("button"))) return;
  const touch = event.changedTouches[0];
  if (!touch) return;
  event.preventDefault();
  touchIdentifier = touch.identifier;
  steerPlayerToX(touch.clientX);
}, { passive: false });

gameContainer.addEventListener("touchmove", (event) => {
  if (touchIdentifier === null || !gameRunning) return;
  for (let i = 0; i < event.touches.length; i++) {
    const touch = event.touches[i];
    if (touch.identifier === touchIdentifier) {
      event.preventDefault();
      steerPlayerToX(touch.clientX);
      break;
    }
  }
}, { passive: false });

function stopTouchSteering(event) {
  if (event.changedTouches) {
    for (let i = 0; i < event.changedTouches.length; i++) {
      if (event.changedTouches[i].identifier === touchIdentifier) {
        touchIdentifier = null;
        touchSteering = false;
        return;
      }
    }
  }
  if (event.pointerId === touchPointerId) {
    touchPointerId = null;
    touchSteering = false;
  }
}

gameContainer.addEventListener("touchend", stopTouchSteering);
gameContainer.addEventListener("touchcancel", stopTouchSteering);

// Pointer Events provide the same drag control on newer touch browsers.
gameContainer.addEventListener("pointerdown", (event) => {
  if (!gameRunning || event.pointerType !== "touch" || (event.target.closest && event.target.closest("button"))) return;
  event.preventDefault();
  touchPointerId = event.pointerId;
  if (gameContainer.setPointerCapture) gameContainer.setPointerCapture(event.pointerId);
  steerPlayerToX(event.clientX);
});

gameContainer.addEventListener("pointermove", (event) => {
  if (event.pointerId !== touchPointerId || !gameRunning) return;
  event.preventDefault();
  steerPlayerToX(event.clientX);
});

function stopPointerSteering(event) {
  if (event.pointerId !== touchPointerId) return;
  touchPointerId = null;
  touchSteering = false;
}

gameContainer.addEventListener("pointerup", stopPointerSteering);
gameContainer.addEventListener("pointercancel", stopPointerSteering);
gameContainer.addEventListener("lostpointercapture", stopPointerSteering);

/* PLAYER MOVEMENT AND WRAPPING */

function updatePlayer() {

  if (!gameRunning) return;

  playerMovingThisFrame = Boolean(
    keys.left || keys.right || touchSteering
  );

  const rect = gameContainer.getBoundingClientRect();
  const playerWidth = player.offsetWidth;

  // MOVEMENT
  if (keys.left) {
    playerX -= playerSpeed;
    lastTrailDirection = -1;
    lastHorizontalMoveTime = Date.now();
  }

  if (keys.right) {
    playerX += playerSpeed;
    lastTrailDirection = 1;
    lastHorizontalMoveTime = Date.now();
  }

  // MAIN PLAYER POSITION
  player.style.left = `${playerX}px`;

  // WRAP COPY LOGIC
  let wrapX = null;

  // If player is crossing left edge
  if (playerX < 0) {
    wrapX = playerX + rect.width;
  }

  // If player is crossing right edge
  else if (playerX + playerWidth > rect.width) {
    wrapX = playerX - rect.width;
  }

  // If wrap copy is needed
  if (wrapX !== null) {
    playerWrap.style.display = "block";
    playerWrap.style.left = `${wrapX}px`;
    playerWrap.style.bottom = player.style.bottom;
    playerWrap.style.background = player.style.background;
    playerWrap.style.boxShadow = player.style.boxShadow;
  }

  // If not wrapping, hide wrap copy
  else {
    playerWrap.style.display = "none";
  }

  // HARD WRAP (position reset) — AFTER dual render
  if (playerX < -playerWidth) {
    playerX += rect.width;
  }

  if (playerX > rect.width) {
    playerX -= rect.width;
  }
}

/* OBSTACLES */

function spawnObstacle() {

  const rect =
    gameContainer.getBoundingClientRect();

  const obstacle =
    document.createElement("div");

  obstacle.classList.add("obstacle");

  const size =
    20 + Math.random() * 30;

  obstacle.style.width = `${size}px`;
  obstacle.style.height = `${size}px`;

  obstacle.style.left =
    `${Math.random() * (rect.width - size)}px`;

  if (activeWorldId === "circuit-foundry") {
    obstacle.classList.add("foundry-orb");
    obstacle.dataset.drift = String((Math.random() < 0.5 ? -1 : 1) * (0.65 + Math.random() * 1.1));
  } else if (activeWorldId === "glitch-zone") {
    obstacle.classList.add("glitch-orb");
    obstacle.dataset.phaseTimer = String(900 + Math.random() * 900);
    obstacle.dataset.phaseHidden = "false";
  }

  const speedBonus = Math.min(speedLevel - 1, 24) * 0.35;
  const base = 2 + Math.random() * (2 + speedBonus);
  obstacle.dataset.baseSpeed = String(base);
  // keep legacy `speed` for compatibility
  obstacle.dataset.speed = String(base);

  gameWorld.appendChild(obstacle);

  obstacles.push(obstacle);
}

function getFallingObjectTop(element) {
  const top = parseFloat(element.style.top);
  return isFinite(top) ? top : -40;
}

function updateObstacles(delta) {

  const height = gameContainer.offsetHeight;

  for (let i = obstacles.length - 1; i >= 0; i--) {

    const o = obstacles[i];

    if (activeWorldId === "circuit-foundry") {
      let left = parseFloat(o.style.left) || 0;
      let drift = parseFloat(o.dataset.drift) || 0;
      left += drift * (delta / 16.67);
      if (left < 0 || left + o.offsetWidth > gameContainer.clientWidth) {
        drift *= -1;
        left = Math.max(0, Math.min(gameContainer.clientWidth - o.offsetWidth, left));
        o.dataset.drift = String(drift);
      }
      o.style.left = `${left}px`;
    }

    if (activeWorldId === "glitch-zone") {
      let phaseTimer = parseFloat(o.dataset.phaseTimer) - delta;
      if (phaseTimer <= 0) {
        const phaseHidden = o.dataset.phaseHidden !== "true";
        o.dataset.phaseHidden = String(phaseHidden);
        o.classList.toggle("glitch-phased", phaseHidden);
        o.classList.toggle("glitch-warning", !phaseHidden);
        phaseTimer = phaseHidden ? 850 : 1500;
      }
      o.dataset.phaseTimer = String(phaseTimer);
    }

    // BASE SPEED
      const baseSpeed = parseFloat(o.dataset.baseSpeed) || parseFloat(o.dataset.speed) || 0;

      // Apply slow time multiplier at runtime
      const slowMultiplier = slowActive ? 0.2 : 1;

      // CHAOS MODE MULTIPLIER
      const finalSpeed = chaosMode ? baseSpeed * slowMultiplier * 2 : baseSpeed * slowMultiplier;

    // MOVEMENT
    const top =
      (getFallingObjectTop(o))
      + finalSpeed * (delta / 16.67);

    o.style.top = `${top}px`;

    if (top > height + 50) {
      o.remove();
      obstacles.splice(i, 1);
      continue;
    }

    if (Date.now() < reviveInvulnerableUntil) {
      continue;
    }

    if (
      o.dataset.phaseHidden !== "true" &&
      (checkCollision(player, o) || checkCollision(playerWrap, o))
    ) {

      if (phantomShiftActive) {
        o.remove();
        obstacles.splice(i, 1);
        continue;
      }

      if (shieldStacks > 0) {
        shieldStacks--;
        shieldDamageTaken = true;
        lastHitTime = Date.now();
        updateShieldIndicator();

        if (shieldStacks === 0) {
          shieldActive = false;
        }

        o.remove();
        obstacles.splice(i, 1);
        continue;
      }

      handleGameOver();
      return;
    }
  }
}

/* COINS */

function spawnCoin(trailX = null, trailTop = -40) {

  const rect =
    gameContainer.getBoundingClientRect();

  const c =
    document.createElement("div");

  c.classList.add("coin");

  c.style.width = "22px";
  c.style.height = "22px";

  c.style.left =
    `${trailX === null ? Math.random() * (rect.width - 22) : Math.max(0, Math.min(rect.width - 22, trailX))}px`;

  c.style.top = `${trailTop}px`;

  const cSpeed = 3;
  c.dataset.baseSpeed = String(cSpeed);
  c.dataset.speed = String(cSpeed);

  gameWorld.appendChild(c);

  coins.push(c);
}

/* MONEY BAGS */

function spawnMoneyBag() {

  const rect =
    gameContainer.getBoundingClientRect();

  const bag =
    document.createElement("div");

  bag.classList.add("money-bag");

  bag.textContent = "💰";

  bag.style.left =
    `${Math.random() * (rect.width - 36)}px`;

  bag.style.top = "-40px";

  const bagSpeed = 2.5;
  bag.dataset.baseSpeed = String(bagSpeed);
  bag.dataset.speed = String(bagSpeed);

  gameWorld.appendChild(bag);

  moneyBags.push(bag);
}

function updateMoneyBags(delta) {

  const height = gameContainer.offsetHeight;

  for (let i = moneyBags.length - 1; i >= 0; i--) {

    const bag = moneyBags[i];

    // BASE MONEY BAG SPEED
    const bagBase = parseFloat(bag.dataset.baseSpeed) || parseFloat(bag.dataset.speed) || 1.4;
    const bagSlowMult = slowActive ? 0.2 : 1;

    // MOVEMENT
    const top =
      (getFallingObjectTop(bag))
      + bagBase * bagSlowMult * (delta / 16.67);

    bag.style.top = `${top}px`;

    if (top > height + 50) {
      bag.remove();
      moneyBags.splice(i, 1);
      continue;
    }

        if (
      checkCollision(player, bag) ||
      checkCollision(playerWrap, bag)
    ) {

      const reward = getMoneyBagReward(Math.floor(Math.random() * 18) + 8);

      coinCount += reward;
      coinsInCurrentRun += reward;
      playSoundEffect("coin");
      authState.coins = coinCount;
      saveGame();

      localStorage.setItem("neonChaosCoins", coinCount.toString());
      coinCountEl.textContent = coinCount;

      // Check for money_machine achievement
      if (coinsInCurrentRun >= 500) {
        unlockAchievement("money_machine");
      }

          // Show a toast for money bag pickups (more visible than roll-result)
          showToast(`💰 +${reward} Coins`, 3000);

      bag.remove();
      moneyBags.splice(i, 1);
    }
  }
}

function updateCoins(delta) {

  const height = gameContainer.offsetHeight;

  for (let i = coins.length - 1; i >= 0; i--) {

    const c = coins[i];

    // BASE COIN SPEED
    const coinBase = parseFloat(c.dataset.baseSpeed) || parseFloat(c.dataset.speed) || 1.2;
    const coinSlowMult = slowActive ? 0.2 : 1;

    // MOVEMENT
    const top =
      (getFallingObjectTop(c))
      + coinBase * coinSlowMult * (delta / 16.67);

    c.style.top = `${top}px`;

    if (top > height + 50) {
      c.remove();
      coins.splice(i, 1);
      continue;
    }

    if (
      checkCollision(player, c) ||
      checkCollision(playerWrap, c)
    ) {

      let reward = 1;

      if (multiplierActive) reward *= 2;
      if (tripleActive) reward *= 3;

      reward = getCoinValueReward(reward);
      coinCount += reward;
      coinsInCurrentRun += reward;
      playSoundEffect("coin");
      authState.coins = coinCount;
      saveGame();

      localStorage.setItem("neonChaosCoins", coinCount.toString());
      coinCountEl.textContent = coinCount;

      // Check for money_machine achievement
      if (coinsInCurrentRun >= 500) {
        unlockAchievement("money_machine");
      }

      c.remove();
      coins.splice(i, 1);
    }
  }
}

/* POWERUPS */

function formatEffectTime(ms) {

  const totalSeconds =
    Math.max(0, Math.ceil(ms / 1000));

  const mins =
    String(Math.floor(totalSeconds / 60))
    .padStart(2, "0");

  const secs =
    String(totalSeconds % 60)
    .padStart(2, "0");

  return `${mins}:${secs}`;
}

function spawnPowerUp() {

  const types = [
  "shield",
  "slow",
  "multiplier",
  "triple"
];

  const type =
    types[Math.floor(Math.random() * types.length)];

  const rect =
    gameContainer.getBoundingClientRect();

  const p =
    document.createElement("div");

  p.classList.add("powerup", type);

const icon =
  document.createElement("div");

icon.classList.add("powerup-icon");

if (type === "shield") {
  icon.textContent = "🛡";
}

if (type === "slow") {
  icon.textContent = "⏱";
}

if (type === "multiplier") {
  icon.textContent = "×2";
}

if (type === "triple") {
  icon.textContent = "×3";
}

p.appendChild(icon);

  p.style.width = "30px";
  p.style.height = "30px";

  p.style.left =
    `${Math.random() * (rect.width - 30)}px`;

  p.style.top = "-40px";

  p.dataset.type = type;
  p.dataset.speed = 2.5;

  gameWorld.appendChild(p);

  powerUps.push(p);
}

function updatePowerUps(delta) {

  const height =
    gameContainer.offsetHeight;

  for (
    let i = powerUps.length - 1;
    i >= 0;
    i--
  ) {

    const p = powerUps[i];

    const speed =
      parseFloat(p.dataset.speed);

    const slowMult = slowActive ? 0.2 : 1;

    const top =
      (getFallingObjectTop(p))
      + speed * slowMult * (delta / 16.67);

    p.style.top = `${top}px`;

    if (top > height + 50) {

      p.remove();

      powerUps.splice(i, 1);

      continue;
    }

    if (
      checkCollision(player, p) ||
      checkCollision(playerWrap, p)
    ) {

      activatePowerUp(p.dataset.type);

      p.remove();
      powerUps.splice(i, 1);
    }
  }
}

function updateShieldIndicator() {
  const indicator = document.getElementById("shield-indicator");
  const timer = document.getElementById("shield-timer");

  if (shieldStacks > 0) {
    indicator.classList.add("active");
    timer.textContent = `${shieldStacks} LEFT`;
  } else {
    indicator.classList.remove("active");
    timer.textContent = "";
  }

  if (shieldStacks === 0) {
    timer.textContent = "";
}
}

function showPowerupTimer(
  element,
  seconds
) {

  element.style.display = "flex";

  const timerEl =
    element.querySelector(".powerup-timer");

  let timeLeft = seconds;

  timerEl.textContent =
    `00:0${timeLeft}`;

  const interval =
    setInterval(() => {

      timeLeft--;

      const formatted =
        timeLeft < 10
        ? `00:0${timeLeft}`
        : `00:${timeLeft}`;

      timerEl.textContent =
        formatted;

      if (timeLeft <= 0) {

        clearInterval(interval);

        element.style.display = "none";
      }

    }, 1000);
}

function activatePowerUp(type) {

  const now = Date.now();

  totalPowerupsCollected++;

  localStorage.setItem(
    "neonChaosPowerupsCollected",
    totalPowerupsCollected.toString()
  );

  if (totalPowerupsCollected >= 100) {
    unlockAchievement("power_hungry");
  }

  // Check for Clutch Save achievement
  if (lastHitTime > 0 && (now - lastHitTime) <= 200) {
    unlockAchievement("clutch_save");
  }

  if (!usedPowerups.includes(type)) {

  usedPowerups.push(type);
  checkAchievements();

  localStorage.setItem(
    "neonChaosUsedPowerups",
    JSON.stringify(usedPowerups)
  );
}

/* SHIELD — STACK SYSTEM */

if (type === "shield") {

  shieldStacks++;          // add one shield
  shieldActive = true;     // shields are available

  updateShieldIndicator(); // update UI
}

  /* SLOW */

  if (type === "slow") {
    // Enable slow mode; movement code uses `dataset.baseSpeed` and
    // applies the slow multiplier at runtime so we don't mutate speeds.
    slowActive = true;

    slowEndTime =
      Math.max(slowEndTime, now) +
      (5000 + (prestigeBoosts.slowDuration || 0) * 1000);

    slowIndicator.classList.add("active");

    clearTimeout(slowTimeout);

    slowTimeout = setTimeout(() => {
      slowActive = false;
      slowIndicator.classList.remove("active");
    }, slowEndTime - now);
  }
  
    /* MULTIPLIER */

  if (type === "multiplier") {

    multiplierActive = true;

    multiplierEndTime =
      Math.max(multiplierEndTime, now) +
      (8000 + (prestigeBoosts.multiplierDuration || 0) * 1000);

    multiplierIndicator.classList.add("active");

    clearTimeout(multiplierTimeout);

    multiplierTimeout = setTimeout(() => {

      multiplierActive = false;

      multiplierIndicator.classList.remove("active");

    }, multiplierEndTime - now);
  }

  /* TRIPLE */

  if (type === "triple") {

    tripleActive = true;

    tripleEndTime =
      Math.max(tripleEndTime, now) +
      (8000 + (prestigeBoosts.tripleDuration || 0) * 1000);

    tripleIndicator.classList.add("active");

    clearTimeout(tripleTimeout);

    tripleTimeout = setTimeout(() => {

      tripleActive = false;

      tripleIndicator.classList.remove("active");

    }, tripleEndTime - now);
  }
}

function activateVoidBlast() {

  const now = Date.now();

  voidBlastCooldown = true;

  voidBlastReady = false;

  voidBlastActive = true;
  voidBlastEndTime = now + 3000;
  voidBlastCooldownEndTime = now + 8000;

  // Track activation for achievement
  totalVoidBlasts++;
  localStorage.setItem("neonChaosVoidBlasts", totalVoidBlasts.toString());

  if (totalVoidBlasts >= 200) {
    unlockAchievement("void_walker");
  }

  rollResult.textContent = "VOID BLAST ACTIVATED";
  resetRollResult();

  /* DESTROY ALL VISIBLE OBSTACLES */

  obstacles.forEach((o) => {

    o.classList.add("void-destroy");

    setTimeout(() => {

      o.remove();

    }, 250);
  });

  obstacles = [];

  /* END ACTIVE STATE */

  setTimeout(() => {

    voidBlastActive = false;

  }, 3000);

  /* END COOLDOWN */

  setTimeout(() => {

    voidBlastCooldown = false;
    voidBlastReady = true;
    voidTimer.textContent = "READY";

  }, 8000);
}

function activatePhantomShift() {

  phantomCooldown = true;

  phantomReady = false;

  phantomShiftActive = true;

  // Track activation for achievement
  totalPhantomShifts++;
  localStorage.setItem("neonChaosPhantomShifts", totalPhantomShifts.toString());

  if (totalPhantomShifts >= 200) {
    unlockAchievement("shadow_walker");
  }

  phantomEndTime =
    Date.now() + 10000;

  phantomIndicator.classList.add("active");

  player.classList.add("phantom-shift");

  rollResult.textContent =
    "PHANTOM SHIFT ACTIVATED";
    resetRollResult();

  /* END ACTIVE STATE */

  setTimeout(() => {

    phantomShiftActive = false;

    player.classList.remove(
      "phantom-shift"
    );

    phantomCooldownEndTime =
      Date.now() + 10000;

  }, 10000);

  /* END COOLDOWN */

  setTimeout(() => {

    phantomCooldown = false;

    phantomReady = true;

    phantomTimer.textContent =
      "READY";

  }, 20000);
}

function activateCelestialSurge() {

  celestialCooldown = true;

  celestialReady = false;

  celestialSurgeActive = true;

  // Track activation for achievement
  totalCelestialSurges++;
  localStorage.setItem("neonChaosCelestialSurges", totalCelestialSurges.toString());

  if (totalCelestialSurges >= 200) {
    unlockAchievement("celestial_being");
  }

  celestialEndTime =
    Date.now() + 10000;

  celestialIndicator.classList.add("active");

  player.classList.add(
    "celestial-surge"
  );

  rollResult.textContent =
    "CELESTIAL SURGE";
    resetRollResult();

  /* COIN MAGNET EFFECT */

  let magnetInterval = setInterval(() => {

    if (!celestialSurgeActive) {

      clearInterval(magnetInterval);

      return;
    }

    coins.forEach((coin) => {

      coin.style.transition =
        "all 0.25s linear";

      coin.style.left =
        `${playerX + 8}px`;

      coin.style.top =
        `${player.offsetTop}px`;
    });

  }, 250);

  /* END ACTIVE */

  setTimeout(() => {

    celestialSurgeActive = false;

    clearInterval(magnetInterval);

    player.classList.remove(
      "celestial-surge"
    );

    celestialCooldownEndTime =
      Date.now() + 10000;

  }, 10000);

  /* END COOLDOWN */

  setTimeout(() => {

    celestialCooldown = false;

    celestialReady = true;

    celestialTimer.textContent =
      "READY";

  }, 20000);
}

function activateGummyBoost() {

  gummyCooldown = true;
  gummyReady = false;
  gummyBoostActive = true;

  // Track activation for achievement
  totalGummyBoosts++;
  localStorage.setItem("neonChaosGummyBoosts", totalGummyBoosts.toString());

  if (totalGummyBoosts >= 200) {
    unlockAchievement("sweet_escape");
  }

  gummyEndTime =
    Date.now() + 10000;

  gummyIndicator.classList.add("active");

  player.classList.add("gummy-boost");

  rollResult.textContent =
    "🍬 GUMMY BOOST ACTIVATED";

  resetRollResult();

  /* END ACTIVE STATE */

  setTimeout(() => {

    gummyBoostActive = false;

    player.classList.remove(
      "gummy-boost"
    );

    gummyCooldownEndTime =
      Date.now() + 10000;

  }, 10000);

  /* END COOLDOWN */

  setTimeout(() => {

    gummyCooldown = false;
    gummyReady = true;

    gummyTimer.textContent =
      "READY";

  }, 20000);
}

/* COLLISION */

function checkCollision(a, b) {

  const ar =
    a.getBoundingClientRect();

  const br =
    b.getBoundingClientRect();

  return !(
    ar.right < br.left ||
    ar.left > br.right ||
    ar.bottom < br.top ||
    ar.top > br.bottom
  );
}

/* GAME OVER */

function handleGameOver() {

  if (!gameRunning) {
    return;
  }

  gameRunning = false;
  clearHeldKeys();

/* CLEAR ALL ACTIVE POWERUPS */

shieldActive = false;
slowActive = false;
multiplierActive = false;
tripleActive = false;

phantomShiftActive = false;
celestialSurgeActive = false;

phantomCooldown = false;
celestialCooldown = false;
voidBlastCooldown = false;
gummyCooldown = false;

phantomReady = true;
celestialReady = true;
voidBlastReady = true;
gummyReady = true;

/* RESET EFFECT TIMERS */

slowEndTime = 0;
multiplierEndTime = 0;
tripleEndTime = 0;
phantomEndTime = 0;
celestialEndTime = 0;

/* REMOVE INDICATORS */

shieldIndicator.classList.remove("active");
slowIndicator.classList.remove("active");
multiplierIndicator.classList.remove("active");
tripleIndicator.classList.remove("active");

phantomTimer.textContent = "READY";
celestialTimer.textContent = "READY";
voidTimer.textContent = "READY";

/* CLEAR TIMEOUTS */

clearTimeout(slowTimeout);
clearTimeout(multiplierTimeout);
clearTimeout(tripleTimeout);

  totalDeaths++;
  checkAchievements();

localStorage.setItem(
  "neonChaosDeaths",
  totalDeaths
);

if (typeof window.uploadDeaths === "function") {
  void window.uploadDeaths(totalDeaths);
}

totalDeathsEl.textContent =
  totalDeaths;
authState.totalDeaths = totalDeaths;

playSoundEffect("hit");
if (!reducedEffects) flash.classList.add("show");

if (!reducedEffects) {
  setTimeout(() => {
    flash.classList.remove("show");
  }, 250);
}

  finalScoreEl.textContent =
    Math.floor(score);

  const finalScore = Math.floor(score);
  const isNewBest = finalScore > bestScore;
  pendingBestScoreUpload = pendingBestScoreUpload || isNewBest;

  if (isNewBest) {

    bestScore = finalScore;
    authState.bestScore = bestScore;

    localStorage.setItem(
      "neonChaosBest",
      bestScore.toString()
    );
  }

  finalBestScoreEl.textContent =
    bestScore;

  bestScoreEl.textContent =
    bestScore;

  gameOverScreen.classList.remove("final-state");
  gameOverScreen.classList.add("show");
  startReviveCountdown();
  saveGame();
}

function updateRevivePrompt() {
  const remainingMs = Math.max(0, reviveDeadline - Date.now());
  const remainingSeconds = Math.ceil(remainingMs / 1000);
  if (reviveCountdown) {
    reviveCountdown.textContent =
      `Revive within ${remainingSeconds}s · costs ${reviveCost} gems · ${gemCount} available`;
  }
  if (reviveBtn) {
    reviveBtn.textContent = `REVIVE - ${reviveCost} GEMS`;
    reviveBtn.disabled = remainingMs <= 0 || gemCount < reviveCost;
  }
  if (reviveCountdownFill) {
    reviveCountdownFill.style.width = `${(remainingMs / 5000) * 100}%`;
  }
  const progress = document.getElementById("revive-countdown-track");
  if (progress) {
    progress.setAttribute("aria-valuenow", String(remainingSeconds));
  }
  if (remainingMs <= 0) {
    finishGameOver();
  }
}

function startReviveCountdown() {
  clearInterval(reviveCountdownTimer);
  reviveDeadline = Date.now() + 5000;
  updateRevivePrompt();
  reviveCountdownTimer = setInterval(updateRevivePrompt, 100);
}

function finishGameOver() {
  if (reviveCountdownTimer === null) return;
  clearInterval(reviveCountdownTimer);
  reviveCountdownTimer = null;
  gameOverScreen.classList.add("final-state");

  const finalScore = Math.floor(score);
  if (typeof window.uploadScore === "function") {
    const uploadResult = window.uploadScore(finalScore);
    if (pendingBestScoreUpload) {
      void Promise.resolve(uploadResult).then((result) => {
        if (result && result.ok) {
          showToast("Your new best score has been updated on the leaderboard!");
        }
      });
    }
  }

  if (activePlaytimeSessionSeconds > 0 && typeof window.uploadPlaytime === "function") {
    void window.uploadPlaytime(lifetimePlaytimeSeconds, { keepalive: true });
  }
  saveGame();
}

function reviveRun() {
  if (
    window.neonChaosModerationBlocked === true ||
    !gameOverScreen.classList.contains("show") ||
    gameOverScreen.classList.contains("final-state") ||
    Date.now() >= reviveDeadline ||
    gemCount < reviveCost
  ) {
    return;
  }

  if (!changeGems(-reviveCost)) return;
  clearInterval(reviveCountdownTimer);
  reviveCountdownTimer = null;
  reviveCost += 5;
  gameOverScreen.classList.remove("show");
  gameRunning = true;
  paused = false;
  reviveInvulnerableUntil = Date.now() + 2500;
  player.classList.add("revive-protected");
  setTimeout(() => {
    if (Date.now() >= reviveInvulnerableUntil) {
      player.classList.remove("revive-protected");
    }
  }, 2500);
  lastTime = performance.now();
}

reviveBtn && reviveBtn.addEventListener("click", reviveRun);
skipReviveBtn && skipReviveBtn.addEventListener("click", finishGameOver);

/* RESTART */

function restartChaos(startImmediately = true) {
  if (window.neonChaosModerationBlocked === true) return;
  if (restartBtn) restartBtn.blur();
  if (pauseRestartBtn) pauseRestartBtn.blur();
  clearInterval(reviveCountdownTimer);
  reviveCountdownTimer = null;
  reviveCost = 5;
  pendingBestScoreUpload = false;
  reviveInvulnerableUntil = 0;
  player.classList.remove("revive-protected");

  obstacles.forEach((o) => o.remove());
  powerUps.forEach((p) => p.remove());
  coins.forEach((c) => c.remove());
  moneyBags.forEach((b) => b.remove());
  playerBullets.forEach((bullet) => bullet.remove());
  bossProjectiles.forEach((projectile) => projectile.remove());

  obstacles = [];
  powerUps = [];
  coins = [];
  moneyBags = [];
  playerBullets = [];
  bossProjectiles = [];

  bossPhase = "normal";
  nextBossScore = 500;
  nextBossScoreGap = 500;
  bossesDefeatedThisRun = 0;
  bossIsFinal = false;
  bossHealth = 0;
  bossMaxHealth = 0;
  bossFightElapsed = 0;
  bossMoveElapsed = 0;
  bossAttackCooldown = 0;
  bossTelegraphRemaining = 0;
  bossShotCooldown = 0;
  bossWarningRemaining = 0;
  bossVictoryRemaining = 0;
  bossGraceRemaining = 0;
  bossBurstDamage = 0;
  bossBurstStartedAt = 0;
  bossEntity.hidden = true;
  bossEntity.classList.remove("boss-telegraph", "boss-enraged");
  bossHud.hidden = true;
  bossWarning.hidden = true;
  bossAttackWarning.hidden = true;
  bossVictoryBanner.hidden = true;
  mobileFireBtn.hidden = true;
  gameContainer.classList.remove("boss-phase", "boss-camera", "boss-camera-final");
  clearHeldKeys();

  score = 0;
  scoreEl.textContent = score;
  coinsInCurrentRun = 0;
  speedLevel = 1;
  speedLevelEl.textContent = speedLevel;
  spawnInterval = 700;

  lastSpawn = 0;
  lastTime = 0;
  lastPowerUp = 0;
  lastCoin = 0;

  shieldActive = false;
  slowActive = false;
  multiplierActive = false;
  tripleActive = false;
  voidBlastCooldown = false;
  phantomCooldown = false;
  celestialCooldown = false;

  voidBlastActive = false;
  voidBlastEndTime = 0;
  phantomShiftActive = false;
  celestialSurgeActive = false;

  player.classList.remove("shielded", "multiplier", "gummy-boost");
  shieldDamageTaken = false;

  gameRunning = startImmediately;
  paused = false;
  gameOverScreen.classList.remove("final-state");
  gameOverScreen.classList.remove("show");
  pauseOverlay.classList.remove("show");
  gameContainer.classList.remove("paused");
  if (pauseBtn) pauseBtn.innerHTML = "<span>⏸</span>";
  lastTime = performance.now();

  if (equippedSkin === "void") {
    rollResult.textContent = `Press ${formatControlCode(controlBindings.ability)} to fire a VOID BLAST`;
    resetRollResult();
  }

  const rect = gameContainer.getBoundingClientRect();
  playerX = rect.width / 2 - player.offsetWidth / 2;
  player.style.left = `${playerX}px`;
}

restartBtn.addEventListener("click", restartChaos);
pauseRestartBtn && pauseRestartBtn.addEventListener("click", restartChaos);

/* INFO OVERLAY */

const infoBtn =
  document.getElementById("info-btn");

const homeHelpBtn =
  document.getElementById("home-help-btn");

const infoOverlay =
  document.getElementById("info-overlay");

const devOverlay =
  document.getElementById("dev-overlay");

const closeInfoBtn =
  document.getElementById("close-info-btn");

const closeDevBtn =
  document.getElementById("close-dev-btn");

function openInfoOverlay() {
  if (!infoOverlay) return;
  infoOverlay.classList.add("show");
  infoOverlay.setAttribute("aria-hidden", "false");
  closeInfoBtn && closeInfoBtn.focus();
}

function openDevOverlay() {
  if (!devOverlay) return;
  devOverlay.classList.add("show");
}

if (infoBtn) {
  infoBtn.addEventListener("click", openInfoOverlay);
}

if (homeHelpBtn) {
  homeHelpBtn.addEventListener("click", openDevOverlay);
}

closeInfoBtn && closeInfoBtn.addEventListener("click", () => {
  infoOverlay && infoOverlay.classList.remove("show");
  infoOverlay && infoOverlay.setAttribute("aria-hidden", "true");
  infoBtn && infoBtn.focus();
});

if (closeDevBtn) {
  closeDevBtn.addEventListener("click", () => {
    devOverlay.classList.remove("show");
  });
}

infoOverlay.addEventListener(
  "click",
  (event) => {

    if (event.target === infoOverlay) {

      infoOverlay.classList.remove("show");
    }
  }
);

if (devOverlay) {
  devOverlay.addEventListener("click", (event) => {
    if (event.target === devOverlay) {
      devOverlay.classList.remove("show");
    }
  });
}

/* RESET SYSTEM */

const resetBtn =
  document.getElementById("reset-btn");

const resetOverlay =
  document.getElementById("reset-overlay");

const resetConfirmInput =
  document.getElementById("reset-confirm-input");

const cancelResetBtn =
  document.getElementById("cancel-reset-btn");

const confirmResetBtn =
  document.getElementById("confirm-reset-btn");

function openResetOverlay() {

  resetConfirmInput.value = "";

  resetOverlay.classList.add("show");

  setTimeout(() => {
    resetConfirmInput.focus();
  }, 150);
}

function closeResetOverlay() {

  resetOverlay.classList.remove("show");
}

function performReset() {

  localStorage.removeItem("neonChaosBest");
  localStorage.removeItem("neonChaosCoins");
  localStorage.removeItem("neonChaosGems");
  localStorage.removeItem("neonChaosSkins");
  localStorage.removeItem("neonChaosSkin");
  localStorage.removeItem("neonChaosTrails");
  localStorage.removeItem("neonChaosTrail");
  localStorage.removeItem("neonChaosDeaths");
  localStorage.removeItem("neonChaosHighestSpeed");
  localStorage.removeItem("neonChaosRolls");
  localStorage.removeItem("neonChaosPlayTime");
  localStorage.removeItem(SAVE_KEY);
  localStorage.removeItem("voidVerified");
  localStorage.removeItem("phantomVerified");
  localStorage.removeItem("celestialVerified");
  localStorage.removeItem("voidVersion");
  localStorage.removeItem("neonChaosAchievements");
  localStorage.removeItem("claim_first_death");
  localStorage.removeItem("claim_speed_5");
  localStorage.removeItem("claim_speed_15");
  localStorage.removeItem("claim_speed_20");
  localStorage.removeItem("claim_speed_30");
  localStorage.removeItem("claim_coins_50");
  localStorage.removeItem("claim_coins_500");
  localStorage.removeItem("claim_coins_10000");
  localStorage.removeItem("claim_roll_25");
  localStorage.removeItem("claim_score_1000");
  localStorage.removeItem("claim_survive_1");
  localStorage.removeItem("claim_survive_5");
  localStorage.removeItem("claim_rare_skin");
  localStorage.removeItem("claim_all_powerups");
  localStorage.removeItem("claim_hidden");
  localStorage.removeItem("claim_perfect_dodger");
  localStorage.removeItem("claim_zero_damage_run");
  localStorage.removeItem("claim_clutch_save");
  localStorage.removeItem("neonChaosUsedPowerups");
  localStorage.removeItem("neonChaosPrestige")
  localStorage.removeItem("neonChaosPowerupsCollected");
  

  ownedSkins = [];
  equippedSkin = "default";
  customSkinSlots = [];
  ownedCustomAccessories = [];
  activeCustomSkinSlot = 0;
  customSkinDraft = null;
  ownedTrails = ["off"];
  equippedTrail = "off";
  bestScore = 0;
  coinCount = 0;
  gemCount = 0;
  totalDeaths = 0;
  highestSpeed = 1;
  totalRolls = 0;
  totalPlaySeconds = 0;
  speedLevel = 1;
  score = 0;
  prestigeLevel = 0;
  prestigeTokens = 0;
  prestigeBoosts = {
    coinSpawnRate: 0,
    coinValue: 0,
    scoreGain: 0,
    moneyBagValue: 0,
    speedGain: 0,
    slowDuration: 0,
    multiplierDuration: 0,
    tripleDuration: 0
  };
  authState.coins = coinCount;
  authState.gems = gemCount;
  authState.bestScore = bestScore;
  authState.totalDeaths = totalDeaths;
  authState.highestSpeed = highestSpeed;
  authState.totalRolls = totalRolls;
  authState.prestigeLevel = prestigeLevel;
  authState.prestigeTokens = prestigeTokens;
  authState.prestigeBoosts = prestigeBoosts;

  localStorage.setItem(
    "neonChaosSkins",
    JSON.stringify(ownedSkins)
  );

  localStorage.setItem(
    "neonChaosSkin",
    equippedSkin
  );

  localStorage.setItem("neonChaosTrails", JSON.stringify(ownedTrails));
  localStorage.setItem("neonChaosTrail", equippedTrail);

  bestScoreEl.textContent =
    bestScore;

  coinCountEl.textContent =
    coinCount;

  scoreEl.textContent =
    score;

  speedLevelEl.textContent =
    speedLevel;

  highestSpeedEl.textContent =
    highestSpeed;

  totalDeathsEl.textContent =
    totalDeaths;

  totalRollsEl.textContent =
    totalRolls;

  timePlayedEl.textContent =
    formatPlayTime(totalPlaySeconds);

  applySkin(equippedSkin);

  updateHomeStats();

  localStorage.removeItem("neonChaosDailyDate");
  localStorage.removeItem("neonChaosDailyChallenges");
  localStorage.removeItem("neonChaosDailyCompleted");
  localStorage.removeItem("neonChaosDailyClaimed");

  location.reload();
}

if (resetBtn) {

  resetBtn.addEventListener(
    "click",
    openResetOverlay
  );

}

cancelResetBtn.addEventListener(
  "click",
  closeResetOverlay
);

resetOverlay.addEventListener(
  "click",
  (event) => {

    if (event.target === resetOverlay) {
      closeResetOverlay();
    }
  }
);

confirmResetBtn.addEventListener(
  "click",
  () => {

    const value =
      resetConfirmInput.value
      .trim()
      .toUpperCase();

    if (value !== "RESET") {

      resetConfirmInput.value = "";

      resetConfirmInput.placeholder =
        "Type RESET to confirm";

      resetConfirmInput.classList.add(
        "input-error"
      );

      setTimeout(() => {

        resetConfirmInput.classList.remove(
          "input-error"
        );

      }, 500);

      return;
    }

    performReset();
  }
);

resetConfirmInput.addEventListener(
  "keydown",
  (event) => {

    if (event.key === "Enter") {
      confirmResetBtn.click();
    }
  }
);

/* ROLL FEATURE */

rollBtn.addEventListener("click", () => {

    if (coinCount < 15) {

      rollResult.textContent = 
      "Not enough coins!";
      resetRollResult();
    
      return;
    }

    coinCount -= 15;
    authState.coins = coinCount;
    saveGame();

    totalRolls++;
    authState.totalRolls = totalRolls;
    checkAchievements();


localStorage.setItem(
  "neonChaosRolls",
  totalRolls
);

totalRollsEl.textContent =
  totalRolls;

    localStorage.setItem(
      "neonChaosCoins",
      coinCount
    );

    coinCountEl.textContent =
      coinCount;

      const availableRareSkins = [];

if (!ownsVerifiedRareSkin("void")) {

  availableRareSkins.push({
    skin: "void",
    chance: 0.03
  });
}

if (!ownsVerifiedRareSkin("phantom")) {

  availableRareSkins.push({
    skin: "phantom",
    chance: 0.01
  });
}

if (!ownsVerifiedRareSkin("celestial")) {

  availableRareSkins.push({
    skin: "celestial",
    chance: 0.02
  });
}

let wonSkin = null;

for (const rare of availableRareSkins) {

  if (Math.random() < rare.chance) {

    wonSkin = rare.skin;

    break;
  }
}

if (wonSkin) {

  if (!ownedSkins.includes(wonSkin)) {
  ownedSkins.push(wonSkin);
}

  localStorage.setItem(
    "neonChaosSkins",
    JSON.stringify(ownedSkins)
  );

  localStorage.setItem(
    wonSkin + "Verified",
    "true"
  );

  saveGame();

  rollResult.textContent =
    `YOU WON THE ${wonSkin.toUpperCase()} SKIN!`;
    // Also show a toast for visibility
    showToast(`🎉 YOU WON THE ${wonSkin.toUpperCase()} SKIN!`, 4000);
    resetRollResult();

  updateSkinButtons();
  updateRollButton();
  refreshDailyChallengesForOwnedSkins();
}

      else {

  rollResult.textContent =
    "Unlucky... Try again next time!";
    resetRollResult();

  setTimeout(() => {

    rollResult.classList.remove("roll-fade");
    rollResult.classList.add("roll-fade");

    setTimeout(() => {

      rollResult.textContent =
        "Roll for ultra rare mythical skins...";

      rollResult.classList.remove("roll-fade");

    }, 500);

  }, 1800);
}
  }
);

let contextSkin = null;
const menu = document.getElementById("skin-context-menu");
const removeOption = document.getElementById("remove-skin-option");

// Right-click on skin
document.querySelectorAll(".skin").forEach(skinEl => {
  skinEl.addEventListener("contextmenu", (e) => {
    e.preventDefault();

    contextSkin = skinEl.dataset.skin;

    menu.style.left = e.pageX + "px";
    menu.style.top = e.pageY + "px";
    menu.style.display = "block";
  });
});

// Click outside closes menu
document.addEventListener("click", () => {
  menu.style.display = "none";
});

// Remove skin
removeOption.addEventListener("click", () => {
  if (!contextSkin) return;

  // Remove from owned list
  ownedSkins = ownedSkins.filter(s => s !== contextSkin);
  localStorage.setItem("neonChaosSkins", JSON.stringify(ownedSkins));

  // Remove verification flags for rare skins
  if (["void", "phantom", "celestial"].includes(contextSkin)) {
    localStorage.removeItem(contextSkin + "Verified");
  }

  // If equipped, reset to default
  if (equippedSkin === contextSkin) {
    equippedSkin = "default";
    localStorage.setItem("neonChaosSkin", "default");
  }

  saveGame();
  updateSkinButtons();
  applySkin(equippedSkin);

  menu.style.display = "none";
});

/* MUSIC SYSTEM — MULTIPLE TRACKS + SAVED PREFERENCE */

const soundtracks = [
  "assets/music/All I Need.mp3",
  "assets/music/Nevada.mp3"
];

let currentTrackIndex = 0;
const MUSIC_STORAGE_KEY = "neonChaosMusicEnabled";
let musicEnabled = localStorage.getItem(MUSIC_STORAGE_KEY) === "true";

let bgMusic = new Audio(soundtracks[currentTrackIndex]);
bgMusic.loop = true;
bgMusic.volume = musicVolume;
bgMusic.autoplay = false;

function tryPlayBackgroundMusic() {
  bgMusic.muted = false;
  return bgMusic.play().catch(() => {
    return Promise.reject();
  });
}

function enableAutoplayOnInteraction() {
  const resumeAudio = () => {
    if (!musicEnabled) return;
    bgMusic.muted = false;
    bgMusic.play().catch(() => {
      // Still blocked, but user interaction has been attempted.
    });
  };

  window.addEventListener("click", resumeAudio, { once: true, capture: true });
  window.addEventListener("keydown", resumeAudio, { once: true, capture: true });
  window.addEventListener("touchstart", resumeAudio, { once: true, capture: true });
}

/* RESTORE SAVED MUSIC PREFERENCE */
window.addEventListener("load", () => {
  updateBackgroundMusicVolume();
  if (musicToggleLabel) {
    musicToggleLabel.textContent = musicEnabled ? "MUSIC: ON" : "MUSIC: OFF";
  }
  if (musicEnabled) {
    tryPlayBackgroundMusic().catch(() => {
      enableAutoplayOnInteraction();
      window.setTimeout(() => {
        if (musicEnabled) showToast("Tap/click to enable music", 3500);
      }, 0);
    });
  } else {
    bgMusic.pause();
  }
});

const nextTrackBtn = document.getElementById("next-track-btn");

if (nextTrackBtn) {
  nextTrackBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  currentTrackIndex = (currentTrackIndex + 1) % soundtracks.length;

  bgMusic.src = soundtracks[currentTrackIndex];

  if (musicEnabled) {
    bgMusic.play();
  }
  });
}


/* MUSIC TOGGLE */
if (musicToggleBtn) {
  musicToggleBtn.addEventListener("click", () => {
  musicEnabled = !musicEnabled;
  localStorage.setItem(MUSIC_STORAGE_KEY, String(musicEnabled));

  if (musicEnabled) {
    updateBackgroundMusicVolume();
    bgMusic.play();
    if (musicToggleLabel) {
      musicToggleLabel.textContent = "MUSIC: ON";
    }
  } else {
    bgMusic.pause();
    if (musicToggleLabel) {
      musicToggleLabel.textContent = "MUSIC: OFF";
    }
  }
  });
}

/* SETTINGS OPTIONS */

const sensitivitySlider = document.getElementById("game-sensitivity");

if (sensitivitySlider) {
  const savedSensitivity = Number(getSavedSetting("neonChaosSensitivity", playerSpeed));
  playerSpeed = Number.isFinite(savedSensitivity)
    ? Math.round(Math.max(1, Math.min(20, savedSensitivity)) * 2) / 2
    : 8;
  sensitivitySlider.value = String(playerSpeed);
  const sensitivityOutput = document.getElementById("game-sensitivity-value");
  if (sensitivityOutput) sensitivityOutput.value = String(playerSpeed);
  sensitivitySlider.addEventListener("input", (event) => {
    playerSpeed = Number(event.target.value);
    saveSetting("neonChaosSensitivity", playerSpeed);
    if (sensitivityOutput) sensitivityOutput.value = String(playerSpeed);
  });
}

const chaosToggle = document.getElementById("chaos-mode");

if (chaosToggle) {
  chaosMode = getSavedSetting("neonChaosMode", "false") === "true";
  chaosToggle.checked = chaosMode;
  chaosToggle.addEventListener("change", () => {
    chaosMode = chaosToggle.checked;
    saveSetting("neonChaosMode", chaosMode);
  });
}

if (reducedEffectsToggle) {
  reducedEffectsToggle.checked = reducedEffects;
  reducedEffectsToggle.addEventListener("change", () => {
    reducedEffects = reducedEffectsToggle.checked;
    document.body.dataset.reducedEffects = String(reducedEffects);
    saveSetting("neonChaosReducedEffects", reducedEffects);
  });
}

if (highContrastToggle) {
  highContrastToggle.checked = highContrast;
  highContrastToggle.addEventListener("change", () => {
    highContrast = highContrastToggle.checked;
    document.body.dataset.highContrast = String(highContrast);
    saveSetting("neonChaosHighContrast", highContrast);
  });
}

updateControlBindingButtons();
controlBindingButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.controlBinding;
    if (pendingControlBinding === action) {
      cancelControlBinding("Control change cancelled.");
      return;
    }

    pendingControlBinding = action;
    updateControlBindingButtons();
    if (controlBindingStatus) {
      controlBindingStatus.textContent = `Press a key for ${action}, or Escape to cancel.`;
    }
  });
});

resetControlBindingsBtn && resetControlBindingsBtn.addEventListener("click", () => {
  controlBindings = { ...DEFAULT_CONTROL_BINDINGS };
  saveSetting(CONTROL_BINDINGS_KEY, JSON.stringify(controlBindings));
  cancelControlBinding("Keyboard controls restored to defaults.");
});

/* HOME SCREEN */

updateHomeStats();

// Show prestige success toast if we just reloaded from a prestige
if (localStorage.getItem("neonChaosPrestigeToast") === "1") {
  localStorage.removeItem("neonChaosPrestigeToast");
  // Small delay so the page is visible before the toast appears
  setTimeout(() => showToast("⭐ Prestige successful!"), 600);
}

fullscreenBtn.addEventListener(
  "click",
  async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        fullscreenBtn.textContent = "⚡ EXIT FULLSCREEN ⚡";
      } else {
        await document.exitFullscreen();
        fullscreenBtn.textContent = "⚡ ENTER FULLSCREEN ⚡";
      }
    } catch (err) {
      console.log("Fullscreen error:", err);
    }
  }
);

startGameBtn.addEventListener(
  "click",
  async () => {
    if (window.neonChaosModerationBlocked === true) return;

    try {

      if (!document.fullscreenElement) {

        await document.documentElement.requestFullscreen();
      }

    }

    catch (err) {

      console.log("Fullscreen blocked");
    }

    const changingWorld = activeWorldId !== selectedWorldId;
    applyWorldAppearance(selectedWorldId);
    if (changingWorld) restartChaos(false);

    homeScreen.classList.add(
      "fade-out"
    );

    setTimeout(() => {

      homeScreen.style.display =
        "none";
      document.body.classList.add("world-screen-active");

      gameRunning = true;
      paused = false;
      pauseBtn.innerHTML = "<span>⏸</span>";
      gameContainer.classList.remove("paused");
      pauseOverlay.classList.remove("show");
      lastTime = performance.now();

    }, 1000);
  }
);

function runAntiCheat() {

  if (!internalState === "flux") {
    lastCoinCount = coinCount;
    lastScore = score;
    return;
  }

  /* COIN SPIKE DETECTION */

  const coinIncrease =
    coinCount - lastCoinCount;
if (
  coinIncrease > 500 &&
  !internalState
)
   {

    triggerCheatDetection(
      "Suspicious coin increase detected."
    );

    return;
  }

  /* IMPOSSIBLE VALUES */

  if (
    coinCount > 1000000 ||
    score > 1000000 ||
    highestSpeed > 999
  ) {

    triggerCheatDetection(
      "Impossible stats detected."
    );

    return;
  }

  rareSkins.forEach((skin) => {

  if (
    ownedSkins.includes(skin) &&
    !hasVerifiedRareSkin(skin)
  ) {

    triggerCheatDetection(
      `Fake rare skin detected: ${skin}`
    );
  }
});

  lastCoinCount = coinCount;
  lastScore = score;
}

let cheatDetected = false;

const triggerCheatDetection = Object.freeze(
  function(reason) {

    if (cheatDetected) {
      return;
    }

    cheatDetected = true;

    /* STOP GAME */

    gameRunning = false;

    /* STOP ALL ARRAYS */

    obstacles.forEach(o => o.remove());
    powerUps.forEach(p => p.remove());
    coins.forEach(c => c.remove());
    moneyBags.forEach(b => b.remove());

    obstacles = [];
    powerUps = [];
    coins = [];
    moneyBags = [];

    /* STOP POWERUPS */

    shieldActive = false;
    slowActive = false;
    multiplierActive = false;
    tripleActive = false;

    clearTimeout(slowTimeout);
    clearTimeout(multiplierTimeout);
    clearTimeout(tripleTimeout);

    const savedAchievementIds = Array.isArray(unlockedAchievements)
      ? [...unlockedAchievements]
      : [];
    const claimedAchievementIds = achievements
      .filter(achievement => localStorage.getItem(`claim_${achievement.id}`) === "true")
      .map(achievement => achievement.id);

    alert(
      `CHEATING DETECTED\n\n${reason}\n\nGame save reset. Claimed achievements remain claimed.`
    );

    localStorage.clear();
    localStorage.setItem("neonChaosAchievements", JSON.stringify(savedAchievementIds));
    claimedAchievementIds.forEach(id => localStorage.setItem(`claim_${id}`, "true"));

    location.reload();
  }
);

/* PAUSE SYSTEM */

if (pauseBtn) {

  pauseBtn.addEventListener("click", () => {

    if (
      gameOverScreen.classList.contains("show")
    ) return;

    paused = !paused;

    if (paused) {

      pauseStartTime = Date.now();
      gameRunning = false;

      pauseBtn.innerHTML = "<span>▶</span>";

      gameContainer.classList.add("paused");
      pauseOverlay.classList.add("show");

    } 
    
    else {

      const pausedDuration =
      Date.now() - pauseStartTime;

      /* VOID */

      if (voidBlastCooldown) {
        voidBlastCooldownEndTime += pausedDuration;
      }

      /* PHANTOM */

      if (phantomShiftActive) {
        phantomEndTime += pausedDuration;
      }

      if (phantomCooldown) {
        phantomCooldownEndTime += pausedDuration;
      }

      /* CELESTIAL */

      if (celestialSurgeActive) {
        celestialEndTime += pausedDuration;
      }

      if (celestialCooldown) {
        celestialCooldownEndTime += pausedDuration;
      }

      /* GUMMY */

      if (gummyBoostActive) {
        gummyEndTime += pausedDuration;
      }

      if (gummyCooldown) {
        gummyCooldownEndTime += pausedDuration;
      }

      /* POWERUPS */

      if (slowActive) {
        slowEndTime += pausedDuration;
      }

      if (multiplierActive) {
        multiplierEndTime += pausedDuration;
      }

      if (tripleActive) {
        tripleEndTime += pausedDuration;
      }

      gameRunning = true;

      pauseBtn.innerHTML = "<span>⏸</span>";

      gameContainer.classList.remove("paused");
      pauseOverlay.classList.remove("show");

      lastTime = performance.now();
    }

  });

}

/* ACHIEVEMENT POPUP */

function showAchievementPopup(title, reward, gemReward = 0) {

  achievementQueue.push({
    title,
    reward,
    gemReward
  });

  processAchievementQueue();
}

function processAchievementQueue() {

  if (achievementShowing) return;
  if (achievementQueue.length === 0) return;

  achievementShowing = true;

  const popup = document.getElementById("achievement-popup");
  const titleEl = document.getElementById("achievement-popup-title");
  const rewardEl = document.getElementById("achievement-popup-reward");

  const achievement = achievementQueue.shift();

titleEl.textContent = `${achievement.title} Unlocked`;
rewardEl.textContent = achievement.gemReward
  ? `+${achievement.reward} Coins and +${achievement.gemReward} Gems Available`
  : `+${achievement.reward} Coins Available`;

  popup.classList.add("show");

  setTimeout(() => {
    popup.classList.remove("show");

    setTimeout(() => {
      achievementShowing = false;
      processAchievementQueue();
      updateAchievementBadge();

    }, 300);

  }, 3000);
}

/* ACHIEVEMENTS OVERLAY */

function openAchievements() {
  if (!achievementsOverlay) return;
  achievementsOverlay.classList.add("show");
  renderAchievements();
}

if (gameAchievementsBtn) {
  gameAchievementsBtn.addEventListener(
    "click",
    openAchievements
  );
}

if (sidebarAchievementsBtn) {
  sidebarAchievementsBtn.addEventListener(
    "click",
    openAchievements
  );
}

if (gameplayAchievementsBtn) {
  gameplayAchievementsBtn.addEventListener(
    "click",
    openAchievements
  );
}

if (closeAchievementsBtn) {

  closeAchievementsBtn.addEventListener(
    "click",
    () => {

      achievementsOverlay.classList.remove(
        "show"
      );
    }
  );

}

achievementsOverlay.addEventListener(
  "click",
  (event) => {

    if (
      event.target === achievementsOverlay
    ) {

      achievementsOverlay.classList.remove(
        "show"
      );
    }
  }
);

/* HOME BUTTON */

if (homeBtn) {

  homeBtn.addEventListener(
    "click",
    () => {

      paused = false;

      gameRunning = false;
      gameContainer.classList.remove("paused");
      pauseOverlay.classList.remove("show");

      pauseBtn.textContent = "⏸";

      gameOverScreen.classList.remove(
        "show"
      );

      homeScreen.style.display =
        "flex";
      document.body.classList.remove("world-screen-active");

      homeScreen.classList.remove(
        "fade-out"
      );

      updateHomeStats();
    }
  );

}

/* GAME LOOP */

function emitPlayerTrail(timestamp) {
  if (
    equippedTrail === "off" ||
    !playerMovingThisFrame ||
    timestamp - lastTrailParticleTime < 70
  ) return;

  const particle = document.createElement("span");
  particle.className = `player-trail-particle player-trail-particle--${equippedTrail}`;
  particle.style.setProperty("--trail-color", getTrailColorForSkin());
  particle.style.left = `${player.offsetLeft + player.offsetWidth / 2 - lastTrailDirection * 9}px`;
  particle.style.top = `${player.offsetTop + player.offsetHeight / 2}px`;
  gameWorld.appendChild(particle);
  particle.addEventListener("animationend", () => particle.remove(), { once: true });
  lastTrailParticleTime = timestamp;
}

function updateBossHealthUI() {
  const healthPercent = bossMaxHealth > 0
    ? Math.max(0, (bossHealth / bossMaxHealth) * 100)
    : 0;
  bossHealthFill.style.width = `${healthPercent}%`;
  bossHealthText.textContent = `${Math.ceil(bossHealth)} / ${bossMaxHealth}`;
  bossHealthTrack.setAttribute("aria-valuemax", String(bossMaxHealth));
  bossHealthTrack.setAttribute("aria-valuenow", String(Math.ceil(bossHealth)));
}

function clearFallingObjects() {
  [obstacles, powerUps, coins, moneyBags].forEach((items) => {
    items.forEach((item) => item.remove());
    items.length = 0;
  });
}

function startBossWarning() {
  const world = getWorldById(activeWorldId);
  bossIsFinal = activeWorldId === "glitch-zone" && !campaignCompleted;
  bossPhase = "warning";
  bossWarningRemaining = 2000;
  clearFallingObjects();
  bossWarningTitle.textContent = bossIsFinal ? "FINAL BOSS APPROACHING" : `${world.guardian} APPROACHING`;
  bossWarningMessage.textContent = bossIsFinal
    ? "The Glitch Overlord is charging. Prepare for a multi-phase fight."
    : `${world.guardian} detected. Prepare to dodge.`;
  bossWarning.hidden = false;
  gameContainer.classList.add("boss-phase", "boss-camera");
  if (bossIsFinal) gameContainer.classList.add("boss-camera-final");
  showToast(`${world.guardian} incoming!`, 2000);
}

function beginBossFight() {
  bossPhase = "fight";
  bossesDefeatedThisRun++;
  const world = getWorldById(activeWorldId);
  bossMaxHealth = bossIsFinal
    ? 260 + (bossesDefeatedThisRun - 1) * 20
    : 100 + (bossesDefeatedThisRun - 1) * 20;
  bossHealth = bossMaxHealth;
  bossFightElapsed = 0;
  bossMoveElapsed = 0;
  bossAttackCooldown = bossIsFinal ? 1000 : 900;
  bossTelegraphRemaining = 0;
  bossShotCooldown = 0;
  bossBurstDamage = 0;
  bossBurstStartedAt = 0;
  bossGraceRemaining = 0;

  clearFallingObjects();
  playerBullets.forEach((bullet) => bullet.remove());
  bossProjectiles.forEach((projectile) => projectile.remove());
  playerBullets = [];
  bossProjectiles = [];

  bossEntity.hidden = false;
  bossEntity.textContent = world.bossIcon;
  bossEntity.setAttribute("aria-label", world.guardian);
  bossEntity.classList.remove("boss-telegraph", "boss-enraged");
  bossNameEl.textContent = bossIsFinal ? "GLITCH OVERLORD · PHASE I" : world.guardian;
  bossHud.hidden = false;
  bossWarning.hidden = true;
  bossAttackWarning.hidden = true;
  bossVictoryBanner.hidden = true;
  mobileFireBtn.hidden = false;
  gameContainer.classList.add("boss-phase", "boss-camera");
  if (bossIsFinal) gameContainer.classList.add("boss-camera-final");
  keys.fire = false;

  bossEntity.style.top = "94px";
  bossEntity.style.left = `${(gameContainer.clientWidth - bossEntity.offsetWidth) / 2}px`;
  updateBossHealthUI();
  showToast(
    bossIsFinal
      ? `Final boss! Hold ${formatControlCode(controlBindings.fire)} to fire; use ${formatControlCode(controlBindings.ability)} to evade its phases.`
      : `Hold ${formatControlCode(controlBindings.fire)} to fire. ${formatControlCode(controlBindings.ability)} activates your ability.`,
    3500
  );
}

function awardBossBurstCoins(amount) {
  coinCount += amount;
  coinsInCurrentRun += amount;
  authState.coins = coinCount;
  coinCountEl.textContent = String(coinCount);
  localStorage.setItem("neonChaosCoins", String(coinCount));
  if (coinsInCurrentRun >= 500) {
    unlockAchievement("money_machine");
  }
  saveGame();
  showToast(`Fast damage! +${amount} coins`, 2200);
}

function damageBoss(amount) {
  bossHealth = Math.max(0, bossHealth - amount);
  updateBossHealthUI();

  if (bossBurstDamage > 0 && bossFightElapsed - bossBurstStartedAt > 2000) {
    bossBurstDamage = 0;
  }
  if (bossBurstDamage === 0) {
    bossBurstStartedAt = bossFightElapsed;
  }
  bossBurstDamage += amount;

  const burstThreshold = bossMaxHealth * 0.2;
  if (bossBurstDamage >= burstThreshold) {
    const burstDuration = bossFightElapsed - bossBurstStartedAt;
    if (burstDuration <= 2000) {
      awardBossBurstCoins(burstDuration <= 1000 ? 60 : 40);
    }
    bossBurstDamage = 0;
  }

  if (bossHealth <= 0) {
    finishBossFight();
  }
}

function finishBossFight() {
  bossPhase = "victory";
  bossVictoryRemaining = 1800;
  nextBossScore += nextBossScoreGap;
  if (bossesDefeatedThisRun === 1) {
    nextBossScoreGap = 1000;
  } else if (bossesDefeatedThisRun === 2) {
    nextBossScoreGap = 1000;
  } else if (bossesDefeatedThisRun === 3) {
    nextBossScoreGap = 1500;
  } else {
    nextBossScoreGap += 500;
  }
  bossEntity.hidden = true;
  bossEntity.classList.remove("boss-telegraph", "boss-enraged");
  bossHud.hidden = true;
  bossAttackWarning.hidden = true;
  bossVictoryBanner.hidden = false;
  bossVictoryTitle.textContent = bossIsFinal ? "FINAL BOSS DEFEATED!" : `${getWorldById(activeWorldId).guardian} DEFEATED!`;
  mobileFireBtn.hidden = true;
  gameContainer.classList.remove("boss-phase");

  playerBullets.forEach((bullet) => bullet.remove());
  bossProjectiles.forEach((projectile) => projectile.remove());
  playerBullets = [];
  bossProjectiles = [];

  const worldIndex = WORLDS.findIndex((world) => world.id === activeWorldId);
  let progressionReward = "";
  if (bossIsFinal) {
    campaignCompleted = true;
    saveSetting(CAMPAIGN_COMPLETE_KEY, "true");
    progressionReward = "Campaign cleared!";
  } else if (worldIndex === unlockedWorldIndex && unlockedWorldIndex < WORLDS.length - 1) {
    unlockedWorldIndex++;
    saveSetting(WORLD_UNLOCK_KEY, String(unlockedWorldIndex));
    progressionReward = `${WORLDS[unlockedWorldIndex].title} unlocked!`;
  }
  updateWorldSelectionUI();

  if (changeGems(20)) {
    showToast(`Boss defeated! +20 gems${progressionReward ? ` · ${progressionReward}` : ""}`, 3500);
  } else {
    console.error("Could not award the boss gem reward.");
  }
  playSoundEffect("coin");
}

function firePlayerBullet() {
  const bullet = document.createElement("div");
  bullet.className = "player-bullet";
  bullet.style.left = `${player.offsetLeft + player.offsetWidth / 2 - 4}px`;
  bullet.style.top = `${player.offsetTop - 18}px`;
  gameWorld.appendChild(bullet);
  playerBullets.push(bullet);
}

function fireBossProjectile(spread = 0) {
  const projectile = document.createElement("div");
  projectile.classList.add(
    "obstacle",
    "boss-projectile",
    `boss-projectile--${activeWorldId}`
  );
  projectile.style.width = "26px";
  projectile.style.height = "26px";

  const startX = bossEntity.offsetLeft + bossEntity.offsetWidth / 2 - 13;
  const startY = bossEntity.offsetTop + bossEntity.offsetHeight - 4;
  const targetX = player.offsetLeft + player.offsetWidth / 2;
  const targetY = player.offsetTop + player.offsetHeight / 2;
  const deltaX = targetX + spread - (startX + 13);
  const deltaY = targetY - (startY + 13);
  const distance = Math.hypot(deltaX, deltaY) || 1;
  const speed = 3.8 + Math.min((bossesDefeatedThisRun - 1) * 0.35, 2.5);

  projectile.style.left = `${startX}px`;
  projectile.style.top = `${startY}px`;
  projectile.dataset.vx = String((deltaX / distance) * speed);
  projectile.dataset.vy = String((deltaY / distance) * speed);
  gameWorld.appendChild(projectile);
  bossProjectiles.push(projectile);
}

function updateBossProjectiles(delta) {
  const width = gameContainer.clientWidth;
  const height = gameContainer.clientHeight;

  for (let i = bossProjectiles.length - 1; i >= 0; i--) {
    const projectile = bossProjectiles[i];
    const left = parseFloat(projectile.style.left) +
      parseFloat(projectile.dataset.vx) * (delta / 16.67);
    const top = parseFloat(projectile.style.top) +
      parseFloat(projectile.dataset.vy) * (delta / 16.67);
    projectile.style.left = `${left}px`;
    projectile.style.top = `${top}px`;

    if (left < -40 || left > width + 40 || top < -40 || top > height + 40) {
      projectile.remove();
      bossProjectiles.splice(i, 1);
      continue;
    }
    if (Date.now() < reviveInvulnerableUntil) continue;

    if (!checkCollision(player, projectile) && !checkCollision(playerWrap, projectile)) {
      continue;
    }
    if (phantomShiftActive) {
      projectile.remove();
      bossProjectiles.splice(i, 1);
      continue;
    }
    if (shieldStacks > 0) {
      shieldStacks--;
      shieldDamageTaken = true;
      lastHitTime = Date.now();
      updateShieldIndicator();
      if (shieldStacks === 0) shieldActive = false;
      projectile.remove();
      bossProjectiles.splice(i, 1);
      continue;
    }

    handleGameOver();
    return;
  }
}

function updateBoss(delta) {
  bossFightElapsed += delta;
  bossMoveElapsed += delta;

  const bossEnraged = bossIsFinal && bossHealth <= bossMaxHealth / 2;
  bossEntity.classList.toggle("boss-enraged", bossEnraged);
  if (bossIsFinal) {
    bossNameEl.textContent = bossEnraged
      ? "GLITCH OVERLORD · PHASE II"
      : "GLITCH OVERLORD · PHASE I";
  }

  const bossRange = Math.max(0, (gameContainer.clientWidth - bossEntity.offsetWidth) / 2 - 24);
  const bossLeft = (gameContainer.clientWidth - bossEntity.offsetWidth) / 2 +
    Math.sin(bossMoveElapsed / 1100) * bossRange;
  bossEntity.style.left = `${bossLeft}px`;

  bossShotCooldown -= delta;
  if (keys.fire && bossShotCooldown <= 0) {
    firePlayerBullet();
    bossShotCooldown = 220;
  }

  for (let i = playerBullets.length - 1; i >= 0; i--) {
    const bullet = playerBullets[i];
    const top = parseFloat(bullet.style.top) - 10 * (delta / 16.67);
    bullet.style.top = `${top}px`;
    if (top < -24) {
      bullet.remove();
      playerBullets.splice(i, 1);
      continue;
    }
    if (checkCollision(bullet, bossEntity)) {
      bullet.remove();
      playerBullets.splice(i, 1);
      damageBoss(10);
      if (bossPhase !== "fight") return;
    }
  }

  if (bossIsFinal) {
    if (bossTelegraphRemaining > 0) {
      bossTelegraphRemaining -= delta;
      if (bossTelegraphRemaining <= 0) {
        bossEntity.classList.remove("boss-telegraph");
        bossAttackWarning.hidden = true;
        fireBossProjectile(-84);
        fireBossProjectile(0);
        fireBossProjectile(84);
        bossAttackCooldown = bossEnraged ? 950 : 1450;
      }
    } else {
      bossAttackCooldown -= delta;
      if (bossAttackCooldown <= 0) {
        bossTelegraphRemaining = bossEnraged ? 550 : 800;
        bossEntity.classList.add("boss-telegraph");
        bossAttackWarning.textContent = bossEnraged ? "PHASE II ATTACK — DODGE!" : "FINAL BOSS ATTACK — DODGE!";
        bossAttackWarning.hidden = false;
      }
    }
  } else {
    bossAttackCooldown -= delta;
    if (bossAttackCooldown <= 0) {
      fireBossProjectile();
      bossAttackCooldown = Math.max(900, 1700 - (bossesDefeatedThisRun - 1) * 100);
    }
  }
  updateBossProjectiles(delta);
}

function gameLoop(timestamp) {

  if (!lastTime) {
    lastTime = timestamp;
  }

  const frameElapsed = Math.max(0, timestamp - lastTime);
  const delta = Math.min(frameElapsed, 16.67);

  lastTime = timestamp;

  if (gameRunning && !tabHidden) {

if (
  typeof runAntiCheat !== "function"
) {

  location.reload();
}

if (
  typeof triggerCheatDetection !== "function"
) {

  location.reload();
}

    const now = Date.now();
    runAntiCheat();
    checkAchievements();
    saveGame();

    if (slowActive) {
      slowTimer.textContent =
        formatEffectTime(
          slowEndTime - now
        );
    }

    if (multiplierActive) {
      multiplierTimer.textContent =
        formatEffectTime(
          multiplierEndTime - now
        );
    }

    if (tripleActive) {
      tripleTimer.textContent =
        formatEffectTime(
          tripleEndTime - now
        );
    }

    /* GUMMY INDICATOR */

if (equippedSkin === "gummy") {

  gummyIndicator.classList.add("active");

  if (gummyBoostActive) {

    gummyTimer.textContent =
      "ACTIVE: " +
      Math.ceil(
        (gummyEndTime - now) / 1000
      ) + "s";

  }

  else if (gummyCooldown) {

    gummyTimer.textContent =
      "COOLING DOWN: " +
      Math.ceil(
        (gummyCooldownEndTime - now) / 1000
      ) + "s";

  }

  else {

    gummyTimer.textContent =
      "READY";

  }
}

else {
  gummyIndicator.classList.remove("active");
}

/* VOID INDICATOR */

if (equippedSkin === "void") {

  voidIndicator.classList.add("active");

  if (voidBlastActive) {

    voidTimer.textContent =
      "ACTIVE: " +
      Math.ceil(
        (voidBlastEndTime - now) / 1000
      ) + "s";

  }

  else if (voidBlastCooldown) {

    voidTimer.textContent =
      "COOLING DOWN: " +
      Math.ceil(
        (voidBlastCooldownEndTime - now) / 1000
      ) + "s";

  }

  else {

    voidTimer.textContent =
      "READY";
  }

} else {

  voidIndicator.classList.remove("active");
}

/* PHANTOM INDICATOR */

if (equippedSkin === "phantom") {

  phantomIndicator.classList.add("active");

  if (phantomShiftActive) {

    phantomTimer.textContent =
      "ACTIVE: " +
      Math.ceil(
        (phantomEndTime - now) / 1000
      ) + "s";

  }

  else if (phantomCooldown) {

    phantomTimer.textContent =
      "COOLING DOWN: " +
      Math.ceil(
        (phantomCooldownEndTime - now) / 1000
      ) + "s";

  }

  else {

    phantomTimer.textContent =
      "READY";
  }

} else {

  phantomIndicator.classList.remove("active");
}

/* CELESTIAL INDICATOR */

if (equippedSkin === "celestial") {

  celestialIndicator.classList.add("active");

  if (celestialSurgeActive) {

    celestialTimer.textContent =
      "ACTIVE: " +
      Math.ceil(
        (celestialEndTime - now) / 1000
      ) + "s";

  }

  else if (celestialCooldown) {

    celestialTimer.textContent =
      "COOLING DOWN: " +
      Math.ceil(
        (celestialCooldownEndTime - now) / 1000
      ) + "s";

  }

  else {

    celestialTimer.textContent =
      "READY";
  }

} else {

  celestialIndicator.classList.remove("active");
}

    if (!tripleActive) {
      tripleIndicator.classList.remove("active");
    }

    if (!multiplierActive) {
      multiplierIndicator.classList.remove("active");
    }

    updatePlayer();
    emitPlayerTrail(timestamp);

    if (bossPhase === "warning") {
      bossWarningRemaining -= delta;
      if (bossWarningRemaining <= 0) beginBossFight();
    } else if (bossPhase === "fight") {
      updateBoss(delta);
    } else if (bossPhase === "victory") {
      bossVictoryRemaining -= delta;
      if (bossVictoryRemaining <= 0) {
        bossVictoryBanner.hidden = true;
        bossPhase = "normal";
        bossGraceRemaining = 3000;
        lastSpawn = timestamp;
        bossIsFinal = false;
        gameContainer.classList.remove("boss-phase", "boss-camera", "boss-camera-final");
      }
    } else {
      bossGraceRemaining = Math.max(0, bossGraceRemaining - delta);
      updateObstacles(delta);
      updatePowerUps(delta);
      updateCoins(delta);
      updateMoneyBags(delta);

      let gain = getScoreGain(delta);

      if (multiplierActive) {
        gain *= 2;
      }

      if (tripleActive) {
        gain *= 3;
      }

      if (gummyBoostActive) {
        gain *= 2;
      }

      score += gain;
      scoreEl.textContent = Math.floor(score);

      if (score > getSpeedThreshold(speedLevel)) {
        speedLevel++;
        checkAchievements();
        speedLevelEl.textContent = speedLevel;

        if (speedLevel > highestSpeed) {
          highestSpeed = speedLevel;
          authState.highestSpeed = highestSpeed;
          localStorage.setItem("neonChaosHighestSpeed", highestSpeed);
          highestSpeedEl.textContent = highestSpeed;
        }

        spawnInterval = Math.max(350, spawnInterval - 30);
      }

      if (score >= nextBossScore) {
        startBossWarning();
      }

      if (bossPhase === "normal") {
        const effectiveSpawnInterval =
          (chaosMode ? spawnInterval * 0.5 : spawnInterval) * (slowActive ? 5 : 1);
        const maxActiveObstacles = Math.max(2, 7 - Math.floor((speedLevel - 1) / 5));
        if (
          bossGraceRemaining <= 0 &&
          !voidBlastActive &&
          obstacles.length < maxActiveObstacles &&
          timestamp - lastSpawn > effectiveSpawnInterval
        ) {
          spawnObstacle();
          lastSpawn = timestamp;
        }

        if (timestamp - lastPowerUp > (chaosMode ? powerUpInterval * 0.7 : powerUpInterval)) {
          spawnPowerUp();
          lastPowerUp = timestamp;
        }

        const currentCoinInterval =
          equippedSkin === "celestial" && celestialSurgeActive
            ? 1000
            : getCoinSpawnInterval();

        if (timestamp - lastCoin > (chaosMode ? currentCoinInterval * 0.7 : currentCoinInterval)) {
          if (activeWorldId === "neon-city" && Math.random() < 0.7) {
            const trailX = Math.random() * (gameContainer.clientWidth - 22);
            for (let index = 0; index < 4; index++) {
              spawnCoin(trailX + (index % 2) * 18, -40 - index * 62);
            }
          } else {
            spawnCoin();
          }

          if (Math.random() < 0.05) {
            spawnMoneyBag();
          }

          lastCoin = timestamp;
        }
      }
    }
  }

  requestAnimationFrame(gameLoop);
}

/* PLAY TIME TRACKER */

setInterval(() => {

  if (gameRunning) {

    totalPlaySeconds++;
    activePlaytimeSessionSeconds++;
    lifetimePlaytimeSeconds++;
    checkAchievements();

    localStorage.setItem(
      "neonChaosPlayTime",
      totalPlaySeconds
    );
    localStorage.setItem(
      "neonChaosLifetimePlayTime",
      String(lifetimePlaytimeSeconds)
    );

    timePlayedEl.textContent =
      formatPlayTime(totalPlaySeconds);

    if (activePlaytimeSessionSeconds % 30 === 0) {
      if (typeof window.uploadPlaytime === "function") { void window.uploadPlaytime(lifetimePlaytimeSeconds); }
    }
  }

}, 1000);

window.addEventListener("pagehide", () => {
  if (activePlaytimeSessionSeconds > 0) {
    if (typeof window.uploadPlaytime === "function") { void window.uploadPlaytime(lifetimePlaytimeSeconds, { beacon: true }); }
  }
});

/* ==============================
   DAILY CHALLENGES SYSTEM
   ============================== */

const CHALLENGE_POOL = [
  { id: "dc_score500",   label: "Score 500 points in one run",   type: "score",   target: 500 },
  { id: "dc_score1000",  label: "Score 1000 points in one run",  type: "score",   target: 1000 },
  { id: "dc_coins10",    label: "Collect 10 coins today",        type: "coins",   target: 10 },
  { id: "dc_coins25",    label: "Collect 25 coins today",        type: "coins",   target: 25 },
  { id: "dc_coins50",    label: "Collect 50 coins today",        type: "coins",   target: 50 },
  { id: "dc_speed5",     label: "Reach Speed 5",                 type: "speed",   target: 5 },
  { id: "dc_speed8",     label: "Reach Speed 8",                 type: "speed",   target: 8 },
  { id: "dc_speed12",    label: "Reach Speed 12",                type: "speed",   target: 12 },
  { id: "dc_play60",     label: "Survive 60 seconds total today",type: "playtime",target: 60 },
  { id: "dc_play120",    label: "Survive 2 minutes total today", type: "playtime",target: 120 },
  { id: "dc_play180",    label: "Survive 3 minutes total today", type: "playtime",target: 180 },
  { id: "dc_roll1",      label: "Roll for a rare skin once",     type: "rolls",   target: 1 },
  { id: "dc_roll3",      label: "Roll for a rare skin 3 times",  type: "rolls",   target: 3 },
  { id: "dc_die3",       label: "Die 3 times (get back up!)",    type: "deaths",  target: 3 },
  { id: "dc_die5",       label: "Die 5 times",                   type: "deaths",  target: 5 },
];

function getTodayDateString() {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}

function pickDailyChallenges(dateStr, excludedIds = []) {
  // Seeded shuffle based on date so every device picks same 3
  function seededRand(seed) {
    let x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  }
  // Convert dateStr to numeric seed
  const seed = dateStr.split("-").reduce((acc, v, i) => acc + parseInt(v) * (i + 1) * 31, 0);
  const pool = CHALLENGE_POOL.filter(challenge =>
    !excludedIds.includes(challenge.id) &&
    (remainingRareSkins().length > 0 || challenge.type !== "rolls")
  );
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(seededRand(seed + i) * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 3);
}

let dailyDate = "";
let dailyChallenges = [];
let dailyCompleted = [false, false, false];
let dailyClaimed = false;

// Baseline stats captured at start of each day for delta-based tracking
let dailyBaseCoins = 0;
let dailyBaseRolls = 0;
let dailyBaseDeaths = 0;
let dailyBasePlaySeconds = 0;

const DAILY_STREAK_CLAIM_KEY = "neonChaosDailyStreakClaim";
const DAILY_STREAK_VIEWED_KEY = "neonChaosDailyStreakViewedDate";
const DAILY_STREAK_REWARDS = [
  { coins: 35, gems: 0 },
  { coins: 60, gems: 0 },
  { coins: 0, gems: 6 },
  { coins: 100, gems: 0 }
];
let dailyStreakClaim = null;
let dailyStreakDay = 1;

function readDailyStreakClaim() {
  const raw = localStorage.getItem(DAILY_STREAK_CLAIM_KEY);
  if (!raw) return null;

  let claim;
  try {
    claim = JSON.parse(raw);
  } catch (error) {
    console.warn("Daily streak claim data could not be read:", error);
    return null;
  }

  if (
    !claim ||
    !/^\d{4}-\d{1,2}-\d{1,2}$/.test(claim.date) ||
    !Number.isInteger(claim.day) ||
    claim.day < 1 ||
    claim.day > 5 ||
    !Number.isSafeInteger(claim.coins) ||
    claim.coins < 0 ||
    !Number.isSafeInteger(claim.gems) ||
    claim.gems < 0 ||
    !Number.isSafeInteger(claim.coinBefore) ||
    claim.coinBefore < 0 ||
    !Number.isSafeInteger(claim.gemBefore) ||
    claim.gemBefore < 0 ||
    !Number.isSafeInteger(claim.coinTarget) ||
    !Number.isSafeInteger(claim.gemTarget) ||
    claim.coinTarget !== claim.coinBefore + claim.coins ||
    claim.gemTarget !== claim.gemBefore + claim.gems ||
    !["pending", "claimed"].includes(claim.status)
  ) {
    console.warn("Daily streak claim data is invalid.");
    return null;
  }

  const expectedReward = claim.day >= 5
    ? claim.coins >= 150 && claim.coins <= 300 && claim.gems >= 10 && claim.gems <= 50
    : claim.coins === DAILY_STREAK_REWARDS[claim.day - 1].coins &&
      claim.gems === DAILY_STREAK_REWARDS[claim.day - 1].gems;
  if (!expectedReward) {
    console.warn("Daily streak claim reward is outside the configured range.");
    return null;
  }

  return claim;
}

function getCalendarDayDifference(fromDate, toDate) {
  const fromParts = fromDate.split("-").map(Number);
  const toParts = toDate.split("-").map(Number);
  const fromUtc = Date.UTC(fromParts[0], fromParts[1] - 1, fromParts[2]);
  const toUtc = Date.UTC(toParts[0], toParts[1] - 1, toParts[2]);
  return Math.round((toUtc - fromUtc) / 86400000);
}

function getDailyStreakDayForToday() {
  if (!dailyStreakClaim) return 1;
  const difference = getCalendarDayDifference(dailyStreakClaim.date, getTodayDateString());
  if (difference === 0) return dailyStreakClaim.day;
  if (difference === 1) return Math.min(dailyStreakClaim.day + 1, 5);
  return 1;
}

function finishDailyStreakClaim(claim) {
  if (claim.status !== "pending") return;

  coinCount = claim.coinTarget;
  gemCount = claim.gemTarget;
  authState.coins = coinCount;
  authState.gems = gemCount;
  lastCoinCount = coinCount;
  localStorage.setItem("neonChaosCoins", String(coinCount));
  localStorage.setItem("neonChaosGems", String(gemCount));
  coinCountEl.textContent = coinCount;
  updateHomeStats();
  saveGame();

  claim.status = "claimed";
  localStorage.setItem(DAILY_STREAK_CLAIM_KEY, JSON.stringify(claim));
  dailyStreakClaim = claim;
}

function renderDailyStreak() {
  const track = document.getElementById("daily-streak-track");
  const subtitle = document.getElementById("daily-streak-subtitle");
  const chest = document.getElementById("daily-streak-chest");
  const result = document.getElementById("daily-streak-result");
  const claimButton = document.getElementById("daily-streak-claim-btn");
  if (!track || !subtitle || !chest || !result || !claimButton) return;

  const today = getTodayDateString();
  const todaysClaim = dailyStreakClaim?.date === today ? dailyStreakClaim : null;
  const day = todaysClaim ? todaysClaim.day : dailyStreakDay;
  const hasClaimed = todaysClaim?.status === "claimed";
  const isChestDay = day >= 5;
  const chestWrap = document.querySelector(".daily-streak-chest-wrap");
  const stages = [
    { label: "DAY 1", amount: "35", currency: "COINS", icon: "coin" },
    { label: "DAY 2", amount: "60", currency: "COINS", icon: "coin" },
    { label: "DAY 3", amount: "6", currency: "GEMS", icon: "gem" },
    { label: "DAY 4", amount: "100", currency: "COINS", icon: "coin" },
    { label: "DAY 5+", amount: "MYSTERY", currency: "CHEST", icon: "chest" }
  ];

  track.innerHTML = stages.map((stage, index) => {
    const stageDay = index + 1;
    const isComplete = stageDay < day || (stageDay === day && hasClaimed);
    const isCurrent = stageDay === day && !hasClaimed;
    const stateClass = isComplete ? " is-complete" : isCurrent ? " is-current" : "";
    const rewardArt = stage.icon === "coin"
      ? '<img class="daily-streak-currency-icon" src="assets/coin.svg" alt="">'
      : stage.icon === "gem"
        ? '<img class="daily-streak-currency-icon" src="assets/gem.svg" alt="">'
        : '<span class="daily-streak-chest-art" aria-hidden="true">🎁</span>';
    const status = isComplete ? "✓" : isCurrent ? "TODAY" : "";
    return `<div class="daily-streak-stage${stateClass}">
      <div class="daily-streak-stage-heading">
        <span class="daily-streak-stage-day">${stage.label}</span>
        <span class="daily-streak-stage-status">${status}</span>
      </div>
      <span class="daily-streak-stage-art">${rewardArt}</span>
      <span class="daily-streak-stage-reward">
        <strong>${stage.amount}</strong>
        <span>${stage.currency}</span>
      </span>
    </div>`;
  }).join("");

  if (chestWrap) chestWrap.hidden = !isChestDay;
  subtitle.textContent = hasClaimed
    ? `Day ${day} claimed! Keep playing tomorrow to continue your streak.`
    : `You're on Day ${day}. Claim today's reward to keep your streak alive.`;
  chest.classList.toggle("is-open", Boolean(hasClaimed && isChestDay));
  result.innerHTML = hasClaimed
    ? `Today's reward: +${todaysClaim.coins} <img class="daily-streak-result-icon" src="assets/coin.svg" alt="coins"> and +${todaysClaim.gems} <img class="daily-streak-result-icon" src="assets/gem.svg" alt="gems">`
    : "";
  claimButton.disabled = Boolean(hasClaimed);
  claimButton.textContent = hasClaimed
    ? "Reward Claimed"
    : isChestDay
      ? "Open Day 5+ Chest"
      : `Claim Day ${day} Reward`;
}

function openDailyStreak() {
  const overlay = document.getElementById("daily-streak-overlay");
  if (!overlay) return;
  renderDailyStreak();
  overlay.classList.add("show");
  overlay.setAttribute("aria-hidden", "false");
}

function closeDailyStreak() {
  const overlay = document.getElementById("daily-streak-overlay");
  if (!overlay) return;
  overlay.classList.remove("show");
  overlay.setAttribute("aria-hidden", "true");
}

function formatDailyStreakReward(claim) {
  const rewards = [];
  if (claim.coins > 0) rewards.push(`+${claim.coins} coins`);
  if (claim.gems > 0) rewards.push(`+${claim.gems} gems`);
  return rewards.join(" and ");
}

function claimDailyStreakReward() {
  const today = getTodayDateString();
  if (dailyStreakClaim?.date === today) return;

  const day = dailyStreakDay;
  const reward = day >= 5
    ? {
        coins: Math.floor(Math.random() * 151) + 150,
        gems: Math.floor(Math.random() * 41) + 10
      }
    : DAILY_STREAK_REWARDS[day - 1];
  const claim = {
    date: today,
    day,
    coins: reward.coins,
    gems: reward.gems,
    coinBefore: coinCount,
    gemBefore: gemCount,
    coinTarget: coinCount + reward.coins,
    gemTarget: gemCount + reward.gems,
    status: "pending"
  };

  if (!Number.isSafeInteger(claim.coinTarget) || !Number.isSafeInteger(claim.gemTarget)) {
    console.error("Daily streak reward could not be claimed because the currency balance is too large.");
    return;
  }

  localStorage.setItem(DAILY_STREAK_CLAIM_KEY, JSON.stringify(claim));
  dailyStreakClaim = claim;

  if (day >= 5) {
    const chest = document.getElementById("daily-streak-chest");
    const result = document.getElementById("daily-streak-result");
    const claimButton = document.getElementById("daily-streak-claim-btn");
    if (!chest || !result || !claimButton) return;

    chest.classList.remove("is-open");
    chest.classList.add("is-opening");
    result.textContent = "The chest is opening...";
    claimButton.disabled = true;
    claimButton.textContent = "Opening Chest...";
    window.setTimeout(() => {
      finishDailyStreakClaim(claim);
      chest.classList.remove("is-opening");
      renderDailyStreak();
      showToast(`🎁 Chest opened! ${formatDailyStreakReward(claim)}`);
    }, 1300);
    return;
  }

  finishDailyStreakClaim(claim);
  renderDailyStreak();
  showToast(`Daily streak: ${formatDailyStreakReward(claim)}`);
}

function initDailyStreak() {
  dailyStreakClaim = readDailyStreakClaim();
  const recoveredPendingClaim = dailyStreakClaim?.status === "pending";
  if (dailyStreakClaim?.status === "pending") {
    finishDailyStreakClaim(dailyStreakClaim);
  }
  dailyStreakDay = getDailyStreakDayForToday();
  renderDailyStreak();
  window.setTimeout(() => openDailyStreakOnFirstVisit(recoveredPendingClaim), 350);
}

function openDailyStreakOnFirstVisit(force = false) {
  const today = getTodayDateString();
  if (!force && localStorage.getItem(DAILY_STREAK_VIEWED_KEY) === today) return;

  const anotherOverlayIsOpen = Array.from(document.querySelectorAll(".reset-overlay.show"))
    .some(overlay => overlay.id !== "daily-streak-overlay");
  if (anotherOverlayIsOpen) {
    window.setTimeout(() => openDailyStreakOnFirstVisit(force), 500);
    return;
  }

  localStorage.setItem(DAILY_STREAK_VIEWED_KEY, today);
  openDailyStreak();
}

document.getElementById("daily-streak-open-btn")?.addEventListener("click", openDailyStreak);
document.getElementById("daily-streak-close-btn")?.addEventListener("click", closeDailyStreak);
document.getElementById("daily-streak-claim-btn")?.addEventListener("click", claimDailyStreakReward);
document.getElementById("daily-streak-overlay")?.addEventListener("click", event => {
  if (event.target === event.currentTarget) closeDailyStreak();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && document.getElementById("daily-streak-overlay")?.classList.contains("show")) {
    closeDailyStreak();
  }
});

function refreshDailyChallengesForOwnedSkins() {
  if (
    remainingRareSkins().length > 0 ||
    !dailyChallenges.some(challenge => challenge.type === "rolls")
  ) {
    return;
  }

  const completedById = new Map(
    dailyChallenges.map((challenge, index) => [challenge.id, Boolean(dailyCompleted[index])])
  );
  const keptChallenges = dailyChallenges.filter(challenge => challenge.type !== "rolls");
  const replacements = pickDailyChallenges(
    dailyDate,
    keptChallenges.map(challenge => challenge.id)
  );
  dailyChallenges = [...keptChallenges, ...replacements].slice(0, 3);
  dailyCompleted = dailyChallenges.map(
    challenge => completedById.get(challenge.id) || false
  );

  localStorage.setItem("neonChaosDailyChallenges", JSON.stringify(dailyChallenges));
  localStorage.setItem("neonChaosDailyCompleted", JSON.stringify(dailyCompleted));
  renderDailyChallenges();
}

function initDailyChallenges() {
  const today = getTodayDateString();
  const storedDate = localStorage.getItem("neonChaosDailyDate");

  if (storedDate !== today) {
    // New day — generate fresh challenges
    dailyDate = today;
    dailyChallenges = pickDailyChallenges(today);
    dailyCompleted = [false, false, false];
    dailyClaimed = false;

    // Capture today's baselines from current save
    dailyBaseCoins = coinCount;
    dailyBaseRolls = totalRolls;
    dailyBaseDeaths = totalDeaths;
    dailyBasePlaySeconds = totalPlaySeconds;

    localStorage.setItem("neonChaosDailyDate", today);
    localStorage.setItem("neonChaosDailyChallenges", JSON.stringify(dailyChallenges));
    localStorage.setItem("neonChaosDailyCompleted", JSON.stringify(dailyCompleted));
    localStorage.setItem("neonChaosDailyClaimed", "false");
    localStorage.setItem("neonChaosDailyBaseCoins", coinCount);
    localStorage.setItem("neonChaosDailyBaseRolls", totalRolls);
    localStorage.setItem("neonChaosDailyBaseDeaths", totalDeaths);
    localStorage.setItem("neonChaosDailyBasePlaySeconds", totalPlaySeconds);

  } else {
    // Same day — load stored state
    dailyDate = today;
    dailyChallenges = JSON.parse(localStorage.getItem("neonChaosDailyChallenges") || "[]");
    dailyCompleted = JSON.parse(localStorage.getItem("neonChaosDailyCompleted") || "[false,false,false]");
    dailyClaimed = localStorage.getItem("neonChaosDailyClaimed") === "true";

    dailyBaseCoins       = parseInt(localStorage.getItem("neonChaosDailyBaseCoins") || "0");
    dailyBaseRolls       = parseInt(localStorage.getItem("neonChaosDailyBaseRolls") || "0");
    dailyBaseDeaths      = parseInt(localStorage.getItem("neonChaosDailyBaseDeaths") || "0");
    dailyBasePlaySeconds = parseInt(localStorage.getItem("neonChaosDailyBasePlaySeconds") || "0");

    // If no challenges stored, regenerate
    if (!dailyChallenges.length) {
      dailyChallenges = pickDailyChallenges(today);
      localStorage.setItem("neonChaosDailyChallenges", JSON.stringify(dailyChallenges));
    }
  }

  refreshDailyChallengesForOwnedSkins();
}

function getDailyChallengeProgress(challenge) {
  switch (challenge.type) {
    case "score":
      return { current: Math.floor(bestScore), target: challenge.target };
    case "coins":
      return { current: Math.max(0, coinCount - dailyBaseCoins), target: challenge.target };
    case "speed":
      return { current: highestSpeed, target: challenge.target };
    case "playtime":
      return { current: Math.max(0, totalPlaySeconds - dailyBasePlaySeconds), target: challenge.target };
    case "rolls":
      return { current: Math.max(0, totalRolls - dailyBaseRolls), target: challenge.target };
    case "deaths":
      return { current: Math.max(0, totalDeaths - dailyBaseDeaths), target: challenge.target };
    default:
      return { current: 0, target: challenge.target };
  }
}

function checkDailyChallengeProgress() {
  if (dailyClaimed) return;
  let changed = false;
  dailyChallenges.forEach((ch, i) => {
    if (dailyCompleted[i]) return;
    const { current, target } = getDailyChallengeProgress(ch);
    if (current >= target) {
      dailyCompleted[i] = true;
      changed = true;
    }
  });
  if (changed) {
    localStorage.setItem("neonChaosDailyCompleted", JSON.stringify(dailyCompleted));
    renderDailyChallenges();
  }
}

function getMidnightCountdown() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const ms = midnight - now;
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}h`;
}

function renderDailyChallenges() {
  const list = document.getElementById("daily-challenges-list");
  const claimBtn = document.getElementById("daily-claim-btn");
  const countdown = document.getElementById("daily-countdown");
  if (!list || !claimBtn) return
  list.innerHTML = "";

  const allDone = dailyCompleted.every(Boolean);

  dailyChallenges.forEach((ch, i) => {
    const done = dailyCompleted[i];
    const { current, target } = getDailyChallengeProgress(ch);
    const capped = Math.min(current, target);

    const item = document.createElement("div");
    item.className = "daily-challenge-item" +
      (done ? " dc-complete" : "") +
      (dailyClaimed ? " dc-dimmed" : "");

    item.innerHTML = `
      <div class="dc-tick">${done ? "✔" : "○"}</div>
      <div class="dc-text">
        <div>${ch.label}</div>
        <div class="dc-progress">${capped} / ${target}</div>
      </div>
    `;

    list.appendChild(item);
  });

  if (dailyClaimed) {
    claimBtn.disabled = true;
    claimBtn.classList.remove("active");
    claimBtn.textContent = "";
    if (countdown) {
      countdown.style.display = "block";
      countdown.textContent = `New challenges in ${getMidnightCountdown()}`;
    }
  } else if (allDone) {
    claimBtn.disabled = false;
    claimBtn.classList.add("active");
    claimBtn.textContent = "Claim +3 Gems";
    if (countdown) countdown.style.display = "none";
  } else {
    claimBtn.disabled = true;
    claimBtn.classList.remove("active");
    claimBtn.textContent = "Claim +3 Gems";
    if (countdown) countdown.style.display = "none";
  }
}

// Wire up claim button
document.getElementById("daily-claim-btn") && document.getElementById("daily-claim-btn").addEventListener("click", () => {
  if (!dailyCompleted.every(Boolean) || dailyClaimed) return;
  dailyClaimed = true;
  changeGems(3);
  localStorage.setItem("neonChaosDailyClaimed", "true");
  saveGame();
  renderDailyChallenges();
  showToast("🎉 +3 Gems claimed!");
});

// Countdown timer — updates every minute
setInterval(() => {
  const today = getTodayDateString();
  if (today !== dailyDate) {
    // Day rolled over — regenerate
    initDailyChallenges();
    renderDailyChallenges();
    dailyStreakDay = getDailyStreakDayForToday();
    renderDailyStreak();
    openDailyStreakOnFirstVisit();
  } else if (dailyClaimed) {
    const countdown = document.getElementById("daily-countdown");
    if (countdown) countdown.textContent = `New challenges in ${getMidnightCountdown()}`;
  }
}, 60000);

// Check challenge progress every 2 seconds during gameplay
setInterval(() => {
  checkDailyChallengeProgress();
}, 2000);

// Init on load
initDailyChallenges();
renderDailyChallenges();
initDailyStreak();

const MONTHLY_PODIUM_PENDING_KEY = "neonChaosPendingPodiumRewards";
const MONTHLY_PODIUM_PROCESSED_KEY = "neonChaosPodiumRewardProcessedMonth";
const dismissedMonthlyPodiumRewards = new Set();
let monthlyPodiumCheckRunning = false;
let monthlyPodiumClaimInProgress = false;

function getPendingMonthlyPodiumRewards() {
  const savedRewards = localStorage.getItem(MONTHLY_PODIUM_PENDING_KEY);
  if (!savedRewards) return [];

  try {
    const rewards = JSON.parse(savedRewards);
    if (!Array.isArray(rewards)) {
      throw new Error("Pending monthly rewards were not a list.");
    }

    return rewards.filter(reward =>
      reward &&
      /^\d{4}-\d{2}$/.test(reward.month) &&
      Number.isInteger(reward.rank) &&
      reward.rank >= 1 &&
      reward.rank <= 3 &&
      [100, 55, 30][reward.rank - 1] === reward.gems
    );
  } catch (error) {
    console.warn("Could not read pending monthly podium rewards:", error);
    return [];
  }
}

function savePendingMonthlyPodiumRewards(rewards) {
  localStorage.setItem(MONTHLY_PODIUM_PENDING_KEY, JSON.stringify(rewards));
}

function showPendingMonthlyPodiumReward() {
  const overlay = document.getElementById("monthly-reward-overlay");
  const message = document.getElementById("monthly-reward-message");
  const prize = document.getElementById("monthly-reward-prize");
  const claimButton = document.getElementById("monthly-reward-claim-btn");
  if (!overlay || !message || !prize || !claimButton) return;

  const reward = getPendingMonthlyPodiumRewards().find(
    item => !dismissedMonthlyPodiumRewards.has(item.month)
  );
  if (!reward) {
    if (overlay.classList.contains("show")) {
      document.getElementById("start-game-btn")?.focus();
    }
    overlay.classList.remove("show");
    overlay.setAttribute("aria-hidden", "true");
    return;
  }

  const monthDate = new Date(`${reward.month}-01T00:00:00Z`);
  const monthName = new Intl.DateTimeFormat(undefined, {
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  }).format(monthDate);
  const suffix = ["st", "nd", "rd"][reward.rank - 1] || "th";
  message.textContent = `You placed ${reward.rank}${suffix} in the ${monthName} race.`;
  prize.textContent = `💎 ${reward.gems} gems`;
  claimButton.textContent = `Claim ${reward.gems} gems`;
  overlay.classList.add("show");
  overlay.setAttribute("aria-hidden", "false");
  claimButton.focus();
}

function dismissMonthlyPodiumReward() {
  const overlay = document.getElementById("monthly-reward-overlay");
  const visibleReward = getPendingMonthlyPodiumRewards().find(
    item => !dismissedMonthlyPodiumRewards.has(item.month)
  );
  if (visibleReward) dismissedMonthlyPodiumRewards.add(visibleReward.month);
  if (overlay) {
    document.getElementById("start-game-btn")?.focus();
    overlay.classList.remove("show");
    overlay.setAttribute("aria-hidden", "true");
  }
}

function claimMonthlyPodiumReward() {
  if (monthlyPodiumClaimInProgress) return;

  const pendingRewards = getPendingMonthlyPodiumRewards();
  const reward = pendingRewards.find(
    item => !dismissedMonthlyPodiumRewards.has(item.month)
  );
  if (!reward) {
    showPendingMonthlyPodiumReward();
    return;
  }

  monthlyPodiumClaimInProgress = true;
  if (changeGems(reward.gems)) {
    savePendingMonthlyPodiumRewards(
      pendingRewards.filter(item => item.month !== reward.month)
    );
    showToast(`Monthly podium reward claimed: +${reward.gems} gems!`);
    showPendingMonthlyPodiumReward();
  }
  monthlyPodiumClaimInProgress = false;
}

document.getElementById("monthly-reward-claim-btn")?.addEventListener(
  "click",
  claimMonthlyPodiumReward
);
document.getElementById("monthly-reward-later-btn")?.addEventListener(
  "click",
  dismissMonthlyPodiumReward
);

async function checkPreviousMonthPodiumReward() {
  if (monthlyPodiumCheckRunning) return;
  if (!localStorage.getItem("playerName")) return;

  showPendingMonthlyPodiumReward();
  if (typeof window.getMonthlyPodiumReward !== "function") return;

  const now = new Date();
  const previousMonth = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1));
  const processedMonth = localStorage.getItem(MONTHLY_PODIUM_PROCESSED_KEY);
  let nextMonthToProcess = previousMonth;
  if (processedMonth) {
    const match = /^(\d{4})-(\d{2})$/.exec(processedMonth);
    if (match) {
      nextMonthToProcess = new Date(Date.UTC(Number(match[1]), Number(match[2]), 1));
    }
  }
  if (nextMonthToProcess > previousMonth) return;

  monthlyPodiumCheckRunning = true;
  try {
    while (nextMonthToProcess <= previousMonth) {
      const monthKey = `${nextMonthToProcess.getUTCFullYear()}-${String(nextMonthToProcess.getUTCMonth() + 1).padStart(2, "0")}`;
      const reward = await window.getMonthlyPodiumReward(monthKey);
      if (!reward) return;

      if (reward.gems > 0 && reward.rank >= 1 && reward.rank <= 3) {
        const pendingRewards = getPendingMonthlyPodiumRewards();
        if (!pendingRewards.some(item => item.month === monthKey)) {
          pendingRewards.push({
            month: monthKey,
            rank: reward.rank,
            gems: reward.gems
          });
          savePendingMonthlyPodiumRewards(pendingRewards);
        }
      }

      localStorage.setItem(MONTHLY_PODIUM_PROCESSED_KEY, monthKey);
      nextMonthToProcess = new Date(Date.UTC(
        nextMonthToProcess.getUTCFullYear(),
        nextMonthToProcess.getUTCMonth() + 1,
        1
      ));
    }
    showPendingMonthlyPodiumReward();
  } catch (error) {
    console.warn("Monthly podium reward check failed:", error);
  } finally {
    monthlyPodiumCheckRunning = false;
  }
}

window.addEventListener("neonChaosPlayerNameReady", () => {
  void checkPreviousMonthPodiumReward();
});
setInterval(() => {
  void checkPreviousMonthPodiumReward();
}, 60 * 60 * 1000);
void checkPreviousMonthPodiumReward();

migrateClaimedExtremeAchievementGems();

/* INIT */

window.addEventListener("load", () => {

  const rect =
    gameContainer.getBoundingClientRect();

  playerX =
    rect.width / 2
    - player.offsetWidth / 2;

  player.style.left = `${playerX}px`;

  lastCoin = performance.now();
  lastPowerUp = performance.now();
  lastSpawn = performance.now();

  requestAnimationFrame(gameLoop);
});
})();
