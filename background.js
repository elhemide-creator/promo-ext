// ============================================================
// 1. ZƏNG XATIRLATMALARI VƏ İLKİN BAZA QURULUMU
// ============================================================
function ensureReminderAlarm() {
  chrome.alarms.get("checkReminders", (alarm) => {
    if (!alarm) {
      chrome.alarms.create("checkReminders", { periodInMinutes: 0.5 });
    }
  });
}

chrome.runtime.onInstalled.addListener(() => {
  ensureReminderAlarm();
  chrome.storage.local.get(["folders", "activeFolder", "folderNotes"], (res) => {
    if (!res.folders || res.folders.length === 0) {
      chrome.storage.local.set({
        folders: [{ id: "f_1", name: "Əsas" }, { id: "f_2", name: "Arxiv" }],
        activeFolder: "f_1",
        folderNotes: { f_1: [], f_2: [] }
      });
    }
  });
});

chrome.runtime.onStartup.addListener(() => {
  ensureReminderAlarm();
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name !== "checkReminders") return;
  chrome.storage.local.get(["savedReminders"], (data) => {
    const list = data.savedReminders || [];
    if (!list.length) return;

    const now = new Date();
    const curHHMM =
      String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");

    let changed = false;
    list.forEach((item) => {
      if (item.time && !item.notified && item.time === curHHMM) {
        item.notified = true;
        changed = true;

        try {
          chrome.notifications.create("rem_" + item.id_key + "_" + Date.now(), {
            type: "basic",
            iconUrl: "icons/icon128.png",
            title: "⏰ Zəng xatırlatması!",
            message: `ID: ${item.id} (${item.client || "Müştəri"}) zəng vaxtıdır!`,
            priority: 2
          });
        } catch (e) {}

        chrome.runtime.sendMessage({ type: "REMINDER_FIRED", item }).catch(() => {});
      }
    });

    if (changed) {
      chrome.storage.local.set({ savedReminders: list });
    }
  });
});

// ============================================================
// 2. AKTİV WEB TABINI TAPMA KÖMƏKÇİSİ
// ============================================================
async function getTargetWebTab(senderTab) {
  if (senderTab && senderTab.id && senderTab.url && /^https?:/i.test(senderTab.url)) {
    return senderTab;
  }
  const activeTabs = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
  let found = activeTabs.find((t) => t.url && /^https?:/i.test(t.url));
  if (found) return found;

  const allTabs = await chrome.tabs.query({});
  found =
    allTabs.find((t) => t.active && t.url && /^https?:/i.test(t.url)) ||
    allTabs.find((t) => t.url && t.url.includes("pin-up.talkwus.com")) ||
    allTabs.find((t) => t.url && /^https?:/i.test(t.url));
  return found || null;
}

// ============================================================
// 3. SAYT ÜZƏRİNDƏ MİNİMAL TOAST BİLDİRİŞİ (ALT+C / ALT+V ÜÇÜN)
// ============================================================
function showPageToast(tabId, msg, isError = false) {
  if (!tabId) return;
  chrome.scripting.executeScript({
    target: { tabId },
    args: [msg, isError],
    func: (text, err) => {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.connect(g);
        g.connect(ctx.destination);
        osc.type = err ? "sawtooth" : "sine";
        osc.frequency.setValueAtTime(err ? 280 : 880, ctx.currentTime);
        g.gain.setValueAtTime(0.08, ctx.currentTime);
        osc.start();
        osc.stop(ctx.currentTime + 0.14);
      } catch (e) {}

      const old = document.getElementById("promo-nq-page-toast");
      if (old) old.remove();
      const d = document.createElement("div");
      d.id = "promo-nq-page-toast";
      d.textContent = text;
      Object.assign(d.style, {
        position: "fixed",
        bottom: "28px",
        right: "28px",
        backgroundColor: err ? "#b4443c" : "#16161a",
        color: "#f4f2ec",
        border: "1px solid rgba(205, 182, 126, 0.45)",
        padding: "10px 18px",
        borderRadius: "10px",
        zIndex: "2147483647",
        font: "600 13px system-ui, -apple-system, sans-serif",
        boxShadow: "0 8px 24px rgba(22, 22, 26, 0.22)",
        transition: "opacity 0.3s ease"
      });
      document.body.appendChild(d);
      setTimeout(() => {
        d.style.opacity = "0";
        setTimeout(() => d.remove(), 350);
      }, 2200);
    }
  }).catch(() => {});
}

