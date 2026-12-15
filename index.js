const WHATSNEW_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRx7yBW_h16ccJ3ItLVRAQqyJPOPJdVFtMJODKDqWlcka3MPd_vvKsQNmjSeqiDA64nxUXP8nWbDLnv/pub?gid=1979995188&single=true&output=csv";
const FEEDBACK_SERVER_URL = "https://script.google.com/a/macros/talkwus.com/s/AKfycbynkcH9bv51waM7SmM-35bZPbpo_lzFD0tzcxRLaAF6_StS2ZsQ_3ucqOG9wG0orXy9/exec";
const KEY_SERVER_URL = "https://script.google.com/a/macros/talkwus.com/s/AKfycbxiWbmtxfABWQMPmvxzPNvz6taCMxgOk8bGHb3B5eoZ15fJAO7EwNnxkOIqh173PTwm/exec";
const noAnswer2ksLink = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRx7yBW_h16ccJ3ItLVRAQqyJPOPJdVFtMJODKDqWlcka3MPd_vvKsQNmjSeqiDA64nxUXP8nWbDLnv/pub?gid=1499584795&single=true&output=csv";
const SCHEDULE_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRx7yBW_h16ccJ3ItLVRAQqyJPOPJdVFtMJODKDqWlcka3MPd_vvKsQNmjSeqiDA64nxUXP8nWbDLnv/pub?gid=1647272262&single=true&output=csv";

const dict = {
  az: {
    welcome: "Xoş gəldiniz! 👋", enter_name: "Şablonlarda istifadə olunması üçün zəhmət olmasa adınızı qeyd edin:", save: "Yadda Saxla", settings_title: "Tənzimləmələr", language: "Dil / Language:", theme: "Mövzu / Theme:", manager_name: "Menecer Adınız:", change_section: "Dəyişmək istədiyiniz Kateqoriya:", bonus_percent: "Bonus Faizi (%):", wager: "Wager (x):", max_amount: "Maks Məbləğ:", fs_active: "FS Aktiv", min_turnover: "Min Çevirmə (AZN):", cashout: "Cashout (x):", duration: "Müddət:", close: "Bağla", license: "License / ID:", client: "Müştəri:", side_panel: "◨ Yan Panel", back: "⬅ Geri", reset: "🔄 Başla", step1_title: "Mərhələ 1: Seçim edin", step_obj_title: "Etirazı Seçin", skip_obj: "✖ Etirazsız davam et", create_tmpl: "+ Öz şablonunu yarat", type_obj: "Etirazınızı yazın:", save_continue: "Yadda saxla və Davam et ➔", clear_tmpl: "Yaratdığım şablonları sil", step2_title: "Bölmə seçin", casino: "Kazino", sport: "İdman", nolik_title: "Nolik: Müddət seçin", "7days": "7-14 gün", "14days": "14+ gün", select_game: "Oyun Seçin", wait: "⏳ Gözləyin...", success: "Uğurlu Nəticə", not_found: "❌ Uyğun rəqəm tapılmadı.", copy_comment: "📋 Kopyala", alert_name: "Ad və Soyadı daxil edin!", confirm_clear: "Əminsiniz? (Yenidən basın)", def_obj1: "Pulum yoxdur", def_obj2: "Vaxtım olmur", def_obj3: "İstəmirəm. Maraqlı deyil", def_obj4: "Uduş olmur", def_obj5: "Hər şey qaydasındadır", def_obj6: "Depozitlə bağlı çətinlik olur", def_obj7: "Çıxarışla bağlı çətinlik olur", def_obj8: "Oynamağı tərgitmişəm", def_obj9: "Başqa saytda oynayıram", def_obj10: "Sayta girişdə problem olur", def_obj11: "Wager (çevirmə) şərti ağırdır", def_obj12: "Bonus lazım deyil, öz pulumla oynayıram", def_obj13: "Gecikmə olur / Sayt donur", def_obj14: "Hesabım bloklanıb / Verifikasiya problemi", def_obj15: "Spam/SIP", def_obj16: "Maaşımı gözləyirəm", def_obj17: "Son vaxtlar çox uduzmuşam", def_obj18: "Oyunlar vermir / RTP zəifdir", def_obj19: "Freebet / FS daha maraqlıdır", def_obj20: "Müştəri xidmətlərindən narazıyam", no_obj: "Səbəb qeyd edilməyib", last_dep: "Son Depozit:", last_bet: "Son Mərc:", days: "gün", hours: "saat", ago: "əvvəl", not_found_val: "Tapılmadı", nolik_fs: "🎁 Nolikdir, FS / 120% təqdim edə bilərsən!", nolik_110: "🔥 Nolikdir, 110% / 175% təqdim edə bilərsən!"
  },
  ru: {
    welcome: "Добро пожаловать! 👋", enter_name: "Пожалуйста, введите свое имя для шаблонов:", save: "Сохранить", settings_title: "Настройки", language: "Язык / Language:", theme: "Тема / Theme:", manager_name: "Имя менеджера:", change_section: "Раздел для изменения:", bonus_percent: "Процент бонуса (%):", wager: "Вейджер (x):", max_amount: "Макс Сумма:", fs_active: "FS Активен", min_turnover: "Мин оборот (AZN):", cashout: "Кэшаут (x):", duration: "Срок:", close: "Закрыть", license: "Лицензия / ID:", client: "Клиент:", side_panel: "◨ Боковая панель", back: "⬅ Назад", reset: "🔄 Сброс", step1_title: "Шаг 1: Сделайте выбор", step_obj_title: "Выберите возражение", skip_obj: "✖ Продолжить без возражения", create_tmpl: "+ Создать свой шаблон", type_obj: "Напишите возражение:", save_continue: "Сохранить и Продолжить ➔", clear_tmpl: "Удалить мои шаблоны", step2_title: "Выберите раздел", casino: "Казино", sport: "Спорт", nolik_title: "Нолик: Выберите срок", "7days": "7-14 дней", "14days": "14+ дней", select_game: "Выберите игру", wait: "⏳ Ожидайте...", success: "Успешный результат", not_found: "❌ Подходящая цифра не найдена.", copy_comment: "📋 Копировать", alert_name: "Введите Имя и Фамилию!", confirm_clear: "Уверены? (Нажмите еще раз)", def_obj1: "Нет денег", def_obj2: "Нет времени", def_obj3: "Не интересно", def_obj4: "Нет выигрыша", def_obj5: "Всё в порядке", def_obj6: "Трудности с депозитом", def_obj7: "Трудности с выводом", def_obj8: "Бросил играть", def_obj9: "Играю на другом сайте", def_obj10: "Проблемы со входом", def_obj11: "Сложный вейджер", def_obj12: "Бонус не нужен", def_obj13: "Сайт тормозит", def_obj14: "Проблема с верификацией", def_obj15: "Spam/SIP", def_obj16: "Жду зарплату", def_obj17: "Много проиграл", def_obj18: "Слабая отдача", def_obj19: "Интересен фрибет / FS", def_obj20: "Недоволен поддержкой", no_obj: "Причина не указана", last_dep: "Посл. депозит:", last_bet: "Посл. ставка:", days: "дней", hours: "часов", ago: "назад", not_found_val: "Не найдено", nolik_fs: "🎁 Нолик, можно предложить FS / 120%!", nolik_110: "🔥 Нолик, можно предложить 110% / 175%!"
  },
  tr: {
    welcome: "Hoş geldiniz! 👋", enter_name: "Şablonlarda kullanılması için lütfen adınızı girin:", save: "Kaydet", settings_title: "Ayarlar", language: "Dil / Language:", theme: "Tema / Theme:", manager_name: "Yönetici Adınız:", change_section: "Değiştirilecek Bölüm:", bonus_percent: "Bonus Yüzdesi (%):", wager: "Çevrim (x):", max_amount: "Maks Tutar:", fs_active: "FS Aktif", min_turnover: "Min Çevrim (AZN):", cashout: "Nakit Çıkışı (x):", duration: "Süre:", close: "Kapat", license: "Lisans / ID:", client: "Müşteri:", side_panel: "◨ Yan Panel", back: "⬅ Geri", reset: "🔄 Sıfırla", step1_title: "Adım 1: Seçim yapın", step_obj_title: "İtirazı Seçin", skip_obj: "✖ İtirazsız devam et", create_tmpl: "+ Kendi şablonunu oluştur", type_obj: "İtirazınızı yazın:", save_continue: "Kaydet ve Devam et ➔", clear_tmpl: "Şablonlarımı sil", step2_title: "Bölüm seçin", casino: "Casino", sport: "Spor", nolik_title: "Nolik: Süre seçin", "7days": "7-14 gün", "14days": "14+ gün", select_game: "Oyun Seç", wait: "⏳ Bekleyin...", success: "Başarılı Sonuç", not_found: "❌ Uygun rakam bulunamadı.", copy_comment: "📋 Kopyala", alert_name: "Lütfen Ad ve Soyad girin!", confirm_clear: "Emin misiniz? (Tekrar basın)", def_obj1: "Param yok", def_obj2: "Vaktim yok", def_obj3: "İlgilenmiyorum", def_obj4: "Kazanç yok", def_obj5: "Her şey yolunda", def_obj6: "Yatırımda sorun var", def_obj7: "Çekimde sorun var", def_obj8: "Oynamayı bıraktım", def_obj9: "Başka sitede oynuyorum", def_obj10: "Giriş sorunu var", def_obj11: "Çevrim şartı ağır", def_obj12: "Bonus istemiyorum", def_obj13: "Site donuyor", def_obj14: "Doğrulama sorunu", def_obj15: "Spam/SIP", def_obj16: "Maaş bekliyorum", def_obj17: "Çok kaybettim", def_obj18: "Oyunlar vermiyor", def_obj19: "Freebet / FS daha iyi", def_obj20: "Destekten memnun değilim", no_obj: "Sebep belirtilmedi", last_dep: "Son Para Yatırma:", last_bet: "Son Bahis:", days: "gün", hours: "saat", ago: "önce", not_found_val: "Bulunamadı", nolik_fs: "🎁 Nolik, FS / 120% sunabilirsiniz!", nolik_110: "🔥 Nolik, 110% / 175% sunabilirsiniz!"
  },
  en: {
    welcome: "Welcome! 👋", enter_name: "Please enter your name for templates:", save: "Save", settings_title: "Settings", language: "Language:", theme: "Theme:", manager_name: "Manager Name:", change_section: "Target Section:", bonus_percent: "Bonus Percent (%):", wager: "Wager (x):", max_amount: "Max Amount:", fs_active: "FS Active", min_turnover: "Min Turnover (AZN):", cashout: "Cashout (x):", duration: "Duration:", close: "Close", license: "License / ID:", client: "Client:", side_panel: "◨ Side Panel", back: "⬅ Back", reset: "🔄 Reset", step1_title: "Step 1: Make a selection", step_obj_title: "Select Objection", skip_obj: "✖ Continue without objection", create_tmpl: "+ Create your template", type_obj: "Type objection:", save_continue: "Save & Continue ➔", clear_tmpl: "Clear my templates", step2_title: "Select section", casino: "Casino", sport: "Sport", nolik_title: "Nolik: Select duration", "7days": "7-14 days", "14days": "14+ days", select_game: "Select Game", wait: "⏳ Please wait...", success: "Success", not_found: "❌ No suitable number found.", copy_comment: "📋 Copy", alert_name: "Enter First and Last Name!", confirm_clear: "Are you sure? (Press again)", def_obj1: "No money", def_obj2: "No time", def_obj3: "Not interested", def_obj4: "No winnings", def_obj5: "Everything is fine", def_obj6: "Deposit issues", def_obj7: "Withdrawal issues", def_obj8: "Quit playing", def_obj9: "Playing elsewhere", def_obj10: "Login issues", def_obj11: "High wager", def_obj12: "No bonus needed", def_obj13: "Site lagging", def_obj14: "Verification issue", def_obj15: "Spam/SIP", def_obj16: "Waiting for salary", def_obj17: "Lost too much", def_obj18: "Low RTP", def_obj19: "Prefer Freebet / FS", def_obj20: "Unhappy with support", no_obj: "No reason provided", last_dep: "Last Deposit:", last_bet: "Last Bet:", days: "days", hours: "hours", ago: "ago", not_found_val: "Not found", nolik_fs: "🎁 Nolik, you can offer FS / 120%!", nolik_110: "🔥 Nolik, you can offer 110% / 175%!"
  }
};

