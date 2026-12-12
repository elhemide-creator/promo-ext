(() => {
  if (window.__promoExtLoaded) return;
  window.__promoExtLoaded = true;

  const FAB = 56, PANEL_W = 380, PANEL_MAX_H = 680, GAP = 12, EDGE = 8;
  let extOrigin = "";
  try { extOrigin = new URL(chrome.runtime.getURL("")).origin; } catch (e) { return; }

  const THEME_FAB = {
    light:   { bg: "#101217", border: "#d4a84f", glow: "rgba(212,168,79,.45)" },
    dark:    { bg: "#05080b", border: "#2dd4bf", glow: "rgba(45,212,191,.45)" },
    newyear: { bg: "#08121f", border: "#fbbf24", glow: "rgba(239,68,68,.55)" }
  };

  let lastSelectedText = "";
  document.addEventListener("selectionchange", () => {
    try {
      const s = window.getSelection ? window.getSelection().toString().trim() : "";
      if (s) lastSelectedText = s;
    } catch (e) {}
  });

  const host = document.createElement("div");
  host.id = "promo-ext-host";
  host.style.cssText = "all:initial; position:fixed; inset:0; pointer-events:none; z-index:2147483646;";
  const root = host.attachShadow({ mode: "closed" });
  root.innerHTML = `
    <style>
      :host { --fab-bg:#101217; --fab-border:#d4a84f; --fab-glow:rgba(212,168,79,.45); }
      .fab { position:fixed; width:${FAB}px; height:${FAB}px; padding:0; border-radius:50%; overflow:hidden; cursor:grab;
             border:2px solid var(--fab-border); background:var(--fab-bg); color:#f4f2ec; font:26px/1 system-ui,sans-serif;
             display:flex; align-items:center; justify-content:center; pointer-events:auto; touch-action:none; user-select:none;
             box-shadow:0 6px 20px rgba(0,0,0,.45), 0 0 14px var(--fab-glow); transition:transform .15s ease, box-shadow .25s ease, border-color .25s ease; }
      .fab:hover { box-shadow:0 8px 26px rgba(0,0,0,.55), 0 0 22px var(--fab-glow); }
      .fab:focus-visible { outline:2px solid var(--fab-border); outline-offset:2px; }
      .fab.dragging { cursor:grabbing; transition:none; }
      .fab.open { transform:scale(.92); }
      .fab img { width:100%; height:100%; object-fit:cover; display:block; pointer-events:none; }
      .panel { position:fixed; border:1px solid var(--fab-border); border-radius:14px; background:var(--fab-bg); pointer-events:none; visibility:hidden;
               opacity:0; transform:translateY(10px) scale(.98); box-shadow:0 16px 44px rgba(0,0,0,.55), 0 0 20px var(--fab-glow); overflow:hidden;
               transition:opacity .2s ease, transform .2s ease, border-color .25s ease, box-shadow .25s ease, visibility 0s linear .2s; }
      .panel.show { pointer-events:auto; visibility:visible; opacity:1; transform:none;
                    transition:opacity .2s ease, transform .2s ease, border-color .25s ease, box-shadow .25s ease; }
      @media (prefers-reduced-motion: reduce) { .fab, .panel { transition:none !important; } }
    </style>
    <iframe class="panel" title="Promo Oxuyucu" allow="clipboard-read; clipboard-write"></iframe>
    <button class="fab" type="button" aria-label="Promo Oxuyucu panelini aç/bağla" aria-expanded="false"></button>`;
  const panel = root.querySelector(".panel");
  const fab = root.querySelector(".fab");

  function applyFabTheme(themeName) {
    const t = THEME_FAB[themeName] || THEME_FAB.light;
    host.style.setProperty("--fab-bg", t.bg);
    host.style.setProperty("--fab-border", t.border);
    host.style.setProperty("--fab-glow", t.glow);
  }

  try {
    chrome.storage.local.get("appTheme", (d) => {
      if (!chrome.runtime.lastError && d && d.appTheme) applyFabTheme(d.appTheme);
    });
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area === "local" && changes.appTheme && changes.appTheme.newValue) {
        applyFabTheme(changes.appTheme.newValue);
      }
    });
  } catch (e) {}

  const img = document.createElement("img");
  img.alt = "";
  img.src = chrome.runtime.getURL("cat.gif");
  img.onerror = () => { img.onerror = null; img.src = chrome.runtime.getURL("icons/icon128.png"); };
  fab.appendChild(img);

  panel.src = chrome.runtime.getURL("index.html");
  document.documentElement.appendChild(host);

  let pos = { x: innerWidth - FAB - 20, y: innerHeight - FAB - 20 };
  let isOpen = false;
  const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), Math.max(lo, hi));

  function layout() {
    pos.x = clamp(pos.x, EDGE, innerWidth - FAB - EDGE);
    pos.y = clamp(pos.y, EDGE, innerHeight - FAB - EDGE);
    fab.style.left = pos.x + "px";
    fab.style.top = pos.y + "px";

    const w = Math.min(PANEL_W, innerWidth - 2 * EDGE);
    const h = Math.min(PANEL_MAX_H, innerHeight - 2 * EDGE);
    const cx = pos.x + FAB / 2, cy = pos.y + FAB / 2;
    const top = cy > innerHeight / 2 ? pos.y - GAP - h : pos.y + FAB + GAP;
    const left = cx > innerWidth / 2 ? pos.x + FAB - w : pos.x;
    panel.style.width = w + "px";
    panel.style.height = h + "px";
    panel.style.top = clamp(top, EDGE, innerHeight - h - EDGE) + "px";
    panel.style.left = clamp(left, EDGE, innerWidth - w - EDGE) + "px";
  }

  function savePos() {
    try {
      const rx = (pos.x - EDGE) / Math.max(1, innerWidth - FAB - 2 * EDGE);
      const ry = (pos.y - EDGE) / Math.max(1, innerHeight - FAB - 2 * EDGE);
      chrome.storage.local.set({ promoFabPos: { rx, ry } });
    } catch (e) {}
  }

  function loadPos() {
    try {
      chrome.storage.local.get("promoFabPos", (d) => {
        if (chrome.runtime.lastError || !d || !d.promoFabPos) return;
        const { rx, ry } = d.promoFabPos;
        if (typeof rx === "number" && typeof ry === "number") {
          pos.x = EDGE + rx * (innerWidth - FAB - 2 * EDGE);
          pos.y = EDGE + ry * (innerHeight - FAB - 2 * EDGE);
          layout();
        }
      });
    } catch (e) {}
  }

  function setOpen(v) {
    isOpen = v;
    panel.classList.toggle("show", v);
    fab.classList.toggle("open", v);
    fab.setAttribute("aria-expanded", String(v));
  }

  let drag = null;
  fab.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    fab.setPointerCapture(e.pointerId);
    drag = { sx: e.clientX, sy: e.clientY, px: pos.x, py: pos.y, moved: false };
  });
  fab.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
    if (!drag.moved && Math.hypot(dx, dy) > 4) { drag.moved = true; fab.classList.add("dragging"); }
    if (drag.moved) { pos.x = drag.px + dx; pos.y = drag.py + dy; layout(); }
  });
  const endDrag = (e, cancelled) => {
    if (!drag) return;
    try { fab.releasePointerCapture(e.pointerId); } catch (err) {}
    fab.classList.remove("dragging");
    const moved = drag.moved;
    drag = null;
    if (moved) savePos(); else if (!cancelled) setOpen(!isOpen);
  };
  fab.addEventListener("pointerup", (e) => endDrag(e, false));
  fab.addEventListener("pointercancel", (e) => endDrag(e, true));
  fab.addEventListener("click", (e) => { if (e.detail === 0) setOpen(!isOpen); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen) setOpen(false); });
  addEventListener("resize", layout);

  layout();
  loadPos();

  function setNativeValue(el, value) {
    const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
    if (setter) setter.call(el, value); else el.value = value;
  }

  function readCrmStatus() {
    try {
      const d = document.querySelector('crm-admin-dropdown[formcontrolname="status"]');
      if (!d) return "";
      return Array.from(d.querySelectorAll(".dropdown__value"))
        .map((el) => el.textContent.replace(/✖|×/g, "").trim()).filter(Boolean).join(", ");
    } catch (e) { return ""; }
  }

  function readCrmNextStatus() {
    try {
      const el = document.querySelector('[data-testid="vip_bonuses_card_next_status"] .stat-value');
      if (el) return el.textContent.trim();
    } catch (e) {}
    return "";
  }

  function readCrmVipStats() {
    const rv = (sel) => {
      const el = document.querySelector(sel);
      return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
    };
    return {
      maintenance: rv('[data-testid="vip_bonuses_card_maintenance_amount"] .stat-value'),
      nextAmount: rv('[data-testid="vip_bonuses_card_next_status_amount"] .stat-value'),
      daysLeft: rv('[data-testid="vip_bonuses_card_days_until_status_loss"] .stat-value'),
      nextStatus: rv('[data-testid="vip_bonuses_card_next_status"] .stat-value')
    };
  }

  function readLastDepositDate() {
    try {
      const box = document.querySelector('[data-testid="last_deposit_date"]');
      if (box) {
        const valEl = box.querySelector(".panel-page-block__table__value__text") || box.querySelector(".panel-page-block__table__value");
        const txt = valEl ? valEl.textContent.replace(/\s+/g, " ").trim() : "";
        if (txt && txt !== "-") return txt;
      }
    } catch (e) {}
    return "";
  }

  function searchCrm(idDigits) {
    const input =
      document.querySelector('input[data-testid="input_search_request"]') ||
      document.querySelector('input#state[placeholder="Search data"]') ||
      document.querySelector("input#state");
    if (!input) return false;
    input.focus();
    setNativeValue(input, idDigits);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
    const pressEnter = () => {
      const o = { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true, cancelable: true };
      input.dispatchEvent(new KeyboardEvent("keydown", o));
      input.dispatchEvent(new KeyboardEvent("keypress", o));
      input.dispatchEvent(new KeyboardEvent("keyup", o));
      if (input.form) input.form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    };
    pressEnter();
    setTimeout(pressEnter, 40);
    return true;
  }

  function writeCrmComment(text) {
    const ta =
      document.querySelector('textarea[data-testid="theme_dialog_comment"]') ||
      document.querySelector('textarea[formcontrolname="comment"]');
    if (!ta) return false;
    ta.focus();
    setNativeValue(ta, text);
    ta.dispatchEvent(new Event("input", { bubbles: true }));
    ta.dispatchEvent(new Event("change", { bubbles: true }));
    ta.dispatchEvent(new Event("blur", { bubbles: true }));
    return true;
  }

  function writeLeadPortrait(lineText) {
    const ta =
      document.querySelector('textarea[data-testid="lead_portrait_card_content"]') ||
      document.querySelector('textarea#portrait[formcontrolname="portrait"]') ||
      document.querySelector('textarea#portrait');
    if (!ta) return false;

    const existing = ta.value || "";
    const newVal = existing.length > 0 ? `${lineText}\n${existing}` : `${lineText}\n`;

    ta.focus();
    setNativeValue(ta, newVal);
    ta.setSelectionRange(0, 0);
    ta.dispatchEvent(new Event("input", { bubbles: true }));
    ta.dispatchEvent(new Event("change", { bubbles: true }));

    setTimeout(() => {
      const container = ta.closest("ktd-grid-item, form, .panel-page-block, .mat-mdc-card") || ta.parentElement?.parentElement || document;
      const btns = Array.from(container.querySelectorAll("button"));
      let saveBtn = btns.find((b) => {
        const lbl = b.querySelector(".mdc-button__label");
        return (lbl ? lbl.textContent : b.textContent).trim().toLowerCase() === "save";
      });
      if (!saveBtn) {
        saveBtn = Array.from(document.querySelectorAll("button.mat-mdc-unelevated-button, button[mat-flat-button]")).find((b) => {
          const lbl = b.querySelector(".mdc-button__label");
          return (lbl ? lbl.textContent : b.textContent).trim().toLowerCase() === "save";
        });
      }
      if (saveBtn && !saveBtn.disabled) saveBtn.click();
    }, 120);

    return true;
  }

  function waitFor(fn, timeout = 2500, interval = 60) {
    return new Promise((resolve) => {
      const start = Date.now();
      const check = () => {
        const res = fn();
        if (res) return resolve(res);
        if (Date.now() - start >= timeout) return resolve(null);
        setTimeout(check, interval);
      };
      check();
    });
  }

  async function sendCrmPromo(promoText) {
    let input =
      document.querySelector('input[data-testid="promo_code_search"]') ||
      document.querySelector('input#promoCode');

    if (!input) {
      const promoTabBtn = document.querySelector('button[data-testid="promo-codes"]');
      if (promoTabBtn) {
        promoTabBtn.click();
        input = await waitFor(() =>
          document.querySelector('input[data-testid="promo_code_search"]') ||
          document.querySelector('input#promoCode'),
          2500, 60
        );
      }
    }

    if (!input) return false;
    input.focus();
    setNativeValue(input, promoText);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
    const pressEnter = () => {
      const o = { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true, cancelable: true };
      input.dispatchEvent(new KeyboardEvent("keydown", o));
      input.dispatchEvent(new KeyboardEvent("keypress", o));
      input.dispatchEvent(new KeyboardEvent("keyup", o));
    };
    pressEnter();
    setTimeout(pressEnter, 50);
    return true;
  }

  function findTinyMceBody() {
    const direct = document.querySelector('body#tinymce[contenteditable="true"]');
    if (direct) return direct;
    const iframes = document.querySelectorAll("iframe");
    for (const ifr of iframes) {
      try {
        const body = ifr.contentDocument && ifr.contentDocument.querySelector('body#tinymce[contenteditable="true"]');
        if (body) return body;
      } catch (e) {}
    }
    return null;
  }

  function textToEmailHtml(text) {
    const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return String(text || "")
      .split(/\r?\n/)
      .map((line) => (line.trim() === "" ? "<p><br></p>" : `<p>${esc(line)}</p>`))
      .join("");
  }

  async function sendCrmMessage(channel, text) {
    const targetName = String(channel || "").toLowerCase();

    const trigger = document.querySelector('button[data-testid="messanger_button"]');
    if (trigger) {
      trigger.click();
      const menuItem = await waitFor(() => {
        const items = document.querySelectorAll('button[role="menuitem"]');
        for (const btn of items) {
          if (btn.textContent.trim().toLowerCase() === targetName) return btn;
        }
        return null;
      }, 1500, 50);

      if (menuItem) menuItem.click();
    }

    if (targetName === "email") {
      const tinyBody = await waitFor(() => findTinyMceBody(), 3000, 80);
      if (!tinyBody) return false;
      tinyBody.focus();
      tinyBody.innerHTML = textToEmailHtml(text);
      tinyBody.dispatchEvent(new Event("input", { bubbles: true }));
      tinyBody.dispatchEvent(new Event("change", { bubbles: true }));
      tinyBody.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true, key: " " }));
      tinyBody.dispatchEvent(new Event("blur", { bubbles: true }));
      return true;
    } else {
      const ta = await waitFor(() =>
        document.querySelector('textarea[data-testid="sms_dialog_message_input"]') ||
        document.querySelector('textarea[formcontrolname="message"]'),
        2500, 60
      );
      if (!ta) return false;
      ta.focus();
      setNativeValue(ta, text);
      ta.dispatchEvent(new Event("input", { bubbles: true }));
      ta.dispatchEvent(new Event("change", { bubbles: true }));
      ta.dispatchEvent(new Event("blur", { bubbles: true }));
      return true;
    }
  }

  function copyText(text) {
    const fallback = () => {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.cssText = "position:fixed; opacity:0; top:0; left:0;";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      ta.remove();
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).catch(fallback);
    else fallback();
  }

  function nqCopyFromPage() {
    const curSel = window.getSelection ? window.getSelection().toString().trim() : "";
    const chosen = curSel || lastSelectedText;
    if (chosen) {
      lastSelectedText = "";
      try { if (window.getSelection) window.getSelection().removeAllRanges(); } catch (e) {}
      return chosen.split(/[\r\n\t,;]+/).map((s) => s.trim()).filter(Boolean);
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
    return [];
  }

  const reply = (msg) => { if (panel.contentWindow) panel.contentWindow.postMessage(msg, extOrigin); };

  window.addEventListener("message", (e) => {
    if (e.source !== panel.contentWindow || e.origin !== extOrigin) return;
    const d = e.data;
    if (!d || typeof d.type !== "string") return;
    switch (d.type) {
      case "GET_PAGE_TEXT": {
        const vs = readCrmVipStats();
        reply({
          type: "PAGE_TEXT_RESPONSE",
          text: document.body ? document.body.innerText : "",
          statusText: readCrmStatus(),
          nextStatusText: vs.nextStatus || readCrmNextStatus(),
          vipStats: vs,
          lastDepositDate: readLastDepositDate()
        });
        break;
      }
      case "COPY_TEXT":
        copyText(String(d.text ?? ""));
        break;
      case "SEARCH_CRM_ID":
        searchCrm(String(d.text ?? ""));
        break;
      case "WRITE_CRM_COMMENT":
        reply({ type: "WRITE_CRM_COMMENT_RESULT", ok: writeCrmComment(String(d.text ?? "")) });
        break;
      case "WRITE_LEAD_PORTRAIT":
        reply({ type: "WRITE_LEAD_PORTRAIT_RESULT", ok: writeLeadPortrait(String(d.text ?? "")) });
        break;
      case "SEND_CRM_MESSAGE":
        sendCrmMessage(String(d.channel ?? ""), String(d.text ?? "")).then((ok) => {
          reply({ type: "SEND_CRM_MESSAGE_RESULT", ok });
        });
        break;
      case "SEND_CRM_PROMO":
        sendCrmPromo(String(d.text ?? "")).then((ok) => {
          reply({ type: "SEND_CRM_PROMO_RESULT", ok });
        });
        break;
      case "NQ_COPY":
        reply({ type: "NQ_COPY_RESULT", items: nqCopyFromPage() });
        break;
      case "NQ_PASTE":
        reply({ type: "NQ_PASTE_RESULT", ok: searchCrm(String(d.text ?? "")) });
        break;
    }
  });
})();