// ============================================================
// 4. QEYDLƏR: UNIVERSAL COPY VƏ PASTE MÜHƏRRİKİ
// ============================================================
async function performNotesCopy(senderTab, fallbackClipItems = []) {
  const tab = await getTargetWebTab(senderTab);
  let extractedItems = [];

  if (tab) {
    try {
      const results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: async () => {
          const splitItems = (raw) =>
            String(raw || "")
              .split(/[\r\n\t,;]+/)
              .map((s) => s.trim())
              .filter(Boolean);

          if (location.hostname.includes("docs.google.com")) {
            try { document.execCommand("copy"); } catch (e) {}
            await new Promise((r) => setTimeout(r, 120));
            try {
              const clip = await navigator.clipboard.readText();
              if (clip && clip.trim()) return splitItems(clip);
            } catch (e) {}
          }

          const sel = window.getSelection ? window.getSelection().toString().trim() : "";
          if (sel) return splitItems(sel);

          const ae = document.activeElement;
          if (
            ae &&
            (ae.tagName === "INPUT" || ae.tagName === "TEXTAREA") &&
            typeof ae.selectionStart === "number" &&
            ae.selectionStart !== ae.selectionEnd
          ) {
            const sub = ae.value.substring(ae.selectionStart, ae.selectionEnd).trim();
            if (sub) return splitItems(sub);
          }

          const bodyText = document.body ? document.body.innerText : "";
          const licMatch = bodyText.match(
            /(?:License\s*\/\s*ID|Лицензия\s*\/\s*ID|Lisenziya\s*\/\s*ID)[\s\n:]*([A-Za-z]+\s*\/\s*\d+|\d+)/i
          );
          if (licMatch && licMatch[1]) {
            const digits = licMatch[1].replace(/\D/g, "") || licMatch[1].trim();
            if (digits) return [digits];
          }
          const comMatch = bodyText.match(/\b(?:COM|AZ)\s*\/\s*([A-Za-z0-9\-_]+)/i);
          if (comMatch && comMatch[1]) return [comMatch[1].trim()];

          try {
            const clip = await navigator.clipboard.readText();
            if (clip && clip.trim()) return splitItems(clip);
          } catch (e) {}

          return [];
        }
      });

      if (results && results[0] && Array.isArray(results[0].result)) {
        extractedItems = results[0].result;
      }
    } catch (e) {}
  }

  if (extractedItems.length === 0 && Array.isArray(fallbackClipItems) && fallbackClipItems.length > 0) {
    extractedItems = fallbackClipItems;
  }

  const cleanItems = extractedItems.map((s) => String(s).trim()).filter(Boolean);
  if (cleanItems.length === 0) {
    if (tab) showPageToast(tab.id, "⚠️ Seçilmiş mətn və ya ID tapılmadı!", true);
    return { ok: false, added: 0, msg: "⚠️ Seçilmiş mətn və ya ID tapılmadı! (Mətni seçin və ya Ctrl+C edin)" };
  }

  const store = await chrome.storage.local.get(["folders", "activeFolder", "folderNotes"]);
  let folders = store.folders;
  let active = store.activeFolder;
  let fNotes = store.folderNotes || {};

  if (!folders || folders.length === 0) {
    folders = [{ id: "f_1", name: "Əsas" }, { id: "f_2", name: "Arxiv" }];
    active = "f_1";
    fNotes = { f_1: [], f_2: [] };
  }
  if (!active || !folders.some((f) => f.id === active)) {
    active = folders[0].id;
  }

  const notes = fNotes[active] || [];
  let added = 0;
  cleanItems.forEach((item) => {
    const cleanId = item.replace(/^ID:\s*/i, "").trim();
    if (!cleanId) return;
    const noteText = `ID: ${cleanId}`;
    const alreadyExists = notes.some((n) => {
      const pure = n.replace(/^\[.*?\]\s*/, "").replace(/^ID:\s*/i, "").split("|")[0].trim();
      return pure === cleanId;
    });
    if (!alreadyExists) {
      notes.push(noteText);
      added++;
    }
  });

  fNotes[active] = notes;
  await chrome.storage.local.set({ folders, activeFolder: active, folderNotes: fNotes });

  if (added > 0) {
    const msg = `✅ ${added} yeni ID əlavə edildi!`;
    if (tab) showPageToast(tab.id, msg, false);
    return { ok: true, added, msg };
  } else {
    const msg = "⚠️ Bu ID artıq siyahıda var!";
    if (tab) showPageToast(tab.id, msg, true);
    return { ok: false, added: 0, msg };
  }
}