let currentLang = "az";
function t(key) { return dict[currentLang][key] || key; }
function escapeHtml(v) { return String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"); }
function cleanCrmText(v) { return String(v ?? "").replace(/[<>&]/g, "").trim(); }

function parseCsvRow(line) {
  const cols = [];
  let cur = "", inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') { cur += '"'; i++; }
      else inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) { cols.push(cur.trim()); cur = ""; }
    else cur += ch;
  }
  cols.push(cur.trim());
  return cols;
}

function parseCsvMatrix(text) {
  const rows = [];
  let row = [], cur = "", inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"') {
      if (inQuotes && text[i + 1] === '"') { cur += '"'; i++; }
      else inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) {
      row.push(cur.trim()); cur = "";
    } else if ((ch === '\n' || ch === '\r') && !inQuotes) {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(cur.trim()); cur = "";
      rows.push(row); row = [];
    } else {
      cur += ch;
    }
  }
  if (cur.length > 0 || row.length > 0) { row.push(cur.trim()); rows.push(row); }
  return rows;
}

function capitalizeWords(str) {
  if (!str) return "";
  return str.split(/\s+/).map(w => w ? w.charAt(0).toLocaleUpperCase('az-AZ') + w.slice(1).toLocaleLowerCase('az-AZ') : "").join(" ");
}

function extractDigitsOnly(str) {
  if (!str) return "";
  const d = String(str).replace(/\D/g, "");
  return d || String(str).trim();
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[currentLang][key]) {
      if (el.tagName === 'INPUT' && el.placeholder) el.placeholder = dict[currentLang][key];
      else el.innerText = dict[currentLang][key];
    }
  });
  renderEtirazListesi();
}

function applyTheme(theme) {
  const valid = ["light", "dark", "newyear", "polyolive", "day", "night"].includes(theme) ? theme : "light";
  document.body.setAttribute('data-theme', valid);
  const tSel = document.getElementById('theme-select');
  if (tSel) tSel.value = valid;
}

function hideAllSubScreens() {
  ["main-ui", "settings-ui", "plan-ui", "notes-ui", "schedule-ui", "whatsnew-ui", "feedback-ui"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = "none";
  });
}

function closeLeftTabbar() {
  const tb = document.getElementById("left-tabbar");
  if (tb) tb.classList.remove("pinned");
}

function getOrCreateDeviceId() {
  return new Promise((resolve) => {
    chrome.storage.local.get(["extDeviceId"], (res) => {
      if (res && res.extDeviceId) resolve(res.extDeviceId);
      else {
        const arr = new Uint8Array(12);
        crypto.getRandomValues(arr);
        const newId = "DEV-" + Array.from(arr).map(b => b.toString(16).padStart(2, "0")).join("").toUpperCase();
        chrome.storage.local.set({ extDeviceId: newId }, () => resolve(newId));
      }
    });
  });
}

function verifyKeyWithServer(key, deviceId, userName) {
  return new Promise((resolve) => {
    const url = `${KEY_SERVER_URL}?key=${encodeURIComponent(key)}&device=${encodeURIComponent(deviceId)}&name=${encodeURIComponent(userName)}`;
    if (chrome && chrome.runtime && chrome.runtime.sendMessage) {
      chrome.runtime.sendMessage({ action: 'verifyKey', url }, (res) => {
        if (chrome.runtime.lastError) resolve({ ok: false, msg: "Bağlantı xətası: " + chrome.runtime.lastError.message });
        else resolve(res || { ok: false, msg: "Serverdən cavab gəlmədi." });
      });
    } else {
      fetch(url, { cache: "no-store" }).then(r => r.json()).then(resolve).catch(err => resolve({ ok: false, msg: err.message }));
    }
  });
}

const regexAvg = "(?:Averege deposit sum|Average deposit sum|Средняя сумма депозита|Depozitin orta məbləği)[^0-9]*?(\\d+[\\d,\\.]*)";
const regexMax = "(?:Max\\.? deposit for 90 days|Макс\\.? деп за 90 дней|Son 90 gündə ən yüksək depozit məbləği)[^0-9]*?(\\d+[\\d,\\.]*)";
const regexID = "(?:License \\/ ID|Лицензия \\/ ID|Lisenziya \\/ ID)[\\s\\n:]*([A-Za-z]+\\s*\\/\\s*\\d+|\\d+)";
const regexStatus = "(?<![A-Za-zА-Яа-яЁёƏəÖöĞğŞşÇçİıÜü])(?:Status|Статус)(?![A-Za-zА-Яа-яЁёƏəÖöĞğŞşÇçİıÜü])[\\s\\n:]*([«»\"'A-Za-z0-9_\\s-+–—]+?)(?=\\s*(?:✖|×|\\n|\\r|\\/|License|Name|Ad|$))";
const regexClientName = "(?:Name\\s*\\/\\s*Last Name\\s*\\/\\s*Date of Birth|Имя\\s*\\/\\s*Фамилия\\s*\\/\\s*(?:Дата рождения|ДР)|Ad\\s*\\/\\s*Soyad\\s*\\/\\s*(?:Doğum tarixi|Doğum Günü))[\\s\\n:]*([A-Za-zА-Яа-яƏəÖöĞğŞşÇçİıÜü\\s-]+?)(?=\\s*(?:\\/|\\d{2}[.-]\\d{2}[.-]\\d{4}|\\n|\\r|$))";
const regexNextStatusName = "(?:(?:Next VIP status|Следующий VIP статус)[\\s\\n:]*([A-Za-z0-9_ \\+\\-]+?)(?=\\s*(?:\\n|\\r|$))|([^\\n\\r\\t]+?)\\s*(?:Next VIP status|Следующий VIP статус))";
const regexMaintAmt = "([^\\n\\r\\t]+?)\\s*(?:Сумма депозитов для сохранения статуса|Deposit amount to maintain status|Statusu qorumaq üçün depozit)";
const regexNextAmt = "([^\\n\\r\\t]+?)\\s*(?:Сумма депозитов для следующего статуса|Deposit amount for next status|Növbəti status üçün depozit)";
const regexLossDays = "([^\\n\\r\\t]+?)\\s*(?:Количество дней до потери статуса|Days until status loss|Statusun itirilməsinə qalan gün)";

let secim = { ks: "", actionType: "Aktivləşdirmə", etiraz: [], bolme: "", muddet: "", nolikCat: "" };
let nolik7Data = { game1: { name: "", promos: [] }, game2: { name: "", promos: [] }, qeyd: "24 saat müddət, istənilən məbləğ depozitə, minimum çevirmə 0.30 azn" };
let stepHistory = ["step1"];
let pageLicenseID = "", pageStatusText = "", pageNextStatusName = "", managerName = "", isActivated = false;
let pageVipStats = { maintenance: "", nextAmount: "", daysLeft: "", nextStatus: "" };
let pageLastDepositDays = null, pageLastDepositStr = "";
let customEtirazlar = [], customTitles = [], currentSelectedTitle = "";
let remindersList = [], levelSettings = { senior: [], middle: [] };
let dailyPerfLog = {};

