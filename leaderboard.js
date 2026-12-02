(() => {
  "use strict";

  const API_URL = window.LEADERBOARD_API_URL || "https://script.google.com/macros/s/AKfycbz5UNbKYjy-8JazhHYDlpd09DuS2dqISwZtLOybkfyeQ7_Dqyo6F1uKHCQxTIsFpf9q/exec";
  const MODERATION_APPEAL_URL = window.MODERATION_APPEAL_URL || "";

  const STORAGE_KEY = "playerName";
  const PLAYER_ID_KEY = "neonChaosPlayerId";
  const LEGACY_BEST_KEY = "neonChaosBest";
  const LEGACY_BEST_MIGRATED_KEY = "leaderboardLegacyBestMigrated";
  const MAX_NAME_LENGTH = 16;
  const MAX_SCORE = 1000000;
  const MODERATION_POLL_INTERVAL_MS = 15000;
  const DEATHS_LEADERBOARD_REFRESH_INTERVAL_MS = 30000;
  let cachedPlayerId = "";
  let moderationStatus = "none";
  let moderationSignature = "";
  let dismissedWarningSignature = "";
  const seenWarningSignatures = new Set();
  let moderationRequestInFlight = false;
  let moderationRequestErrorReported = false;
  const PROFANITY_LIST = window.PROFANITY_LIST || [];
  const PROFANITY_LOOKALIKE_MAP = Object.freeze({
    "а": "a", "α": "a",
    "е": "e", "ε": "e",
    "і": "i", "ι": "i",
    "ј": "j",
    "к": "k", "κ": "k",
    "м": "m", "μ": "m",
    "н": "h", "η": "h",
    "о": "o", "ο": "o",
    "р": "p", "ρ": "p",
    "с": "c",
    "ѕ": "s", "σ": "s",
    "т": "t", "τ": "t",
    "х": "x", "χ": "x",
    "у": "y", "υ": "u",
    "ӏ": "l",
    "@": "a", "0": "o", "1": "i", "!": "i", "|": "l",
    "2": "z", "3": "e", "4": "a", "5": "s", "$": "s",
    "6": "g", "7": "t", "8": "b", "9": "g", "+": "t"
  });
  const NORMALIZED_PROFANITY_PATTERNS = new Set(
    PROFANITY_LIST
      .map(word => normalizeProfanityText(word).replace(/\s/g, ""))
      .filter(Boolean)
  );

  let lastScoreSubmissionTs = 0;
  let deathsLeaderboardRequestInFlight = false;
  let hasLoadedDeathsLeaderboard = false;

  function safeLocalStorageGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function safeLocalStorageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      // Ignore storage errors in restricted browser modes.
    }
  }

  function createIdentifier() {
    if (window.crypto && window.crypto.randomUUID) return window.crypto.randomUUID();
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  }

  function getPlayerId() {
    if (cachedPlayerId) return cachedPlayerId;

    cachedPlayerId = safeLocalStorageGet(PLAYER_ID_KEY);
    if (!cachedPlayerId) {
      cachedPlayerId = createIdentifier();
      safeLocalStorageSet(PLAYER_ID_KEY, cachedPlayerId);
    }
    return cachedPlayerId;
  }

  function recordModerationEvent(event, message) {
    return fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "moderationEvent",
        event,
        status: "warning",
        playerId: getPlayerId(),
        message
      })
    }).then(async response => {
      if (!response.ok) {
        throw new Error(`Moderation event request failed: ${response.status}`);
      }
      const result = await response.text();
      if (result !== "OK") {
        throw new Error(result || "Moderation event was rejected.");
      }
    });
  }

  async function submitModerationReply(message, reply) {
    const response = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "messageReply",
        playerId: getPlayerId(),
        message,
        reply
      })
    });
    if (!response.ok) {
      throw new Error(`Message reply request failed: ${response.status}`);
    }
    const result = await response.text();
    if (result !== "OK") {
      throw new Error(result || "Message reply was rejected.");
    }
  }

  function setModerationStatus(status, message, acknowledged = false) {
    const overlay = document.getElementById("moderation-overlay");
    const title = document.getElementById("moderation-title");
    const subtitle = document.getElementById("moderation-subtitle");
    const messageElement = document.getElementById("moderation-message");
    const appealFooter = document.getElementById("moderation-appeal-footer");
    const appealLink = document.getElementById("moderation-appeal-link");
    const acknowledgeButton = document.getElementById("moderation-acknowledge-btn");
    const replyWrap = document.getElementById("moderation-reply-wrap");
    const replyInput = document.getElementById("moderation-reply-input");
    const replyStatus = document.getElementById("moderation-reply-status");
    const normalizedStatus = String(status || "").trim().toLowerCase().replace(/[ _]+/g, "-");
    const nextStatus = normalizedStatus === "warning"
      ? "warning"
      : normalizedStatus === "message"
        ? "message"
        : normalizedStatus === "ban" || normalizedStatus === "blocked"
          ? "ban"
          : ["permanent-ban", "permanentban"].includes(normalizedStatus)
            ? "permanent-ban"
            : "none";
    const nextMessage = typeof message === "string" ? message.trim() : "";
    const nextSignature = `${nextStatus}\n${nextMessage}`;
    const isBlockedStatus = value => value === "ban" || value === "permanent-ban";
    const wasBlocked = isBlockedStatus(moderationStatus);
    const shouldFocus = moderationSignature !== nextSignature;
    moderationStatus = nextStatus;
    moderationSignature = nextSignature;

    window.neonChaosModerationBlocked = isBlockedStatus(nextStatus);
    if (wasBlocked !== isBlockedStatus(nextStatus)) {
      window.dispatchEvent(new CustomEvent("neonChaosModerationStateChange", {
        detail: { blocked: isBlockedStatus(nextStatus) }
      }));
    }

    if (!overlay || !title || !subtitle || !messageElement || !appealFooter || !appealLink || !acknowledgeButton) return;
    overlay.dataset.status = nextStatus;
    if (replyWrap) replyWrap.hidden = true;
    if (replyStatus) {
      replyStatus.textContent = "";
      replyStatus.classList.remove("is-error", "is-success");
    }

    if (nextStatus === "none") {
      subtitle.hidden = true;
      appealFooter.hidden = true;
      overlay.classList.remove("show");
      overlay.setAttribute("aria-hidden", "true");
      dismissedWarningSignature = "";
      seenWarningSignatures.clear();
      if (replyInput) replyInput.value = "";
      return;
    }

    if ((nextStatus === "warning" || nextStatus === "message") && acknowledged) {
      dismissedWarningSignature = nextSignature;
    }

    if ((nextStatus === "warning" || nextStatus === "message") && dismissedWarningSignature === nextSignature) {
      overlay.classList.remove("show");
      overlay.setAttribute("aria-hidden", "true");
      return;
    }

    const isBan = isBlockedStatus(nextStatus);
    const isPermanentBan = nextStatus === "permanent-ban";
    const isWarning = nextStatus === "warning";
    const isMessage = nextStatus === "message";
    title.textContent = isPermanentBan
      ? "PERMANENTLY BANNED"
      : isBan
        ? "YOU HAVE BEEN BANNED"
        : isMessage
          ? "MESSAGE FROM ADMIN"
          : "WARNING NOTICE";
    subtitle.textContent = isPermanentBan
      ? "Permanent ban | game access is blocked indefinitely."
      : isBan
        ? "Game access is blocked."
        : isMessage
          ? "You can reply below. Your reply will be sent to the admin."
          : "Message from the admin";
    subtitle.hidden = false;
    messageElement.textContent = nextMessage || (isMessage ? "You have a new message from the admin." : "Please follow the game rules.");
    const appealUrl = getModerationAppealUrl();
    appealLink.href = appealUrl || "#";
    appealFooter.hidden = !appealUrl || isPermanentBan || isMessage;
    acknowledgeButton.hidden = isBan || isMessage;
    if (replyWrap) replyWrap.hidden = !isMessage;
    if (isMessage && shouldFocus && replyInput) {
      replyInput.value = "";
    }
    overlay.classList.add("show");
    overlay.setAttribute("aria-hidden", "false");
    if (shouldFocus) {
      if (isBan) {
        title.focus();
      } else if (isMessage && replyInput) {
        replyInput.focus();
      } else {
        acknowledgeButton.focus();
      }
    }
    if (isWarning && !seenWarningSignatures.has(nextSignature)) {
      seenWarningSignatures.add(nextSignature);
      void recordModerationEvent("shown", nextMessage).catch(error => {
        console.warn("Could not record that the warning was shown:", error);
      });
    }
  }
  function getModerationAppealUrl() {
    if (!MODERATION_APPEAL_URL) return "";
    try {
      const url = new URL(MODERATION_APPEAL_URL);
      return url.protocol === "https:" ? url.href : "";
    } catch (error) {
      console.warn("The moderation appeal URL is invalid:", error);
      return "";
    }
  }

  async function checkModerationStatus() {
    if (moderationRequestInFlight) return;
    moderationRequestInFlight = true;

    try {
      const url = new URL(API_URL);
      url.searchParams.set("action", "moderation");
      url.searchParams.set("playerId", getPlayerId());
      url.searchParams.set("_", String(Date.now()));

      const response = await fetch(url.toString(), { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`Moderation check failed: ${response.status}`);
      }

      const payload = await response.json();
      if (!payload || payload.ok !== true || typeof payload.status !== "string") {
        throw new Error("Moderation response was invalid.");
      }

      setModerationStatus(payload.status, payload.message, payload.acknowledged === true);
      moderationRequestErrorReported = false;
    } catch (error) {
      if (!moderationRequestErrorReported) {
        console.warn("Live moderation check failed:", error);
        moderationRequestErrorReported = true;
      }
    } finally {
      moderationRequestInFlight = false;
    }
  }

  function sanitizeName(rawName) {
    const trimmed = String(rawName == null ? "" : rawName).trim().replace(/\s+/g, " ");
    return trimmed.slice(0, MAX_NAME_LENGTH);
  }

  function containsProfanity(name) {
    const cleanName = sanitizeName(name);
    if (cleanName.includes("🖕")) return true;
    const words = normalizeProfanityText(cleanName).split(/\s+/).filter(Boolean);
    for (let start = 0; start < words.length; start++) {
      let candidate = "";
      for (let end = start; end < words.length && end - start < MAX_NAME_LENGTH; end++) {
        candidate += words[end];
        if (NORMALIZED_PROFANITY_PATTERNS.has(candidate)) return true;
      }
    }
    return false;
  }

  function normalizeProfanityText(value) {
    return String(value == null ? "" : value)
      .normalize("NFKD")
      .replace(/\p{M}/gu, "")
      .toLowerCase()
      .replace(/[аαеεіιјкκмμнηоοрρсѕσтτхχυӏ@01!|23456789$+]/gu, character =>
        PROFANITY_LOOKALIKE_MAP[character] || character
      )
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
  }

  function formatRankLabel(rank) {
    const suffixes = ["th", "st", "nd", "rd"];
    const value = rank % 100;
    const suffix = suffixes[(value - 20) % 10] || suffixes[value] || suffixes[0];
    return `${rank}${suffix}`;
  }

  function getPlayerName() {
    return sanitizeName(safeLocalStorageGet(STORAGE_KEY));
  }

  function setPlayerName(name) {
    const cleaned = sanitizeName(name);
    if (!cleaned) return false;
    safeLocalStorageSet(STORAGE_KEY, cleaned);
    return true;
  }

  function syncSavedPlaytime() {
    const seconds = Number(window.getLifetimePlaytimeSeconds && window.getLifetimePlaytimeSeconds());
    if (Number.isFinite(seconds) && seconds > 0) {
      void uploadPlaytime(seconds);
    }
  }

  async function submitLegacyBestScore(playerName) {
    if (safeLocalStorageGet(LEGACY_BEST_MIGRATED_KEY) === "1") return;

    const bestScore = Number(
      typeof window.getBestScore === "function"
        ? window.getBestScore()
        : safeLocalStorageGet(LEGACY_BEST_KEY)
    );
    if (!Number.isFinite(bestScore) || bestScore <= 0) {
      safeLocalStorageSet(LEGACY_BEST_MIGRATED_KEY, "1");
      return;
    }

    if (bestScore > MAX_SCORE) return;

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify({
          playerId: getPlayerId(),
          name: playerName,
          score: Math.floor(bestScore)
        })
      });

      if (!response.ok) {
        throw new Error(`Legacy best score upload failed: ${response.status}`);
      }
      const result = await response.text();
      if (result !== "OK") {
        throw new Error(result || "Legacy best score upload was rejected.");
      }

      safeLocalStorageSet(LEGACY_BEST_MIGRATED_KEY, "1");
      await loadLeaderboard();
      window.showToast && window.showToast("Your best score has been saved to the leaderboard!");
    } catch (error) {
      console.warn("Legacy best score upload failed:", error);
    }
  }

  function isGameOverActive() {
    const gameOverScreen = document.getElementById("game-over-screen");
    if (!gameOverScreen) return false;
    return gameOverScreen.classList.contains("show");
  }

  function injectStyles() {
    if (document.getElementById("leaderboard-style")) return;

    const style = document.createElement("style");
    style.id = "leaderboard-style";
    style.textContent = `
      .reset-overlay {
        position: fixed;
        inset: 0;
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        background: rgba(10, 12, 24, 0.78);
        backdrop-filter: blur(5px);
        -webkit-backdrop-filter: blur(5px);
      }

      .reset-overlay.show {
        display: flex;
      }

      .reset-card {
        width: min(90vw, 520px);
        max-height: 82vh;
        overflow-y: auto;
        background: rgba(12, 15, 28, 0.96);
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-radius: 18px;
        box-shadow: 0 0 30px rgba(0, 255, 255, 0.14), 0 0 40px rgba(153, 102, 255, 0.18);
        padding: 24px 22px 18px;
        color: #edf7ff;
      }

      .reset-card h3 {
        margin: 0 0 14px;
        text-align: center;
        font-size: clamp(1.4rem, 2vw, 2rem);
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: #ffffff;
      }

      .reset-card p {
        margin: 0 0 12px;
        color: rgba(237, 247, 255, 0.86);
        line-height: 1.5;
      }

      .reset-actions {
        display: flex;
        justify-content: center;
        gap: 12px;
        margin-top: 18px;
        flex-wrap: wrap;
      }

      .ghost-btn {
        border: 1px solid rgba(255, 255, 255, 0.18);
        background: rgba(255, 255, 255, 0.04);
        color: #edf7ff;
        border-radius: 12px;
        padding: 10px 18px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        cursor: pointer;
        transition: 0.2s ease;
      }

      .ghost-btn:hover {
        background: rgba(255, 255, 255, 0.1);
        transform: translateY(-1px);
      }

      #leaderboard-overlay .reset-card {
        box-sizing: border-box;
        width: min(94vw, 1120px);
        max-width: 1120px;
        max-height: 90vh;
        overflow-y: auto;
        padding: clamp(14px, 1.6vw, 20px);
        border-color: rgba(0, 238, 255, 0.34);
        background:
          radial-gradient(ellipse at 50% 0%, rgba(0, 238, 255, 0.13), transparent 48%),
          linear-gradient(145deg, rgba(13, 18, 42, 0.98), rgba(6, 8, 22, 0.99));
        box-shadow: 0 0 34px rgba(0, 238, 255, 0.18), 0 0 70px rgba(152, 57, 255, 0.16);
      }

      #leaderboard-overlay .reset-card > h3 {
        display: flex;
        align-items: center;
        gap: 14px;
        margin: 18px 0 14px;
        padding: 12px 18px;
        border: 1px solid rgba(0, 238, 255, 0.18);
        border-radius: 12px;
        background: linear-gradient(90deg, rgba(0, 238, 255, 0.08), rgba(152, 57, 255, 0.08));
        box-shadow: inset 0 0 18px rgba(0, 238, 255, 0.04);
        color: #f5fbff;
        font-size: clamp(1.5rem, 3.2vw, 2rem);
        text-shadow: 0 0 20px rgba(0, 238, 255, 0.45);
      }

      #leaderboard-overlay .reset-card > h3::before,
      #leaderboard-overlay .reset-card > h3::after {
        height: 1px;
        flex: 1;
        background: linear-gradient(90deg, transparent, rgba(0, 238, 255, 0.52));
        content: "";
      }

      #leaderboard-overlay .reset-card > h3::after {
        transform: rotate(180deg);
      }

      .lb-season {
        margin: 0 auto 12px;
        color: #97a9c9;
        text-align: center;
        font-size: 0.68rem;
        font-weight: 800;
        letter-spacing: 0.2em;
        text-transform: uppercase;
      }

      .lb-monthly-hero {
        position: relative;
        overflow: hidden;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(280px, 0.9fr);
        align-items: center;
        column-gap: 18px;
        padding: clamp(10px, 1.4vw, 14px);
        border: 1px solid rgba(0, 238, 255, 0.34);
        border-radius: 14px;
        background:
          radial-gradient(ellipse at 50% 115%, rgba(175, 66, 255, 0.2), transparent 56%),
          linear-gradient(135deg, rgba(0, 229, 255, 0.1), rgba(20, 23, 55, 0.9) 56%, rgba(88, 36, 130, 0.22));
        box-shadow: inset 0 0 26px rgba(0, 238, 255, 0.04), 0 10px 32px rgba(0, 0, 0, 0.2);
      }

      .lb-monthly-intro {
        min-width: 0;
      }

      .lb-monthly-kicker {
        margin: 0 0 4px;
        color: #72f5ff;
        font-size: 0.64rem;
        font-weight: 900;
        letter-spacing: 0.2em;
        text-align: left;
        text-transform: uppercase;
      }

      .lb-monthly-title {
        margin: 0;
        color: #fff;
        font-size: clamp(0.96rem, 1.9vw, 1.2rem);
        font-weight: 900;
        letter-spacing: 0.08em;
        text-align: left;
        text-shadow: 0 0 16px rgba(0, 238, 255, 0.34);
        text-transform: uppercase;
      }

      .lb-monthly-copy {
        max-width: 500px;
        margin: 5px 0 0;
        color: #c6d3ed;
        font-size: 0.76rem;
        line-height: 1.35;
        text-align: left;
      }

      .lb-prize-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
        min-width: 0;
      }

      .lb-prize {
        display: flex;
        min-height: 60px;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 14px;
        background: rgba(4, 8, 24, 0.55);
        text-align: center;
      }

      .lb-prize--first {
        border-color: rgba(255, 213, 79, 0.58);
        background: linear-gradient(160deg, rgba(255, 196, 55, 0.15), rgba(4, 8, 24, 0.68));
      }

      .lb-prize--second { border-color: rgba(190, 211, 255, 0.38); }
      .lb-prize--third { border-color: rgba(210, 129, 91, 0.38); }

      .lb-prize-place {
        color: #aab8d2;
        font-size: 0.6rem;
        font-weight: 900;
        letter-spacing: 0.16em;
      }

      .lb-prize-gems {
        color: #7df9ff;
        font-size: 1.08rem;
        font-weight: 1000;
        text-shadow: 0 0 12px rgba(0, 238, 255, 0.45);
      }

      .lb-prize--first .lb-prize-gems { color: #ffdf72; text-shadow: 0 0 12px rgba(255, 195, 53, 0.48); }

      .lb-monthly-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        grid-column: 1 / -1;
        margin-top: 10px;
        color: #9eacc8;
        font-size: 0.64rem;
      }

      .lb-monthly-countdown {
        color: #74f5ff;
        font-weight: 900;
        letter-spacing: 0.04em;
        text-align: right;
      }

      .lb-board-section {
        min-width: 0;
        margin-top: 0;
      }

      .lb-boards {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 20px;
        margin-top: 16px;
      }

      .lb-board-heading {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin: 0 0 8px;
        color: #eef7ff;
        font-size: 0.95rem;
        font-weight: 900;
        letter-spacing: 0.12em;
        text-transform: uppercase;
      }

      .lb-board-heading span {
        color: #7887a8;
        font-size: 0.65rem;
        letter-spacing: 0.1em;
      }

      #leaderboard-list,
      #monthly-leaderboard-list {
        display: flex;
        flex-direction: column;
        gap: 6px;
        max-height: min(56vh, 490px);
        margin-top: 8px;
        overflow-y: auto;
        padding: 0 5px 0 0;
        scrollbar-width: thin;
        scrollbar-color: rgba(0, 238, 255, 0.55) rgba(255, 255, 255, 0.03);
      }

      #leaderboard-list .lb-row,
      #leaderboard-list .lb-empty,
      #monthly-leaderboard-list .lb-row,
      #monthly-leaderboard-list .lb-empty {
        box-sizing: border-box;
        width: 92%;
        margin-right: auto;
        margin-left: auto;
      }

      #leaderboard-list .lb-row,
      #monthly-leaderboard-list .lb-row {
        gap: 9px;
        padding: 6px 9px;
      }

      #leaderboard-list::-webkit-scrollbar,
      #monthly-leaderboard-list::-webkit-scrollbar {
        width: 7px;
      }

      #leaderboard-list::-webkit-scrollbar-thumb,
      #monthly-leaderboard-list::-webkit-scrollbar-thumb {
        border-radius: 999px;
        background: rgba(0, 238, 255, 0.55);
      }

      .name-form {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      .name-input {
        width: 100%;
        box-sizing: border-box;
        padding: 12px 14px;
        border-radius: 12px;
        border: 1px solid rgba(255,255,255,0.18);
        background: rgba(255,255,255,0.04);
        color: #edf7ff;
        font-size: 1rem;
      }

      .name-input:focus {
        outline: none;
        border-color: rgba(0, 255, 255, 0.8);
        box-shadow: 0 0 0 2px rgba(0,255,255,0.18);
      }

      .name-status {
        min-height: 20px;
        font-size: 0.82rem;
        color: #ff9aa6;
        text-align: center;
      }

      .lb-row {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
        background: linear-gradient(100deg, rgba(255,255,255,0.045), rgba(255,255,255,0.02));
        border: 1px solid rgba(255,255,255,0.09);
        border-radius: 11px;
        padding: 9px 12px;
      }

      .lb-row--podium {
        border-color: rgba(0, 238, 255, 0.2);
        background: linear-gradient(100deg, rgba(0, 238, 255, 0.07), rgba(255,255,255,0.025));
      }

      .lb-rank {
        display: grid;
        width: 30px;
        height: 30px;
        flex: 0 0 30px;
        place-items: center;
        border-radius: 10px;
        background: rgba(255,255,255,0.06);
        color: #9baac4;
        font-size: 0.8rem;
        font-weight: 900;
      }

      .lb-rank--gold { color: #ffdf72; background: rgba(255, 194, 48, 0.13); }
      .lb-rank--silver { color: #d8e4ff; background: rgba(196, 213, 255, 0.12); }
      .lb-rank--bronze { color: #ffad82; background: rgba(223, 121, 76, 0.12); }

      .lb-entry-main {
        display: flex;
        min-width: 0;
        flex: 1 1 0%;
      }

      .lb-entry-main .lb-name {
        min-width: 0;
        flex: 1 1 0%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .lb-name {
        font-weight: 700;
        color: #f7fbff;
        letter-spacing: 0.05em;
        text-transform: uppercase;
      }

      .lb-score {
        flex: 0 0 auto;
        color: #7ef9ff;
        font-weight: 800;
        letter-spacing: 0.06em;
        white-space: nowrap;
      }

      .lb-reward {
        min-width: 55px;
        color: #73f7ff;
        font-size: 0.72rem;
        font-weight: 900;
        text-align: right;
        white-space: nowrap;
      }

      .lb-empty {
        justify-content: center;
        color: rgba(237, 247, 255, 0.7);
      }

      .lb-error-state {
        min-height: 48px;
        flex-wrap: wrap;
        gap: 8px;
        color: rgba(237, 247, 255, 0.78);
        font-size: clamp(0.68rem, 1.3vw, 0.82rem);
      }

      .lb-error-message {
        min-width: 0;
        text-align: center;
      }

      .lb-error-info,
      .lb-error-retry {
        display: inline-flex;
        min-height: 30px;
        align-items: center;
        justify-content: center;
        border: 1px solid rgba(0, 238, 255, 0.24);
        border-radius: 999px;
        background: rgba(0, 238, 255, 0.06);
        color: #9cf8ff;
        cursor: pointer;
        transition: background 0.15s ease, border-color 0.15s ease;
      }

      .lb-error-info {
        width: 30px;
        padding: 0;
        font-family: Georgia, serif;
        font-size: 0.9rem;
        font-weight: 700;
      }

      .lb-error-retry {
        padding: 0 12px;
        font-size: 0.68rem;
        font-weight: 800;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }

      .lb-error-info:hover,
      .lb-error-info:focus-visible,
      .lb-error-retry:hover,
      .lb-error-retry:focus-visible {
        border-color: rgba(0, 238, 255, 0.58);
        background: rgba(0, 238, 255, 0.14);
      }

      .lb-loading {
        display: flex;
        min-height: 86px;
        align-items: center;
        justify-content: center;
        gap: 10px;
        border: 1px solid rgba(0, 238, 255, 0.12);
        border-radius: 11px;
        background: linear-gradient(100deg, rgba(0, 238, 255, 0.035), rgba(255,255,255,0.02));
        color: #a9bbd8;
        font-size: 0.78rem;
        font-weight: 800;
        letter-spacing: 0.16em;
        text-transform: uppercase;
      }

      .lb-loading-spinner {
        position: relative;
        display: inline-block;
        width: 22px;
        height: 22px;
        flex: 0 0 22px;
        border: 2px dotted #65f5ff;
        border-radius: 50%;
        animation: lb-spinner-rotate 1.2s linear infinite;
        filter: drop-shadow(0 0 5px rgba(0, 238, 255, 0.48));
      }

      .lb-loading-spinner::after {
        position: absolute;
        inset: 5px;
        border: 1px dotted rgba(202, 132, 255, 0.85);
        border-radius: 50%;
        content: "";
      }

      @keyframes lb-spinner-rotate {
        to { transform: rotate(360deg); }
      }

      @media (prefers-reduced-motion: reduce) {
        .lb-loading-spinner {
          animation-duration: 3s;
        }
      }

      @media (max-width: 700px) {
        #leaderboard-overlay .reset-card {
          width: min(94vw, 620px);
          max-height: 90vh;
        }

        .lb-monthly-hero {
          grid-template-columns: 1fr;
          row-gap: 10px;
        }

        .lb-monthly-kicker,
        .lb-monthly-title {
          text-align: center;
        }

        .lb-boards {
          grid-template-columns: 1fr;
          gap: 14px;
        }

        #leaderboard-list,
        #monthly-leaderboard-list {
          max-height: 30vh;
        }
      }

      #leaderboard-btn {
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 10000;
        width: 52px;
        height: 52px;
        border-radius: 50%;
        border: 1px solid rgba(255,255,255,0.22);
        background: rgba(15, 18, 35, 0.88);
        color: #fff;
        font-size: 1.4rem;
        cursor: pointer;
        box-shadow: 0 0 24px rgba(0,255,255,0.18);
      }

      #leaderboard-btn:hover {
        transform: translateY(-2px);
      }

      @media (max-width: 600px) {
        .reset-card {
          padding: 18px 16px 14px;
        }

        #leaderboard-overlay .reset-card > h3 {
          gap: 10px;
          margin: 14px 0 12px;
          padding: 10px 12px;
        }

        #leaderboard-btn {
          bottom: 16px;
          right: 16px;
          width: 48px;
          height: 48px;
        }

        .lb-prize-grid { gap: 6px; }
        .lb-prize { min-height: 64px; }
        .lb-prize-place { font-size: 0.55rem; }
        .lb-prize-gems { font-size: 0.95rem; }
        .lb-monthly-footer { align-items: flex-start; flex-direction: column; }
        .lb-monthly-countdown { text-align: left; }
        .lb-board-heading { align-items: flex-start; flex-direction: column; gap: 3px; }
        .lb-row { gap: 8px; padding: 8px; }

        #leaderboard-list .lb-row,
        #monthly-leaderboard-list .lb-row {
          gap: clamp(4px, 1.5vw, 8px);
          padding: clamp(5px, 1.8vw, 8px);
        }

        .lb-entry-main .lb-name {
          font-size: clamp(0.58rem, 3.2vw, 0.82rem);
          letter-spacing: 0.025em;
        }

        .lb-score {
          font-size: clamp(0.62rem, 3.4vw, 0.82rem);
          letter-spacing: 0.02em;
        }

        .lb-reward {
          min-width: 0;
          font-size: clamp(0.58rem, 2.8vw, 0.72rem);
        }
      }
    `;

    document.head.appendChild(style);
  }

  function ensureNameOverlay() {
    let overlay = document.getElementById("name-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "name-overlay";
      overlay.className = "reset-overlay";
      overlay.innerHTML = `
        <div class="reset-card">
          <h3>Enter Your Name</h3>
          <p>Choose a display name for the leaderboard.</p>
          <div class="name-form">
            <input id="name-input" class="name-input" type="text" maxlength="16" placeholder="Your name" autocomplete="off" />
            <div id="name-status" class="name-status"></div>
            <div class="reset-actions">
              <button id="name-submit-btn" class="ghost-btn" type="button">Save</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);
    }

    return overlay;
  }

  function getLeaderboardCardMarkup() {
    return `
      <p class="lb-season">NEON CHAOS • SEASON RANKINGS</p>
      <section class="lb-monthly-hero" aria-labelledby="lb-monthly-title">
        <div class="lb-monthly-intro">
          <p class="lb-monthly-kicker">Monthly Gem Championship</p>
          <h4 class="lb-monthly-title" id="lb-monthly-title">Climb the ranks. Claim gems.</h4>
          <p class="lb-monthly-copy">Submit a score this month to compete. Your highest monthly score sets your podium position; your all-time best stays saved below.</p>
        </div>
        <div class="lb-prize-grid" aria-label="Monthly gem podium rewards">
          <div class="lb-prize lb-prize--first"><span class="lb-prize-place">1ST PLACE</span><span class="lb-prize-gems">💎 100 GEMS</span></div>
          <div class="lb-prize lb-prize--second"><span class="lb-prize-place">2ND PLACE</span><span class="lb-prize-gems">💎 55 GEMS</span></div>
          <div class="lb-prize lb-prize--third"><span class="lb-prize-place">3RD PLACE</span><span class="lb-prize-gems">💎 30 GEMS</span></div>
        </div>
        <div class="lb-monthly-footer">
          <span>Monthly scores only • all-time records stay saved</span>
          <span class="lb-monthly-countdown" id="lb-monthly-countdown"></span>
        </div>
      </section>
      <h3 id="leaderboard-title">LEADERBOARD</h3>
      <div class="lb-boards">
        <section class="lb-board-section" aria-labelledby="lb-month-board-title">
          <h4 class="lb-board-heading" id="lb-month-board-title">This Month <span>MONTHLY GEM RACE</span></h4>
          <div id="monthly-leaderboard-list" class="leaderboard-list"></div>
        </section>
        <section class="lb-board-section" aria-labelledby="lb-alltime-board-title">
          <h4 class="lb-board-heading" id="lb-alltime-board-title">All-Time Records <span>YOUR BEST SCORE STAYS SAVED</span></h4>
          <div id="leaderboard-list" class="leaderboard-list"></div>
        </section>
      </div>
      <div class="reset-actions">
        <button id="leaderboard-close-btn" class="ghost-btn" type="button">Close</button>
      </div>
    `;
  }

  function ensureLeaderboardOverlay() {
    let overlay = document.getElementById("leaderboard-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "leaderboard-overlay";
      overlay.className = "reset-overlay";
      overlay.innerHTML = '<div class="reset-card info-card leaderboard-card" role="dialog" aria-modal="true" aria-labelledby="leaderboard-title"></div>';
      document.body.appendChild(overlay);
    }

    const card = overlay.querySelector(".reset-card");
    if (card && !card.querySelector("#monthly-leaderboard-list")) {
      card.classList.add("info-card", "leaderboard-card");
      card.setAttribute("role", "dialog");
      card.setAttribute("aria-modal", "true");
      card.setAttribute("aria-labelledby", "leaderboard-title");
      card.innerHTML = getLeaderboardCardMarkup();
    }

    if (!document.getElementById("leaderboard-btn")) {
      const btn = document.createElement("button");
      btn.id = "leaderboard-btn";
      btn.type = "button";
      btn.title = "Leaderboard";
      btn.setAttribute("aria-label", "Leaderboard");
      btn.textContent = "🏆";
      document.body.appendChild(btn);
    }

    return overlay;
  }

  function showOverlay(element) {
    if (!element) return;
    element.classList.add("show");
    element.setAttribute("aria-hidden", "false");
  }

  function hideOverlay(element) {
    if (!element) return;
    element.classList.remove("show");
    element.setAttribute("aria-hidden", "true");
  }

  function showNameOverlay() {
    const overlay = ensureNameOverlay();
    const input = document.getElementById("name-input");
    if (input) {
      input.value = getPlayerName();
      input.focus();
    }
    showOverlay(overlay);
  }

  function hideNameOverlay() {
    const overlay = document.getElementById("name-overlay");
    hideOverlay(overlay);
  }

  function submitPlayerName() {
    const input = document.getElementById("name-input");
    const status = document.getElementById("name-status");
    if (!input) return;

    const cleanedName = sanitizeName(input.value);

    if (!cleanedName) {
      if (status) status.textContent = "Please enter a name.";
      return;
    }

    if (containsProfanity(cleanedName)) {
      if (status) status.textContent = "That name is not allowed.";
      return;
    }

    setPlayerName(cleanedName);
    hideNameOverlay();
    window.dispatchEvent(new Event("neonChaosPlayerNameReady"));
    if (status) status.textContent = "";
    void submitLegacyBestScore(cleanedName);
    syncSavedPlaytime();
    void uploadDeaths(getLocalDeathsTotal());
  }

  function openLeaderboard() {
    const overlay = ensureLeaderboardOverlay();
    showOverlay(overlay);
    loadLeaderboard();
  }

  function closeLeaderboard() {
    const overlay = document.getElementById("leaderboard-overlay");
    hideOverlay(overlay);
  }

  function getUtcMonthKey(date = new Date()) {
    return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
  }

  function getScoreTimestamp(value) {
    let timestamp = typeof value === "number" ? value : Date.parse(value);
    if (typeof value === "string" && /^\d+$/.test(value)) {
      timestamp = Number(value);
    }
    if (Number.isFinite(timestamp) && timestamp > 0 && timestamp < 1e12) {
      timestamp *= 1000;
    }
    return timestamp;
  }

  function getMonthlyRankings(entries, monthKey) {
    const monthMatch = /^(\d{4})-(\d{2})$/.exec(monthKey);
    if (!monthMatch) throw new Error("Invalid monthly leaderboard period.");

    const year = Number(monthMatch[1]);
    const month = Number(monthMatch[2]);
    if (month < 1 || month > 12) throw new Error("Invalid monthly leaderboard period.");

    const monthStart = Date.UTC(year, month - 1, 1);
    const nextMonthStart = Date.UTC(year, month, 1);
    const bestScoreByName = new Map();

    entries.forEach((entry) => {
      const name = sanitizeName(entry && entry.name || "");
      const score = Number(entry && entry.score);
      const timestamp = getScoreTimestamp(entry && entry.timestamp);
      if (
        !name ||
        !Number.isFinite(score) ||
        score <= 0 ||
        !Number.isFinite(timestamp) ||
        timestamp < monthStart ||
        timestamp >= nextMonthStart
      ) {
        return;
      }

      const key = name.toLowerCase();
      const previousBest = bestScoreByName.get(key);
      if (!previousBest || score > previousBest.score) {
        bestScoreByName.set(key, { name, score });
      }
    });

    return [...bestScoreByName.values()]
      .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  }

  function renderLeaderboardEntries(list, entries, options = {}) {
    if (!list) return;
    while (list.firstChild) list.removeChild(list.firstChild);

    if (!entries.length) {
      const empty = document.createElement("div");
      empty.className = "lb-row lb-empty";
      empty.textContent = options.emptyMessage || "No scores yet";
      list.appendChild(empty);
      return;
    }

    entries.slice(0, 10).forEach((entry, index) => {
      const row = document.createElement("div");
      row.className = "lb-row";
      if (options.monthly && index < 3) row.classList.add("lb-row--podium");

      const rank = document.createElement("span");
      const podiumClass = ["lb-rank--gold", "lb-rank--silver", "lb-rank--bronze"][index];
      rank.className = podiumClass ? `lb-rank ${podiumClass}` : "lb-rank";
      rank.textContent = formatRankLabel(index + 1);

      const main = document.createElement("span");
      main.className = "lb-entry-main";
      const name = document.createElement("span");
      name.className = "lb-name";
      name.textContent = entry.name;
      main.appendChild(name);

      const score = document.createElement("span");
      score.className = "lb-score";
      score.textContent = String(Math.floor(entry.score));

      row.append(rank, main, score);
      if (options.monthly && index < 3) {
        const reward = document.createElement("span");
        reward.className = "lb-reward";
        const gemPrize = [100, 55, 30][index];
        reward.textContent = `💎 ${gemPrize}`;
        reward.setAttribute("aria-label", `${gemPrize} gems at month end`);
        row.appendChild(reward);
      }
      list.appendChild(row);
    });
  }

  function renderLeaderboardLoading(list) {
    if (!list) return;
    const loading = document.createElement("div");
    loading.className = "lb-loading";
    loading.setAttribute("role", "status");
    loading.setAttribute("aria-live", "polite");

    const spinner = document.createElement("span");
    spinner.className = "lb-loading-spinner";
    spinner.setAttribute("aria-hidden", "true");

    const label = document.createElement("span");
    label.textContent = "Loading";
    loading.append(spinner, label);
    list.replaceChildren(loading);
  }

  function renderLeaderboardUnavailable(list, message, error) {
    if (!list) return;
    const details = error instanceof Error && error.message.trim()
      ? error.message
      : typeof error === "string" && error.trim()
        ? error
        : "An unknown error occurred while loading scores.";
    const row = document.createElement("div");
    row.className = "lb-row lb-empty lb-error-state";
    row.setAttribute("role", "alert");

    const messageElement = document.createElement("span");
    messageElement.className = "lb-error-message";
    messageElement.textContent = message;

    const infoButton = document.createElement("button");
    infoButton.className = "lb-error-info";
    infoButton.type = "button";
    infoButton.textContent = "i";
    infoButton.title = `Error details: ${details}`;
    infoButton.setAttribute("aria-label", `Error details: ${details}`);

    const retryButton = document.createElement("button");
    retryButton.className = "lb-error-retry";
    retryButton.type = "button";
    retryButton.textContent = "Retry";
    retryButton.addEventListener("click", () => {
      void loadLeaderboard();
    });

    row.append(messageElement, infoButton, retryButton);
    list.replaceChildren(row);
  }

  function updateMonthlyCountdown() {
    const countdown = document.getElementById("lb-monthly-countdown");
    if (!countdown) return;

    const now = new Date();
    const nextMonth = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1));
    const remaining = Math.max(0, nextMonth.getTime() - now.getTime());
    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    countdown.textContent = `⏳ ${days}d ${String(hours).padStart(2, "0")}h ${String(minutes).padStart(2, "0")}m until rewards lock`;
  }

  async function loadLeaderboard() {
    const list = document.getElementById("leaderboard-list");
    const monthlyList = document.getElementById("monthly-leaderboard-list");
    if (!list || !monthlyList) return [];

    renderLeaderboardLoading(list);
    renderLeaderboardLoading(monthlyList);

    try {
      const response = await fetch(API_URL, {
        method: "GET"
      });

      if (!response.ok) {
        throw new Error(`Leaderboard request failed: ${response.status}`);
      }

      const payload = await response.json();
      const entries = Array.isArray(payload) ? payload : [];

      const cleanedEntries = entries
        .map((entry) => ({
          name: sanitizeName(entry && entry.name || ""),
          score: Number(entry && entry.score),
          timestamp: entry && entry.timestamp
        }))
        .filter((entry) => entry.name && Number.isFinite(entry.score) && entry.score > 0)
      const bestScoreByName = new Map();
      cleanedEntries.forEach((entry) => {
        const nameKey = entry.name.toLowerCase();
        const previousBest = bestScoreByName.get(nameKey);
        if (!previousBest || entry.score > previousBest.score) {
          bestScoreByName.set(nameKey, entry);
        }
      });

      const uniqueEntries = [...bestScoreByName.values()]
        .sort((a, b) => b.score - a.score);

      renderLeaderboardEntries(list, uniqueEntries, {
        emptyMessage: "No scores yet. Start a run and set your permanent record!"
      });
      const monthlyRankings = getMonthlyRankings(entries, getUtcMonthKey());
      renderLeaderboardEntries(monthlyList, monthlyRankings, {
        monthly: true,
        emptyMessage: "No scores submitted this month yet. Set the first monthly record!"
      });
      updateMonthlyCountdown();

      return uniqueEntries;
    } catch (error) {
      console.warn("Leaderboard load failed:", error);
      renderLeaderboardUnavailable(list, "Leaderboard unavailable", error);
      renderLeaderboardUnavailable(monthlyList, "Monthly standings unavailable", error);
      return [];
    }
  }

  function getLocalDeathsTotal() {
    const deaths = Number(safeLocalStorageGet("neonChaosDeaths") || 0);
    return Number.isSafeInteger(deaths) && deaths >= 0 ? deaths : 0;
  }

  function setDeathsLeaderboardStatus(message) {
    const status = document.getElementById("deaths-leaderboard-status");
    if (status) status.textContent = message;
  }

  function renderDeathsLeaderboard(entries) {
    const list = document.getElementById("deaths-leaderboard-list");
    if (!list) return;

    while (list.firstChild) list.removeChild(list.firstChild);
    const visibleEntries = entries.slice(0, 5);
    visibleEntries.forEach((entry, index) => {
      const row = document.createElement("li");
      row.className = "deaths-leaderboard-row";

      const rank = document.createElement("span");
      rank.className = "deaths-leaderboard-rank";
      rank.textContent = `${index + 1}.`;

      const name = document.createElement("span");
      name.className = "deaths-leaderboard-name";
      name.textContent = entry.name;
      name.title = entry.name;

      const count = document.createElement("span");
      count.className = "deaths-leaderboard-count";
      count.textContent = `${entry.deaths.toLocaleString()} deaths`;

      row.append(rank, name, count);
      list.appendChild(row);
    });

    setDeathsLeaderboardStatus(
      entries.length
        ? `Showing top ${visibleEntries.length} of ${entries.length} players.`
        : "No deaths recorded yet."
    );
  }

  async function loadDeathsLeaderboard() {
    if (deathsLeaderboardRequestInFlight) return [];
    const list = document.getElementById("deaths-leaderboard-list");
    if (!list) return [];

    deathsLeaderboardRequestInFlight = true;
    try {
      const url = new URL(API_URL, window.location.href);
      url.searchParams.set("action", "deathsLeaderboard");
      const response = await fetch(url.toString(), {
        method: "GET",
        cache: "no-store"
      });
      if (!response.ok) {
        throw new Error(`Deaths leaderboard request failed: ${response.status}`);
      }

      const payload = await response.json();
      if (
        !Array.isArray(payload) ||
        payload.some(entry => !entry || !Object.prototype.hasOwnProperty.call(entry, "deaths"))
      ) {
        throw new Error("Deaths leaderboard response is invalid. Deploy the updated Apps Script.");
      }

      const entries = payload
        .map(entry => ({
          name: sanitizeName(entry.name || ""),
          deaths: Number(entry.deaths),
          timestamp: entry.timestamp
        }))
        .filter(entry =>
          entry.name &&
          Number.isSafeInteger(entry.deaths) &&
          entry.deaths >= 0
        )
        .sort((a, b) => b.deaths - a.deaths);

      renderDeathsLeaderboard(entries);
      hasLoadedDeathsLeaderboard = true;
      return entries;
    } catch (error) {
      console.warn("Deaths leaderboard load failed:", error);
      if (hasLoadedDeathsLeaderboard) {
        setDeathsLeaderboardStatus("Refresh failed. Showing the last loaded standings.");
      } else {
        setDeathsLeaderboardStatus("Unavailable. Deploy the updated leaderboard Apps Script.");
      }
      return [];
    } finally {
      deathsLeaderboardRequestInFlight = false;
    }
  }

  async function getMonthlyPodiumReward(monthKey) {
    const playerName = getPlayerName();
    if (!playerName) return null;

    const response = await fetch(API_URL, { method: "GET" });
    if (!response.ok) {
      throw new Error(`Monthly leaderboard request failed: ${response.status}`);
    }

    const payload = await response.json();
    if (!Array.isArray(payload)) {
      throw new Error("Monthly leaderboard response was not a score list.");
    }

    const monthlyRanking = getMonthlyRankings(payload, monthKey);
    const rank = monthlyRanking.findIndex(
      entry => entry.name.toLowerCase() === playerName.toLowerCase()
    ) + 1;
    const gems = [0, 100, 55, 30][rank] || 0;
    return { month: monthKey, rank: rank || null, gems };
  }

  window.getMonthlyPodiumReward = getMonthlyPodiumReward;

  async function uploadScore(score) {
    const numericScore = Number(score);
    const playerName = getPlayerName();

    if (!Number.isFinite(numericScore) || numericScore <= 0) {
      return { ok: false, reason: "invalid-score" };
    }

    if (numericScore > MAX_SCORE) {
      return { ok: false, reason: "max-score-exceeded" };
    }

    if (!playerName) {
      showNameOverlay();
      return { ok: false, reason: "missing-player-name" };
    }

    if (!isGameOverActive()) {
      return { ok: false, reason: "game-over-not-active" };
    }

    const now = Date.now();
    if (now - lastScoreSubmissionTs < 1000) {
      return { ok: false, reason: "rate-limited" };
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify({
          playerId: getPlayerId(),
          name: playerName,
          score: Math.floor(numericScore)
        })
      });

      if (!response.ok) {
        throw new Error(`Score upload failed: ${response.status}`);
      }
      const result = await response.text();
      if (result !== "OK") {
        throw new Error(result || "Score upload was rejected.");
      }

      lastScoreSubmissionTs = now;
      await loadLeaderboard();
      return { ok: true };
    } catch (error) {
      console.warn("Score upload failed:", error);
      return { ok: false, reason: "request-error" };
    }
  }

  async function uploadDeaths(totalDeaths) {
    const deaths = Number(totalDeaths);
    const playerName = getPlayerName();
    if (!Number.isSafeInteger(deaths) || deaths < 0) {
      return { ok: false, reason: "invalid-deaths" };
    }
    if (!playerName) {
      return { ok: false, reason: "missing-player-name" };
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify({
          action: "deaths",
          playerId: getPlayerId(),
          name: playerName,
          deaths
        })
      });
      if (!response.ok) {
        throw new Error(`Deaths upload failed: ${response.status}`);
      }
      const result = await response.text();
      if (result !== "OK") {
        throw new Error(result || "Deaths update was rejected.");
      }

      void loadDeathsLeaderboard();
      return { ok: true };
    } catch (error) {
      console.warn("Deaths upload failed:", error);
      setDeathsLeaderboardStatus("Deaths could not sync. Check the Apps Script deployment.");
      return { ok: false, reason: "request-error" };
    }
  }

  async function uploadPlaytime(totalSeconds, options = {}) {
    const numericSeconds = Number(totalSeconds);
    const playerName = getPlayerName();

    if (!Number.isFinite(numericSeconds) || numericSeconds <= 0) {
      return { ok: false, reason: "invalid-playtime" };
    }
    if (!playerName) {
      return { ok: false, reason: "missing-player-name" };
    }

    const payload = JSON.stringify({
      action: "playtime",
      playerId: getPlayerId(),
      name: playerName,
      seconds: Math.floor(numericSeconds)
    });

    if (options.beacon && navigator.sendBeacon) {
      const body = new Blob([payload], { type: "text/plain;charset=UTF-8" });
      return { ok: navigator.sendBeacon(API_URL, body) };
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        body: payload,
        keepalive: Boolean(options.keepalive)
      });
      if (!response.ok) {
        throw new Error(`Playtime upload failed: ${response.status}`);
      }
      const message = await response.text();
      if (message !== "OK") {
        throw new Error(message || "Playtime upload was rejected.");
      }
      return { ok: true };
    } catch (error) {
      console.warn("Playtime upload failed:", error);
      return { ok: false, reason: "request-error" };
    }
  }

  function attachEvents() {
    const leaderboardBtn = document.getElementById("leaderboard-btn");
    const leaderboardCloseBtn = document.getElementById("leaderboard-close-btn");
    const nameInput = document.getElementById("name-input");
    const nameSubmitBtn = document.getElementById("name-submit-btn");

    leaderboardBtn && leaderboardBtn.addEventListener("click", openLeaderboard);
    leaderboardCloseBtn && leaderboardCloseBtn.addEventListener("click", closeLeaderboard);

    nameInput && nameInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        submitPlayerName();
      }
    });

    nameSubmitBtn && nameSubmitBtn.addEventListener("click", submitPlayerName);

    const nameOverlay = document.getElementById("name-overlay");
    nameOverlay && nameOverlay.addEventListener("click", (event) => {
      if (event.target === nameOverlay) {
        hideNameOverlay();
      }
    });

    const leaderboardOverlay = document.getElementById("leaderboard-overlay");
    leaderboardOverlay && leaderboardOverlay.addEventListener("click", (event) => {
      if (event.target === leaderboardOverlay) {
        closeLeaderboard();
      }
    });
  }

  function initLeaderboard() {
    injectStyles();
    ensureNameOverlay();
    ensureLeaderboardOverlay();
    attachEvents();
    void loadDeathsLeaderboard();
    window.setInterval(() => {
      if (!document.hidden) void loadDeathsLeaderboard();
    }, DEATHS_LEADERBOARD_REFRESH_INTERVAL_MS);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) void loadDeathsLeaderboard();
    });
    document.getElementById("moderation-acknowledge-btn")?.addEventListener("click", () => {
      if (moderationStatus !== "warning") return;
      void recordModerationEvent("acknowledged", moderationSignature.split("\n").slice(1).join("\n"))
        .catch(error => {
          console.warn("Could not record warning acknowledgement:", error);
        });
      dismissedWarningSignature = moderationSignature;
      const overlay = document.getElementById("moderation-overlay");
      overlay && overlay.classList.remove("show");
      overlay && overlay.setAttribute("aria-hidden", "true");
    });
    document.getElementById("moderation-reply-send-btn")?.addEventListener("click", async () => {
      if (moderationStatus !== "message") return;
      const replyInput = document.getElementById("moderation-reply-input");
      const replyStatus = document.getElementById("moderation-reply-status");
      const sendButton = document.getElementById("moderation-reply-send-btn");
      const overlay = document.getElementById("moderation-overlay");
      const message = moderationSignature.split("\n").slice(1).join("\n");
      const reply = replyInput ? String(replyInput.value || "").trim() : "";
      if (replyStatus) {
        replyStatus.textContent = "";
        replyStatus.classList.remove("is-error", "is-success");
      }
      if (!reply) {
        if (replyStatus) {
          replyStatus.textContent = "Please enter a reply before sending.";
          replyStatus.classList.add("is-error");
        }
        replyInput && replyInput.focus();
        return;
      }
      if (reply.length > 1000) {
        if (replyStatus) {
          replyStatus.textContent = "Reply is too long (max 1000 characters).";
          replyStatus.classList.add("is-error");
        }
        return;
      }
      if (sendButton) {
        sendButton.disabled = true;
        sendButton.textContent = "Sending...";
      }
      try {
        await submitModerationReply(message, reply);
        dismissedWarningSignature = moderationSignature;
        if (replyStatus) {
          replyStatus.textContent = "Reply sent.";
          replyStatus.classList.add("is-success");
        }
        if (replyInput) replyInput.value = "";
        window.setTimeout(() => {
          overlay && overlay.classList.remove("show");
          overlay && overlay.setAttribute("aria-hidden", "true");
        }, 350);
      } catch (error) {
        console.warn("Could not send moderation reply:", error);
        if (replyStatus) {
          replyStatus.textContent = "Could not send reply. Please try again.";
          replyStatus.classList.add("is-error");
        }
      } finally {
        if (sendButton) {
          sendButton.disabled = false;
          sendButton.textContent = "Send reply";
        }
      }
    });
    void checkModerationStatus();
    window.setInterval(checkModerationStatus, MODERATION_POLL_INTERVAL_MS);

    const storedName = getPlayerName();
    if (!storedName) {
      showNameOverlay();
    } else {
      hideNameOverlay();
      void submitLegacyBestScore(storedName);
      syncSavedPlaytime();
      void uploadDeaths(getLocalDeathsTotal());
    }
  }

  window.uploadScore = uploadScore;
  window.uploadDeaths = uploadDeaths;
  window.uploadPlaytime = uploadPlaytime;
  window.loadLeaderboard = loadLeaderboard;
  window.loadDeathsLeaderboard = loadDeathsLeaderboard;
  window.openLeaderboard = openLeaderboard;
  window.closeLeaderboard = closeLeaderboard;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLeaderboard, { once: true });
  } else {
    initLeaderboard();
  }
})();