async function performNotesPaste(senderTab) {
  const store = await chrome.storage.local.get(["activeFolder", "folderNotes", "totalProcessed"]);
  const active = store.activeFolder || "f_1";
  const fNotes = store.folderNotes || {};
  const notes = fNotes[active] || [];

  const tab = await getTargetWebTab(senderTab);
  if (notes.length === 0) {
    if (tab) showPageToast(tab.id, "⚠️ Bu papka boşdur!", true);
    return { ok: false, msg: "⚠️ Bu papka boşdur!" };
  }
  if (!tab) {
    return { ok: false, msg: "❌ Aktiv səhifə tapılmadı!" };
  }

  const lastNote = notes[notes.length - 1];
  let idToPaste = lastNote.replace(/^\[.*?\]\s*/, "");
  idToPaste = idToPaste.includes("ID:") ? idToPaste.split("|")[0].replace("ID:", "").trim() : idToPaste.trim();

  try {
    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      args: [idToPaste],
      func: (val) => {
        const inputEl =
          document.querySelector('input[data-testid="input_search_request"]') ||
          document.querySelector('input#state[placeholder="Search data" i]') ||
          document.querySelector('input#state');
        if (!inputEl) return false;

        inputEl.focus();
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set;
        if (setter) setter.call(inputEl, val);
        else inputEl.value = val;

        inputEl.dispatchEvent(new Event("input", { bubbles: true }));
        inputEl.dispatchEvent(new Event("change", { bubbles: true }));

        const pressEnter = () => {
          const enterOpts = { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true, cancelable: true };
          inputEl.dispatchEvent(new KeyboardEvent("keydown", enterOpts));
          inputEl.dispatchEvent(new KeyboardEvent("keypress", enterOpts));
          inputEl.dispatchEvent(new KeyboardEvent("keyup", enterOpts));
          if (inputEl.form) inputEl.form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
        };
        pressEnter();
        setTimeout(pressEnter, 80);

        return true;
      }
    });

    const ok = Array.isArray(results) && results.some((r) => r && r.result === true);
    if (!ok) {
      showPageToast(tab.id, "❌ Uyğun axtarış xanası tapılmadı!", true);
      return { ok: false, msg: "❌ Uyğun axtarış xanası tapılmadı!" };
    }

    notes.pop();
    fNotes[active] = notes;
    await chrome.storage.local.set({
      folderNotes: fNotes,
      totalProcessed: (store.totalProcessed || 0) + 1
    });

    showPageToast(tab.id, `✅ Yapışdırıldı: ${idToPaste}`, false);
    return { ok: true, msg: `✅ Yapışdırıldı: ${idToPaste}` };
  } catch (err) {
    return { ok: false, msg: "❌ Xəta: " + err.message };
  }
}

chrome.commands.onCommand.addListener((command) => {
  if (command === "auto-copy") {
    performNotesCopy(null, []);
  } else if (command === "auto-paste") {
    performNotesPaste(null);
  }
});