const defaultPlanConfig = {
  baseSalary: "",
  up: { plan: "", done: "", tiers: [{ targetPct: 80, salaryPct: 45 }, { targetPct: 90, salaryPct: 55 }, { targetPct: 100, salaryPct: 65 }, { targetPct: 120, salaryPct: 75 }, { targetPct: 130, salaryPct: 80 }] },
  reactivation: { plan: "", done: "", tiers: [{ targetPct: 80, salaryPct: 10 }, { targetPct: 90, salaryPct: 20 }, { targetPct: 100, salaryPct: 35 }, { targetPct: 120, salaryPct: 40 }] },
  qc: { value: "", tiers: [{ threshold: 90, targetPct: 90, salaryPct: 5 }, { threshold: 92, targetPct: 92, salaryPct: 10 }, { threshold: 95, targetPct: 95, salaryPct: 20 }] }
};
let planConfig = JSON.parse(JSON.stringify(defaultPlanConfig));
let planEditOpen = false;

const defaultTplSms = "Şəxsi bonusunuz aktivləşdirildi: [Məbləğ] depozitə [Faiz]% Bonus. [Link]";
const defaultTplWa = "[Ad Soyad], menecer tərəfindən sizin üçün şəxsi bonus aktivləşdirildi: [Məbləğ] depozitə [Faiz]% Bonus. [Link]";
const defaultTplEmail = "Salam, [Ad Soyad]!\nSizi PIN-UP meneceri [Menecer] narahat edir.\nÜmid edirik ki, hər şey yaxşıdır! 😊\nSizin üçün şəxsi bonus təklifi aktivləşdirilib:\nBonus şərtləri: [Məbləğ] depozitə [Faiz]%, Wager x[Wager], Cashout x[Cashout]. Bonus aktivləşdirildiyi andan etibarən [Müddət] ərzində qüvvədədir.\nHəmçinin aşağıdakı link vasitəsilə saytımıza keçid edə bilərsiniz:\n👉 [Link]\nHər hansı sualınız yaranarsa, sizə kömək etməkdən məmnun olarıq.\nSizə uğurlar və əla gün arzulayırıq! 🍀\nHörmətlə,\nPIN-UP";
const defaultTplComment = "[Bölmə] [Təklif] SATIŞI [Etiraz] [KS] [Əməliyyat]";

let globalTemplates = { sms: defaultTplSms, wa: defaultTplWa, email: defaultTplEmail, comment: defaultTplComment };
let globalLinks = { sms: "[$autologin_casino]", wa: "[$autologin_casino]", email: "http://bert.p784up529.com/", alt: "http://bert.p784up529.com/" };
const csvCache = {};

const resultBox = document.getElementById("result-box"), backBtn = document.getElementById("back-btn"), resetBtn = document.getElementById("reset-btn");
const licenseDisplay = document.getElementById("license-display"), statusDisplay = document.getElementById("status-display");
const btnCopyHeaderId = document.getElementById("btn-copy-header-id");
const breadcrumb = document.getElementById("breadcrumb"), clientNameInput = document.getElementById("client-name-input");
const btnStopAlarm = document.getElementById("btn-stop-alarm"), vipAlert = document.getElementById("vip-alert"), stepsContainer = document.getElementById("steps-container");
const btn2ksNoAnswer = document.getElementById("btn-2ks-no-answer");

const btnTabbarToggle = document.getElementById("btn-tabbar-toggle");
if (btnTabbarToggle) {
  btnTabbarToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const tb = document.getElementById("left-tabbar");
    if (tb) tb.classList.toggle("pinned");
  });
}
document.addEventListener("click", (e) => {
  const tb = document.getElementById("left-tabbar");
  if (tb && !tb.contains(e.target)) tb.classList.remove("pinned");
});

if (btnStopAlarm) btnStopAlarm.addEventListener("click", () => { document.getElementById("alarm-banner").style.display = "none"; });

function showReminderAlarm(item) {
  if (!item) return;
  const banner = document.getElementById("alarm-banner"), bannerText = document.getElementById("alarm-banner-text");
  if (banner && bannerText) { bannerText.textContent = `ID: ${item.id} (${item.client || "Müştəri"}) zəng etməlisiniz!`; banner.style.display = "flex"; }
  playAlarmSound();
}

document.addEventListener("keydown", (e) => {
  if (e.altKey && e.code === "KeyC") { e.preventDefault(); nqDoCopy(); }
  if (e.altKey && e.code === "KeyV") { e.preventDefault(); nqDoPaste(); }
});

try {
  chrome.runtime.onMessage.addListener((msg) => {
    if (!msg) return;
    if (msg.type === "REMINDER_FIRED") showReminderAlarm(msg.item);
  });
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local") return;
    if (changes.appTheme && changes.appTheme.newValue) applyTheme(changes.appTheme.newValue);
    if (changes.savedReminders) { remindersList = changes.savedReminders.newValue || []; renderRemindersList(); }
    if (changes.folderNotes || changes.activeFolder) nqLoadNotes();
    if (changes.folders || changes.activeFolder) nqRenderFolders();
    if (changes.savedDailyPerfLog) { dailyPerfLog = changes.savedDailyPerfLog.newValue || {}; renderDailyPerf(); }
    if (changes.activatedKey && changes.activatedKey.newValue) {
      chrome.storage.local.get(["managerName", "activatedKey", "activatedDeviceId", "extDeviceId"], (d) => {
        if (d.managerName && d.activatedKey && d.activatedDeviceId === d.extDeviceId) {
          managerName = d.managerName; isActivated = true;
          const ss = document.getElementById("setup-screen"), mu = document.getElementById("main-ui");
          if (ss) ss.style.display = "none";
          if (mu) mu.style.display = "block";
        }
      });
    }
    if (changes.activatedKey && !changes.activatedKey.newValue) {
      isActivated = false;
      hideAllSubScreens();
      const ss = document.getElementById("setup-screen");
      const errEl = document.getElementById("setup-error-msg");
      if (ss) ss.style.display = "block";
      if (errEl) errEl.textContent = "❌ Bu şifrə bloklanıb!";
    }
  });
} catch (e) {}

function updateHeaderIdUI(idStr) {
  if (licenseDisplay) licenseDisplay.textContent = idStr || "Axtarılır...";
  if (btnCopyHeaderId) {
    const hasValidId = idStr && idStr !== "Axtarılır..." && idStr !== "Tapılmadı";
    btnCopyHeaderId.style.display = hasValidId ? "inline-block" : "none";
  }
}

if (btnCopyHeaderId) {
  btnCopyHeaderId.addEventListener("click", (e) => {
    e.stopPropagation();
    if (pageLicenseID && pageLicenseID !== "Axtarılır..." && pageLicenseID !== "Tapılmadı") {
      copyAndSearchIdInCRM(pageLicenseID, btnCopyHeaderId);
    }
  });
}

function updateVipStatsUI(stats) {
  pageVipStats = stats || { maintenance: "", nextAmount: "", daysLeft: "", nextStatus: "" };
  const cleanNext = (pageVipStats.nextStatus && pageVipStats.nextStatus !== "-") ? pageVipStats.nextStatus.trim() : "";
  pageNextStatusName = cleanNext;

  const hasValidId = pageLicenseID && pageLicenseID !== "Axtarılır..." && pageLicenseID !== "Tapılmadı";
  const currentStep = stepHistory[stepHistory.length - 1];

  const grid = document.getElementById("vip-stats-grid");
  if (grid) {
    const hasAnyStat = hasValidId && (pageVipStats.maintenance || pageVipStats.nextAmount || pageVipStats.daysLeft || pageVipStats.nextStatus);
    if (hasAnyStat) {
      const mVal = pageVipStats.maintenance || "-";
      const nAmt = pageVipStats.nextAmount || "-";
      const dLeft = (pageVipStats.daysLeft || "-").replace(/дней|дня|день|days|day/gi, "gün");
      const nStat = pageVipStats.nextStatus || "-";
      grid.innerHTML = `
        <div class="vip-stat-card">
          <div class="vip-stat-label">Statusu qorumaq üçün depozit</div>
          <div class="vip-stat-val">${escapeHtml(mVal)}</div>
        </div>
        <div class="vip-stat-card">
          <div class="vip-stat-label">Növbəti status üçün depozit</div>
          <div class="vip-stat-val">${escapeHtml(nAmt)}</div>
        </div>
        <div class="vip-stat-card">
          <div class="vip-stat-label">Statusun itirilməsinə qalan gün</div>
          <div class="vip-stat-val">${escapeHtml(dLeft)}</div>
        </div>
        <div class="vip-stat-card">
          <div class="vip-stat-label">Növbəti VIP status</div>
          <div class="vip-stat-val accent">${escapeHtml(nStat)}</div>
        </div>
      `;
      grid.style.display = "grid";
    } else {
      grid.style.display = "none";
    }
  }

  const banner = document.getElementById("next-status-banner");
  if (banner) {
    if (hasValidId && pageNextStatusName && currentStep !== "step1") {
      banner.innerHTML = `🏅 Növbəti hədəf status: <strong style="color:var(--hist-accent);">${escapeHtml(pageNextStatusName)}</strong>`;
      banner.style.display = "block";
    } else {
      banner.style.display = "none";
    }
  }
}

const defaultAyarlar = {
  "1ks_kazino": { faiz: "110", wager: "50", cashout: "10", muddet: "24 saat", min: "1", maks: "600", fs: false, fsMin: "" },
  "1ks_idman": { min: "1", cashout: "5", muddet: "72 saat" },
  "2ks_kazino_90gun": { faiz: "150", wager: "45", cashout: "5", muddet: "24 saat", min: "1", maks: "3000", fs: false, fsMin: "" },
  "2ks_kazino_ortalama": { faiz: "100", wager: "45", cashout: "5", muddet: "24 saat", min: "1", maks: "3000", fs: false, fsMin: "" },
  "2ks_idman": { min: "1", cashout: "5", muddet: "72 saat" },
  "3ks_kazino_90gun": { faiz: "200", wager: "50", cashout: "10", muddet: "24 saat", min: "1", maks: "4500", fs: false, fsMin: "" },
  "3ks_kazino_ortalama": { faiz: "150", wager: "45", cashout: "5", muddet: "24 saat", min: "1", maks: "3000", fs: false, fsMin: "" },
  "3ks_idman": { min: "1", cashout: "5", muddet: "72 saat" },
  "nolik_7gun": { faiz: "", wager: "50", cashout: "10", muddet: "24 saat", min: "1", maks: "600", fs: false, fsMin: "" }
};
let userAyarlar = JSON.parse(JSON.stringify(defaultAyarlar));

const idmanLink = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRx7yBW_h16ccJ3ItLVRAQqyJPOPJdVFtMJODKDqWlcka3MPd_vvKsQNmjSeqiDA64nxUXP8nWbDLnv/pub?gid=1757329967&single=true&output=csv";
const nolik7Link = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRx7yBW_h16ccJ3ItLVRAQqyJPOPJdVFtMJODKDqWlcka3MPd_vvKsQNmjSeqiDA64nxUXP8nWbDLnv/pub?gid=1557119413&single=true&output=csv";
const nolik14Link = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRx7yBW_h16ccJ3ItLVRAQqyJPOPJdVFtMJODKDqWlcka3MPd_vvKsQNmjSeqiDA64nxUXP8nWbDLnv/pub?gid=1424638921&single=true&output=csv";
const nolikSeniorLink = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRx7yBW_h16ccJ3ItLVRAQqyJPOPJdVFtMJODKDqWlcka3MPd_vvKsQNmjSeqiDA64nxUXP8nWbDLnv/pub?gid=1806992568&single=true&output=csv";

const promoBaza = {
  "1ks_kazino": { link: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRx7yBW_h16ccJ3ItLVRAQqyJPOPJdVFtMJODKDqWlcka3MPd_vvKsQNmjSeqiDA64nxUXP8nWbDLnv/pub?gid=0&single=true&output=csv", type: "sade_random", sutun: 1, minSetir: 1, maxSetir: 5 },
  "1ks_idman": { link: idmanLink, type: "idman_fb", regexAxtaris: regexAvg, promoSutunlarMax: 3, fbSutun: 4 },
  "2ks_idman": { link: idmanLink, type: "idman_fb", regexAxtaris: regexAvg, promoSutunlarMax: 3, fbSutun: 4 },
  "2ks_kazino_90gun": { link: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRx7yBW_h16ccJ3ItLVRAQqyJPOPJdVFtMJODKDqWlcka3MPd_vvKsQNmjSeqiDA64nxUXP8nWbDLnv/pub?gid=1554599611&single=true&output=csv", type: "standart_hesablama", regexAxtaris: regexMax, maxSutun: 8 },
  "2ks_kazino_ortalama": { link: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRx7yBW_h16ccJ3ItLVRAQqyJPOPJdVFtMJODKDqWlcka3MPd_vvKsQNmjSeqiDA64nxUXP8nWbDLnv/pub?gid=716386335&single=true&output=csv", type: "standart_hesablama", regexAxtaris: regexAvg, maxSutun: 8 },
  "3ks_idman": { link: idmanLink, type: "idman_fb", regexAxtaris: regexAvg, promoSutunlarMax: 3, fbSutun: 4 },
  "3ks_kazino_90gun": { link: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRx7yBW_h16ccJ3ItLVRAQqyJPOPJdVFtMJODKDqWlcka3MPd_vvKsQNmjSeqiDA64nxUXP8nWbDLnv/pub?gid=1941634751&single=true&output=csv", type: "standart_hesablama", regexAxtaris: regexMax, maxSutun: 13 },
  "3ks_kazino_ortalama": { link: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRx7yBW_h16ccJ3ItLVRAQqyJPOPJdVFtMJODKDqWlcka3MPd_vvKsQNmjSeqiDA64nxUXP8nWbDLnv/pub?gid=1395484496&single=true&output=csv", type: "standart_hesablama", regexAxtaris: regexAvg, maxSutun: 8 },
  "nolik_14gun": { link: nolik14Link, type: "sade_random", sutun: 1, minSetir: 1, maxSetir: 5 }
};

let settingsUnlocked = false;

try {
  chrome.storage.local.get(null, (data) => {
    if (chrome.runtime.lastError) return;

    const oldHistKeys = Object.keys(data).filter(k => k.startsWith("hist_") || k === "dbCheckedToday" || k === "savedAutoPilotConfig");
    if (oldHistKeys.length > 0) chrome.storage.local.remove(oldHistKeys);

    if (data.appLang) { currentLang = data.appLang; const ls = document.getElementById("lang-select"); if (ls) ls.value = currentLang; }
    if (data.appTheme) applyTheme(data.appTheme); else applyTheme((window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light');

    if (data.savedGlobalLinks) {
      globalLinks = {
        sms: data.savedGlobalLinks.sms || "[$autologin_casino]",
        wa: data.savedGlobalLinks.wa || "[$autologin_casino]",
        email: data.savedGlobalLinks.email || "http://bert.p784up529.com/",
        alt: data.savedGlobalLinks.alt || "http://bert.p784up529.com/"
      };
    }
    if (data.savedGlobalTemplates) {
      globalTemplates = {
        sms: data.savedGlobalTemplates.sms || defaultTplSms,
        wa: data.savedGlobalTemplates.wa || defaultTplWa,
        email: data.savedGlobalTemplates.email || defaultTplEmail,
        comment: data.savedGlobalTemplates.comment || defaultTplComment
      };
    }
    if (data.savedAyarlar) {
      userAyarlar = data.savedAyarlar;
      if (!data.fix100applied) {
        if (userAyarlar["2ks_kazino_ortalama"]) userAyarlar["2ks_kazino_ortalama"].faiz = "100";
        try { chrome.storage.local.set({ savedAyarlar: userAyarlar, fix100applied: true }); } catch (e) {}
      }
    }

    if (data.savedReminders) remindersList = data.savedReminders;
    if (data.savedLevelSettings) levelSettings = data.savedLevelSettings;
    if (data.savedPlanConfig) planConfig = mergePlanConfig(data.savedPlanConfig);
    if (data.savedDailyPerfLog) dailyPerfLog = data.savedDailyPerfLog;
    customEtirazlar = data.savedCustomEtirazlar || [];
    customTitles = data.savedCustomTitles || [];
    currentSelectedTitle = data.savedSelectedTitle || "";

    applyTranslations();

    getOrCreateDeviceId().then((deviceId) => {
      if (data.managerName && data.activatedKey && data.activatedDeviceId === deviceId) {
        managerName = data.managerName;
        isActivated = true;
        document.getElementById("setup-screen").style.display = "none";
        document.getElementById("main-ui").style.display = "block";

        verifyKeyWithServer(data.activatedKey, deviceId, managerName).then((res) => {
          if (res && res.ok === false && (res.msg || "").toLowerCase().includes("blok")) {
            isActivated = false;
            chrome.storage.local.remove(["activatedKey", "activatedDeviceId"], () => {
              hideAllSubScreens();
              document.getElementById("setup-screen").style.display = "block";
              const errEl = document.getElementById("setup-error-msg");
              if (errEl) errEl.textContent = "❌ " + res.msg;
            });
          }
        });
      } else {
        isActivated = false;
        document.getElementById("setup-screen").style.display = "block";
        document.getElementById("main-ui").style.display = "none";
        if (data.managerName) {
          const mInp = document.getElementById("manager-name-input");
          if (mInp) mInp.value = data.managerName;
        }
      }

      if (data.savedLicense && isActivated) {
        pageLicenseID = data.savedLicense;
        updateHeaderIdUI(pageLicenseID);
        if (data.savedVipStats) updateVipStatsUI(data.savedVipStats);
        else if (data.savedNextStatusName) updateVipStatsUI({ maintenance: "", nextAmount: "", daysLeft: "", nextStatus: data.savedNextStatusName });
        if (data.savedClientName && clientNameInput) clientNameInput.value = capitalizeWords(data.savedClientName);

        if (data.savedSecim) {
          secim = data.savedSecim;
          if (!Array.isArray(secim.etiraz)) secim.etiraz = secim.etiraz ? [secim.etiraz] : [];
          if (!secim.actionType) secim.actionType = "Aktivləşdirmə";
          if (!secim.nolikCat) secim.nolikCat = "";
        }
        stepHistory = data.savedHistory || ["step1"];
        if (data.savedResultHTML && resultBox) resultBox.innerHTML = data.savedResultHTML;
        if (data.savedNolik7) nolik7Data = data.savedNolik7;
        syncEtirazActiveStates();
        renderUI();
      }
      renderTitleChips();
      renderRemindersList();
      renderLevelChips();
      renderDailyPerf();
      nqInit();
      checkWhatsNewBadge();
    });
  });
} catch (err) {}

const smBtn = document.getElementById("save-manager-btn");
if (smBtn) smBtn.addEventListener("click", async () => {
  const nameVal = document.getElementById("manager-name-input").value.trim();
  const keyInput = document.getElementById("activation-key-input");
  const keyVal = keyInput ? keyInput.value.trim() : "";
  const errEl = document.getElementById("setup-error-msg");

  if (!nameVal) { if (errEl) errEl.textContent = "⚠️ Zəhmət olmasa adınızı daxil edin!"; return; }
  if (!keyVal) { if (errEl) errEl.textContent = "⚠️ Zəhmət olmasa birdəfəlik şifrəni daxil edin!"; return; }

  smBtn.disabled = true;
  const origBtnText = smBtn.innerText;
  smBtn.innerText = "⏳ Şifrə yoxlanılır...";
  if (errEl) errEl.textContent = "";

  const deviceId = await getOrCreateDeviceId();
  const res = await verifyKeyWithServer(keyVal, deviceId, nameVal);

  smBtn.disabled = false;
  smBtn.innerText = origBtnText;

  if (res && res.ok === true) {
    managerName = nameVal;
    isActivated = true;
    try { chrome.storage.local.set({ managerName: nameVal, activatedKey: keyVal, activatedDeviceId: deviceId }); } catch (err) {}
    document.getElementById("setup-screen").style.display = "none";
    document.getElementById("main-ui").style.display = "block";
    if (stepHistory.length === 1) renderUI();
  } else {
    if (errEl) errEl.textContent = "❌ " + ((res && res.msg) ? res.msg : "Şifrə təsdiqlənmədi!");
  }
});

const btnClearCacheMain = document.getElementById("btn-clear-cache-main");
if (btnClearCacheMain) {
  btnClearCacheMain.addEventListener("click", () => {
    closeLeftTabbar();
    for (const k in csvCache) delete csvCache[k];
    const lblSpan = btnClearCacheMain.querySelector("span:last-child");
    const orig = lblSpan ? lblSpan.innerText : btnClearCacheMain.innerText;
    if (lblSpan) lblSpan.innerText = "Yeniləndi ✅";
    btnClearCacheMain.style.color = "var(--success-green)";
    btnClearCacheMain.style.borderColor = "var(--success-green)";
    setTimeout(() => { if (lblSpan) lblSpan.innerText = orig; btnClearCacheMain.style.color = ""; btnClearCacheMain.style.borderColor = ""; }, 1500);
    arxaPlandaYavasYukle();
    checkWhatsNewBadge();
  });
}

function determineLevel(statusText) {
  if (!statusText) return "Middle";
  const statuses = statusText.toLowerCase().replace(/«|»|"|'/g, "").split(",").map(x => x.trim()).filter(Boolean);
  const baseMiddle = ["regular az", "regular plus az", "regular", "regular plus", "az-3+dep", "az-2dep", "az-1dep"];
  const isMiddle = statuses.every(s => baseMiddle.includes(s) || (levelSettings.middle || []).some(m => m.toLowerCase().replace(/«|»|"|'/g, "").trim() === s));
  if (isMiddle && statuses.length > 0) return "Middle";
  return "Senior";
}

if (licenseDisplay) {
  licenseDisplay.addEventListener("click", () => {
    if (!pageLicenseID || pageLicenseID === "Axtarılır..." || pageLicenseID === "Tapılmadı") return;
    if (!remindersList.find(r => r.id === pageLicenseID)) {
      remindersList.push({ id_key: Date.now(), id: pageLicenseID, status: pageStatusText, client: clientNameInput ? clientNameInput.value.trim() : "", time: "", notified: false });
      try { chrome.storage.local.set({ savedReminders: remindersList }); } catch (e) {}
      renderRemindersList();
    }
  });
}

function renderRemindersList() {
  const section = document.getElementById("reminders-section"), container = document.getElementById("reminders-list");
  if (!section || !container) return;
  if (remindersList.length === 0) { section.style.display = "none"; return; }
  section.style.display = "block"; container.innerHTML = "";
  remindersList.forEach((item) => {
    const div = document.createElement("div"); div.className = "reminder-item";
    div.innerHTML = `<div><b class="rem-copy-id" style="cursor:pointer; color:var(--text-color);" title="ID rəqəmlərini CRM-də axtarmaq üçün klikləyin">${escapeHtml(item.id)}</b> ${item.status ? `<span style="color:var(--hist-accent);">(${escapeHtml(item.status)})</span>` : ""} <br><span style="font-size:11px; opacity:0.8;">${escapeHtml(item.client || "Müştəri")}</span></div>
      <div style="display:flex; align-items:center; gap:5px;"><input type="time" value="${item.time || ""}"><button class="small-icon-btn del-rem-btn" style="background:var(--btn-danger); padding:2px 6px;">✖</button></div>`;
    const remIdEl = div.querySelector('.rem-copy-id');
    if (remIdEl) remIdEl.onclick = () => copyAndSearchIdInCRM(item.id, remIdEl);
    div.querySelector('input[type="time"]').onchange = (e) => { item.time = e.target.value; item.notified = false; try { chrome.storage.local.set({ savedReminders: remindersList }); } catch (err) {} };
    div.querySelector('.del-rem-btn').onclick = () => { remindersList = remindersList.filter(r => r.id_key !== item.id_key); try { chrome.storage.local.set({ savedReminders: remindersList }); } catch (err) {} renderRemindersList(); };
    container.appendChild(div);
  });
}

function playAlarmSound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)(), osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = 'sine'; osc.frequency.setValueAtTime(880, ctx.currentTime); gain.gain.setValueAtTime(0.3, ctx.currentTime);
    osc.connect(gain); gain.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + 0.6);
  } catch (e) {}
}

function renderLevelChips() {
  const seniorBox = document.getElementById("senior-levels-container"), middleBox = document.getElementById("middle-levels-container");
  if (seniorBox) {
    seniorBox.innerHTML = "";
    (levelSettings.senior || []).forEach(val => {
      const chip = document.createElement("div"); chip.className = "title-chip"; chip.innerHTML = `<span>${escapeHtml(val)}</span><span class="title-del-btn">✖</span>`;
      chip.querySelector('.title-del-btn').onclick = () => { levelSettings.senior = levelSettings.senior.filter(x => x !== val); try { chrome.storage.local.set({ savedLevelSettings: levelSettings }); } catch (e) {} renderLevelChips(); };
      seniorBox.appendChild(chip);
    });
  }
  if (middleBox) {
    middleBox.innerHTML = "";
    (levelSettings.middle || []).forEach(val => {
      const chip = document.createElement("div"); chip.className = "title-chip"; chip.innerHTML = `<span>${escapeHtml(val)}</span><span class="title-del-btn">✖</span>`;
      chip.querySelector('.title-del-btn').onclick = () => { levelSettings.middle = levelSettings.middle.filter(x => x !== val); try { chrome.storage.local.set({ savedLevelSettings: levelSettings }); } catch (e) {} renderLevelChips(); };
      middleBox.appendChild(chip);
    });
  }
}

const btnAddSenior = document.getElementById("btn-add-senior");
if (btnAddSenior) btnAddSenior.addEventListener("click", () => {
  const inp = document.getElementById("new-senior-input"), val = inp ? inp.value.trim() : "";
  if (val && !levelSettings.senior.includes(val)) { levelSettings.senior.push(val); try { chrome.storage.local.set({ savedLevelSettings: levelSettings }); } catch (e) {} if (inp) inp.value = ""; renderLevelChips(); }
});

const btnAddMiddle = document.getElementById("btn-add-middle");
if (btnAddMiddle) btnAddMiddle.addEventListener("click", () => {
  const inp = document.getElementById("new-middle-input"), val = inp ? inp.value.trim() : "";
  if (val && !levelSettings.middle.includes(val)) { levelSettings.middle.push(val); try { chrome.storage.local.set({ savedLevelSettings: levelSettings }); } catch (e) {} if (inp) inp.value = ""; renderLevelChips(); }
});

function renderTitleChips() {
  const container = document.getElementById("title-chips-container"); if (!container) return; container.innerHTML = "";
  const hasName = clientNameInput && clientNameInput.value.trim().length > 0;
  const availableTitles = hasName ? ["bəy", "xanım", "Hörmətli istifadəçi", ...customTitles] : ["Hörmətli istifadəçi", ...customTitles];
  if (!currentSelectedTitle || (!availableTitles.includes(currentSelectedTitle) && currentSelectedTitle !== "Hörmətli istifadəçi")) currentSelectedTitle = hasName ? "bəy" : "Hörmətli istifadəçi";

  availableTitles.forEach((tText) => {
    const chip = document.createElement("div"); chip.className = "title-chip" + (currentSelectedTitle === tText ? " active" : ""); chip.innerHTML = `<span>${escapeHtml(tText)}</span>`;
    chip.onclick = () => { currentSelectedTitle = tText; try { chrome.storage.local.set({ savedSelectedTitle: currentSelectedTitle }); } catch (e) {} renderTitleChips(); };
    if (customTitles.includes(tText)) {
      const delBtn = document.createElement("span"); delBtn.className = "title-del-btn"; delBtn.innerHTML = "✖";
      delBtn.onclick = (e) => { e.stopPropagation(); customTitles = customTitles.filter(x => x !== tText); try { chrome.storage.local.set({ savedCustomTitles: customTitles }); } catch (e) {} if (currentSelectedTitle === tText) currentSelectedTitle = availableTitles[0] || ""; renderTitleChips(); };
      chip.appendChild(delBtn);
    }
    container.appendChild(chip);
  });
}

const btnAddTitle = document.getElementById("btn-add-title");
if (btnAddTitle) btnAddTitle.addEventListener("click", () => { const box = document.getElementById("add-title-box"); if (box) box.style.display = box.style.display === "none" ? "block" : "none"; });

const btnSaveNewTitle = document.getElementById("btn-save-new-title");
if (btnSaveNewTitle) btnSaveNewTitle.addEventListener("click", () => {
  const input = document.getElementById("new-title-input"), val = input ? input.value.trim() : "";
  if (val && !customTitles.includes(val) && val !== "bəy" && val !== "xanım" && val !== "Hörmətli istifadəçi") {
    customTitles.push(val); currentSelectedTitle = val; try { chrome.storage.local.set({ savedCustomTitles: customTitles, savedSelectedTitle: currentSelectedTitle }); } catch (e) {}
    if (input) input.value = ""; document.getElementById("add-title-box").style.display = "none"; renderTitleChips();
  }
});

let activeTextarea = document.getElementById("set-tpl-sms");
["set-tpl-sms", "set-tpl-wa", "set-tpl-email", "set-tpl-comment"].forEach(id => { const el = document.getElementById(id); if (el) el.addEventListener("focus", () => { activeTextarea = el; }); });

document.querySelectorAll(".tag-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const tag = btn.getAttribute("data-tag");
    if (activeTextarea) {
      const start = activeTextarea.selectionStart, end = activeTextarea.selectionEnd, val = activeTextarea.value;
      activeTextarea.value = val.substring(0, start) + tag + val.substring(end);
      activeTextarea.focus(); activeTextarea.selectionStart = activeTextarea.selectionEnd = start + tag.length;
    }
  });
});

const lsBtn = document.getElementById("lang-select");
if (lsBtn) lsBtn.addEventListener("change", (e) => { currentLang = e.target.value; try { chrome.storage.local.set({ appLang: currentLang }); } catch (err) {} applyTranslations(); });
const tsBtn = document.getElementById("theme-select");
if (tsBtn) tsBtn.addEventListener("change", (e) => { const th = e.target.value; applyTheme(th); try { chrome.storage.local.set({ appTheme: th }); } catch (err) {} });

function syncEtirazActiveStates() {
  const selectedArr = Array.isArray(secim.etiraz) ? secim.etiraz : [];
  document.querySelectorAll(".etiraz-wrapper").forEach(wrap => {
    const btn = wrap.querySelector(".etiraz-btn"), sq = wrap.querySelector(".etiraz-tick-square");
    const val = btn ? btn.getAttribute("data-val") : "";
    const isSelected = selectedArr.includes(val);
    wrap.classList.toggle("active", isSelected);
    if (sq) sq.textContent = isSelected ? "✓" : "";
  });
}

function renderEtirazListesi() {
  const list = document.getElementById("etiraz-list"); if (!list) return; list.innerHTML = "";
  const baseEtirazlar = [t('def_obj1'), t('def_obj2'), t('def_obj3'), t('def_obj4'), t('def_obj5'), t('def_obj6'), t('def_obj7'), t('def_obj8'), t('def_obj9'), t('def_obj10'), t('def_obj11'), t('def_obj12'), t('def_obj13'), t('def_obj14'), t('def_obj15'), t('def_obj16'), t('def_obj17'), t('def_obj18'), t('def_obj19'), t('def_obj20')];
  const fullList = [...baseEtirazlar, ...customEtirazlar.filter(e => !baseEtirazlar.includes(e))];
  const selectedArr = Array.isArray(secim.etiraz) ? secim.etiraz : [];

  fullList.forEach((text, index) => {
    const isCustom = index >= baseEtirazlar.length, isSelected = selectedArr.includes(text);
    const wrap = document.createElement("div");
    wrap.className = "etiraz-wrapper" + (isCustom ? " custom-obj" : "") + (isSelected ? " active" : "");

    const tickBox = document.createElement("div");
    tickBox.className = "etiraz-tick-box"; tickBox.setAttribute("data-val", text); tickBox.title = "Çoxlu seçim üçün işarələyin";
    tickBox.innerHTML = `<span class="etiraz-tick-square">${isSelected ? "✓" : ""}</span>`;
    wrap.appendChild(tickBox);

    const btn = document.createElement("button");
    btn.className = "opt-btn etiraz-btn"; btn.setAttribute("data-val", text);
    btn.innerText = text.length > 20 ? text.substring(0, 18) + "..." : text; btn.title = text;
    wrap.appendChild(btn);

    if (isCustom) {
      const delBtn = document.createElement("button");
      delBtn.className = "del-etiraz-btn"; delBtn.innerHTML = "✖"; delBtn.title = "Sil";
      delBtn.onclick = (e) => {
        e.stopPropagation();
        if (delBtn.getAttribute("data-confirm") !== "true") {
          delBtn.innerHTML = "❓"; delBtn.style.background = "#b4443c"; delBtn.setAttribute("data-confirm", "true");
          setTimeout(() => { if (document.body.contains(delBtn)) { delBtn.innerHTML = "✖"; delBtn.style.background = ""; delBtn.removeAttribute("data-confirm"); } }, 2000);
        } else {
          customEtirazlar = customEtirazlar.filter(item => item !== text);
          secim.etiraz = (secim.etiraz || []).filter(item => item !== text);
          try { chrome.storage.local.set({ savedCustomEtirazlar: customEtirazlar }); } catch (err) {}
          renderEtirazListesi();
        }
      };
      wrap.appendChild(delBtn);
    }
    list.appendChild(wrap);
  });
}

const tg = document.getElementById("set-target-group"), sfFaiz = document.getElementById("set-faiz"), sfWager = document.getElementById("set-wager");
const sfMin = document.getElementById("set-min"), sfMaks = document.getElementById("set-maks"), sfCashout = document.getElementById("set-cashout");
const sfMuddet = document.getElementById("set-muddet"), kazinoFields = document.getElementById("kazino-settings-fields");
const sfFs = document.getElementById("set-fs"), sfFsMinGroup = document.getElementById("set-fs-min-group"), sfFsMin = document.getElementById("set-fs-min");

if (sfFs) sfFs.addEventListener("change", () => { sfFsMinGroup.style.display = sfFs.checked ? "block" : "none"; });

function setupGlobalLinksUI() {
  if (document.getElementById("global-links-container")) return;
  const oldLink = document.getElementById("set-app-link");
  if (oldLink) {
    const container = document.createElement("div");
    container.id = "global-links-container";
    container.style.textAlign = "left";
    container.innerHTML = `
      <b style="display:block; font-size:13px; margin:8px 0 6px; color:var(--ticket-ink);">🔗 Şablon Linkləri (Bütün qruplar üçün):</b>
      <div style="display:flex; flex-direction:column; gap:6px; margin-bottom:10px;">
        <label style="font-size:11.5px; color:var(--info-text);">SMS Linki:</label><input type="text" id="gl-sms" value="${globalLinks.sms}" style="width:100%; text-align:left; padding:7px 9px;">
        <label style="font-size:11.5px; color:var(--info-text);">WhatsApp Linki:</label><input type="text" id="gl-wa" value="${globalLinks.wa}" style="width:100%; text-align:left; padding:7px 9px;">
        <label style="font-size:11.5px; color:var(--info-text);">Email Linki:</label><input type="text" id="gl-email" value="${globalLinks.email}" style="width:100%; text-align:left; padding:7px 9px;">
        <label style="font-size:11.5px; color:var(--hist-accent); font-weight:600;">Alternativ Link (Checkbox işarələndikdə):</label><input type="text" id="gl-alt" value="${globalLinks.alt || 'http://bert.p784up529.com/'}" style="width:100%; text-align:left; padding:7px 9px;">
      </div>`;
    const oldGrp = oldLink.closest(".set-group");
    if (oldGrp) {
      oldGrp.parentNode.insertBefore(container, oldGrp);
      oldGrp.style.display = "none";
    } else {
      oldLink.parentNode.insertBefore(container, oldLink);
      oldLink.style.display = "none";
    }
    const p1 = document.getElementById("btn-link-preset1"); if (p1) p1.style.display = "none";
    const p2 = document.getElementById("btn-link-preset2"); if (p2) p2.style.display = "none";
  }
}

function loadSettingsToFields() {
  if (!tg) return;
  const val = tg.value, s = userAyarlar[val] || defaultAyarlar[val] || {};
  if (val.includes("idman")) { kazinoFields.style.display = "none"; sfCashout.value = s.cashout || ""; sfMuddet.value = s.muddet || ""; }
  else { kazinoFields.style.display = "block"; sfFaiz.value = s.faiz || ""; sfWager.value = s.wager || ""; sfMin.value = s.min || "1"; sfMaks.value = s.maks || ""; sfCashout.value = s.cashout || ""; sfMuddet.value = s.muddet || ""; sfFs.checked = !!s.fs; sfFsMinGroup.style.display = s.fs ? "block" : "none"; sfFsMin.value = s.fsMin || ""; }

  if (document.getElementById("gl-sms")) {
    document.getElementById("gl-sms").value = globalLinks.sms;
    document.getElementById("gl-wa").value = globalLinks.wa;
    document.getElementById("gl-email").value = globalLinks.email;
    const altInp = document.getElementById("gl-alt");
    if (altInp) altInp.value = globalLinks.alt || "http://bert.p784up529.com/";
  }

  document.getElementById("set-tpl-sms").value = globalTemplates.sms || defaultTplSms;
  document.getElementById("set-tpl-wa").value = globalTemplates.wa || defaultTplWa;
  document.getElementById("set-tpl-email").value = globalTemplates.email || defaultTplEmail;
  const cmtEl = document.getElementById("set-tpl-comment");
  if (cmtEl) cmtEl.value = globalTemplates.comment || defaultTplComment;
}

const SETTINGS_PASS_HASH = "c1635844b0a779bd31a68cd4f3b3a4990d6af450931f56637765a79b85357335";
async function sha256Hex(str) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
}

function setAdvancedSettingsDisabled(disabled) {
  document.querySelectorAll("#settings-ui input, #settings-ui select, #settings-ui textarea, #settings-ui button").forEach(el => {
    if (el.closest("#settings-gate")) return;
    if (disabled && (el.id === "lang-select" || el.id === "theme-select" || el.id === "close-settings-btn")) return;
    el.disabled = disabled;
  });
}

function lockAdvancedSettings() {
  settingsUnlocked = false;
  setAdvancedSettingsDisabled(true);
  const sUI = document.getElementById("settings-ui");
  let gate = document.getElementById("settings-gate");
  if (!gate) {
    gate = document.createElement("div");
    gate.id = "settings-gate";
    gate.innerHTML = `<div class="gate-title">🔒 Dəyişiklik etmək üçün şifrəni daxil edin</div>
      <div class="gate-row"><input type="password" id="gate-pass" placeholder="Şifrə" autocomplete="off"><button type="button" id="gate-unlock-btn">Aç</button></div>
      <div id="gate-msg" role="alert"></div>`;
    sUI.insertBefore(gate, sUI.children[2] || null);
    const passInput = gate.querySelector("#gate-pass"), msg = gate.querySelector("#gate-msg");
    const tryUnlock = async () => {
      let ok = false;
      try { ok = (await sha256Hex(passInput.value)) === SETTINGS_PASS_HASH; } catch (e) { ok = false; }
      if (ok) { settingsUnlocked = true; gate.style.display = "none"; msg.textContent = ""; passInput.value = ""; setAdvancedSettingsDisabled(false); }
      else { msg.textContent = "Şifrə yanlışdır. Yenidən cəhd edin."; passInput.select(); }
    };
    gate.querySelector("#gate-unlock-btn").addEventListener("click", tryUnlock);
    passInput.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); tryUnlock(); } });
  }
  gate.style.display = "block";
  gate.querySelector("#gate-msg").textContent = "";
  gate.querySelector("#gate-pass").value = "";
}