// ============================================================
// 5. MESAJ DİNLƏYİCİSİ (CSV, KEY SERVER, QEYDLƏR COPY/PASTE/STATUS)
// ============================================================
chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {
  if (!req || !req.action) return;

  if (req.action === "fetchCsv") {
    fetch(req.url, { cache: "no-store" })
      .then((r) => {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.text();
      })
      .then((data) => sendResponse({ success: true, data }))
      .catch((err) => sendResponse({ success: false, error: err.message }));
    return true;
  }

  if (req.action === "verifyKey") {
    fetch(req.url, { cache: "no-store", redirect: "follow" })
      .then((r) => r.json())
      .then((data) => sendResponse(data))
      .catch((err) => sendResponse({ ok: false, msg: "Server xətası: " + err.message }));
    return true;
  }

  if (req.action === "nqCopy") {
    performNotesCopy(sender ? sender.tab : null, req.clipItems || []).then(sendResponse);
    return true;
  }

  if (req.action === "nqPaste") {
    performNotesPaste(sender ? sender.tab : null).then(sendResponse);
    return true;
  }

  if (req.action === "nqCheckSingleStatus") {
    (async () => {
      const tab = await getTargetWebTab(sender ? sender.tab : null);
      if (!tab) return sendResponse({ ok: false, status: "Tapılmadı" });
      try {
        const results = await chrome.scripting.executeScript({
          target: { tabId: tab.id },
          args: [req.id],
          func: async (idVal) => {
            const searchInput =
              document.querySelector('input[data-testid="input_search_request"]') ||
              document.querySelector('input#state[placeholder="Search data" i]') ||
              document.querySelector('input#state');
            if (!searchInput) return "Tapılmadı";

            searchInput.focus();
            const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set;
            if (setter) setter.call(searchInput, idVal);
            else searchInput.value = idVal;

            searchInput.dispatchEvent(new Event("input", { bubbles: true }));
            searchInput.dispatchEvent(new Event("change", { bubbles: true }));

            const enterOpts = { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true, cancelable: true };
            searchInput.dispatchEvent(new KeyboardEvent("keydown", enterOpts));
            searchInput.dispatchEvent(new KeyboardEvent("keypress", enterOpts));
            searchInput.dispatchEvent(new KeyboardEvent("keyup", enterOpts));
            if (searchInput.form) searchInput.form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));

            await new Promise((r) => setTimeout(r, 2000));

            let statusVal = "Tapılmadı";
            const headers = Array.from(document.querySelectorAll("th, td, div, span"));
            const statusHeader = headers.find((el) => {
              const tx = el.textContent.trim().toLowerCase();
              return tx === "status" || tx === "статус";
            });

            if (statusHeader) {
              const table = statusHeader.closest("table");
              let foundFromTable = false;
              if (table) {
                const row = statusHeader.closest("tr");
                if (row) {
                  const colIndex = Array.from(row.children).indexOf(statusHeader.closest("th, td") || statusHeader);
                  if (colIndex > -1) {
                    const dataRows = table.querySelectorAll("tbody tr, tr:not(:first-child)");
                    for (const tr of dataRows) {
                      if (
                        tr.children.length > colIndex &&
                        tr.textContent.trim() !== "" &&
                        tr.children[colIndex].tagName.toLowerCase() !== "th"
                      ) {
                        const cellText = tr.children[colIndex].textContent.replace(/\s+/g, " ").trim();
                        statusVal = cellText === "" ? "regular" : cellText;
                        foundFromTable = true;
                        break;
                      }
                    }
                  }
                }
              }
              if (!foundFromTable) {
                const rect = statusHeader.getBoundingClientRect();
                const elBelow = document.elementFromPoint(rect.left + rect.width / 2, rect.bottom + 35);
                if (elBelow) {
                  const foundText = elBelow.textContent.trim().split("\n")[0].trim();
                  if (foundText === "") statusVal = "regular";
                  else if (foundText.toLowerCase() !== "status" && foundText.toLowerCase() !== "статус") {
                    statusVal = foundText.replace(/\s+/g, " ").trim();
                  }
                } else {
                  statusVal = "regular";
                }
              }
            }
            return statusVal;
          }
        });
        const st = results && results[0] && results[0].result ? results[0].result : "Tapılmadı";
        sendResponse({ ok: true, status: st });
      } catch (e) {
        sendResponse({ ok: false, status: "Tapılmadı" });
      }
    })();
    return true;
  }
});