const osBtn = document.getElementById("btn-open-settings");
if (osBtn) osBtn.addEventListener("click", () => {
  closeLeftTabbar();
  hideAllSubScreens();
  document.getElementById("settings-ui").style.display = "block";
  document.getElementById("set-manager-name").value = managerName;
  setupGlobalLinksUI(); loadSettingsToFields(); lockAdvancedSettings();
});

if (tg) tg.addEventListener("change", loadSettingsToFields);

const csBtn = document.getElementById("close-settings-btn");
if (csBtn) csBtn.addEventListener("click", () => { document.getElementById("settings-ui").style.display = "none"; document.getElementById("main-ui").style.display = "block"; });

const ssBtn = document.getElementById("save-settings-btn");
if (ssBtn) ssBtn.addEventListener("click", (e) => {
  managerName = document.getElementById("set-manager-name").value.trim();
  try { chrome.storage.local.set({ managerName }); } catch (err) {}

  if (document.getElementById("gl-sms")) {
    globalLinks.sms = document.getElementById("gl-sms").value.trim();
    globalLinks.wa = document.getElementById("gl-wa").value.trim();
    globalLinks.email = document.getElementById("gl-email").value.trim();
    const altInp = document.getElementById("gl-alt");
    globalLinks.alt = altInp ? (altInp.value.trim() || "http://bert.p784up529.com/") : "http://bert.p784up529.com/";
    try { chrome.storage.local.set({ savedGlobalLinks: globalLinks }); } catch (err) {}
  }

  const val = tg.value; if (!userAyarlar[val]) userAyarlar[val] = {};
  if (!val.includes("idman")) {
    userAyarlar[val].faiz = sfFaiz.value; userAyarlar[val].wager = sfWager.value; userAyarlar[val].min = sfMin.value; userAyarlar[val].maks = sfMaks.value;
    userAyarlar[val].fs = sfFs.checked; userAyarlar[val].fsMin = sfFsMin.value;
  }
  userAyarlar[val].cashout = sfCashout.value; userAyarlar[val].muddet = sfMuddet.value;

  globalTemplates.sms = document.getElementById("set-tpl-sms").value;
  globalTemplates.wa = document.getElementById("set-tpl-wa").value;
  globalTemplates.email = document.getElementById("set-tpl-email").value;
  const cmtEl = document.getElementById("set-tpl-comment");
  if (cmtEl) globalTemplates.comment = cmtEl.value.trim() || defaultTplComment;

  try { chrome.storage.local.set({ savedAyarlar: userAyarlar, savedGlobalTemplates: globalTemplates }); } catch (err) {}
  const origText = e.target.innerText; e.target.innerText = "✅"; setTimeout(() => { e.target.innerText = origText; }, 1500);
});

if (clientNameInput) clientNameInput.addEventListener("input", (e) => { const formatted = capitalizeWords(e.target.value); e.target.value = formatted; try { chrome.storage.local.set({ savedClientName: formatted }); } catch (err) {} renderTitleChips(); });

function kopyalaUğur(element, origText) {
  if (element.innerText.includes("✅")) return;
  element.innerText = "✅"; element.style.color = "var(--success-green)"; if (element.style.borderColor) element.style.borderColor = "var(--success-green)";
  setTimeout(() => { element.innerText = origText; element.style.color = ""; element.style.borderColor = ""; }, 1500);
}

function təhlükəsizKopyala(text, eTarget) {
  const orig = eTarget.innerText;
  window.parent.postMessage({ type: 'COPY_TEXT', text }, '*');
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(() => kopyalaUğur(eTarget, orig)).catch(() => kopyalaUğur(eTarget, orig));
  else kopyalaUğur(eTarget, orig);
}

function copyAndSearchPromoInCRM(promoText, eTarget) {
  const cleanPromo = String(promoText || "").trim();
  if (!cleanPromo || cleanPromo === "Tapılmadı") return;
  if (eTarget) təhlükəsizKopyala(cleanPromo, eTarget);

  if (window.self !== window.top) {
    try { window.parent.postMessage({ type: 'SEND_CRM_PROMO', text: cleanPromo }, '*'); } catch (e) {}
    return;
  }
  if (!chrome || !chrome.tabs || !chrome.scripting) return;

  chrome.tabs.query({ currentWindow: true }, (tabs) => {
    if (chrome.runtime.lastError || !tabs || tabs.length === 0) return;
    const targetTab = tabs.find(tb => tb.active && tb.url && /^https?:/i.test(tb.url)) || tabs.find(tb => tb.url && /^https?:/i.test(tb.url));
    if (!targetTab) return;

    chrome.scripting.executeScript({
      target: { tabId: targetTab.id },
      args: [cleanPromo],
      func: async (code) => {
        const waitFor = (fn, timeout = 2500, interval = 60) => new Promise((resolve) => {
          const start = Date.now();
          const check = () => { const res = fn(); if (res) return resolve(res); if (Date.now() - start >= timeout) return resolve(null); setTimeout(check, interval); };
          check();
        });
        let input = document.querySelector('input[data-testid="promo_code_search"]') || document.querySelector('input#promoCode');
        if (!input) {
          const promoTabBtn = document.querySelector('button[data-testid="promo-codes"]');
          if (promoTabBtn) {
            promoTabBtn.click();
            input = await waitFor(() => document.querySelector('input[data-testid="promo_code_search"]') || document.querySelector('input#promoCode'), 2500, 60);
          }
        }
        if (!input) return false;
        input.focus();
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set;
        if (setter) setter.call(input, code); else input.value = code;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));
        const o = { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true, cancelable: true };
        input.dispatchEvent(new KeyboardEvent("keydown", o));
        input.dispatchEvent(new KeyboardEvent("keypress", o));
        input.dispatchEvent(new KeyboardEvent("keyup", o));
        return true;
      }
    });
  });
}

function copyAndSearchIdInCRM(rawId, eTarget) {
  const digits = extractDigitsOnly(rawId);
  if (!digits) return;

  if (eTarget) təhlükəsizKopyala(digits, eTarget);
  else {
    window.parent.postMessage({ type: 'COPY_TEXT', text: digits }, '*');
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(digits).catch(() => {});
  }

  if (window.self !== window.top) {
    try { window.parent.postMessage({ type: 'SEARCH_CRM_ID', text: digits }, '*'); } catch (e) {}
    return;
  }
  if (!chrome || !chrome.tabs || !chrome.scripting) return;

  chrome.tabs.query({ currentWindow: true }, (tabs) => {
    if (chrome.runtime.lastError || !tabs || tabs.length === 0) return;
    const targetTab = tabs.find(tb => tb.active && tb.url && /^https?:/i.test(tb.url)) || tabs.find(tb => tb.url && /^https?:/i.test(tb.url));
    if (!targetTab) return;

    chrome.scripting.executeScript({
      target: { tabId: targetTab.id, allFrames: true },
      args: [digits],
      func: (idDigits) => {
        const searchInput = document.querySelector('input[data-testid="input_search_request"]') || document.querySelector('input#state[placeholder="Search data"]') || document.querySelector('input#state');
        if (!searchInput) return false;
        searchInput.focus();
        const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set;
        if (nativeSetter) nativeSetter.call(searchInput, idDigits); else searchInput.value = idDigits;
        searchInput.dispatchEvent(new Event("input", { bubbles: true }));
        searchInput.dispatchEvent(new Event("change", { bubbles: true }));
        const enterOpts = { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true, cancelable: true };
        searchInput.dispatchEvent(new KeyboardEvent("keydown", enterOpts));
        searchInput.dispatchEvent(new KeyboardEvent("keypress", enterOpts));
        searchInput.dispatchEvent(new KeyboardEvent("keyup", enterOpts));
        if (searchInput.form) searchInput.form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
        return true;
      }
    });
  });
}

document.querySelectorAll(".action-type-btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    secim.actionType = e.currentTarget.getAttribute("data-val") || "Aktivləşdirmə";
    goToStep("step-etiraz");
  });
});

function sendTemplateToCRM(channel, text, btnEl) {
  const origText = btnEl.innerText;
  const showBtnStatus = (msg, color) => {
    btnEl.innerText = msg; btnEl.style.color = color; btnEl.style.borderColor = color;
    setTimeout(() => { btnEl.innerText = origText; btnEl.style.color = ""; btnEl.style.borderColor = ""; }, 1600);
  };

  try {
    window.parent.postMessage({ type: 'COPY_TEXT', text }, '*');
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).catch(() => {});
  } catch (e) {}

  if (window.self !== window.top) {
    try { window.parent.postMessage({ type: 'SEND_CRM_MESSAGE', channel, text }, '*'); } catch (e) {}
    const onRes = (ev) => {
      if (ev.source !== window.parent || !ev.data || ev.data.type !== 'SEND_CRM_MESSAGE_RESULT') return;
      window.removeEventListener('message', onRes); clearTimeout(tm);
      if (ev.data.ok) showBtnStatus("✅ Yazıldı", "var(--success-green)"); else showBtnStatus("📋 Kopyalandı", "var(--hist-accent)");
    };
    const tm = setTimeout(() => { window.removeEventListener('message', onRes); showBtnStatus("📋 Kopyalandı", "var(--hist-accent)"); }, 3500);
    window.addEventListener('message', onRes);
    return;
  }

  if (!chrome || !chrome.tabs || !chrome.scripting) { showBtnStatus("📋 Kopyalandı", "var(--success-green)"); return; }

  chrome.tabs.query({ currentWindow: true }, (tabs) => {
    if (chrome.runtime.lastError || !tabs || tabs.length === 0) { showBtnStatus("📋 Kopyalandı", "var(--hist-accent)"); return; }
    const targetTab = tabs.find(tb => tb.active && tb.url && /^https?:/i.test(tb.url)) || tabs.find(tb => tb.url && /^https?:/i.test(tb.url));
    if (!targetTab) { showBtnStatus("📋 Kopyalandı", "var(--hist-accent)"); return; }

    chrome.scripting.executeScript({
      target: { tabId: targetTab.id },
      args: [channel, text],
      func: async (ch, msgText) => {
        const waitFor = (fn, timeout = 2500, interval = 60) => new Promise((resolve) => {
          const start = Date.now();
          const check = () => { const res = fn(); if (res) return resolve(res); if (Date.now() - start >= timeout) return resolve(null); setTimeout(check, interval); };
          check();
        });
        const targetName = String(ch || "").toLowerCase();
        const trigger = document.querySelector('button[data-testid="messanger_button"]');
        if (trigger) {
          trigger.click();
          const menuItem = await waitFor(() => {
            for (const btn of document.querySelectorAll('button[role="menuitem"]')) {
              if (btn.textContent.trim().toLowerCase() === targetName) return btn;
            }
            return null;
          }, 1500, 50);
          if (menuItem) menuItem.click();
        }
        if (targetName === "email") {
          const findTiny = () => {
            const direct = document.querySelector('body#tinymce[contenteditable="true"]');
            if (direct) return direct;
            for (const ifr of document.querySelectorAll("iframe")) {
              try { const b = ifr.contentDocument && ifr.contentDocument.querySelector('body#tinymce[contenteditable="true"]'); if (b) return b; } catch (e) {}
            }
            return null;
          };
          const tinyBody = await waitFor(findTiny, 3000, 80);
          if (!tinyBody) return false;
          const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
          tinyBody.focus();
          tinyBody.innerHTML = String(msgText || "").split(/\r?\n/).map(l => l.trim() === "" ? "<p><br></p>" : `<p>${esc(l)}</p>`).join("");
          tinyBody.dispatchEvent(new Event("input", { bubbles: true }));
          tinyBody.dispatchEvent(new Event("change", { bubbles: true }));
          tinyBody.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true, key: " " }));
          tinyBody.dispatchEvent(new Event("blur", { bubbles: true }));
          return true;
        } else {
          const ta = await waitFor(() => document.querySelector('textarea[data-testid="sms_dialog_message_input"]') || document.querySelector('textarea[formcontrolname="message"]'), 2500, 60);
          if (!ta) return false;
          ta.focus();
          const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value")?.set;
          if (setter) setter.call(ta, msgText); else ta.value = msgText;
          ta.dispatchEvent(new Event("input", { bubbles: true }));
          ta.dispatchEvent(new Event("change", { bubbles: true }));
          ta.dispatchEvent(new Event("blur", { bubbles: true }));
          return true;
        }
      }
    }, (results) => {
      const ok = Array.isArray(results) && results.some(r => r && r.result === true);
      if (ok) showBtnStatus("✅ Yazıldı", "var(--success-green)"); else showBtnStatus("📋 Kopyalandı", "var(--hist-accent)");
    });
  });
}

function writeCommentToCRM(commentText, btnEl) {
  const origText = btnEl.innerText;
  const showBtnStatus = (msg, color) => {
    btnEl.innerText = msg; btnEl.style.color = color; btnEl.style.borderColor = color;
    setTimeout(() => { btnEl.innerText = origText; btnEl.style.color = ""; btnEl.style.borderColor = ""; }, 1800);
  };

  if (window.self !== window.top) {
    try { window.parent.postMessage({ type: 'WRITE_CRM_COMMENT', text: commentText }, '*'); } catch (e) {}
    const onRes = (ev) => {
      if (ev.source !== window.parent || !ev.data || ev.data.type !== 'WRITE_CRM_COMMENT_RESULT') return;
      window.removeEventListener('message', onRes); clearTimeout(tm);
      if (ev.data.ok) showBtnStatus("✅ CRM-ə yazıldı!", "var(--success-green)"); else showBtnStatus("❌ Comment xanasını açın", "var(--btn-danger)");
    };
    const tm = setTimeout(() => { window.removeEventListener('message', onRes); showBtnStatus("❌ CRM cavab vermədi", "var(--btn-danger)"); }, 1500);
    window.addEventListener('message', onRes);
    return;
  }

  if (!chrome || !chrome.tabs || !chrome.scripting) { showBtnStatus("✅ Göndərildi", "var(--success-green)"); return; }

  chrome.tabs.query({ currentWindow: true }, (tabs) => {
    if (chrome.runtime.lastError || !tabs || tabs.length === 0) { showBtnStatus("❌ Səhifə tapılmadı", "var(--btn-danger)"); return; }
    const targetTab = tabs.find(tb => tb.active && tb.url && /^https?:/i.test(tb.url)) || tabs.find(tb => tb.url && /^https?:/i.test(tb.url));
    if (!targetTab) { showBtnStatus("❌ CRM səhifəsi tapılmadı", "var(--btn-danger)"); return; }

    chrome.scripting.executeScript({
      target: { tabId: targetTab.id, allFrames: true },
      args: [commentText],
      func: (textToFill) => {
        const textarea = document.querySelector('textarea[data-testid="theme_dialog_comment"]') || document.querySelector('textarea[formcontrolname="comment"]');
        if (!textarea) return false;
        textarea.focus();
        const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value")?.set;
        if (nativeSetter) nativeSetter.call(textarea, textToFill); else textarea.value = textToFill;
        textarea.dispatchEvent(new Event("input", { bubbles: true }));
        textarea.dispatchEvent(new Event("change", { bubbles: true }));
        textarea.dispatchEvent(new Event("blur", { bubbles: true }));
        return true;
      }
    }, (results) => {
      if (chrome.runtime.lastError) { showBtnStatus("❌ Xəta", "var(--btn-danger)"); return; }
      const success = Array.isArray(results) && results.some(r => r && r.result === true);
      if (success) showBtnStatus("✅ CRM-ə yazıldı!", "var(--success-green)"); else showBtnStatus("❌ Comment xanasını açın", "var(--btn-danger)");
    });
  });
}

function writeLeadPortraitToCRM(commentText, btnEl) {
  const origText = btnEl.innerText;
  const showBtnStatus = (msg, color) => {
    btnEl.innerText = msg; btnEl.style.color = color; btnEl.style.borderColor = color;
    setTimeout(() => { btnEl.innerText = origText; btnEl.style.color = ""; btnEl.style.borderColor = ""; }, 1800);
  };

  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = now.getFullYear();
  const mgr = (managerName || "Menecer").trim();
  const formattedLine = `${dd}.${mm}.${yyyy} ${mgr} - ${String(commentText || "").trim()}`;

  if (window.self !== window.top) {
    try { window.parent.postMessage({ type: 'WRITE_LEAD_PORTRAIT', text: formattedLine }, '*'); } catch (e) {}
    const onRes = (ev) => {
      if (ev.source !== window.parent || !ev.data || ev.data.type !== 'WRITE_LEAD_PORTRAIT_RESULT') return;
      window.removeEventListener('message', onRes); clearTimeout(tm);
      if (ev.data.ok) showBtnStatus("✅ Save edildi!", "var(--success-green)"); else showBtnStatus("❌ Portrait tapılmadı", "var(--btn-danger)");
    };
    const tm = setTimeout(() => { window.removeEventListener('message', onRes); showBtnStatus("❌ CRM cavab vermədi", "var(--btn-danger)"); }, 1500);
    window.addEventListener('message', onRes);
    return;
  }

  if (!chrome || !chrome.tabs || !chrome.scripting) { showBtnStatus("✅ Göndərildi", "var(--success-green)"); return; }

  chrome.tabs.query({ currentWindow: true }, (tabs) => {
    if (chrome.runtime.lastError || !tabs || tabs.length === 0) { showBtnStatus("❌ Səhifə tapılmadı", "var(--btn-danger)"); return; }
    const targetTab = tabs.find(tb => tb.active && tb.url && /^https?:/i.test(tb.url)) || tabs.find(tb => tb.url && /^https?:/i.test(tb.url));
    if (!targetTab) { showBtnStatus("❌ CRM səhifəsi tapılmadı", "var(--btn-danger)"); return; }

    chrome.scripting.executeScript({
      target: { tabId: targetTab.id, allFrames: true },
      args: [formattedLine],
      func: (lineText) => {
        const ta =
          document.querySelector('textarea[data-testid="lead_portrait_card_content"]') ||
          document.querySelector('textarea#portrait[formcontrolname="portrait"]') ||
          document.querySelector('textarea#portrait');
        if (!ta) return false;

        const existing = ta.value || "";
        const newVal = existing.length > 0 ? `${lineText}\n${existing}` : `${lineText}\n`;

        ta.focus();
        const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value")?.set;
        if (setter) setter.call(ta, newVal); else ta.value = newVal;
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
    }, (results) => {
      if (chrome.runtime.lastError) { showBtnStatus("❌ Xəta", "var(--btn-danger)"); return; }
      const success = Array.isArray(results) && results.some(r => r && r.result === true);
      if (success) showBtnStatus("✅ Save edildi!", "var(--success-green)"); else showBtnStatus("❌ Portrait tapılmadı", "var(--btn-danger)");
    });
  });
}
