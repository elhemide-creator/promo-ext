const WHATSNEW_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRx7yBW_h16ccJ3ItLVRAQqyJPOPJdVFtMJODKDqWlcka3MPd_vvKsQNmjSeqiDA64nxUXP8nWbDLnv/pub?gid=1979995188&single=true&output=csv";
const RATING_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRx7yBW_h16ccJ3ItLVRAQqyJPOPJdVFtMJODKDqWlcka3MPd_vvKsQNmjSeqiDA64nxUXP8nWbDLnv/pub?gid=654240479&single=true&output=csv";
const FEEDBACK_SERVER_URL = "https://script.google.com/a/macros/talkwus.com/s/AKfycbynkcH9bv51waM7SmM-35bZPbpo_lzFD0tzcxRLaAF6_StS2ZsQ_3ucqOG9wG0orXy9/exec";
const KEY_SERVER_URL = "https://script.google.com/a/macros/talkwus.com/s/AKfycbxiWbmtxfABWQMPmvxzPNvz6taCMxgOk8bGHb3B5eoZ15fJAO7EwNnxkOIqh173PTwm/exec";
const noAnswer2ksLink = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRx7yBW_h16ccJ3ItLVRAQqyJPOPJdVFtMJODKDqWlcka3MPd_vvKsQNmjSeqiDA64nxUXP8nWbDLnv/pub?gid=1499584795&single=true&output=csv";
const SCHEDULE_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRx7yBW_h16ccJ3ItLVRAQqyJPOPJdVFtMJODKDqWlcka3MPd_vvKsQNmjSeqiDA64nxUXP8nWbDLnv/pub?gid=1647272262&single=true&output=csv";

const dict = {
  az: {
    welcome: "Xoş gəldiniz! 👋", enter_name: "Şablonlarda istifadə olunması üçün zəhmət olmasa adınızı qeyd edin:", save: "Yadda Saxla", settings_title: "Tənzimləmələr", language: "Dil / Language:", theme: "Mövzu / Theme:", manager_name: "Menecer Adınız:", change_section: "Dəyişmək istədiyiniz Kateqoriya:", bonus_percent: "Bonus Faizi (%):", wager: "Wager (x):", max_amount: "Maks Məbləğ:", fs_active: "FS Aktiv", min_turnover: "Min Çevirmə (AZN):", cashout: "Cashout (x):", duration: "Müddət:", close: "Bağla", license: "License / ID:", client: "Müştəri:", side_panel: "◨ Yan Panel", back: "⬅ Geri", reset: "🔄 Başla", step1_title: "Mərhələ 1: Seçim edin", step_obj_title: "Etirazı Seçin", skip_obj: "✖ Etirazsız davam et", create_tmpl: "+ Öz şablonunu yarat", type_obj: "Etirazınızı yazın:", save_continue: "Yadda saxla", clear_tmpl: "Yaratdığım şablonları sil", step2_title: "Bölmə seçin", casino: "Kazino", sport: "İdman", nolik_title: "Nolik: Müddət seçin", "7days": "7-14 gün", "14days": "14+ gün", select_game: "Oyun Seçin", wait: "⏳ Gözləyin...", success: "Uğurlu Nəticə", not_found: "❌ Uyğun rəqəm tapılmadı.", copy_comment: "📋 Kopyala", alert_name: "Ad və Soyadı daxil edin!", confirm_clear: "Əminsiniz? (Yenidən basın)", def_obj1: "Pulum yoxdur", def_obj2: "Vaxtım olmur", def_obj3: "İstəmirəm. Maraqlı deyil", def_obj4: "Uduş olmur", def_obj5: "Hər şey qaydasındadır", def_obj6: "Depozitlə bağlı çətinlik olur", def_obj7: "Çıxarışla bağlı çətinlik olur", def_obj8: "Oynamağı tərgitmişəm", def_obj9: "Başqa saytda oynayıram", def_obj10: "Sayta girişdə problem olur", def_obj11: "Wager (çevirmə) şərti ağırdır", def_obj12: "Bonus lazım deyil, öz pulumla oynayıram", def_obj13: "Gecikmə olur / Sayt donur", def_obj14: "Hesabım bloklanıb / Verifikasiya problemi", def_obj15: "Spam/SIP", def_obj16: "Maaşımı gözləyirəm", def_obj17: "Son vaxtlar çox uduzmuşam", def_obj18: "Oyunlar vermir / RTP zəifdir", def_obj19: "Freebet / FS daha maraqlıdır", def_obj20: "Müştəri xidmətlərindən narazıyam", no_obj: "Səbəb qeyd edilməyib", last_dep: "Son Depozit:", last_bet: "Son Mərc:", days: "gün", hours: "saat", ago: "əvvəl", not_found_val: "Tapılmadı", nolik_fs: "🎁 Nolikdir, FS / 120% təqdim edə bilərsən!", nolik_110: "🔥 Nolikdir, 110% / 175% təqdim edə bilərsən!"
  },
  ru: {
    welcome: "Добро пожаловать! 👋", enter_name: "Пожалуйста, введите свое имя для шаблонов:", save: "Сохранить", settings_title: "Настройки", language: "Язык / Language:", theme: "Тема / Theme:", manager_name: "Имя менеджера:", change_section: "Раздел для изменения:", bonus_percent: "Процент бонуса (%):", wager: "Вейджер (x):", max_amount: "Макс Сумма:", fs_active: "FS Активен", min_turnover: "Мин оборот (AZN):", cashout: "Кэшаут (x):", duration: "Срок:", close: "Закрыть", license: "Лицензия / ID:", client: "Клиент:", side_panel: "◨ Боковая панель", back: "⬅ Назад", reset: "🔄 Сброс", step1_title: "Шаг 1: Сделайте выбор", step_obj_title: "Выберите возражение", skip_obj: "✖ Продолжить без возражения", create_tmpl: "+ Создать свой шаблон", type_obj: "Напишите возражение:", save_continue: "Сохранить", clear_tmpl: "Удалить мои шаблоны", step2_title: "Выберите раздел", casino: "Казино", sport: "Спорт", nolik_title: "Нолик: Выберите срок", "7days": "7-14 дней", "14days": "14+ дней", select_game: "Выберите игру", wait: "⏳ Ожидайте...", success: "Успешный результат", not_found: "❌ Подходящая цифра не найдена.", copy_comment: "📋 Копировать", alert_name: "Введите Имя и Фамилию!", confirm_clear: "Уверены? (Нажмите еще раз)", def_obj1: "Нет денег", def_obj2: "Нет времени", def_obj3: "Не интересно", def_obj4: "Нет выигрыша", def_obj5: "Всё в порядке", def_obj6: "Трудности с депозитом", def_obj7: "Трудности с выводом", def_obj8: "Бросил играть", def_obj9: "Играю на другом сайте", def_obj10: "Проблемы со входом", def_obj11: "Сложный вейджер", def_obj12: "Бонус не нужен", def_obj13: "Сайт тормозит", def_obj14: "Проблема с верификацией", def_obj15: "Spam/SIP", def_obj16: "Жду зарплату", def_obj17: "Много проиграл", def_obj18: "Слабая отдача", def_obj19: "Интересен фрибет / FS", def_obj20: "Недоволен поддержкой", no_obj: "Причина не указана", last_dep: "Посл. депозит:", last_bet: "Посл. ставка:", days: "дней", hours: "часов", ago: "назад", not_found_val: "Не найдено", nolik_fs: "🎁 Нолик, можно предложить FS / 120%!", nolik_110: "🔥 Нолик, можно предложить 110% / 175%!"
  },
  tr: {
    welcome: "Hoş geldiniz! 👋", enter_name: "Şablonlarda kullanılması için lütfen adınızı girin:", save: "Kaydet", settings_title: "Ayarlar", language: "Dil / Language:", theme: "Tema / Theme:", manager_name: "Yönetici Adınız:", change_section: "Değiştirilecek Bölüm:", bonus_percent: "Bonus Yüzdesi (%):", wager: "Çevrim (x):", max_amount: "Maks Tutar:", fs_active: "FS Aktif", min_turnover: "Min Çevrim (AZN):", cashout: "Nakit Çıkışı (x):", duration: "Süre:", close: "Kapat", license: "Lisans / ID:", client: "Müşteri:", side_panel: "◨ Yan Panel", back: "⬅ Geri", reset: "🔄 Sıfırla", step1_title: "Adım 1: Seçim yapın", step_obj_title: "İtirazı Seçin", skip_obj: "✖ İtirazsız devam et", create_tmpl: "+ Kendi şablonunu oluştur", type_obj: "İtirazınızı yazın:", save_continue: "Kaydet", clear_tmpl: "Şablonlarımı sil", step2_title: "Bölüm seçin", casino: "Casino", sport: "Spor", nolik_title: "Nolik: Süre seçin", "7days": "7-14 gün", "14days": "14+ gün", select_game: "Oyun Seç", wait: "⏳ Bekleyin...", success: "Başarılı Sonuç", not_found: "❌ Uygun rakam bulunamadı.", copy_comment: "📋 Kopyala", alert_name: "Lütfen Ad ve Soyad girin!", confirm_clear: "Emin misiniz? (Tekrar basın)", def_obj1: "Param yok", def_obj2: "Vaktim yok", def_obj3: "İlgilenmiyorum", def_obj4: "Kazanç yok", def_obj5: "Her şey yolunda", def_obj6: "Yatırımda sorun var", def_obj7: "Çekimde sorun var", def_obj8: "Oynamayı bıraktım", def_obj9: "Başka sitede oynuyorum", def_obj10: "Giriş sorunu var", def_obj11: "Çevrim şartı ağır", def_obj12: "Bonus istemiyorum", def_obj13: "Site donuyor", def_obj14: "Doğrulama sorunu", def_obj15: "Spam/SIP", def_obj16: "Maaş bekliyorum", def_obj17: "Çok kaybettim", def_obj18: "Oyunlar vermiyor", def_obj19: "Freebet / FS daha iyi", def_obj20: "Destekten memnun değilim", no_obj: "Sebep belirtilmedi", last_dep: "Son Para Yatırma:", last_bet: "Son Bahis:", days: "gün", hours: "saat", ago: "önce", not_found_val: "Bulunamadı", nolik_fs: "🎁 Nolik, FS / 120% sunabilirsiniz!", nolik_110: "🔥 Nolik, 110% / 175% sunabilirsiniz!"
  },
  en: {
    welcome: "Welcome! 👋", enter_name: "Please enter your name for templates:", save: "Save", settings_title: "Settings", language: "Language:", theme: "Theme:", manager_name: "Manager Name:", change_section: "Target Section:", bonus_percent: "Bonus Percent (%):", wager: "Wager (x):", max_amount: "Max Amount:", fs_active: "FS Active", min_turnover: "Min Turnover (AZN):", cashout: "Cashout (x):", duration: "Duration:", close: "Close", license: "License / ID:", client: "Client:", side_panel: "◨ Side Panel", back: "⬅ Back", reset: "🔄 Reset", step1_title: "Step 1: Make a selection", step_obj_title: "Select Objection", skip_obj: "✖ Continue without objection", create_tmpl: "+ Create your template", type_obj: "Type objection:", save_continue: "Save", clear_tmpl: "Clear my templates", step2_title: "Select section", casino: "Casino", sport: "Sport", nolik_title: "Nolik: Select duration", "7days": "7-14 days", "14days": "14+ days", select_game: "Select Game", wait: "⏳ Please wait...", success: "Success", not_found: "❌ No suitable number found.", copy_comment: "📋 Copy", alert_name: "Enter First and Last Name!", confirm_clear: "Are you sure? (Press again)", def_obj1: "No money", def_obj2: "No time", def_obj3: "Not interested", def_obj4: "No winnings", def_obj5: "Everything is fine", def_obj6: "Deposit issues", def_obj7: "Withdrawal issues", def_obj8: "Quit playing", def_obj9: "Playing elsewhere", def_obj10: "Login issues", def_obj11: "High wager", def_obj12: "No bonus needed", def_obj13: "Site lagging", def_obj14: "Verification issue", def_obj15: "Spam/SIP", def_obj16: "Waiting for salary", def_obj17: "Lost too much", def_obj18: "Low RTP", def_obj19: "Prefer Freebet / FS", def_obj20: "Unhappy with support", no_obj: "No reason provided", last_dep: "Last Deposit:", last_bet: "Last Bet:", days: "days", hours: "hours", ago: "ago", not_found_val: "Not found", nolik_fs: "🎁 Nolik, you can offer FS / 120%!", nolik_110: "🔥 Nolik, you can offer 110% / 175%!"
  }
};

let currentLang = "az";
function t(key) { return dict[currentLang][key] || key; }
function escapeHtml(v) { return String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"); }
function cleanCrmText(v) { return String(v ?? "").replace(/[<>&]/g, "").trim(); }

function getDefaultEtirazlar() {
  return [
    t('def_obj1'), t('def_obj2'), t('def_obj3'), t('def_obj4'), t('def_obj5'),
    t('def_obj6'), t('def_obj7'), t('def_obj8'), t('def_obj9'), t('def_obj10'),
    t('def_obj11'), t('def_obj12'), t('def_obj13'), t('def_obj14'), t('def_obj15'),
    t('def_obj16'), t('def_obj17'), t('def_obj18'), t('def_obj19'), t('def_obj20')
  ];
}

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

function closeRadialMenu() {
  const tb = document.getElementById("left-tabbar");
  if (tb) tb.classList.remove("pinned");
}

function hideAllSubScreens() {
  ["main-ui", "rating-ui", "info-ui", "settings-ui", "plan-ui", "notes-ui", "schedule-ui", "whatsnew-ui", "feedback-ui"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = "none";
  });
}

function updateHomeOnlyVisibility() {
  const setupVisible = document.getElementById("setup-screen")?.style.display === "block";
  const mainVisible = document.getElementById("main-ui")?.style.display === "block";
  const isStep1 = stepHistory[stepHistory.length - 1] === "step1";
  const isHome = !setupVisible && mainVisible && isStep1;

  const headerWrap = document.getElementById("home-header-wrap");
  const homeTop = document.getElementById("home-only-top");
  const homeBottom = document.getElementById("home-only-bottom");

  if (headerWrap) headerWrap.style.display = isHome ? "block" : "none";
  if (homeTop) homeTop.style.display = isHome ? "block" : "none";
  if (homeBottom) homeBottom.style.display = isHome ? "block" : "none";

  updateScreensaverRatingHud();
}

function showScreen(targetId) {
  closeRadialMenu();
  hideAllSubScreens();
  const el = document.getElementById(targetId);
  if (el) el.style.display = "block";
  updateHomeOnlyVisibility();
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
let etirazList = [];
let etirazUsage = {};
let quickTemplatesUsage = {};
let editingEtirazIndex = -1;
let customTitles = [], currentSelectedTitle = "";
let remindersList = [], levelSettings = { senior: [], middle: [] };
let dailyPerfLog = {};
let ratingTracker = { date: "", ids: [], timestamps: [] };
let hideMyRating = false;
let myRatingSummary = { rankText: "—", count: 0, speed: "0", shift: "" };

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
const defaultTplEmail = "Salam, [Ad Soyad]!\nSizə PIN-UP meneceri [Menecer] yazır.\nÜmid edirik ki, hər şey yaxşıdır! 😊\nSizin üçün şəxsi bonus təklifi aktivləşdirilib:\nBonus şərtləri: [Məbləğ] depozitə [Faiz]%, Wager x[Wager], Cashout x[Cashout]. Bonus aktivləşdirildiyi andan etibarən [Müddət] ərzində qüvvədədir.\nHəmçinin aşağıdakı link vasitəsilə saytımıza keçid edə bilərsiniz:\n👉 [Link]\nHər hansı sualınız yaranarsa, sizə kömək etməkdən məmnun olarıq.\nSizə uğurlar və əla gün arzulayırıq! 🍀\nHörmətlə,\nPIN-UP";
const defaultTplComment = "[Bölmə] [Təklif] SATIŞI [Etiraz] [KS] [Əməliyyat]";

let globalTemplates = { sms: defaultTplSms, wa: defaultTplWa, email: defaultTplEmail, comment: defaultTplComment };
let globalLinks = { sms: "[$autologin_casino]", wa: "[$autologin_casino]", email: "http://bert.p784up529.com/", alt: "http://bert.p784up529.com/" };
const csvCache = {};
let csvSaveTimer = null;

function scheduleCsvCachePersist() {
  clearTimeout(csvSaveTimer);
  csvSaveTimer = setTimeout(() => {
    try { chrome.storage.local.set({ savedCsvCache: csvCache }); } catch (e) {}
  }, 500);
}

const resultBox = document.getElementById("result-box"), backBtn = document.getElementById("back-btn"), resetBtn = document.getElementById("reset-btn");
const licenseDisplay = document.getElementById("license-display"), statusDisplay = document.getElementById("status-display");
const btnCopyHeaderId = document.getElementById("btn-copy-header-id");
const breadcrumb = document.getElementById("breadcrumb"), clientNameInput = document.getElementById("client-name-input");
const btnStopAlarm = document.getElementById("btn-stop-alarm"), vipAlert = document.getElementById("vip-alert"), stepsContainer = document.getElementById("steps-container");
const btn2ksNoAnswer = document.getElementById("btn-2ks-no-answer");

// Sol ☰ menyu idarəetməsi
const tabbarEl = document.getElementById("left-tabbar");
const tabbarBtn = document.getElementById("btn-tabbar-toggle");
if (tabbarEl && tabbarBtn) {
  tabbarBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    tabbarEl.classList.toggle("pinned");
  });
  document.addEventListener("click", (e) => {
    if (!tabbarEl.contains(e.target)) tabbarEl.classList.remove("pinned");
  });
}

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
    if (changes.savedQuickTemplatesUsage) { quickTemplatesUsage = changes.savedQuickTemplatesUsage.newValue || {}; renderQuickTemplates(); }
    if (changes.hideMyRating) { hideMyRating = Boolean(changes.hideMyRating.newValue); updateRatingVisibilityUI(); }
    if (changes.activatedKey && changes.activatedKey.newValue) {
      chrome.storage.local.get(["managerName", "activatedKey", "activatedDeviceId", "extDeviceId"], (d) => {
        if (d.managerName && d.activatedKey && d.activatedDeviceId === d.extDeviceId) {
          managerName = d.managerName; isActivated = true;
          document.getElementById("setup-screen").style.display = "none";
          showScreen("main-ui");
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
      updateHomeOnlyVisibility();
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
    if (hasValidId && pageNextStatusName && currentStep === "step1") {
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
  "nolik_7gun": { faiz: "", wager: "50", cashout: "10", muddet: "24 saat", min: "1", maks: "600", fs: false, fsMin: "" },
  "nolik_14gun": { faiz: "110", wager: "50", cashout: "10", muddet: "24 saat", min: "1", maks: "600", fs: false, fsMin: "" },
  "nolik_previp_7gun": { faiz: "120", wager: "40", cashout: "5", muddet: "24 saat", min: "30", maks: "3000", fs: false, fsMin: "" },
  "nolik_previp_14gun": { faiz: "175", wager: "30", cashout: "5", muddet: "24 saat", min: "30", maks: "3000", fs: false, fsMin: "" }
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

    if (data.savedCsvCache && typeof data.savedCsvCache === "object") {
      Object.assign(csvCache, data.savedCsvCache);
    }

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
      userAyarlar = { ...JSON.parse(JSON.stringify(defaultAyarlar)), ...data.savedAyarlar };
      if (!data.fix100applied) {
        if (userAyarlar["2ks_kazino_ortalama"]) userAyarlar["2ks_kazino_ortalama"].faiz = "100";
        try { chrome.storage.local.set({ savedAyarlar: userAyarlar, fix100applied: true }); } catch (e) {}
      }
    }

    if (data.savedReminders) remindersList = data.savedReminders;
    if (data.savedLevelSettings) levelSettings = data.savedLevelSettings;
    if (data.savedPlanConfig) planConfig = mergePlanConfig(data.savedPlanConfig);
    if (data.savedDailyPerfLog) dailyPerfLog = data.savedDailyPerfLog;
    if (data.savedRatingTracker) ratingTracker = data.savedRatingTracker;
    if (typeof data.hideMyRating === "boolean") hideMyRating = data.hideMyRating;
    if (data.savedEtirazUsage && typeof data.savedEtirazUsage === "object") etirazUsage = data.savedEtirazUsage;
    if (data.savedQuickTemplatesUsage && typeof data.savedQuickTemplatesUsage === "object") quickTemplatesUsage = data.savedQuickTemplatesUsage;

    if (Array.isArray(data.savedEtirazList)) {
      etirazList = data.savedEtirazList;
    } else {
      const defaults = getDefaultEtirazlar();
      const oldCustom = Array.isArray(data.savedCustomEtirazlar) ? data.savedCustomEtirazlar : [];
      etirazList = [...defaults, ...oldCustom.filter(x => !defaults.includes(x))];
    }

    customTitles = data.savedCustomTitles || [];
    currentSelectedTitle = data.savedSelectedTitle || "";

    applyTranslations();
    renderQuickTemplates();
    updateRatingVisibilityUI();

    preloadAllSheetsInBackground(true);

    getOrCreateDeviceId().then((deviceId) => {
      if (data.managerName && data.activatedKey && data.activatedDeviceId === deviceId) {
        managerName = data.managerName;
        isActivated = true;
        document.getElementById("setup-screen").style.display = "none";
        document.getElementById("main-ui").style.display = "block";
        updateHomeOnlyVisibility();

        verifyKeyWithServer(data.activatedKey, deviceId, managerName).then((res) => {
          if (res && res.ok === false && (res.msg || "").toLowerCase().includes("blok")) {
            isActivated = false;
            chrome.storage.local.remove(["activatedKey", "activatedDeviceId"], () => {
              hideAllSubScreens();
              document.getElementById("setup-screen").style.display = "block";
              const errEl = document.getElementById("setup-error-msg");
              if (errEl) errEl.textContent = "❌ " + res.msg;
              updateHomeOnlyVisibility();
            });
          }
        });
      } else {
        isActivated = false;
        document.getElementById("setup-screen").style.display = "block";
        document.getElementById("main-ui").style.display = "none";
        updateHomeOnlyVisibility();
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
      refreshTopRatingPill();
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
    showScreen("main-ui");
    if (stepHistory.length === 1) renderUI();
    refreshTopRatingPill();
  } else {
    if (errEl) errEl.textContent = "❌ " + ((res && res.msg) ? res.msg : "Şifrə təsdiqlənmədi!");
  }
});

const btnClearCacheMain = document.getElementById("btn-clear-cache-main");
if (btnClearCacheMain) {
  btnClearCacheMain.addEventListener("click", async () => {
    closeRadialMenu();
    const origHtml = btnClearCacheMain.innerHTML;
    btnClearCacheMain.innerHTML = `<span class="tb-ico">⏳</span><span>Yenilənir...</span>`;
    await preloadAllSheetsInBackground(true);
    scheduleState.loaded = false;
    await ensureScheduleLoaded(true);
    await checkWhatsNewBadge();
    await refreshTopRatingPill();
    btnClearCacheMain.innerHTML = `<span class="tb-ico">✅</span><span>Yeniləndi</span>`;
    setTimeout(() => { btnClearCacheMain.innerHTML = origHtml; }, 1500);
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

function saveEtirazList() {
  try { chrome.storage.local.set({ savedEtirazList: etirazList, savedEtirazUsage: etirazUsage }); } catch (err) {}
}

function bumpEtirazUsage(val) {
  if (!val) return;
  etirazUsage[val] = (etirazUsage[val] || 0) + 1;
  try { chrome.storage.local.set({ savedEtirazUsage: etirazUsage }); } catch (e) {}
}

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
  const list = document.getElementById("etiraz-list");
  if (!list) return;
  list.innerHTML = "";
  const selectedArr = Array.isArray(secim.etiraz) ? secim.etiraz : [];

  // Ən çox istifadə olunan etirazlar avtomatik yuxarıya qalxır
  const sortedItems = etirazList.map((text, idx) => ({ text, idx, count: etirazUsage[text] || 0 }))
    .sort((a, b) => (b.count !== a.count ? b.count - a.count : a.idx - b.idx));

  sortedItems.forEach(({ text, idx, count }) => {
    const isSelected = selectedArr.includes(text);
    const wrap = document.createElement("div");
    wrap.className = "etiraz-wrapper" + (isSelected ? " active" : "");

    const tickBox = document.createElement("div");
    tickBox.className = "etiraz-tick-box";
    tickBox.setAttribute("data-val", text);
    tickBox.title = "Çoxlu seçim üçün işarələyin";
    tickBox.innerHTML = `<span class="etiraz-tick-square">${isSelected ? "✓" : ""}</span>`;
    wrap.appendChild(tickBox);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "etiraz-btn";
    btn.setAttribute("data-val", text);
    btn.textContent = text;
    btn.title = text;
    wrap.appendChild(btn);

    const topCtrl = document.createElement("div");
    topCtrl.className = "etiraz-top-controls";

    if (count > 0) {
      const cntBadge = document.createElement("span");
      cntBadge.className = "etiraz-usage-pill";
      cntBadge.textContent = `×${count}`;
      cntBadge.title = `İstifadə sayı: ${count}`;
      topCtrl.appendChild(cntBadge);
    }

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "edit-etiraz-btn";
    editBtn.innerHTML = "✏️";
    editBtn.title = "Redaktə et";
    editBtn.onclick = (e) => {
      e.stopPropagation();
      editingEtirazIndex = idx;
      const box = document.getElementById("custom-etiraz-box");
      const inp = document.getElementById("custom-etiraz-input");
      const lbl = document.getElementById("custom-etiraz-label");
      if (lbl) lbl.textContent = "Etirazı redaktə edin:";
      if (inp) inp.value = text;
      if (box) box.style.display = "block";
      if (inp) inp.focus();
    };
    topCtrl.appendChild(editBtn);

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "del-etiraz-btn";
    delBtn.innerHTML = "✖";
    delBtn.title = "Sil";
    delBtn.onclick = (e) => {
      e.stopPropagation();
      if (delBtn.getAttribute("data-confirm") !== "true") {
        delBtn.innerHTML = "❓";
        delBtn.style.background = "#b4443c";
        delBtn.style.color = "#fff";
        delBtn.setAttribute("data-confirm", "true");
        setTimeout(() => {
          if (document.body.contains(delBtn)) {
            delBtn.innerHTML = "✖";
            delBtn.style.background = "";
            delBtn.style.color = "";
            delBtn.removeAttribute("data-confirm");
          }
        }, 2000);
      } else {
        etirazList.splice(idx, 1);
        delete etirazUsage[text];
        secim.etiraz = (secim.etiraz || []).filter(item => item !== text);
        saveEtirazList();
        renderEtirazListesi();
      }
    };
    topCtrl.appendChild(delBtn);

    wrap.appendChild(topCtrl);
    list.appendChild(wrap);
  });
}

// ============================================================
// ⚡ TEZ-TEZ İSTİFADƏ OLUNAN ŞABLONLAR (ETİRAZLARI İLƏ BİRLİKDƏ)
// ============================================================
function recordQuickTemplateUsage(tpl) {
  if (!tpl || !tpl.key) return;
  const curEtiraz = Array.isArray(secim.etiraz) ? [...secim.etiraz].filter(Boolean) : [];
  const etirazKeyPart = curEtiraz.length > 0 ? curEtiraz.map(s => s.trim().toLowerCase()).sort().join("|") : "no_obj";
  const fullKey = `${tpl.key}__${etirazKeyPart}`;

  const existing = quickTemplatesUsage[fullKey] || { ...tpl, key: fullKey, etiraz: curEtiraz, count: 0 };
  quickTemplatesUsage[fullKey] = {
    ...existing,
    ...tpl,
    key: fullKey,
    etiraz: curEtiraz,
    count: (existing.count || 0) + 1,
    lastUsed: Date.now()
  };
  try { chrome.storage.local.set({ savedQuickTemplatesUsage: quickTemplatesUsage }); } catch (e) {}
  renderQuickTemplates();
}

function renderQuickTemplates() {
  const sec = document.getElementById("quick-templates-section");
  const grid = document.getElementById("quick-templates-grid");
  if (!sec || !grid) return;

  const list = Object.values(quickTemplatesUsage || {})
    .filter(x => x && x.key && (x.count || 0) > 0)
    .sort((a, b) => (b.count !== a.count ? b.count - a.count : (b.lastUsed || 0) - (a.lastUsed || 0)));

  if (list.length === 0) {
    sec.style.display = "none";
    return;
  }

  sec.style.display = "block";
  grid.innerHTML = "";
  list.slice(0, 8).forEach(tpl => {
    const objArr = Array.isArray(tpl.etiraz) ? tpl.etiraz.filter(Boolean) : [];
    const objText = objArr.length > 0 ? objArr.join(", ") : "";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quick-tpl-btn";
    btn.title = `${tpl.label} (${tpl.sub || tpl.actionType || ""})${objText ? " • Etiraz: " + objText : ""}`;
    btn.innerHTML = `
      <div class="quick-tpl-info">
        <div class="quick-tpl-title">${escapeHtml(tpl.label)}</div>
        <div class="quick-tpl-sub">${escapeHtml(tpl.sub || tpl.actionType || "")}</div>
        ${objText ? `<div class="quick-tpl-obj">💬 ${escapeHtml(objText)}</div>` : ""}
      </div>
      <span class="quick-tpl-count">🔥 ${tpl.count}</span>
    `;
    btn.onclick = () => runQuickTemplate(tpl);
    grid.appendChild(btn);
  });
}

const btnResetQuickTpl = document.getElementById("btn-reset-quick-tpl");
if (btnResetQuickTpl) {
  btnResetQuickTpl.addEventListener("click", () => {
    if (btnResetQuickTpl.getAttribute("data-confirm") !== "true") {
      btnResetQuickTpl.textContent = "Əminsiniz?";
      btnResetQuickTpl.setAttribute("data-confirm", "true");
      setTimeout(() => {
        btnResetQuickTpl.textContent = "↺ Sıfırla";
        btnResetQuickTpl.removeAttribute("data-confirm");
      }, 2500);
    } else {
      quickTemplatesUsage = {};
      try { chrome.storage.local.set({ savedQuickTemplatesUsage: {} }); } catch (e) {}
      btnResetQuickTpl.textContent = "↺ Sıfırla";
      btnResetQuickTpl.removeAttribute("data-confirm");
      renderQuickTemplates();
    }
  });
}

async function runQuickTemplate(tpl) {
  if (!tpl) return;
  const savedObjs = Array.isArray(tpl.etiraz) ? [...tpl.etiraz] : [];
  secim = {
    ks: tpl.ks || "",
    actionType: tpl.actionType || "Aktivləşdirmə",
    etiraz: savedObjs,
    bolme: tpl.bolme || "",
    muddet: tpl.muddet || "",
    nolikCat: tpl.nolikCat || ""
  };
  stepHistory = ["step1"];
  syncEtirazActiveStates();

  if (tpl.mode === "2ks_noanswer" && tpl.noAnswerCol) {
    await run2ksNoAnswerCol(tpl.noAnswerCol, tpl.noAnswerName || `Oyun ${tpl.noAnswerCol}`);
  } else if (tpl.mode === "ikili_kazino") {
    secim.muddet = "90 gün / Ortalama";
    await ikiliKazinoHesabla(secim.ks);
  } else if (tpl.mode === "nolik_previp") {
    await executeNolikFlow("previp", tpl.muddet || "14gun");
  } else if (tpl.mode === "nolik_7gun_game") {
    await runNolik7Game(tpl.gameKey || "game1");
  } else {
    await promonuGetir();
  }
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

function openSettingsUI() {
  showScreen("settings-ui");
  document.getElementById("set-manager-name").value = managerName;
  setupGlobalLinksUI(); loadSettingsToFields(); lockAdvancedSettings();
}

const osBtn = document.getElementById("btn-open-settings");
if (osBtn) osBtn.addEventListener("click", openSettingsUI);
if (tg) tg.addEventListener("change", loadSettingsToFields);
const csBtn = document.getElementById("close-settings-btn");
if (csBtn) csBtn.addEventListener("click", () => { showScreen("main-ui"); });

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
  recordPromoCopyForRating();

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
document.addEventListener("input", (e) => {
  if (e.target && e.target.classList.contains("editable-comment-area")) {
    const newText = e.target.value;
    const block = e.target.closest(".res-block");
    if (block) {
      const copyBtn = block.querySelector(".copy-note-btn");
      const crmBtn = block.querySelector(".write-crm-btn");
      const portBtn = block.querySelector(".write-portrait-btn");
      if (copyBtn) copyBtn.setAttribute("data-text", newText);
      if (crmBtn) crmBtn.setAttribute("data-text", newText);
      if (portBtn) portBtn.setAttribute("data-text", newText);
    }
    e.target.textContent = newText;
    saveState();
  }
});

function splitCellPromos(rawCell) {
  if (!rawCell) return [];
  return String(rawCell).split(/[\s,;|\n\r]+/).map(s => s.trim()).filter(s => s.length > 0 && s !== "-" && s !== "—");
}

document.addEventListener("click", (e) => {
  if (e.target && e.target.classList.contains("promo-code")) {
    copyAndSearchPromoInCRM(e.target.innerText, e.target);
    return;
  }

  const refBtn = e.target ? e.target.closest(".promo-refresh-btn") : null;
  if (refBtn) {
    const row = refBtn.closest(".promo-ticket-row"), codeEl = row ? row.querySelector(".promo-code") : null;
    if (codeEl) {
      let pool = [];
      try { pool = JSON.parse(codeEl.getAttribute("data-promos") || "[]"); } catch (err) { pool = []; }
      if (pool.length > 1) {
        const curCode = codeEl.innerText.trim(), alternatives = pool.filter(c => c !== curCode);
        codeEl.innerText = alternatives[Math.floor(Math.random() * alternatives.length)] || pool[0];
        refBtn.classList.remove("spinning"); void refBtn.offsetWidth; refBtn.classList.add("spinning");
        saveState();
      } else {
        const orig = refBtn.innerText; refBtn.innerText = "•";
        setTimeout(() => { refBtn.innerText = orig; }, 700);
      }
    }
    return;
  }

  if (e.target && e.target.classList.contains("copy-note-btn")) {
    const block = e.target.closest(".res-block"), area = block ? block.querySelector(".editable-comment-area") : null;
    təhlükəsizKopyala(area ? area.value : e.target.getAttribute("data-text"), e.target);
  }
  if (e.target && e.target.classList.contains("write-crm-btn")) {
    const block = e.target.closest(".res-block"), area = block ? block.querySelector(".editable-comment-area") : null;
    writeCommentToCRM(area ? area.value : e.target.getAttribute("data-text"), e.target);
  }
  if (e.target && e.target.classList.contains("write-portrait-btn")) {
    const block = e.target.closest(".res-block"), area = block ? block.querySelector(".editable-comment-area") : null;
    writeLeadPortraitToCRM(area ? area.value : e.target.getAttribute("data-text"), e.target);
  }
  if (e.target && e.target.classList.contains("tpl-btn")) {
    const block = e.target.closest(".res-block"), altChk = block ? block.querySelector(".alt-link-chk") : null;
    const useAlt = !!(altChk && altChk.checked);
    const ch = e.target.getAttribute("data-channel") || (e.target.innerText.includes("WA") ? "WhatsApp" : e.target.innerText.includes("Email") ? "Email" : "SMS");
    const txt = useAlt ? (e.target.getAttribute("data-text-alt") || e.target.getAttribute("data-text") || "") : (e.target.getAttribute("data-text") || "");
    sendTemplateToCRM(ch, txt, e.target);
  }

  const tickBoxEl = e.target ? e.target.closest(".etiraz-tick-box") : null;
  if (tickBoxEl) {
    const val = tickBoxEl.getAttribute("data-val");
    if (!Array.isArray(secim.etiraz)) secim.etiraz = [];
    if (secim.etiraz.includes(val)) secim.etiraz = secim.etiraz.filter(item => item !== val);
    else { secim.etiraz.push(val); bumpEtirazUsage(val); }
    syncEtirazActiveStates(); saveState();
    return;
  }

  const etirazBtnEl = e.target ? e.target.closest(".etiraz-btn") : null;
  if (etirazBtnEl) {
    const val = etirazBtnEl.getAttribute("data-val");
    if (!Array.isArray(secim.etiraz)) secim.etiraz = [];
    if (!secim.etiraz.includes(val)) secim.etiraz.push(val);
    bumpEtirazUsage(val);
    syncEtirazActiveStates();
    const cb = document.getElementById("custom-etiraz-box"); if (cb) cb.style.display = "none";
    editingEtirazIndex = -1;
    goToStep(secim.ks === "nolik" ? "step-nolik-cat" : "step2");
  }
});

// ============================================================
// ⚡ GÖZLƏMƏSİZ CSV KEŞİ VƏ PARALEL ARXA PLAN YÜKLƏMƏSİ
// ============================================================
function getAllSheetLinks() {
  const set = new Set();
  Object.values(promoBaza).forEach(h => { if (h.link) set.add(h.link); });
  set.add(nolik7Link);
  set.add(nolik14Link);
  set.add(nolikSeniorLink);
  set.add(noAnswer2ksLink);
  set.add(SCHEDULE_CSV_URL);
  set.add(WHATSNEW_CSV_URL);
  set.add(RATING_CSV_URL);
  return Array.from(set);
}

async function fetchCsv(link, forceNetwork = false) {
  if (!forceNetwork && csvCache[link]) return csvCache[link];
  const fetchUrl = forceNetwork ? `${link}${link.includes("?") ? "&" : "?"}_t=${Date.now()}` : link;
  try {
    const response = await fetch(fetchUrl, { cache: "no-store" });
    if (!response.ok) throw new Error("Server xətası " + response.status);
    const text = await response.text();
    if (text.includes("<html") || text.includes("<!DOCTYPE html>")) throw new Error("Sənədə giriş bağlıdır");
    csvCache[link] = text;
    scheduleCsvCachePersist();
    return text;
  } catch (err) {
    return new Promise((resolve, reject) => {
      if (!chrome || !chrome.runtime || !chrome.runtime.sendMessage) {
        if (csvCache[link]) return resolve(csvCache[link]);
        return reject(new Error("Cədvəl oxunamadı: " + err.message));
      }
      chrome.runtime.sendMessage({ action: 'fetchCsv', url: fetchUrl }, (response) => {
        if (chrome.runtime.lastError) {
          if (csvCache[link]) return resolve(csvCache[link]);
          return reject(new Error("Bağlantı xətası (" + chrome.runtime.lastError.message + ")"));
        }
        if (response && response.success) {
          const text = response.data;
          if (text.includes("<html") || text.includes("<!DOCTYPE html>")) {
            if (csvCache[link]) return resolve(csvCache[link]);
            return reject(new Error("Sənədə giriş bağlıdır"));
          }
          csvCache[link] = text;
          scheduleCsvCachePersist();
          resolve(text);
        } else {
          if (csvCache[link]) return resolve(csvCache[link]);
          reject(new Error("Cədvəl tapılmadı."));
        }
      });
    });
  }
}

async function preloadAllSheetsInBackground(forceNetwork = false) {
  const links = getAllSheetLinks();
  await Promise.allSettled(links.map(link => fetchCsv(link, forceNetwork).catch(() => null)));
}

// Hər 1 dəqiqədən bir (60 saniyə) bütün Google Sheets məlumatlarını köhnə keşi silmədən yenilə
async function autoSyncAllSheets() {
  if (!isActivated) return;
  await preloadAllSheetsInBackground(true);
  try { await checkWhatsNewBadge(); } catch (e) {}
  try {
    if (csvCache[SCHEDULE_CSV_URL]) {
      parseScheduleCsv(csvCache[SCHEDULE_CSV_URL]);
      if (document.getElementById("schedule-ui")?.style.display === "block") renderScheduleView();
    }
  } catch (e) {}
  try { await refreshTopRatingPill(); } catch (e) {}
  if (document.getElementById("rating-ui")?.style.display === "block") {
    try { await fetchRatingSheetData(false); renderRatingView(); } catch (e) {}
  }
  if (document.getElementById("info-ui")?.style.display === "block") {
    try { await loadInfoListSilent(false); } catch (e) {}
  }
}
setInterval(autoSyncAllSheets, 60000);

async function getPageText() {
  return new Promise((resolve) => {
    if (window.self !== window.top) {
      const handler = (e) => {
        if (e.source === window.parent && e.data && e.data.type === 'PAGE_TEXT_RESPONSE') {
          window.removeEventListener('message', handler);
          resolve({
            text: typeof e.data.text === "string" ? e.data.text : "",
            statusText: typeof e.data.statusText === "string" ? e.data.statusText : "",
            nextStatusText: typeof e.data.nextStatusText === "string" ? e.data.nextStatusText : "",
            vipStats: e.data.vipStats || null,
            lastDepositDate: typeof e.data.lastDepositDate === "string" ? e.data.lastDepositDate : ""
          });
        }
      };
      window.addEventListener('message', handler); window.parent.postMessage({ type: 'GET_PAGE_TEXT' }, '*');
      setTimeout(() => { window.removeEventListener('message', handler); resolve({ text: "", statusText: "", nextStatusText: "", vipStats: null, lastDepositDate: "" }); }, 800);
    } else {
      try {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
          if (chrome.runtime.lastError || !tabs || !tabs[0] || !/^https?:/i.test(tabs[0].url || "")) {
            return resolve({ text: "", statusText: "", nextStatusText: "", vipStats: null, lastDepositDate: "" });
          }
          chrome.scripting.executeScript({
            target: { tabId: tabs[0].id },
            func: () => {
              const t = document.body ? document.body.innerText : "";
              let s = "", lastDep = "";
              const readVal = (sel) => { const el = document.querySelector(sel); return el ? el.textContent.replace(/\s+/g, " ").trim() : ""; };
              try { const d = document.querySelector('crm-admin-dropdown[formcontrolname="status"]'); if (d) s = Array.from(d.querySelectorAll('.dropdown__value')).map(el => el.textContent.replace(/✖|×/g, '').trim()).filter(Boolean).join(", "); } catch (e) {}
              try {
                const depBox = document.querySelector('[data-testid="last_deposit_date"]');
                if (depBox) {
                  const v = depBox.querySelector('.panel-page-block__table__value__text') || depBox.querySelector('.panel-page-block__table__value');
                  const txt = v ? v.textContent.replace(/\s+/g, " ").trim() : "";
                  if (txt && txt !== "-") lastDep = txt;
                }
              } catch (e) {}
              const vipStats = {
                maintenance: readVal('[data-testid="vip_bonuses_card_maintenance_amount"] .stat-value'),
                nextAmount: readVal('[data-testid="vip_bonuses_card_next_status_amount"] .stat-value'),
                daysLeft: readVal('[data-testid="vip_bonuses_card_days_until_status_loss"] .stat-value'),
                nextStatus: readVal('[data-testid="vip_bonuses_card_next_status"] .stat-value')
              };
              return { text: t, statusText: s, nextStatusText: vipStats.nextStatus, vipStats, lastDepositDate: lastDep };
            }
          }, (results) => { resolve((results && results[0] && results[0].result) ? results[0].result : { text: "", statusText: "", nextStatusText: "", vipStats: null, lastDepositDate: "" }); });
        });
      } catch (e) { resolve({ text: "", statusText: "", nextStatusText: "", vipStats: null, lastDepositDate: "" }); }
    }
  });
}

function parseCrmDateStr(dStr) {
  if (!dStr) return { str: t('not_found_val'), days: null };
  const s = dStr.trim(); let d;
  const parts = s.match(/^(\d{2,4})[-.](\d{2})[-.](\d{2,4})(?:[\sT]+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
  if (parts) {
    const p1 = parseInt(parts[1], 10), p2 = parseInt(parts[2], 10) - 1, p3 = parseInt(parts[3], 10);
    d = new Date(p1 > 1000 ? p1 : p3, p2, p1 > 1000 ? p3 : p1, parts[4] ? parseInt(parts[4], 10) : 0, parts[5] ? parseInt(parts[5], 10) : 0);
  } else d = new Date(s);
  if (isNaN(d.getTime())) return { str: t('not_found_val'), days: null };
  let diff = Date.now() - d.getTime(); if (diff < 0) diff = 0;
  const days = Math.floor(diff / 86400000), hours = Math.floor((diff / 3600000) % 24);
  return { str: ((days > 0 ? `${days} ${t('days')} ` : "") + `${hours} ${t('hours')} ${t('ago')}`).trim(), days };
}

// ============================================================
// 📅 AYLİQ İŞ QRAFİKİ MODULU
// ============================================================
let scheduleState = {
  loaded: false,
  teams: ["Team Aliyev", "Team Huseynzade", "Team Jafarov", "Team Guliyev", "Team Nasirova"],
  selectedTeam: "Team Aliyev",
  days: [],
  managers: [],
  selectedMgrName: "",
  selectedDateCol: "default",
  monthOpen: false
};

function normName(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/ə/g, "e").replace(/ı/g, "i").replace(/İ/g, "i")
    .replace(/ö/g, "o").replace(/ü/g, "u").replace(/ğ/g, "g")
    .replace(/ş/g, "s").replace(/ç/g, "c")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getShiftBadgeClass(val) {
  const s = String(val || "").trim().toLowerCase();
  if (!s || s === "-" || s === "off") return "shift-off";
  if (s.includes("vac")) return "shift-vac";
  if (s.includes("sick")) return "shift-sick";
  if (s.startsWith("09:") || s.startsWith("9:")) return "shift-09";
  if (s.startsWith("11:")) return "shift-11";
  if (s.startsWith("13:")) return "shift-13";
  return "shift-other";
}

function getShortShiftLabel(val) {
  const s = String(val || "").trim();
  if (!s) return "-";
  const low = s.toLowerCase();
  if (low === "off") return "OFF";
  if (low.includes("vac")) return "VAC";
  if (low.includes("sick")) return "SICK";
  const m = s.match(/^(\d{1,2}):\d{2}/);
  if (m) return m[1];
  return s.substring(0, 4);
}

function getTeamForRow(rowIdx, colAText) {
  const txt = String(colAText || "").toLowerCase();
  if (txt.includes("aliyev")) return "Team Aliyev";
  if (txt.includes("huseyn")) return "Team Huseynzade";
  if (txt.includes("jafar")) return "Team Jafarov";
  if (txt.includes("guliy")) return "Team Guliyev";
  if (txt.includes("nasir")) return "Team Nasirova";

  const sheetRow = rowIdx + 1;
  if (sheetRow >= 3 && sheetRow <= 10) return "Team Aliyev";
  if (sheetRow >= 11 && sheetRow <= 17) return "Team Huseynzade";
  if (sheetRow >= 18 && sheetRow <= 26) return "Team Jafarov";
  if (sheetRow >= 27 && sheetRow <= 33) return "Team Guliyev";
  if (sheetRow >= 34 && sheetRow <= 42) return "Team Nasirova";
  return "Digər";
}

function parseScheduleCsv(csvText) {
  const matrix = parseCsvMatrix(csvText);
  if (!matrix || matrix.length < 3) throw new Error("Qrafik cədvəli boşdur.");

  const rowDates = matrix[0] || [];
  const rowWeekdays = matrix[1] || [];
  const days = [];
  const startCol = 3;
  const endCol = Math.min(33, rowDates.length - 1);
  for (let c = startCol; c <= endCol; c++) {
    const rawDate = String(rowDates[c] || "").trim();
    if (!rawDate) continue;
    const m = rawDate.match(/^(\d{1,2})[./-](\d{1,2})/);
    const dayNum = m ? parseInt(m[1], 10) : parseInt(rawDate, 10);
    const monthNum = m ? parseInt(m[2], 10) : null;
    days.push({ col: c, label: rawDate, weekday: String(rowWeekdays[c] || "").trim(), dayNum: isNaN(dayNum) ? null : dayNum, monthNum });
  }

  const managers = [];
  for (let r = 2; r < Math.min(42, matrix.length); r++) {
    const row = matrix[r] || [];
    const realName = String(row[1] || "").replace(/\s+/g, " ").trim();
    const nickname = String(row[2] || "").replace(/\s+/g, " ").trim();
    if (!realName && !nickname) continue;
    const displayName = realName || nickname;
    const team = getTeamForRow(r, row[0]);
    const shifts = {};
    days.forEach(d => { shifts[d.col] = String(row[d.col] || "").replace(/\s+/g, " ").trim(); });
    managers.push({ name: displayName, realName, nickname, team, rowIdx: r, shifts });
  }

  const prevSelectedMgr = scheduleState.selectedMgrName;
  const prevSelectedTeam = scheduleState.selectedTeam;
  scheduleState.days = days;
  scheduleState.managers = managers;
  scheduleState.loaded = true;

  if (prevSelectedMgr && managers.some(m => m.name === prevSelectedMgr)) {
    scheduleState.selectedTeam = prevSelectedTeam;
    scheduleState.selectedMgrName = prevSelectedMgr;
    return;
  }

  let foundMgr = managers[0] || null;
  const myNorm = normName(managerName);
  if (myNorm && managers.length > 0) {
    const matchCandidate = (m) => {
      const candidates = [normName(m.realName), normName(m.nickname)].filter(Boolean);
      if (candidates.includes(myNorm)) return "exact";
      const myTokens = myNorm.split(" ").filter(w => w.length >= 2);
      if (candidates.some(c => c.includes(myNorm) || myNorm.includes(c) || (myTokens.length > 0 && myTokens.some(tok => c.split(" ").includes(tok))))) return "partial";
      return null;
    };
    const exact = managers.find(m => matchCandidate(m) === "exact");
    if (exact) foundMgr = exact;
    else {
      const partial = managers.find(m => matchCandidate(m) === "partial");
      if (partial) foundMgr = partial;
    }
  }

  if (foundMgr) {
    scheduleState.selectedTeam = foundMgr.team;
    scheduleState.selectedMgrName = foundMgr.name;
  }
  scheduleState.selectedDateCol = "default";
}

function findDayColByDate(dateObj) {
  const dNum = dateObj.getDate(), mNum = dateObj.getMonth() + 1;
  let found = scheduleState.days.find(d => d.dayNum === dNum && d.monthNum === mNum);
  if (!found) found = scheduleState.days.find(d => d.dayNum === dNum);
  return found || null;
}

function renderScheduleView() {
  const loadEl = document.getElementById("sched-loading");
  const bodyEl = document.getElementById("sched-body");
  const tlWrap = document.getElementById("sched-tl-wrap");
  const tlName = document.getElementById("sched-tl-name");
  const teamSel = document.getElementById("sched-team-select");
  const mgrSel = document.getElementById("sched-manager-select");
  const dateSel = document.getElementById("sched-date-select");
  const mainCards = document.getElementById("sched-main-cards");
  const teamDayEl = document.getElementById("sched-team-for-day");
  const analysisEl = document.getElementById("sched-analysis-box");
  const totalBadge = document.getElementById("sched-total-days-badge");
  const monthGrid = document.getElementById("sched-month-grid");
  const monthWrap = document.getElementById("sched-month-wrap");
  const monthArrow = document.getElementById("sched-month-arrow");

  if (!bodyEl || !scheduleState.loaded) return;
  if (loadEl) loadEl.style.display = "none";
  bodyEl.style.display = "block";

  if (monthWrap) monthWrap.style.display = scheduleState.monthOpen ? "block" : "none";
  if (monthArrow) monthArrow.textContent = scheduleState.monthOpen ? "▲ Gizlət" : "▼ Göstər";

  if (tlWrap && tlName) { tlName.textContent = scheduleState.selectedTeam; tlWrap.style.display = "block"; }

  if (teamSel) {
    teamSel.innerHTML = "";
    scheduleState.teams.forEach(tName => {
      const opt = document.createElement("option"); opt.value = tName; opt.textContent = tName;
      if (tName === scheduleState.selectedTeam) opt.selected = true;
      teamSel.appendChild(opt);
    });
  }

  const teamManagers = scheduleState.managers.filter(m => m.team === scheduleState.selectedTeam);
  let mgr = teamManagers.find(m => m.name === scheduleState.selectedMgrName) || teamManagers[0] || null;
  if (mgr) scheduleState.selectedMgrName = mgr.name;

  if (mgrSel) {
    mgrSel.innerHTML = "";
    teamManagers.forEach(m => {
      const opt = document.createElement("option"); opt.value = m.name;
      opt.textContent = m.nickname ? `${m.name} (${m.nickname})` : m.name;
      if (mgr && m.name === mgr.name) opt.selected = true;
      mgrSel.appendChild(opt);
    });
  }

  if (dateSel) {
    dateSel.innerHTML = "";
    const defOpt = document.createElement("option"); defOpt.value = "default"; defOpt.textContent = "Dünən / Bu gün / Sabah";
    if (scheduleState.selectedDateCol === "default") defOpt.selected = true;
    dateSel.appendChild(defOpt);
    scheduleState.days.forEach(d => {
      const opt = document.createElement("option"); opt.value = String(d.col);
      opt.textContent = `${d.label}${d.weekday ? " (" + d.weekday + ")" : ""}`;
      if (String(scheduleState.selectedDateCol) === String(d.col)) opt.selected = true;
      dateSel.appendChild(opt);
    });
  }

  if (!mgr) {
    if (mainCards) mainCards.innerHTML = `<div class="info-box">Bu komandada menecer tapılmadı.</div>`;
    if (teamDayEl) teamDayEl.innerHTML = "";
    if (analysisEl) analysisEl.innerHTML = "";
    if (monthGrid) monthGrid.innerHTML = "";
    return;
  }

  const now = new Date();
  const yest = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  const tom = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const todayObj = findDayColByDate(now);

  if (scheduleState.selectedDateCol === "default") {
    const items = [
      { tag: "Dünən", day: findDayColByDate(yest), isToday: false },
      { tag: "Bu gün", day: todayObj, isToday: true },
      { tag: "Sabah", day: findDayColByDate(tom), isToday: false }
    ];
    if (mainCards) {
      mainCards.innerHTML = `<div class="sched-cards-3">` + items.map(it => {
        const val = it.day ? (mgr.shifts[it.day.col] || "-") : "Yoxdur";
        const cls = getShiftBadgeClass(val);
        const dtLbl = it.day ? `${it.day.label}${it.day.weekday ? " · " + it.day.weekday : ""}` : "—";
        return `<div class="sched-day-card ${it.isToday ? "today" : ""}">
          <div class="sched-day-tag">${it.tag}</div>
          <div class="sched-day-date">${escapeHtml(dtLbl)}</div>
          <div><span class="sched-shift-pill ${cls}">${escapeHtml(val)}</span></div>
        </div>`;
      }).join("") + `</div>`;
    }
    if (teamDayEl) teamDayEl.innerHTML = "";
  } else {
    const selCol = parseInt(scheduleState.selectedDateCol, 10);
    const dayObj = scheduleState.days.find(d => d.col === selCol);
    const val = dayObj ? (mgr.shifts[dayObj.col] || "-") : "-";
    const cls = getShiftBadgeClass(val);
    if (mainCards) {
      mainCards.innerHTML = `<div class="sched-single-card">
        <div style="font-size:11px; color:var(--info-text); margin-bottom:4px;">${escapeHtml(mgr.name)} · <b>${escapeHtml(dayObj ? dayObj.label : "")} ${dayObj && dayObj.weekday ? "(" + escapeHtml(dayObj.weekday) + ")" : ""}</b></div>
        <span class="sched-shift-pill ${cls}" style="font-size:14px; padding:6px 14px;">${escapeHtml(val)}</span>
      </div>`;
    }
    if (teamDayEl && dayObj) {
      const rowsHtml = teamManagers.map(m => {
        const mv = m.shifts[dayObj.col] || "-";
        const mCls = getShiftBadgeClass(mv);
        return `<div class="sched-team-row ${m.name === mgr.name ? "me" : ""}">
          <span>${escapeHtml(m.name)}</span>
          <span class="sched-shift-pill ${mCls}" style="font-size:10px; padding:2px 6px;">${escapeHtml(mv)}</span>
        </div>`;
      }).join("");
      teamDayEl.innerHTML = `<div class="sched-section-title"><span>👥 ${escapeHtml(scheduleState.selectedTeam)} · ${escapeHtml(dayObj.label)}</span></div>
        <div class="sched-team-day-list">${rowsHtml}</div>`;
    }
  }

  const counts = {};
  let workDays = 0, offDays = 0;
  scheduleState.days.forEach(d => {
    const raw = (mgr.shifts[d.col] || "").trim();
    if (!raw) return;
    counts[raw] = (counts[raw] || 0) + 1;
    const low = raw.toLowerCase();
    if (low === "off" || low.includes("vac") || low.includes("sick")) offDays++;
    else workDays++;
  });
  if (totalBadge) totalBadge.textContent = `İş: ${workDays} gün · İstirahət: ${offDays} gün`;

  if (analysisEl) {
    analysisEl.innerHTML = Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([label, cnt]) => {
      const cls = getShiftBadgeClass(label);
      return `<div class="sched-stat-item"><span class="sched-shift-pill ${cls}" style="font-size:10.5px; padding:2px 6px;">${escapeHtml(label)}</span><span class="sched-stat-cnt">${cnt} gün</span></div>`;
    }).join("");
  }

  if (monthGrid) {
    monthGrid.innerHTML = scheduleState.days.map(d => {
      const raw = mgr.shifts[d.col] || "-";
      const cls = getShiftBadgeClass(raw);
      const isSelected = String(scheduleState.selectedDateCol) === String(d.col) || (scheduleState.selectedDateCol === "default" && todayObj && todayObj.col === d.col);
      return `<div class="sched-cal-cell ${isSelected ? "active-day" : ""}" data-col="${d.col}" title="${escapeHtml(d.label + " (" + d.weekday + "): " + raw)}">
        <div class="sched-cal-d">${escapeHtml(d.dayNum !== null ? d.dayNum : d.label)}</div>
        <div class="sched-cal-w">${escapeHtml(d.weekday)}</div>
        <div class="sched-cal-s ${cls}">${escapeHtml(getShortShiftLabel(raw))}</div>
      </div>`;
    }).join("");
    monthGrid.querySelectorAll(".sched-cal-cell").forEach(cell => {
      cell.addEventListener("click", () => {
        const col = cell.getAttribute("data-col");
        scheduleState.selectedDateCol = (String(scheduleState.selectedDateCol) === String(col)) ? "default" : col;
        renderScheduleView();
      });
    });
  }
}

async function ensureScheduleLoaded(forceRefresh = false) {
  if (!forceRefresh && scheduleState.loaded) return true;
  try {
    const csv = await fetchCsv(SCHEDULE_CSV_URL, forceRefresh);
    parseScheduleCsv(csv);
    return true;
  } catch (e) {
    return false;
  }
}

async function openScheduleUI(forceRefresh = false) {
  showScreen("schedule-ui");
  const loadEl = document.getElementById("sched-loading");
  const errEl = document.getElementById("sched-error");
  const bodyEl = document.getElementById("sched-body");
  if (errEl) errEl.style.display = "none";

  if (!scheduleState.loaded || forceRefresh) {
    if (!scheduleState.loaded) {
      if (bodyEl) bodyEl.style.display = "none";
      if (loadEl) loadEl.style.display = "block";
    }
    try {
      const csv = await fetchCsv(SCHEDULE_CSV_URL, forceRefresh);
      parseScheduleCsv(csv);
      if (loadEl) loadEl.style.display = "none";
      renderScheduleView();
    } catch (err) {
      if (loadEl) loadEl.style.display = "none";
      if (errEl) { errEl.textContent = "❌ Qrafik yüklənmədi: " + err.message; errEl.style.display = "block"; }
    }
  } else {
    if (loadEl) loadEl.style.display = "none";
    renderScheduleView();
  }
}

const btnOpenSchedule = document.getElementById("btn-open-schedule");
if (btnOpenSchedule) btnOpenSchedule.addEventListener("click", () => openScheduleUI(false));
const btnCloseSchedule = document.getElementById("close-schedule-btn");
if (btnCloseSchedule) btnCloseSchedule.addEventListener("click", () => { showScreen("main-ui"); });
const btnRefreshSchedule = document.getElementById("btn-refresh-schedule");
if (btnRefreshSchedule) btnRefreshSchedule.addEventListener("click", () => openScheduleUI(true));
const btnToggleMonthGrid = document.getElementById("btn-toggle-month-grid");
if (btnToggleMonthGrid) btnToggleMonthGrid.addEventListener("click", () => { scheduleState.monthOpen = !scheduleState.monthOpen; renderScheduleView(); });
const schedTeamSel = document.getElementById("sched-team-select");
if (schedTeamSel) schedTeamSel.addEventListener("change", (e) => {
  scheduleState.selectedTeam = e.target.value;
  const firstInTeam = scheduleState.managers.find(m => m.team === scheduleState.selectedTeam);
  scheduleState.selectedMgrName = firstInTeam ? firstInTeam.name : "";
  renderScheduleView();
});
const schedMgrSel = document.getElementById("sched-manager-select");
if (schedMgrSel) schedMgrSel.addEventListener("change", (e) => { scheduleState.selectedMgrName = e.target.value; renderScheduleView(); });
const schedDateSel = document.getElementById("sched-date-select");
if (schedDateSel) schedDateSel.addEventListener("change", (e) => { scheduleState.selectedDateCol = e.target.value; renderScheduleView(); });

// ============================================================
// 🏆 REYTİNG MODULU + SCREENSAVER HUD + GİZLƏT/GÖSTƏR
// ============================================================
let ratingState = { recordText: "", rows: [], selectedShift: "AUTO" };

function getTodayDateDDMMYYYY() {
  const now = new Date();
  return `${String(now.getDate()).padStart(2, "0")}.${String(now.getMonth() + 1).padStart(2, "0")}.${now.getFullYear()}`;
}

function normalizeShiftStart(rawShift) {
  const s = String(rawShift || "").trim();
  if (!s) return "Digər";
  const m = s.match(/^(\d{1,2}):(\d{2})/);
  if (m) return `${m[1].padStart(2, "0")}:${m[2]}`;
  return s;
}

function getTodayShiftForUserName(userName) {
  if (!scheduleState.loaded || !userName) return "Digər";
  const todayObj = findDayColByDate(new Date());
  if (!todayObj) return "Digər";
  const target = normName(userName);
  if (!target) return "Digər";

  let mgr = scheduleState.managers.find(m => normName(m.realName) === target || normName(m.nickname) === target);
  if (!mgr) {
    const tokens = target.split(" ").filter(w => w.length >= 2);
    mgr = scheduleState.managers.find(m => {
      const cands = [normName(m.realName), normName(m.nickname)].filter(Boolean);
      return cands.some(c => c.includes(target) || target.includes(c) || (tokens.length > 0 && tokens.some(tok => c.split(" ").includes(tok))));
    });
  }
  if (!mgr) return "Digər";
  return normalizeShiftStart(mgr.shifts[todayObj.col] || "");
}

function calculateActiveSpeed(timestamps, count) {
  if (!count || count <= 0) return "0 / saat";
  if (!Array.isArray(timestamps) || timestamps.length < 2) return `${count} / saat`;
  const MAX_GAP_MS = 5 * 60 * 1000;
  let activeMs = 0;
  for (let i = 1; i < timestamps.length; i++) {
    const diff = Math.max(0, timestamps[i] - timestamps[i - 1]);
    activeMs += Math.min(diff, MAX_GAP_MS);
  }
  const activeHours = Math.max(activeMs / 3600000, 1 / 60);
  const perHour = count / activeHours;
  return `${perHour >= 10 ? Math.round(perHour) : perHour.toFixed(1)} / saat`;
}

function updateScreensaverRatingHud() {
  const hud = document.getElementById("screensaver-rating-hud");
  if (!hud) return;

  const setupVisible = document.getElementById("setup-screen")?.style.display === "block";
  const shouldEnable = isActivated && !setupVisible && !hideMyRating;
  hud.classList.toggle("enabled", shouldEnable);

  const rankEl = document.getElementById("ss-rank-val");
  const countEl = document.getElementById("ss-count-val");
  const speedEl = document.getElementById("ss-speed-val");
  const subEl = document.getElementById("ss-sub-info");

  const todayStr = getTodayDateDDMMYYYY();
  const localCount = (ratingTracker && ratingTracker.date === todayStr && Array.isArray(ratingTracker.ids)) ? ratingTracker.ids.length : 0;
  const localSpeed = localCount > 0 ? calculateActiveSpeed(ratingTracker.timestamps || [], localCount) : "0 / saat";

  const dispCount = Math.max(myRatingSummary.count || 0, localCount);
  const rawSpeed = (myRatingSummary.speed && myRatingSummary.speed !== "0" && myRatingSummary.speed !== "0 / saat")
    ? myRatingSummary.speed
    : localSpeed;
  const shortSpeed = String(rawSpeed).replace(/\s*\/\s*saat/i, "").trim() || "0";

  if (rankEl) rankEl.textContent = myRatingSummary.rankText || "—";
  if (countEl) countEl.textContent = String(dispCount);
  if (speedEl) speedEl.textContent = `${shortSpeed}/s`;
  if (subEl) {
    const shiftTxt = myRatingSummary.shift ? `Smen: ${myRatingSummary.shift}` : "";
    const parts = [managerName, shiftTxt].filter(Boolean);
    subEl.textContent = parts.join("  •  ");
  }
}

function updateRatingVisibilityUI() {
  const statusEl = document.getElementById("rating-vis-status-text");
  const btnEl = document.getElementById("btn-toggle-my-rating");
  const pill = document.getElementById("top-rank-pill");

  if (statusEl) statusEl.textContent = hideMyRating ? "🙈 Reytinginiz gizlədilib" : "👁️ Reytinginiz görünür";
  if (btnEl) btnEl.textContent = hideMyRating ? "👁️ Reytingimi göstər" : "🙈 Reytingimi gizlət";

  if (pill) {
    if (hideMyRating) {
      pill.style.display = "none";
    } else if (myRatingSummary.rankText && myRatingSummary.rankText !== "—") {
      pill.textContent = myRatingSummary.rankText;
      pill.style.display = "inline-block";
    }
  }

  updateScreensaverRatingHud();
  if (document.getElementById("rating-ui")?.style.display === "block") {
    renderRatingView();
  }
}

const btnToggleMyRating = document.getElementById("btn-toggle-my-rating");
if (btnToggleMyRating) {
  btnToggleMyRating.addEventListener("click", () => {
    hideMyRating = !hideMyRating;
    try { chrome.storage.local.set({ hideMyRating }); } catch (e) {}
    updateRatingVisibilityUI();
  });
}

async function recordPromoCopyForRating() {
  if (!managerName) return;
  const todayStr = getTodayDateDDMMYYYY();
  if (!ratingTracker || ratingTracker.date !== todayStr) {
    ratingTracker = { date: todayStr, ids: [], timestamps: [] };
  }

  const cleanId = extractDigitsOnly(pageLicenseID);
  const keyId = (cleanId && pageLicenseID !== "Axtarılır..." && pageLicenseID !== "Tapılmadı") ? cleanId : `NOID_${Date.now()}`;
  if (ratingTracker.ids.includes(keyId)) return;

  ratingTracker.ids.push(keyId);
  ratingTracker.timestamps.push(Date.now());
  try { chrome.storage.local.set({ savedRatingTracker: ratingTracker }); } catch (e) {}

  const count = ratingTracker.ids.length;
  const speed = calculateActiveSpeed(ratingTracker.timestamps, count);
  myRatingSummary.count = Math.max(myRatingSummary.count || 0, count);
  myRatingSummary.speed = speed;
  updateScreensaverRatingHud();

  try {
    await fetch(FEEDBACK_SERVER_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "logRating", user: managerName, count, speed, date: todayStr })
    });
    setTimeout(refreshTopRatingPill, 1200);
  } catch (e) {}
}

async function fetchRatingSheetData(forceNetwork = false) {
  const csv = await fetchCsv(RATING_CSV_URL, forceNetwork);
  const matrix = parseCsvMatrix(csv);
  const todayStr = getTodayDateDDMMYYYY();
  const recordText = (matrix && matrix[1] && matrix[1][5]) ? String(matrix[1][5]).trim() : "";
  const rows = [];

  for (let i = 1; i < matrix.length; i++) {
    const r = matrix[i] || [];
    const name = String(r[1] || "").trim();
    if (!name) continue;
    const dateVal = String(r[4] || "").trim();
    if (dateVal && dateVal !== todayStr) continue;
    rows.push({
      rank: parseInt(r[0], 10) || i,
      name,
      count: parseInt(r[2], 10) || 0,
      speed: String(r[3] || "0 / saat").trim(),
      date: dateVal || todayStr,
      shift: getTodayShiftForUserName(name)
    });
  }

  rows.sort((a, b) => (b.count !== a.count ? b.count - a.count : (parseFloat(b.speed) || 0) - (parseFloat(a.speed) || 0)));
  ratingState.recordText = recordText;
  ratingState.rows = rows;
  return ratingState;
}

async function refreshTopRatingPill() {
  const pill = document.getElementById("top-rank-pill");
  if (!managerName) return;
  try {
    await ensureScheduleLoaded(false);
    const data = await fetchRatingSheetData(false);
    const myShift = getTodayShiftForUserName(managerName);
    const sameShiftRows = data.rows.filter(r => r.shift === myShift);
    const myIdx = sameShiftRows.findIndex(r => normName(r.name) === normName(managerName));
    if (myIdx !== -1) {
      const meRow = sameShiftRows[myIdx];
      myRatingSummary = {
        rankText: `#${myIdx + 1}`,
        count: meRow.count || 0,
        speed: meRow.speed || "0 / saat",
        shift: myShift
      };
      if (pill) {
        pill.textContent = myRatingSummary.rankText;
        pill.style.display = hideMyRating ? "none" : "inline-block";
      }
    } else {
      myRatingSummary.rankText = "—";
      myRatingSummary.shift = myShift;
      if (pill) pill.style.display = "none";
    }
    updateScreensaverRatingHud();
  } catch (e) {}
}

function renderRatingView() {
  const recBox = document.getElementById("rating-record-box");
  const tabsBox = document.getElementById("rating-shift-tabs");
  const listBox = document.getElementById("rating-list-box");
  if (!listBox || !tabsBox) return;

  if (recBox) {
    if (ratingState.recordText) {
      recBox.innerHTML = `👑 <b>Rekord:</b> ${escapeHtml(ratingState.recordText)}`;
      recBox.style.display = "block";
    } else recBox.style.display = "none";
  }

  const myShift = getTodayShiftForUserName(managerName);
  const shiftsSet = new Set();
  if (myShift && myShift !== "Digər") shiftsSet.add(myShift);
  ratingState.rows.forEach(r => { if (r.shift) shiftsSet.add(r.shift); });
  const shiftList = Array.from(shiftsSet).sort();

  if (ratingState.selectedShift === "AUTO") {
    ratingState.selectedShift = (myShift && shiftList.includes(myShift)) ? myShift : (shiftList[0] || "ALL");
  }

  tabsBox.innerHTML = "";
  [...shiftList, "ALL"].forEach(sh => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "rating-shift-tab" + (ratingState.selectedShift === sh ? " active" : "");
    btn.textContent = sh === "ALL" ? "🌐 Hamısı" : (sh === myShift ? `⭐ ${sh} (Mənim)` : `🕒 ${sh}`);
    btn.onclick = () => { ratingState.selectedShift = sh; renderRatingView(); };
    tabsBox.appendChild(btn);
  });

  const filtered = ratingState.selectedShift === "ALL" ? ratingState.rows : ratingState.rows.filter(r => r.shift === ratingState.selectedShift);
  if (filtered.length === 0) {
    listBox.innerHTML = `<div class="info-box" style="text-align:center;">Bu gün bu smen üzrə hələ qeyd yoxdur.</div>`;
    return;
  }

  const myNorm = normName(managerName);
  listBox.innerHTML = filtered.map((row, idx) => {
    const medal = idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `#${idx + 1}`;
    const isMe = myNorm && normName(row.name) === myNorm;
    const maskedMe = isMe && hideMyRating;
    return `<div class="rating-row ${isMe ? "me" : ""}">
      <div class="rating-rank">${maskedMe ? "🙈" : medal}</div>
      <div class="rating-name">
        ${escapeHtml(row.name)}
        <div style="font-size:9.5px; color:var(--info-text); font-weight:600;">Smen: ${escapeHtml(row.shift)}</div>
      </div>
      <div class="rating-meta">
        <div class="rating-count-badge">${maskedMe ? "Gizli" : `${row.count} ID`}</div>
        <div class="rating-speed-txt">${maskedMe ? "🙈 •••" : `⚡ ${escapeHtml(row.speed)}`}</div>
      </div>
    </div>`;
  }).join("");
}

async function openRatingUI(forceRefresh = false) {
  showScreen("rating-ui");
  updateRatingVisibilityUI();
  const listBox = document.getElementById("rating-list-box");
  if (!csvCache[RATING_CSV_URL] && listBox) {
    listBox.innerHTML = `<div class="info-box" style="text-align:center;">⏳ Reyting yüklənir...</div>`;
  }
  try {
    await ensureScheduleLoaded(forceRefresh);
    await fetchRatingSheetData(forceRefresh);
    ratingState.selectedShift = "AUTO";
    renderRatingView();
    refreshTopRatingPill();
  } catch (err) {
    if (listBox) listBox.innerHTML = `<div class="info-box" style="color:var(--btn-danger);">❌ Yüklənmədi: ${escapeHtml(err.message)}</div>`;
  }
}

const btnOpenRating = document.getElementById("btn-open-rating");
if (btnOpenRating) btnOpenRating.addEventListener("click", () => openRatingUI(false));
const btnRefreshRating = document.getElementById("btn-refresh-rating");
if (btnRefreshRating) btnRefreshRating.addEventListener("click", () => openRatingUI(true));
const btnCloseRating = document.getElementById("close-rating-btn");
if (btnCloseRating) btnCloseRating.addEventListener("click", () => showScreen("main-ui"));

// ============================================================
// 📚 MƏLUMAT & LİNKLƏR MODULU (Update Sheet I5:J100)
// ============================================================
async function loadInfoListSilent(forceNetwork = false) {
  const listBox = document.getElementById("info-list-box");
  const csv = await fetchCsv(WHATSNEW_CSV_URL, forceNetwork);
  const matrix = parseCsvMatrix(csv);
  const items = [];
  for (let r = 4; r < Math.min(100, matrix.length); r++) {
    const row = matrix[r] || [];
    const title = String(row[8] || "").trim();
    const link = String(row[9] || "").trim();
    if (title || link) items.push({ title: title || link, link });
  }
  if (!listBox) return;
  if (items.length === 0) {
    listBox.innerHTML = `<div class="info-box" style="text-align:center;">Hələ heç bir məlumat əlavə edilməyib.</div>`;
    return;
  }
  listBox.innerHTML = items.map(it => {
    const safeHref = /^https?:\/\//i.test(it.link) ? it.link : (it.link ? `https://${it.link}` : "#");
    return `<div class="info-link-card">
      <div style="flex:1; min-width:0;">
        <div class="info-link-title">${escapeHtml(it.title)}</div>
        ${it.link ? `<div class="info-link-url">${escapeHtml(it.link)}</div>` : ""}
      </div>
      ${it.link ? `<a class="info-open-btn" href="${escapeHtml(safeHref)}" target="_blank" rel="noopener noreferrer">Aç ↗</a>` : ""}
    </div>`;
  }).join("");
}

async function openInfoUI(forceRefresh = false) {
  showScreen("info-ui");
  const listBox = document.getElementById("info-list-box");
  const msgEl = document.getElementById("info-status-msg");
  if (msgEl && !forceRefresh) msgEl.textContent = "";
  if (!csvCache[WHATSNEW_CSV_URL] && listBox) {
    listBox.innerHTML = `<div class="info-box" style="text-align:center;">⏳ Məlumatlar yüklənir...</div>`;
  }
  try {
    await loadInfoListSilent(forceRefresh);
  } catch (err) {
    if (listBox) listBox.innerHTML = `<div class="info-box" style="color:var(--btn-danger);">❌ Yüklənmədi: ${escapeHtml(err.message)}</div>`;
  }
}

const btnOpenInfo = document.getElementById("btn-open-info");
if (btnOpenInfo) btnOpenInfo.addEventListener("click", () => openInfoUI(false));
const btnRefreshInfo = document.getElementById("btn-refresh-info");
if (btnRefreshInfo) btnRefreshInfo.addEventListener("click", () => openInfoUI(true));
const btnCloseInfo = document.getElementById("close-info-btn");
if (btnCloseInfo) btnCloseInfo.addEventListener("click", () => showScreen("main-ui"));

const btnAddInfo = document.getElementById("btn-add-info");
if (btnAddInfo) {
  btnAddInfo.addEventListener("click", async () => {
    const titleInp = document.getElementById("info-title-input");
    const linkInp = document.getElementById("info-link-input");
    const msgEl = document.getElementById("info-status-msg");
    const title = titleInp ? titleInp.value.trim() : "";
    const link = linkInp ? linkInp.value.trim() : "";

    if (!title || !link) {
      if (msgEl) { msgEl.style.color = "var(--btn-danger)"; msgEl.textContent = "⚠️ Məlumatın adını və linki daxil edin."; }
      return;
    }

    btnAddInfo.disabled = true;
    if (msgEl) { msgEl.style.color = "var(--ticket-ink)"; msgEl.textContent = "⏳ Əlavə edilir..."; }

    try {
      const resp = await fetch(FEEDBACK_SERVER_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "addInfo", title, link })
      });
      if (!resp.ok) throw new Error("Server status " + resp.status);
      if (titleInp) titleInp.value = "";
      if (linkInp) linkInp.value = "";
      if (msgEl) { msgEl.style.color = "var(--success-green)"; msgEl.textContent = "✅ Əlavə edildi! (Google keşi yeniləndikcə görünəcək)"; }
      setTimeout(() => loadInfoListSilent(true), 1200);
    } catch (err) {
      if (msgEl) { msgEl.style.color = "var(--btn-danger)"; msgEl.textContent = "❌ Xəta: " + err.message; }
    } finally {
      btnAddInfo.disabled = false;
    }
  });
}

// ============================================================
// 📊 GÜNDƏLİK PERFORMANS MODULU
// ============================================================
function getTodayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function trackDailyIdVisit(rawId) {
  const cleanId = extractDigitsOnly(rawId);
  if (!cleanId) return;
  const todayKey = getTodayKey();
  if (!dailyPerfLog || typeof dailyPerfLog !== "object") dailyPerfLog = {};
  if (!Array.isArray(dailyPerfLog[todayKey])) dailyPerfLog[todayKey] = [];
  if (!dailyPerfLog[todayKey].includes(cleanId)) {
    dailyPerfLog[todayKey].push(cleanId);
    const keys = Object.keys(dailyPerfLog).sort();
    while (keys.length > 60) delete dailyPerfLog[keys.shift()];
    try { chrome.storage.local.set({ savedDailyPerfLog: dailyPerfLog }); } catch (e) {}
  }
  renderDailyPerf();
}

function renderDailyPerf() {
  const todayKey = getTodayKey();
  const dateBadge = document.getElementById("perf-today-date");
  const todayEl = document.getElementById("perf-today-count");
  const avgEl = document.getElementById("perf-avg-count");
  const diffEl = document.getElementById("perf-diff-pct");
  if (!todayEl || !avgEl || !diffEl) return;

  if (dateBadge) {
    const [y, m, d] = todayKey.split("-");
    dateBadge.textContent = `${d}.${m}.${y}`;
  }

  const log = dailyPerfLog && typeof dailyPerfLog === "object" ? dailyPerfLog : {};
  const todayCount = Array.isArray(log[todayKey]) ? log[todayKey].length : 0;
  const allDays = Object.keys(log).filter(k => Array.isArray(log[k]) && log[k].length > 0);
  const otherDays = allDays.filter(k => k !== todayKey);

  const totalAll = allDays.reduce((sum, k) => sum + log[k].length, 0);
  const avgAll = allDays.length > 0 ? totalAll / allDays.length : todayCount;

  todayEl.textContent = String(todayCount);
  avgEl.textContent = avgAll % 1 === 0 ? String(avgAll) : avgAll.toFixed(1);

  diffEl.classList.remove("up", "down", "accent");
  if (otherDays.length === 0) {
    diffEl.textContent = "—";
  } else {
    const otherAvg = otherDays.reduce((sum, k) => sum + log[k].length, 0) / otherDays.length;
    if (otherAvg <= 0) {
      diffEl.textContent = todayCount > 0 ? "+100%" : "0%";
      if (todayCount > 0) diffEl.classList.add("up");
    } else {
      const pct = Math.round(((todayCount - otherAvg) / otherAvg) * 100);
      if (pct > 0) { diffEl.textContent = `+${pct}%`; diffEl.classList.add("up"); }
      else if (pct < 0) { diffEl.textContent = `${pct}%`; diffEl.classList.add("down"); }
      else { diffEl.textContent = "0%"; }
    }
  }
}

// ============================================================
// 📋 QEYDLƏR MODULU
// ============================================================
let nqIsChecking = false;
let nqFolderActionMode = null;

function askParentFrame(msgObj, expectedReplyType, timeoutMs = 1500) {
  return new Promise((resolve) => {
    const handler = (ev) => {
      if (ev.source !== window.parent || !ev.data || ev.data.type !== expectedReplyType) return;
      window.removeEventListener("message", handler); clearTimeout(tm); resolve(ev.data);
    };
    const tm = setTimeout(() => { window.removeEventListener("message", handler); resolve(null); }, timeoutMs);
    window.addEventListener("message", handler);
    window.parent.postMessage(msgObj, "*");
  });
}

function readClipboardInPanel() {
  return new Promise(async (resolve) => {
    try {
      const ta = document.createElement("textarea");
      ta.style.cssText = "position:fixed; top:-9999px; left:-9999px; opacity:0;";
      document.body.appendChild(ta); ta.focus();
      const ok = document.execCommand("paste"), val = ta.value;
      ta.remove();
      if (ok && val && val.trim()) return resolve(val.trim());
    } catch (e) {}
    try { const clip = await navigator.clipboard.readText(); if (clip && clip.trim()) return resolve(clip.trim()); } catch (e) {}
    resolve("");
  });
}

function nqPlayBeep(isErr = false) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)(), osc = ctx.createOscillator(), g = ctx.createGain();
    osc.connect(g); g.connect(ctx.destination); osc.type = isErr ? "sawtooth" : "sine";
    osc.frequency.setValueAtTime(isErr ? 280 : 880, ctx.currentTime); g.gain.setValueAtTime(0.08, ctx.currentTime);
    osc.start(); osc.stop(ctx.currentTime + 0.14);
  } catch (e) {}
}

function nqShowToast(msg, isError = false) {
  nqPlayBeep(isError);
  const el = document.getElementById("nq-toast"); if (!el) return;
  el.textContent = msg; el.style.display = "block";
  el.style.background = isError ? "rgba(180, 68, 60, 0.14)" : "rgba(47, 111, 94, 0.14)";
  el.style.color = isError ? "var(--btn-danger)" : "var(--success-green)";
  clearTimeout(el._tm); el._tm = setTimeout(() => { el.style.display = "none"; }, 2600);
}

function nqInit() {
  chrome.storage.local.get(['folders', 'activeFolder', 'folderNotes'], (res) => {
    if (!res.folders || res.folders.length === 0) {
      const defaultFolders = [{ id: 'f_1', name: 'Əsas' }, { id: 'f_2', name: 'Arxiv' }];
      chrome.storage.local.set({ folders: defaultFolders, activeFolder: 'f_1', folderNotes: { f_1: [], f_2: [] } }, () => { nqRenderFolders(); nqLoadNotes(); });
    } else { nqRenderFolders(); nqLoadNotes(); }
  });
  const folderTabs = document.getElementById('nq-folder-tabs');
  if (folderTabs && !folderTabs._wheelBound) {
    folderTabs._wheelBound = true;
    folderTabs.addEventListener('wheel', (e) => { if (e.deltaY !== 0) { e.preventDefault(); folderTabs.scrollLeft += e.deltaY; } });
  }
}

function nqRenderFolders() {
  chrome.storage.local.get(['folders', 'activeFolder'], (res) => {
    const f = res.folders || [], active = res.activeFolder, bar = document.getElementById('nq-folder-tabs');
    if (!bar) return; bar.innerHTML = '';
    f.forEach(folder => {
      const btn = document.createElement('button'); btn.type = 'button';
      btn.className = 'nq-folder-tab' + (folder.id === active ? ' active' : ''); btn.innerText = folder.name;
      btn.onclick = () => { chrome.storage.local.set({ activeFolder: folder.id }, () => { nqRenderFolders(); nqLoadNotes(); }); };
      bar.appendChild(btn);
    });
  });
}

function nqLoadNotes() {
  chrome.storage.local.get(['folderNotes', 'activeFolder'], (result) => {
    const list = document.getElementById('nq-note-list'); if (!list) return; list.innerHTML = '';
    const active = result.activeFolder, fNotes = result.folderNotes || {}, notes = fNotes[active] || [];
    if (notes.length === 0) { list.innerHTML = '<div style="text-align:center; color:var(--info-text); padding:16px 0; font-size:12px;">Bu papkada hələ ki ID yoxdur...</div>'; return; }

    notes.map((text, originalIndex) => ({ text, originalIndex })).reverse().forEach((item) => {
      const li = document.createElement('li'); li.className = 'nq-note-item';
      const span = document.createElement('span'); span.textContent = item.text; span.className = 'nq-note-text'; span.title = "CRM-də axtarmaq üçün klikləyin";
      span.onclick = () => {
        let pure = item.text.replace(/^\[.*?\]\s*/, '');
        if (pure.includes("ID:")) pure = pure.split("|")[0].replace("ID:", "").trim();
        copyAndSearchIdInCRM(pure, null); nqShowToast(`🔍 Axtarılır: ${pure}`);
      };
      const actionDiv = document.createElement('div'); actionDiv.className = 'nq-note-actions';
      const copyBtn = document.createElement('button'); copyBtn.type = 'button'; copyBtn.innerHTML = '📋'; copyBtn.className = 'nq-note-btn'; copyBtn.title = "Kopyala";
      copyBtn.onclick = () => { let textToCopy = item.text.replace(/^\[.*?\]\s*/, ''); if (textToCopy.includes("ID:")) textToCopy = textToCopy.split("|")[0].replace("ID:", "").trim(); təhlükəsizKopyala(textToCopy, copyBtn); };
      const delBtn = document.createElement('button'); delBtn.type = 'button'; delBtn.innerHTML = '🗑️'; delBtn.className = 'nq-note-btn'; delBtn.title = "Sil";
      delBtn.onclick = () => { chrome.storage.local.get(['folderNotes', 'activeFolder'], (res) => { const act = res.activeFolder, fn = res.folderNotes || {}; if (fn[act]) fn[act].splice(item.originalIndex, 1); chrome.storage.local.set({ folderNotes: fn }, nqLoadNotes); }); };
      actionDiv.appendChild(copyBtn); actionDiv.appendChild(delBtn); li.appendChild(span); li.appendChild(actionDiv); list.appendChild(li);
    });
  });
}

function nqAddItems(itemsArr) {
  const cleanItems = (itemsArr || []).map(s => String(s).replace(/^ID:\s*/i, "").trim()).filter(Boolean);
  if (cleanItems.length === 0) return;
  chrome.storage.local.get(['folders', 'folderNotes', 'activeFolder'], (res) => {
    let folders = res.folders, active = res.activeFolder, fNotes = res.folderNotes || {};
    if (!folders || folders.length === 0) { folders = [{ id: 'f_1', name: 'Əsas' }, { id: 'f_2', name: 'Arxiv' }]; active = 'f_1'; fNotes = { f_1: [], f_2: [] }; }
    if (!active || !folders.some(f => f.id === active)) active = folders[0].id;
    const notes = fNotes[active] || []; let added = 0;
    cleanItems.forEach(cleanId => {
      const exists = notes.some(n => n.replace(/^\[.*?\]\s*/, '').replace(/^ID:\s*/i, '').split('|')[0].trim() === cleanId);
      if (!exists) { notes.push(`ID: ${cleanId}`); added++; }
    });
    fNotes[active] = notes;
    chrome.storage.local.set({ folders, activeFolder: active, folderNotes: fNotes }, () => {
      if (added > 0) nqShowToast(`✅ ${added} yeni ID əlavə edildi!`); else nqShowToast("⚠️ Bu ID artıq siyahıdadır!", true);
      nqLoadNotes();
    });
  });
}

async function nqDoCopy() {
  const splitItems = (str) => String(str || "").split(/[\r\n\t,;]+/).map(s => s.trim()).filter(Boolean);
  if (window.self !== window.top) {
    const r = await askParentFrame({ type: "NQ_COPY" }, "NQ_COPY_RESULT", 1000);
    if (r && Array.isArray(r.items) && r.items.length > 0) { nqAddItems(r.items); return; }
  }
  const preClip = await readClipboardInPanel();
  const res = await new Promise((resolve) => { chrome.runtime.sendMessage({ action: "nqCopy", clipItems: splitItems(preClip) }, (ans) => resolve(ans || null)); });
  if (res && res.ok) { nqShowToast(res.msg || "✅ Əlavə edildi!"); nqLoadNotes(); return; }
  const postClip = await readClipboardInPanel();
  if (postClip && postClip !== preClip) { nqAddItems(splitItems(postClip)); return; }
  nqShowToast((res && res.msg) ? res.msg : "⚠️ Seçilmiş mətn və ya ID tapılmadı!", true);
}

async function nqDoPaste() {
  const res = await new Promise((resolve) => { chrome.runtime.sendMessage({ action: "nqPaste" }, (ans) => resolve(ans || null)); });
  if (res && res.ok) { nqShowToast(res.msg || "✅ Yapışdırıldı!"); nqLoadNotes(); }
  else nqShowToast((res && res.msg) ? res.msg : "❌ Axtarış xanası tapılmadı!", true);
}

async function nqStartStatusCheck() {
  if (nqIsChecking) return;
  const res = await new Promise(r => chrome.storage.local.get(['folderNotes', 'activeFolder'], r));
  const active = res.activeFolder, notes = (res.folderNotes || {})[active] || [];
  if (notes.length === 0) { nqShowToast("⚠️ Bu papka boşdur!", true); return; }
  const forceRecheck = notes.every(n => n.includes("[")); nqIsChecking = true;
  const sBtn = document.getElementById("nq-btn-start"), stBtn = document.getElementById("nq-btn-stop");
  if (sBtn) sBtn.style.display = "none"; if (stBtn) stBtn.style.display = "inline-block";
  nqShowToast("⏳ Status yoxlanışı başladı...");

  try {
    for (let i = 0; i < notes.length; i++) {
      if (!nqIsChecking) break;
      const note = notes[i]; if (note.includes("[") && !forceRecheck) continue;
      let pureId = note.replace(/^\[.*?\]\s*/, ''); pureId = pureId.includes("ID:") ? pureId.split("|")[0].replace("ID:", "").trim() : pureId.trim();
      const ans = await new Promise((resolve) => { chrome.runtime.sendMessage({ action: "nqCheckSingleStatus", id: pureId }, (r) => resolve(r || { status: "Tapılmadı" })); });
      if (!nqIsChecking) break;
      const statusValue = (ans && ans.status) ? ans.status : "Tapılmadı";
      const freshRes = await new Promise(r => chrome.storage.local.get(['folders', 'folderNotes'], r));
      const fArr = freshRes.folders || [], fn = freshRes.folderNotes || {}, freshNotes = fn[active] || [];
      let updatedNote = "";
      for (let j = 0; j < freshNotes.length; j++) {
        const checkNote = freshNotes[j]; let checkId = checkNote.replace(/^\[.*?\]\s*/, ''); checkId = checkId.includes("ID:") ? checkId.split("|")[0].replace("ID:", "").trim() : checkId.trim();
        if (checkId === pureId) { updatedNote = `[${statusValue}] ${checkNote.replace(/^\[.*?\]\s*/, '')}`; freshNotes[j] = updatedNote; break; }
      }
      let catFolder = fArr.find(f => f.name === statusValue), catFolderId;
      if (!catFolder) { catFolderId = 'f_' + Date.now() + '_' + Math.floor(Math.random() * 1000); fArr.push({ id: catFolderId, name: statusValue }); fn[catFolderId] = []; } else catFolderId = catFolder.id;
      if (updatedNote) {
        const existsInCat = (fn[catFolderId] || []).some(n => { let nId = n.replace(/^\[.*?\]\s*/, ''); nId = nId.includes("ID:") ? nId.split("|")[0].replace("ID:", "").trim() : nId.trim(); return nId === pureId; });
        if (!existsInCat) fn[catFolderId].push(updatedNote);
      }
      fn[active] = freshNotes;
      await new Promise(r => chrome.storage.local.set({ folders: fArr, folderNotes: fn }, r));
    }
  } catch (err) { nqShowToast("❌ Xəta: " + err.message, true); }
  finally { nqIsChecking = false; if (sBtn) sBtn.style.display = "inline-block"; if (stBtn) stBtn.style.display = "none"; nqShowToast("✅ Status yoxlanışı bitdi!"); }
}

const btnOpenNotes = document.getElementById("btn-open-notes");
if (btnOpenNotes) btnOpenNotes.addEventListener("click", () => { showScreen("notes-ui"); nqInit(); });
const btnCloseNotes = document.getElementById("close-notes-btn");
if (btnCloseNotes) btnCloseNotes.addEventListener("click", () => { showScreen("main-ui"); });
const nqBtnCopy = document.getElementById("nq-btn-copy"); if (nqBtnCopy) nqBtnCopy.addEventListener("click", nqDoCopy);
const nqBtnPaste = document.getElementById("nq-btn-paste"); if (nqBtnPaste) nqBtnPaste.addEventListener("click", nqDoPaste);
const nqBtnStart = document.getElementById("nq-btn-start"); if (nqBtnStart) nqBtnStart.addEventListener("click", nqStartStatusCheck);
const nqBtnStop = document.getElementById("nq-btn-stop"); if (nqBtnStop) nqBtnStop.addEventListener("click", () => { nqIsChecking = false; if (nqBtnStart) nqBtnStart.style.display = "inline-block"; nqBtnStop.style.display = "none"; nqShowToast("⏹ Yoxlama dayandırıldı."); });

const nqManualInp = document.getElementById("nq-manual-input"), nqManualAdd = document.getElementById("nq-manual-add-btn");
if (nqManualAdd && nqManualInp) {
  const addManual = () => { if (nqManualInp.value.trim()) { nqAddItems(nqManualInp.value.split(/[\r\n\t,;]+/)); nqManualInp.value = ""; } };
  nqManualAdd.addEventListener("click", addManual); nqManualInp.addEventListener("keydown", (e) => { if (e.key === "Enter") addManual(); });
}

const nqInlineBox = document.getElementById("nq-inline-folder-box"), nqFolderInp = document.getElementById("nq-folder-name-inp"), nqFolderSave = document.getElementById("nq-folder-save-btn"), nqFolderCancel = document.getElementById("nq-folder-cancel-btn");
if (nqFolderCancel) nqFolderCancel.addEventListener("click", () => { if (nqInlineBox) nqInlineBox.style.display = "none"; nqFolderActionMode = null; });
if (nqFolderSave) {
  const submitFolder = () => {
    const val = nqFolderInp ? nqFolderInp.value.trim() : ""; if (!val) return;
    if (nqFolderActionMode === "add") {
      chrome.storage.local.get(['folders', 'folderNotes'], (res) => {
        const f = res.folders || [], fn = res.folderNotes || {}, newId = 'f_' + Date.now();
        f.push({ id: newId, name: val }); fn[newId] = [];
        chrome.storage.local.set({ folders: f, folderNotes: fn, activeFolder: newId }, () => { if (nqInlineBox) nqInlineBox.style.display = "none"; nqRenderFolders(); nqLoadNotes(); });
      });
    } else if (nqFolderActionMode === "edit") {
      chrome.storage.local.get(['folders', 'activeFolder'], (res) => {
        const f = res.folders || [], current = f.find(x => x.id === res.activeFolder);
        if (current) { current.name = val; chrome.storage.local.set({ folders: f }, () => { if (nqInlineBox) nqInlineBox.style.display = "none"; nqRenderFolders(); }); }
      });
    }
  };
  nqFolderSave.addEventListener("click", submitFolder);
  if (nqFolderInp) nqFolderInp.addEventListener("keydown", (e) => { if (e.key === "Enter") submitFolder(); });
}
const nqAddFolder = document.getElementById("nq-add-folder");
if (nqAddFolder) nqAddFolder.addEventListener("click", () => { nqFolderActionMode = "add"; if (nqFolderInp) { nqFolderInp.value = ""; nqFolderInp.placeholder = "Yeni papkanın adı..."; } if (nqInlineBox) { nqInlineBox.style.display = "flex"; if (nqFolderInp) nqFolderInp.focus(); } });
const nqEditFolder = document.getElementById("nq-edit-folder");
if (nqEditFolder) nqEditFolder.addEventListener("click", () => { chrome.storage.local.get(['folders', 'activeFolder'], (res) => { const current = (res.folders || []).find(x => x.id === res.activeFolder); if (current && nqInlineBox && nqFolderInp) { nqFolderActionMode = "edit"; nqFolderInp.value = current.name; nqInlineBox.style.display = "flex"; nqFolderInp.focus(); } }); });
const nqDelFolder = document.getElementById("nq-del-folder");
if (nqDelFolder) nqDelFolder.addEventListener("click", () => {
  chrome.storage.local.get(['folders', 'activeFolder', 'folderNotes'], (res) => {
    const f = res.folders || [], active = res.activeFolder;
    if (f.length <= 1) { nqShowToast("⚠️ Ən azı 1 papka qalmalıdır!", true); return; }
    if (nqDelFolder.getAttribute("data-confirm") !== "1") { nqDelFolder.setAttribute("data-confirm", "1"); nqShowToast("❓ Silmək üçün 🗑️ düyməsinə yenidən basın", true); setTimeout(() => nqDelFolder.removeAttribute("data-confirm"), 2500); return; }
    nqDelFolder.removeAttribute("data-confirm");
    const newF = f.filter(x => x.id !== active), fn = res.folderNotes || {}; delete fn[active];
    chrome.storage.local.set({ folders: newF, folderNotes: fn, activeFolder: newF[0].id }, () => { nqRenderFolders(); nqLoadNotes(); });
  });
});
const nqClearAll = document.getElementById("nq-clear-all");
if (nqClearAll) nqClearAll.addEventListener("click", () => {
  if (nqClearAll.getAttribute("data-confirm") !== "1") { nqClearAll.setAttribute("data-confirm", "1"); nqClearAll.innerText = "Əminsiniz? (Yenidən basın)"; setTimeout(() => { nqClearAll.removeAttribute("data-confirm"); nqClearAll.innerText = "Bu Papkanı Təmizlə"; }, 2500); return; }
  nqClearAll.removeAttribute("data-confirm"); nqClearAll.innerText = "Bu Papkanı Təmizlə";
  chrome.storage.local.get(['folderNotes', 'activeFolder'], (res) => { const fn = res.folderNotes || {}; fn[res.activeFolder] = []; chrome.storage.local.set({ folderNotes: fn }, nqLoadNotes); });
});

// ============================================================
// 🎯 AYLİQ PLAN MODULU
// ============================================================
function getRemainingDaysInMonth() {
  const now = new Date();
  const totalDays = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  return Math.max(1, totalDays - now.getDate() + 1);
}

function buildDailyTargetHtml(evalRes) {
  if (evalRes.validPlan <= 0) return "";
  const daysLeft = getRemainingDaysInMonth();
  if (evalRes.remaining <= 0) {
    return `<div class="plan-daily-badge"><span>📅 Ay sonuna (${daysLeft} gün):</span><strong style="color:var(--success-green);">100% tamamlandı ✅</strong></div>`;
  }
  const perDay = evalRes.remaining / daysLeft;
  const perDayStr = perDay % 1 === 0 ? String(perDay) : perDay.toFixed(1);
  return `<div class="plan-daily-badge"><span>📅 100% üçün gündəlik (${daysLeft} gün qalıb):</span><strong style="color:var(--ticket-ink);">${perDayStr} ədəd / gün</strong></div>`;
}

function mergePlanConfig(saved) {
  const base = JSON.parse(JSON.stringify(defaultPlanConfig));
  if (!saved || typeof saved !== "object") return base;
  if (saved.baseSalary !== undefined) base.baseSalary = saved.baseSalary;
  if (saved.up) { if (saved.up.plan !== undefined) base.up.plan = saved.up.plan; if (saved.up.done !== undefined) base.up.done = saved.up.done; if (Array.isArray(saved.up.tiers) && saved.up.tiers.length > 0) base.up.tiers = saved.up.tiers; }
  if (saved.reactivation) { if (saved.reactivation.plan !== undefined) base.reactivation.plan = saved.reactivation.plan; if (saved.reactivation.done !== undefined) base.reactivation.done = saved.reactivation.done; if (Array.isArray(saved.reactivation.tiers) && saved.reactivation.tiers.length > 0) base.reactivation.tiers = saved.reactivation.tiers; }
  if (saved.qc) { if (saved.qc.value !== undefined) base.qc.value = saved.qc.value; if (Array.isArray(saved.qc.tiers) && saved.qc.tiers.length > 0) base.qc.tiers = saved.qc.tiers; }
  return base;
}
function savePlanConfig() { try { chrome.storage.local.set({ savedPlanConfig: planConfig }); } catch (e) {} }

function evaluateRatioPlan(planRaw, doneRaw, tiers) {
  const sorted = [...tiers].map(t => ({ targetPct: parseFloat(t.targetPct) || 0, salaryPct: parseFloat(t.salaryPct) || 0 })).filter(t => t.targetPct > 0).sort((a, b) => a.targetPct - b.targetPct);
  const planNum = parseFloat(planRaw), doneNum = parseFloat(doneRaw);
  const validPlan = !isNaN(planNum) && planNum > 0 ? planNum : 0, validDone = !isNaN(doneNum) && doneNum >= 0 ? doneNum : 0;
  const ratioPct = validPlan > 0 ? (validDone / validPlan) * 100 : 0;
  let matched = null; for (const tr of sorted) { if (ratioPct >= tr.targetPct - 0.0001) matched = tr; }
  const remaining = Math.max(0, validPlan - validDone);
  const nextTier = sorted.find(tr => ratioPct < tr.targetPct - 0.0001) || null;
  const nextNeeded = (nextTier && validPlan > 0) ? Math.max(0, Math.ceil((nextTier.targetPct / 100) * validPlan - validDone)) : 0;
  return { sorted, validPlan, validDone, ratioPct, remaining, matchedTierPct: matched ? matched.targetPct : 0, salaryPct: matched ? matched.salaryPct : 0, nextTier, nextNeeded };
}

function evaluateQcTier(qcVal, tiers) {
  const sorted = [...tiers].map(t => ({ threshold: parseFloat(t.threshold) || 0, targetPct: parseFloat(t.targetPct) || 0, salaryPct: parseFloat(t.salaryPct) || 0 })).filter(t => t.threshold > 0).sort((a, b) => a.threshold - b.threshold);
  if (qcVal === "" || qcVal === null || isNaN(parseFloat(qcVal))) return { sorted, targetPct: 0, salaryPct: 0 };
  const num = parseFloat(qcVal); let matched = null; for (const t of sorted) { if (num >= t.threshold) matched = t; }
  return { sorted, targetPct: matched ? matched.targetPct : 0, salaryPct: matched ? matched.salaryPct : 0 };
}

function openPlanUI() {
  chrome.storage.local.get(["savedPlanConfig"], (items) => {
    if (items.savedPlanConfig) planConfig = mergePlanConfig(items.savedPlanConfig);
    renderPlanView();
    showScreen("plan-ui");
  });
}

function renderPlanView() {
  const dashBox = document.getElementById("plan-dashboard-content"), editBox = document.getElementById("plan-editor-container");
  if (!dashBox || !editBox) return;
  const upEval = evaluateRatioPlan(planConfig.up.plan, planConfig.up.done, planConfig.up.tiers);
  const reactEval = evaluateRatioPlan(planConfig.reactivation.plan, planConfig.reactivation.done, planConfig.reactivation.tiers);
  const qcEval = evaluateQcTier(planConfig.qc.value, planConfig.qc.tiers);
  const totalSalaryPct = upEval.salaryPct + reactEval.salaryPct + qcEval.salaryPct;
  const rawSal = parseFloat(planConfig.baseSalary), validSal = !isNaN(rawSal) && rawSal > 0 ? rawSal : 0;
  const bonusAmount = validSal * (totalSalaryPct / 100), estimatedTotalEarnings = validSal + bonusAmount;

  const buildMetricCardHtml = (key, title, cfgObj, evalRes) => {
    const barPct = Math.min(100, Math.round(evalRes.ratioPct));
    const isHit = evalRes.validPlan > 0 && evalRes.validDone >= evalRes.validPlan;
    let noteHtml = "";
    if (evalRes.validPlan <= 0) noteHtml = `<span style="opacity:0.75;">Plan və etdiyiniz sayı daxil edin.</span>`;
    else if (evalRes.remaining > 0) noteHtml = `100% plana qalıb: <strong style="color:var(--hist-accent);">${evalRes.remaining} ədəd</strong>`;
    else if (evalRes.nextTier) noteHtml = `✅ 100% tamamlandı! Növbəti pilləyə (<b>${evalRes.nextTier.targetPct}%</b> → +${evalRes.nextTier.salaryPct}% Salary): <strong style="color:var(--success-green);">${evalRes.nextNeeded} ədəd</strong>`;
    else noteHtml = `🏆 Maksimum hədəf tamamlandı!`;

    const pillsHtml = evalRes.sorted.map(tr => {
      const reached = evalRes.validPlan > 0 && evalRes.ratioPct >= tr.targetPct - 0.0001;
      const reqCount = evalRes.validPlan > 0 ? ` (${Math.ceil((tr.targetPct / 100) * evalRes.validPlan)} əd)` : "";
      return `<span class="plan-tier-pill ${reached ? 'reached' : ''} ${tr.targetPct === 100 ? 'base100' : ''}">${tr.targetPct}%${reqCount} → +${tr.salaryPct}%</span>`;
    }).join("");

    return `<div id="plan-card-${key}" class="plan-card ${isHit ? 'target-hit' : ''}">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:7px;">
          <strong style="font-size:13.5px; color:var(--text-color);">${title}</strong>
          <div style="text-align:right;"><span id="plan-${key}-sal-disp" style="font-size:11.5px; font-weight:bold; color:var(--success-green);">Salary: +${evalRes.salaryPct}%</span><div id="plan-${key}-pct-disp" style="font-size:10.5px; opacity:0.85;">İcra: <b>${evalRes.ratioPct.toFixed(0)}%</b></div></div>
        </div>
        <div style="display:flex; gap:8px; margin-bottom:6px;">
          <div style="flex:1;"><label style="display:block; font-size:10.5px; font-weight:600; color:var(--info-text); margin-bottom:3px;">Plan (Hədəf):</label><input type="number" id="inp-${key}-plan" min="0" step="1" value="${cfgObj.plan}" placeholder="Məs: 34" style="width:100%; padding:6px 8px; font-size:13px; font-weight:bold; text-align:center;"></div>
          <div style="flex:1;"><label style="display:block; font-size:10.5px; font-weight:600; color:var(--info-text); margin-bottom:3px;">Edilən (Hazırda):</label><input type="number" id="inp-${key}-done" min="0" step="1" value="${cfgObj.done}" placeholder="Məs: 12" style="width:100%; padding:6px 8px; font-size:13px; font-weight:bold; text-align:center;"></div>
        </div>
        <div class="plan-prog-track"><div id="plan-${key}-bar" class="plan-prog-bar" style="width:${barPct}%;"></div></div>
        <div id="plan-${key}-note" style="font-size:11px; margin-top:4px;">${noteHtml}</div>
        <div id="plan-${key}-daily">${buildDailyTargetHtml(evalRes)}</div>
        <div id="plan-${key}-pills" class="plan-tier-pills">${pillsHtml}</div>
      </div>`;
  };

  const qcPillsHtml = qcEval.sorted.map(tr => {
    const numQc = parseFloat(planConfig.qc.value);
    return `<span class="plan-tier-pill ${(!isNaN(numQc) && numQc >= tr.threshold) ? 'reached' : ''}" data-qc-thresh="${tr.threshold}">${tr.threshold}% → Salary: +${tr.salaryPct}%</span>`;
  }).join("");

  dashBox.innerHTML = `
    <div class="plan-summary-banner">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:7px;"><span style="font-size:12px; font-weight:bold;">💵 Salary (Fiks Maaş):</span><input type="number" id="plan-base-salary-input" step="any" min="0" value="${planConfig.baseSalary}" placeholder="Maaş yazın..." style="width:105px; padding:4px 7px; font-size:13px; font-weight:bold; text-align:right; border-radius:6px;"></div>
      <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;"><span>📈 Ümumi Bonus Faizi (Salary %):</span><strong id="plan-total-pct-disp" style="color:var(--hist-accent); font-size:14px;">+${totalSalaryPct}%</strong></div>
      <div style="font-size:10.5px; opacity:0.85; margin-top:3px; display:flex; justify-content:space-between; flex-wrap:wrap; gap:4px; padding-bottom:6px; border-bottom:1px dashed var(--border-color);"><span>UP: <b id="plan-up-sum-disp">+${upEval.salaryPct}%</b></span><span>Reactivation: <b id="plan-react-sum-disp">+${reactEval.salaryPct}%</b></span><span>QC: <b id="plan-qc-summary-disp">+${qcEval.salaryPct}%</b></span></div>
      <div style="display:flex; justify-content:space-between; align-items:center; font-size:11.5px; margin-top:6px;"><span id="plan-bonus-label-disp">🎁 Bonus məbləği (+${totalSalaryPct}%):</span><strong id="plan-bonus-amount-display" style="color:var(--hist-accent);">+${bonusAmount.toFixed(2)}</strong></div>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px;"><span style="font-size:12.5px; font-weight:bold;">💰 Təxmini Yekun Qazanc:</span><strong id="plan-total-earnings-display" style="font-size:17px; color:var(--success-green);">${estimatedTotalEarnings.toFixed(2)}</strong></div>
    </div>
    ${buildMetricCardHtml("up", "🚀 UP", planConfig.up, upEval)}
    ${buildMetricCardHtml("reactivation", "🔄 Reactivation", planConfig.reactivation, reactEval)}
    <div id="plan-qc-card" class="plan-card ${qcEval.salaryPct > 0 ? 'target-hit' : ''}">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <div><strong style="font-size:13px; color:var(--text-color);">✅ QC % (Keyfiyyət)</strong><div style="font-size:10.5px; opacity:0.8;">Target: <b id="plan-qc-target-disp">${qcEval.targetPct}%</b></div></div>
        <div style="display:flex; align-items:center; gap:6px;"><input type="number" id="plan-qc-input" step="0.1" min="0" max="100" value="${planConfig.qc.value}" placeholder="95" style="width:66px; padding:5px 6px; font-size:13px; font-weight:bold; text-align:center; border-radius:6px;"><span id="plan-qc-salary-disp" style="font-size:11px; font-weight:bold; color:var(--success-green);">Salary: +${qcEval.salaryPct}%</span></div>
      </div>
      <div id="plan-qc-pills" class="plan-tier-pills">${qcPillsHtml}</div>
    </div>`;

  const recalcAllLive = () => {
    const uEv = evaluateRatioPlan(planConfig.up.plan, planConfig.up.done, planConfig.up.tiers);
    const rEv = evaluateRatioPlan(planConfig.reactivation.plan, planConfig.reactivation.done, planConfig.reactivation.tiers);
    const qEv = evaluateQcTier(planConfig.qc.value, planConfig.qc.tiers);
    const updateCardDom = (key, ev) => {
      const card = document.getElementById(`plan-card-${key}`), salD = document.getElementById(`plan-${key}-sal-disp`), pctD = document.getElementById(`plan-${key}-pct-disp`), barD = document.getElementById(`plan-${key}-bar`), noteD = document.getElementById(`plan-${key}-note`), dailyD = document.getElementById(`plan-${key}-daily`), pillsD = document.getElementById(`plan-${key}-pills`);
      if (card) card.classList.toggle("target-hit", ev.validPlan > 0 && ev.validDone >= ev.validPlan);
      if (salD) salD.textContent = `Salary: +${ev.salaryPct}%`;
      if (pctD) pctD.innerHTML = `İcra: <b>${ev.ratioPct.toFixed(0)}%</b>`;
      if (barD) barD.style.width = `${Math.min(100, Math.round(ev.ratioPct))}%`;
      if (noteD) {
        if (ev.validPlan <= 0) noteD.innerHTML = `<span style="opacity:0.75;">Plan və etdiyiniz sayı daxil edin.</span>`;
        else if (ev.remaining > 0) noteD.innerHTML = `100% plana qalıb: <strong style="color:var(--hist-accent);">${ev.remaining} ədəd</strong>`;
        else if (ev.nextTier) noteD.innerHTML = `✅ 100% tamamlandı! Növbəti pilləyə (<b>${ev.nextTier.targetPct}%</b> → +${ev.nextTier.salaryPct}% Salary): <strong style="color:var(--success-green);">${ev.nextNeeded} ədəd</strong>`;
        else noteD.innerHTML = `🏆 Maksimum hədəf tamamlandı!`;
      }
      if (dailyD) dailyD.innerHTML = buildDailyTargetHtml(ev);
      if (pillsD) pillsD.innerHTML = ev.sorted.map(tr => { const reached = ev.validPlan > 0 && ev.ratioPct >= tr.targetPct - 0.0001; const reqCount = ev.validPlan > 0 ? ` (${Math.ceil((tr.targetPct / 100) * ev.validPlan)} əd)` : ""; return `<span class="plan-tier-pill ${reached ? 'reached' : ''} ${tr.targetPct === 100 ? 'base100' : ''}">${tr.targetPct}%${reqCount} → +${tr.salaryPct}%</span>`; }).join("");
    };
    updateCardDom("up", uEv); updateCardDom("reactivation", rEv);
    const curTotalPct = uEv.salaryPct + rEv.salaryPct + qEv.salaryPct;
    const salNum = parseFloat(planConfig.baseSalary), cleanSal = !isNaN(salNum) && salNum > 0 ? salNum : 0;
    const bAmt = cleanSal * (curTotalPct / 100), tAmt = cleanSal + bAmt;
    document.getElementById("plan-total-pct-disp").textContent = `+${curTotalPct}%`;
    document.getElementById("plan-up-sum-disp").textContent = `+${uEv.salaryPct}%`;
    document.getElementById("plan-react-sum-disp").textContent = `+${rEv.salaryPct}%`;
    document.getElementById("plan-qc-summary-disp").textContent = `+${qEv.salaryPct}%`;
    document.getElementById("plan-bonus-label-disp").textContent = `🎁 Bonus məbləği (+${curTotalPct}%):`;
    document.getElementById("plan-bonus-amount-display").textContent = `+${bAmt.toFixed(2)}`;
    document.getElementById("plan-total-earnings-display").textContent = tAmt.toFixed(2);
    document.getElementById("plan-qc-target-disp").textContent = `${qEv.targetPct}%`;
    document.getElementById("plan-qc-salary-disp").textContent = `Salary: +${qEv.salaryPct}%`;
    document.getElementById("plan-qc-card").classList.toggle("target-hit", qEv.salaryPct > 0);
    const numQc = parseFloat(planConfig.qc.value);
    document.querySelectorAll("#plan-qc-pills .plan-tier-pill").forEach(pill => { pill.classList.toggle("reached", !isNaN(numQc) && numQc >= (parseFloat(pill.getAttribute("data-qc-thresh")) || 0)); });
  };

  const bindInp = (id, setter) => { const el = document.getElementById(id); if (el) el.addEventListener("input", (e) => { setter(e.target.value); savePlanConfig(); recalcAllLive(); }); };
  bindInp("plan-base-salary-input", (v) => { planConfig.baseSalary = v; });
  bindInp("inp-up-plan", (v) => { planConfig.up.plan = v; }); bindInp("inp-up-done", (v) => { planConfig.up.done = v; });
  bindInp("inp-reactivation-plan", (v) => { planConfig.reactivation.plan = v; }); bindInp("inp-reactivation-done", (v) => { planConfig.reactivation.done = v; });
  bindInp("plan-qc-input", (v) => { planConfig.qc.value = v; });

  if (planEditOpen) { editBox.style.display = "block"; renderPlanEditor(); } else editBox.style.display = "none";
}

function renderPlanEditor() {
  const editBox = document.getElementById("plan-editor-container"); if (!editBox) return;
  const renderTierRows = (bKey, tiers, firstColName) => {
    const rowsHtml = tiers.map((tr, idx) => bKey === "qc"
      ? `<tr><td><input type="number" step="any" class="inp-tier-c1" data-bucket="${bKey}" data-idx="${idx}" value="${tr.threshold}"></td><td><input type="number" step="any" class="inp-tier-tp" data-bucket="${bKey}" data-idx="${idx}" value="${tr.targetPct}"></td><td><input type="number" step="any" class="inp-tier-sp" data-bucket="${bKey}" data-idx="${idx}" value="${tr.salaryPct}"></td><td><span class="rm-tier-row" data-bucket="${bKey}" data-idx="${idx}" style="cursor:pointer; color:var(--btn-danger); font-weight:bold;">✖</span></td></tr>`
      : `<tr><td><input type="number" step="any" class="inp-tier-tp" data-bucket="${bKey}" data-idx="${idx}" value="${tr.targetPct}"></td><td><input type="number" step="any" class="inp-tier-sp" data-bucket="${bKey}" data-idx="${idx}" value="${tr.salaryPct}"></td><td><span class="rm-tier-row" data-bucket="${bKey}" data-idx="${idx}" style="cursor:pointer; color:var(--btn-danger); font-weight:bold;">✖</span></td></tr>`
    ).join("");
    const headHtml = bKey === "qc" ? `<tr><th>${firstColName}</th><th>Target %</th><th>Salary %</th><th></th></tr>` : `<tr><th>Plan İcra %</th><th>Salary %</th><th></th></tr>`;
    return `<table class="plan-edit-table"><thead>${headHtml}</thead><tbody>${rowsHtml}</tbody></table><button type="button" class="btn-add-tier small-icon-btn" data-bucket="${bKey}" style="background:var(--btn-secondary); font-size:10.5px; padding:3px 7px; margin:5px 0 0 0;">+ Pillə əlavə et</button>`;
  };
  editBox.innerHTML = `<div class="plan-edit-section"><b style="font-size:12.5px; color:var(--text-color); display:block; margin-bottom:8px;">⚙️ Plan Faiz Dərəcələrinin Redaktəsi</b>
      <div style="background:var(--box-bg); padding:8px; border-radius:8px; border:1px solid var(--border-color); margin-bottom:10px;"><b style="font-size:11.5px; display:block; margin-bottom:4px;">1) UP Cədvəli</b>${renderTierRows("up", planConfig.up.tiers, "Plan %")}</div>
      <div style="background:var(--box-bg); padding:8px; border-radius:8px; border:1px solid var(--border-color); margin-bottom:10px;"><b style="font-size:11.5px; display:block; margin-bottom:4px;">2) Reactivation Cədvəli</b>${renderTierRows("reactivation", planConfig.reactivation.tiers, "Plan %")}</div>
      <div style="background:var(--box-bg); padding:8px; border-radius:8px; border:1px solid var(--border-color); margin-bottom:10px;"><b style="font-size:11.5px; display:block; margin-bottom:4px;">3) QC % Cədvəli</b>${renderTierRows("qc", planConfig.qc.tiers, "QC %")}</div>
      <div style="display:flex; gap:6px; margin-top:10px;"><button type="button" id="btn-save-plan-config" style="flex:2; padding:8px; background:var(--btn-primary); color:var(--on-primary); border:1px solid var(--cyber-line); border-radius:7px; font-weight:bold; cursor:pointer; font-size:12px;">💾 Yadda Saxla</button><button type="button" id="btn-reset-plan-config" style="flex:1; padding:8px; background:var(--btn-danger); color:#fff; border:none; border-radius:7px; font-weight:bold; cursor:pointer; font-size:12px;">↺ Sıfırla</button></div></div>`;

  editBox.querySelectorAll(".inp-tier-c1").forEach(inp => inp.addEventListener("input", () => { planConfig[inp.getAttribute("data-bucket")].tiers[parseInt(inp.getAttribute("data-idx"), 10)].threshold = parseFloat(inp.value) || 0; savePlanConfig(); }));
  editBox.querySelectorAll(".inp-tier-tp").forEach(inp => inp.addEventListener("input", () => { planConfig[inp.getAttribute("data-bucket")].tiers[parseInt(inp.getAttribute("data-idx"), 10)].targetPct = parseFloat(inp.value) || 0; savePlanConfig(); }));
  editBox.querySelectorAll(".inp-tier-sp").forEach(inp => inp.addEventListener("input", () => { planConfig[inp.getAttribute("data-bucket")].tiers[parseInt(inp.getAttribute("data-idx"), 10)].salaryPct = parseFloat(inp.value) || 0; savePlanConfig(); }));
  editBox.querySelectorAll(".rm-tier-row").forEach(el => el.addEventListener("click", () => { const b = el.getAttribute("data-bucket"); if (planConfig[b].tiers.length <= 1) return; planConfig[b].tiers.splice(parseInt(el.getAttribute("data-idx"), 10), 1); savePlanConfig(); renderPlanView(); }));
  editBox.querySelectorAll(".btn-add-tier").forEach(btn => btn.addEventListener("click", () => { const b = btn.getAttribute("data-bucket"); if (b === "qc") planConfig.qc.tiers.push({ threshold: 98, targetPct: 100, salaryPct: 25 }); else planConfig[b].tiers.push({ targetPct: 140, salaryPct: 85 }); savePlanConfig(); renderPlanView(); }));
  document.getElementById("btn-save-plan-config").addEventListener("click", () => { savePlanConfig(); planEditOpen = false; renderPlanView(); });
  const btnResetCfg = document.getElementById("btn-reset-plan-config");
  btnResetCfg.addEventListener("click", () => {
    if (btnResetCfg.getAttribute("data-confirm") !== "true") { btnResetCfg.innerText = "Əminsiniz?"; btnResetCfg.setAttribute("data-confirm", "true"); setTimeout(() => { if (document.body.contains(btnResetCfg)) { btnResetCfg.innerText = "↺ Sıfırla"; btnResetCfg.removeAttribute("data-confirm"); } }, 2500); return; }
    const keepBase = planConfig.baseSalary, keepQc = planConfig.qc.value, keepUpP = planConfig.up.plan, keepUpD = planConfig.up.done, keepReP = planConfig.reactivation.plan, keepReD = planConfig.reactivation.done;
    planConfig = JSON.parse(JSON.stringify(defaultPlanConfig));
    planConfig.baseSalary = keepBase; planConfig.qc.value = keepQc; planConfig.up.plan = keepUpP; planConfig.up.done = keepUpD; planConfig.reactivation.plan = keepReP; planConfig.reactivation.done = keepReD;
    savePlanConfig(); renderPlanView();
  });
}

document.getElementById("btn-open-plan").addEventListener("click", openPlanUI);
document.getElementById("close-plan-btn").addEventListener("click", () => { planEditOpen = false; showScreen("main-ui"); });
document.getElementById("btn-toggle-plan-edit").addEventListener("click", () => { planEditOpen = !planEditOpen; renderPlanView(); });

const btnSide = document.getElementById("btn-side");
if (btnSide) btnSide.addEventListener("click", async () => {
  closeRadialMenu();
  try { await chrome.sidePanel.open({ windowId: chrome.windows.WINDOW_ID_CURRENT }); if (window.self === window.top) window.close(); return; } catch (e) {}
  try { const [tab] = await chrome.tabs.query({ active: true, currentWindow: true }); if (tab && chrome.sidePanel) { await chrome.sidePanel.open({ windowId: tab.windowId }); if (window.self === window.top) window.close(); } } catch (e) {}
});

// ============================================================
// 🔄 CANLI CRM OXUYUCU DÖVRÜ
// ============================================================
let tickBusy = false;
setInterval(async () => {
  if (tickBusy) return;
  tickBusy = true;
  try {
    if (!isActivated || !managerName || !chrome.runtime || !chrome.runtime.id) return;
    const pageData = await getPageText();
    const text = pageData.text || "", domNextStatus = pageData.nextStatusText || "", domVipStats = pageData.vipStats || null, domLastDep = pageData.lastDepositDate || "";
    let foundStatus = pageData.statusText || "";
    const match = text.match(new RegExp(regexID, "i")), foundID = match ? match[1].trim() : "Tapılmadı";
    if (!foundStatus) { const statusMatch = text.match(new RegExp(regexStatus, "i")); if (statusMatch && statusMatch[1]) foundStatus = statusMatch[1].replace(/✖|×/g, '').trim(); }
    if (foundStatus.replace(/[-–—]/g, '').trim() === "" || foundStatus.toLowerCase() === "yok") foundStatus = "";
    foundStatus = cleanCrmText(foundStatus);
    pageStatusText = foundStatus;
    const userLevel = determineLevel(foundStatus);
    if (statusDisplay) statusDisplay.innerHTML = foundStatus ? `(${foundStatus} - <span style="color:var(--ticket-ink); font-weight:bold;">[${userLevel}]</span>)` : `(<span style="color:var(--ticket-ink); font-weight:bold;">[${userLevel}]</span>)`;

    ["btn-1ks", "btn-2ks", "btn-3ks"].forEach(id => { const b = document.getElementById(id); if (b) b.style.display = "inline-block"; });
    if (foundStatus.toLowerCase().includes("vip base") && vipAlert) { vipAlert.style.display = "block"; stepsContainer.style.display = "none"; } else if (vipAlert) { vipAlert.style.display = "none"; stepsContainer.style.display = "block"; }

    const nameMatch = text.match(new RegExp(regexClientName, "i"));
    if (nameMatch && nameMatch[1]) {
      const extractedName = capitalizeWords(nameMatch[1].trim());
      if (clientNameInput && clientNameInput.value !== extractedName) { clientNameInput.value = extractedName; try { chrome.storage.local.set({ savedClientName: extractedName }); } catch (err) {} renderTitleChips(); }
    }

    const depMatch = text.match(/(?:Last deposit date|Дата последнего депозита|Son depozit tarixi)[^0-9]*?(\d{2,4}[-.]\d{2}[-.]\d{2,4}(?:\s+\d{2}:\d{2}(?::\d{2})?)?)/i);
    const betMatch = text.match(/(?:Last bet date|Дата последней ставки|Son mərc tarixi)[^0-9]*?(\d{2,4}[-.]\d{2}[-.]\d{2,4}(?:\s+\d{2}:\d{2}(?::\d{2})?)?)/i);
    const rawDepStr = domLastDep || (depMatch ? depMatch[1] : null);
    const depInfo = parseCrmDateStr(rawDepStr), betInfo = parseCrmDateStr(betMatch ? betMatch[1] : null);

    pageLastDepositDays = depInfo.days;
    pageLastDepositStr = rawDepStr ? depInfo.str : "";

    let datesHtml = `<b>${t('last_dep')}</b> ${depInfo.str}<br>`;
    if (rawDepStr && depInfo.days !== null) {
      if (depInfo.days >= 14) datesHtml += `<span style="color:var(--hist-accent); font-weight:bold; display:block; margin-top:3px;">${t('nolik_110')}</span><br>`;
      else if (depInfo.days >= 7) datesHtml += `<span style="color:var(--hist-accent); font-weight:bold; display:block; margin-top:3px;">${t('nolik_fs')}</span><br>`;
    }
    datesHtml += `<b>${t('last_bet')}</b> ${betInfo.str}`;
    const dateBox = document.getElementById("crm-dates-info");
    if (dateBox && (rawDepStr || betMatch)) { dateBox.innerHTML = datesHtml; dateBox.style.display = "block"; } else if (dateBox) dateBox.style.display = "none";

    if (foundID !== "Tapılmadı" && foundID !== pageLicenseID) {
      pageLicenseID = foundID;
      updateHeaderIdUI(pageLicenseID);
      trackDailyIdVisit(foundID);
      updateVipStatsUI({ maintenance: "", nextAmount: "", daysLeft: "", nextStatus: "" });
      if (clientNameInput) clientNameInput.value = ""; try { chrome.storage.local.set({ savedClientName: "" }); } catch (err) {}
      secim = { ks: "", actionType: "Aktivləşdirmə", etiraz: [], bolme: "", muddet: "", nolikCat: "" };
      stepHistory = ["step1"];
      syncEtirazActiveStates();
      if (resultBox) resultBox.innerHTML = ""; renderUI(); saveState(); renderTitleChips();
    }

    if (foundID !== "Tapılmadı") {
      const curStats = domVipStats ? {
        maintenance: cleanCrmText(domVipStats.maintenance),
        nextAmount: cleanCrmText(domVipStats.nextAmount),
        daysLeft: cleanCrmText(domVipStats.daysLeft),
        nextStatus: cleanCrmText(domVipStats.nextStatus)
      } : { maintenance: "", nextAmount: "", daysLeft: "", nextStatus: cleanCrmText(domNextStatus) };

      if (!curStats.maintenance) { const m = text.match(new RegExp(regexMaintAmt, "i")); if (m && m[1]) curStats.maintenance = cleanCrmText(m[1]); }
      if (!curStats.nextAmount) { const m = text.match(new RegExp(regexNextAmt, "i")); if (m && m[1]) curStats.nextAmount = cleanCrmText(m[1]); }
      if (!curStats.daysLeft) { const m = text.match(new RegExp(regexLossDays, "i")); if (m && m[1]) curStats.daysLeft = cleanCrmText(m[1]); }
      if (!curStats.nextStatus) { const mn = text.match(new RegExp(regexNextStatusName, "i")); if (mn) curStats.nextStatus = cleanCrmText(mn[1] || mn[2] || ""); }
      updateVipStatsUI(curStats);
    }
  } catch (fatalErr) {} finally { tickBusy = false; }
}, 1000);

function goToStep(stepId) {
  if (stepHistory[stepHistory.length - 1] !== stepId) stepHistory.push(stepId);
  renderUI(); saveState();
}

function renderUI() {
  const current = stepHistory[stepHistory.length - 1];
  if (current === "step1") { secim.ks = ""; secim.actionType = "Aktivləşdirmə"; secim.etiraz = []; secim.bolme = ""; secim.muddet = ""; secim.nolikCat = ""; syncEtirazActiveStates(); }
  if (current === "step-action") { secim.etiraz = []; secim.bolme = ""; secim.muddet = ""; secim.nolikCat = ""; syncEtirazActiveStates(); if (btn2ksNoAnswer) btn2ksNoAnswer.style.display = (secim.ks === "2ks") ? "block" : "none"; }
  if (current === "step-etiraz") { secim.bolme = ""; secim.muddet = ""; secim.nolikCat = ""; renderEtirazListesi(); }
  if (current === "step2" || current === "step-nolik-cat" || current === "step-nolik") { secim.muddet = ""; }

  if (current === "step-nolik-cat") {
    const hint = document.getElementById("nolik-auto-days-hint");
    if (hint) {
      if (pageLastDepositDays !== null) {
        const autoTag = pageLastDepositDays >= 14 ? "14+ gün" : "7-14 gün";
        hint.innerHTML = `Son depozit: <b>${escapeHtml(pageLastDepositStr)}</b> → Avtomatik: <b style="color:var(--hist-accent);">${autoTag}</b>`;
      } else hint.textContent = "Son depozit tarixi tapılmadı (növbəti addımda manual seçiləcək).";
    }
  }

  const path = [];
  if (secim.ks) path.push(secim.ks.toUpperCase());
  if (secim.actionType && current !== "step1" && current !== "step-action" && secim.bolme !== "zeng_cavab_vermedi") path.push(secim.actionType);
  if (secim.etiraz && secim.etiraz.length > 0) path.push("Etiraz (" + secim.etiraz.length + ")");
  if (secim.nolikCat) path.push(secim.nolikCat === "previp" ? "PreVIP/ExVIP" : "Regular");
  if (secim.bolme) path.push(secim.bolme === "zeng_cavab_vermedi" ? "Zəngə cavab vermədi" : t(secim.bolme === 'kazino' ? 'casino' : 'sport'));
  if (secim.muddet && secim.muddet !== "90 gün / Ortalama") path.push(secim.muddet === "14gun" ? "14+ gün" : secim.muddet === "7gun" ? "7-14 gün" : secim.muddet);

  if (breadcrumb) { if (path.length > 0) { breadcrumb.innerHTML = "📍 " + path.join(" ➔ "); breadcrumb.style.display = "block"; } else breadcrumb.style.display = "none"; }

  document.querySelectorAll('.step').forEach(el => el.classList.remove('active')); if (resultBox) resultBox.style.display = "none";
  if (current === "result-box" && resultBox) resultBox.style.display = "block"; else { const el = document.getElementById(current); if (el) el.classList.add('active'); }

  if (backBtn) backBtn.style.display = stepHistory.length > 1 ? "block" : "none";
  if (resetBtn) resetBtn.style.display = stepHistory.length > 1 ? "block" : "none";
  if (current === "step-nolik-games") {
    const g1 = document.getElementById("btn-game1"); if (g1) g1.textContent = nolik7Data.game1.name;
    const g2 = document.getElementById("btn-game2"); if (g2) g2.textContent = nolik7Data.game2.name;
  }
  updateVipStatsUI(pageVipStats);
  updateHomeOnlyVisibility();
}

function saveState() { try { chrome.storage.local.set({ savedLicense: pageLicenseID, savedNextStatusName: pageNextStatusName, savedVipStats: pageVipStats, savedSecim: secim, savedHistory: stepHistory, savedResultHTML: resultBox ? resultBox.innerHTML : "", savedNolik7: nolik7Data }); } catch (e) {} }

if (backBtn) backBtn.addEventListener("click", () => { if (stepHistory.length > 1) { stepHistory.pop(); renderUI(); saveState(); } });
if (resetBtn) resetBtn.addEventListener("click", () => { secim = { ks: "", actionType: "Aktivləşdirmə", etiraz: [], bolme: "", muddet: "", nolikCat: "" }; stepHistory = ["step1"]; if (resultBox) resultBox.innerHTML = ""; renderUI(); saveState(); });

document.querySelectorAll(".s1-btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    secim.ks = e.target.getAttribute("data-val"); secim.actionType = "Aktivləşdirmə"; secim.etiraz = []; secim.bolme = ""; secim.muddet = ""; secim.nolikCat = "";
    syncEtirazActiveStates(); goToStep("step-action");
  });
});

document.getElementById("btn-skip-etiraz").addEventListener("click", () => {
  document.getElementById("custom-etiraz-box").style.display = "none";
  editingEtirazIndex = -1;
  goToStep(secim.ks === "nolik" ? "step-nolik-cat" : "step2");
});

document.getElementById("btn-custom-etiraz").addEventListener("click", () => {
  editingEtirazIndex = -1;
  const lbl = document.getElementById("custom-etiraz-label");
  const inp = document.getElementById("custom-etiraz-input");
  const box = document.getElementById("custom-etiraz-box");
  if (lbl) lbl.textContent = t("type_obj");
  if (inp) inp.value = "";
  if (box) box.style.display = "block";
  if (inp) inp.focus();
});

const btnCancelEtiraz = document.getElementById("btn-custom-etiraz-cancel");
if (btnCancelEtiraz) btnCancelEtiraz.addEventListener("click", () => {
  editingEtirazIndex = -1;
  const box = document.getElementById("custom-etiraz-box");
  if (box) box.style.display = "none";
});

document.getElementById("btn-custom-etiraz-davam").addEventListener("click", () => {
  const ci = document.getElementById("custom-etiraz-input"), val = ci ? ci.value.trim() : "";
  if (!val) return;
  if (editingEtirazIndex >= 0 && editingEtirazIndex < etirazList.length) {
    const oldVal = etirazList[editingEtirazIndex];
    etirazList[editingEtirazIndex] = val;
    if (etirazUsage[oldVal]) { etirazUsage[val] = etirazUsage[oldVal]; delete etirazUsage[oldVal]; }
    if (Array.isArray(secim.etiraz)) secim.etiraz = secim.etiraz.map(x => x === oldVal ? val : x);
    editingEtirazIndex = -1;
    saveEtirazList();
    renderEtirazListesi();
    if (ci) ci.value = "";
    document.getElementById("custom-etiraz-box").style.display = "none";
    return;
  }
  if (!etirazList.includes(val)) {
    etirazList.push(val);
    saveEtirazList();
    renderEtirazListesi();
  }
  if (ci) ci.value = "";
  document.getElementById("custom-etiraz-box").style.display = "none";
});

const btnResetDefEtiraz = document.getElementById("reset-default-etirazlar");
if (btnResetDefEtiraz) {
  btnResetDefEtiraz.addEventListener("click", () => {
    if (btnResetDefEtiraz.getAttribute("data-confirm") !== "true") {
      btnResetDefEtiraz.textContent = "Əminsiniz? (Yenidən basın)";
      btnResetDefEtiraz.setAttribute("data-confirm", "true");
      setTimeout(() => {
        btnResetDefEtiraz.textContent = "↺ Defoltları qaytar";
        btnResetDefEtiraz.removeAttribute("data-confirm");
      }, 2500);
    } else {
      etirazList = getDefaultEtirazlar();
      etirazUsage = {};
      saveEtirazList();
      renderEtirazListesi();
      btnResetDefEtiraz.textContent = "↺ Defoltları qaytar";
      btnResetDefEtiraz.removeAttribute("data-confirm");
    }
  });
}

document.querySelectorAll(".s2-btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    secim.bolme = e.target.getAttribute("data-val"); secim.muddet = "";
    if (secim.bolme === "kazino" && (secim.ks === "2ks" || secim.ks === "3ks")) { secim.muddet = "90 gün / Ortalama"; ikiliKazinoHesabla(secim.ks); }
    else promonuGetir();
  });
});

if (btn2ksNoAnswer) btn2ksNoAnswer.addEventListener("click", () => { secim.actionType = "Aktivləşdirmə"; secim.bolme = "zeng_cavab_vermedi"; goToStep("step-2ks-noanswer-games"); });

async function run2ksNoAnswerCol(colIndex, fallbackGameName) {
  goToStep("result-box");
  if (!csvCache[noAnswer2ksLink] && resultBox) resultBox.innerHTML = t('wait');
  const pageData = await getPageText(), match = (pageData.text || "").match(new RegExp(regexAvg, "i"));
  if (!match) { if (resultBox) resultBox.innerHTML = "❌ Orta depozit rəqəmi tapılmadı"; saveState(); return; }
  const avgSum = parseFloat(match[1].replace(/,/g, ""));

  try {
    const csv = await fetchCsv(noAnswer2ksLink); if (!csv) throw new Error("Cədvəl boşdur");
    const rows = csv.split(/\r?\n/), headerCols = rows[0] ? parseCsvRow(rows[0]) : [], gameName = headerCols[colIndex] || fallbackGameName;
    let bestRow = null, minAbove = Infinity, foundAmount = null, highestRow = null, highestVal = -Infinity;
    for (let i = 1; i <= Math.min(25, rows.length - 1); i++) {
      if (!rows[i]) continue;
      const cols = parseCsvRow(rows[i]), rAm = parseFloat(cols[0]); if (isNaN(rAm)) continue;
      if (rAm > highestVal) { highestVal = rAm; highestRow = cols; }
      if (rAm > avgSum && (rAm - avgSum) < minAbove) { minAbove = rAm - avgSum; bestRow = cols; foundAmount = rAm; }
    }
    if (!bestRow && highestRow) { bestRow = highestRow; foundAmount = highestVal; }
    if (!bestRow) { if (resultBox) resultBox.innerHTML = t('not_found'); saveState(); return; }
    const promoPool = splitCellPromos(bestRow[colIndex] || "");
    const selectedPromo = promoPool.length > 0 ? promoPool[Math.floor(Math.random() * promoPool.length)] : "Tapılmadı";
    const fsCount = (bestRow[7] || "").trim() || "50";
    if (resultBox) resultBox.innerHTML = render2ksNoAnswerResultBlock(gameName, selectedPromo, promoPool, foundAmount, fsCount);
    recordQuickTemplateUsage({
      key: `2ks_noanswer_${colIndex}`,
      label: `2KS · ${gameName}`,
      sub: "Zəngə cavab vermədi",
      ks: "2ks",
      bolme: "zeng_cavab_vermedi",
      actionType: "Aktivləşdirmə",
      mode: "2ks_noanswer",
      noAnswerCol: colIndex,
      noAnswerName: gameName
    });
    saveState();
  } catch (err) { if (resultBox) resultBox.innerHTML = `❌ Xəta: ${err.message}`; saveState(); }
}

document.querySelectorAll(".noanswer-game-btn").forEach(btn => {
  btn.addEventListener("click", async (e) => {
    const colIndex = parseInt(e.currentTarget.getAttribute("data-col"), 10), fallbackGameName = e.currentTarget.innerText.trim();
    await run2ksNoAnswerCol(colIndex, fallbackGameName);
  });
});

async function executeNolikFlow(cat, muddet) {
  secim.nolikCat = cat; secim.muddet = muddet;
  if (cat === "previp") {
    goToStep("result-box");
    if (!csvCache[nolikSeniorLink] && resultBox) resultBox.innerHTML = t('wait');
    try {
      const text = await fetchCsv(nolikSeniorLink); if (!text) throw new Error("Məlumat boşdur");
      const rows = text.split(/\r?\n/), promos = [], colIndex = muddet === "7gun" ? 0 : 1;
      for (let i = 0; i <= 4; i++) if (rows[i]) splitCellPromos(parseCsvRow(rows[i])[colIndex]).forEach(p => { if (p.length > 2) promos.push(p); });
      const chosen = promos.length > 0 ? promos[Math.floor(Math.random() * promos.length)] : "Tapılmadı";
      if (resultBox) renderNolikSeniorBlock(muddet, chosen, promos);
      recordQuickTemplateUsage({
        key: `nolik_previp_${muddet}_${secim.actionType}`,
        label: `Nolik PreVIP (${muddet === "14gun" ? "14+" : "7-14"})`,
        sub: secim.actionType,
        ks: "nolik",
        nolikCat: "previp",
        muddet,
        actionType: secim.actionType,
        mode: "nolik_previp"
      });
      saveState();
    } catch (err) { if (resultBox) resultBox.innerHTML = `❌ Xəta: ${err.message}`; saveState(); }
    return;
  }
  if (muddet === "7gun") {
    if (!csvCache[nolik7Link]) { goToStep("result-box"); if (resultBox) resultBox.innerHTML = t('wait'); }
    try {
      const text = await fetchCsv(nolik7Link); if (!text) throw new Error("Məlumat boşdur");
      const rows = text.split(/\r?\n/);
      nolik7Data.game1.name = (rows[0] ? parseCsvRow(rows[0])[1] : "") || "Oyun 1";
      nolik7Data.game2.name = (rows[12] ? parseCsvRow(rows[12])[1] : "") || "Oyun 2";
      nolik7Data.game1.promos = []; for (let i = 0; i <= 4; i++) if (rows[i]) splitCellPromos(parseCsvRow(rows[i])[3]).forEach(p => nolik7Data.game1.promos.push(p));
      nolik7Data.game2.promos = []; for (let i = 12; i <= 16; i++) if (rows[i]) splitCellPromos(parseCsvRow(rows[i])[3]).forEach(p => nolik7Data.game2.promos.push(p));
      saveState(); goToStep("step-nolik-games");
    } catch (err) { goToStep("result-box"); if (resultBox) resultBox.innerHTML = `❌ Xəta: ${err.message}`; saveState(); }
  } else promonuGetir();
}

async function runNolik7Game(gameKey) {
  if (!nolik7Data[gameKey] || !nolik7Data[gameKey].promos || nolik7Data[gameKey].promos.length === 0) {
    try {
      const text = await fetchCsv(nolik7Link);
      const rows = text.split(/\r?\n/);
      nolik7Data.game1.name = (rows[0] ? parseCsvRow(rows[0])[1] : "") || "Oyun 1";
      nolik7Data.game2.name = (rows[12] ? parseCsvRow(rows[12])[1] : "") || "Oyun 2";
      nolik7Data.game1.promos = []; for (let i = 0; i <= 4; i++) if (rows[i]) splitCellPromos(parseCsvRow(rows[i])[3]).forEach(p => nolik7Data.game1.promos.push(p));
      nolik7Data.game2.promos = []; for (let i = 12; i <= 16; i++) if (rows[i]) splitCellPromos(parseCsvRow(rows[i])[3]).forEach(p => nolik7Data.game2.promos.push(p));
    } catch (e) {}
  }
  goToStep("result-box");
  const game = nolik7Data[gameKey];
  if (game && game.promos.length > 0 && resultBox) {
    const chosen = game.promos[Math.floor(Math.random() * game.promos.length)];
    resultBox.innerHTML = renderResultBlock(game.name, chosen, "nolik", "kazino", "7gun", null, null, game.promos);
    recordQuickTemplateUsage({
      key: `nolik_7gun_${gameKey}_${secim.actionType}`,
      label: `Nolik FS · ${game.name}`,
      sub: secim.actionType,
      ks: "nolik",
      nolikCat: "regular",
      muddet: "7gun",
      actionType: secim.actionType,
      mode: "nolik_7gun_game",
      gameKey
    });
  } else if (resultBox) resultBox.innerHTML = t('not_found');
  saveState();
}

document.querySelectorAll(".nolik-cat-btn").forEach(btn => {
  btn.addEventListener("click", async (e) => {
    const cat = e.currentTarget.getAttribute("data-cat") || "regular"; secim.nolikCat = cat;
    if (pageLastDepositDays !== null) await executeNolikFlow(cat, pageLastDepositDays >= 14 ? "14gun" : "7gun");
    else goToStep("step-nolik");
  });
});

document.querySelectorAll(".nolik-btn").forEach(btn => {
  btn.addEventListener("click", async (e) => { await executeNolikFlow(secim.nolikCat || "regular", e.currentTarget.getAttribute("data-val")); });
});

function buildTemplateControlsHtml(fillFnSms, fillFnMsg, escFn) {
  const altUrl = globalLinks.alt || "http://bert.p784up529.com/";
  const fnSms = fillFnSms || fillFnMsg;
  const fnMsg = fillFnMsg || fillFnSms;
  return `<div class="alt-link-row"><label title="İşarələndikdə mesajlarda alternativ link göndərilir"><input type="checkbox" class="alt-link-chk"><span>🔗 Alternativ link</span></label></div>
    <div class="template-btns">
      <button class="tpl-btn" data-channel="SMS" data-text="${escFn(fnSms(globalTemplates.sms || defaultTplSms, globalLinks.sms))}" data-text-alt="${escFn(fnSms(globalTemplates.sms || defaultTplSms, altUrl))}">📱 SMS</button>
      <button class="tpl-btn" data-channel="WhatsApp" data-text="${escFn(fnMsg(globalTemplates.wa || defaultTplWa, globalLinks.wa))}" data-text-alt="${escFn(fnMsg(globalTemplates.wa || defaultTplWa, altUrl))}">💬 WA</button>
      <button class="tpl-btn" data-channel="Email" data-text="${escFn(fnMsg(globalTemplates.email || defaultTplEmail, globalLinks.email))}" data-text-alt="${escFn(fnMsg(globalTemplates.email || defaultTplEmail, altUrl))}">📧 Email</button>
    </div>`;
}

function buildCommentActionsHtml(finalCommentText, escFn) {
  return `<div>
    <div class="comment-actions-row">
      <span class="copy-note-btn" data-text="${escFn(finalCommentText)}">${t('copy_comment')}</span>
      <span class="write-crm-btn" data-text="${escFn(finalCommentText)}">✍️ CRM-ə Yaz</span>
      <span class="write-portrait-btn" data-text="${escFn(finalCommentText)}" title="Tarix və adınızla ən üst sətirə yazıb Save edər">👤 Lead Portrait</span>
    </div>
    <textarea class="editable-comment-area" rows="2">${escapeHtml(finalCommentText)}</textarea>
  </div>`;
}

function buildStructuredComment(bolme, offerDetail, etirazText, ks) {
  const bolmeLabel = bolme === "idman" ? "İDMAN" : "KAZİNO";
  const ksCode = ks === "1ks" ? "1/3" : ks === "2ks" ? "2/3" : ks === "3ks" ? "3/3" : "Nolik";
  let actionWord = "";
  if (secim.actionType === "Xatırlatma") actionWord = "xatırlatma";
  else if (secim.actionType === "Uzatma") actionWord = "uzatma";
  else if (secim.actionType === "İmtina") actionWord = "imtina";

  const tpl = (globalTemplates && globalTemplates.comment) ? globalTemplates.comment : defaultTplComment;
  return tpl.replace(/\[Bölmə\]/gi, bolmeLabel).replace(/\[Təklif\]/gi, offerDetail || "").replace(/\[Etiraz\]/gi, etirazText ? etirazText.toLowerCase() : "").replace(/\[KS\]/gi, ksCode).replace(/\[Əməliyyat\]/gi, actionWord).replace(/\s+/g, " ").trim();
}

function render2ksNoAnswerResultBlock(gameName, promo, promoPool, foundAmount, fsCount) {
  const ayar = userAyarlar["2ks_kazino_ortalama"] || defaultAyarlar["2ks_kazino_ortalama"] || {};
  const wager = ayar.wager || "45", cashout = ayar.cashout || "5", md = ayar.muddet || "24 saat";
  const infoHtml = `<b>Oyun:</b> ${escapeHtml(gameName)} &nbsp;|&nbsp; <b>FS:</b> ${escapeHtml(fsCount)} FS<br><b>Depozit:</b> ${escapeHtml(foundAmount)} AZN &nbsp;|&nbsp; <b>Wager:</b> x${wager} &nbsp;|&nbsp; <b>Müddət:</b> ${md}`;
  const etirazText = (Array.isArray(secim.etiraz) && secim.etiraz.length > 0) ? secim.etiraz.join(", ") : "";
  const finalCommentText = buildStructuredComment("kazino", `${foundAmount} azn ${fsCount} FS (${gameName})`, etirazText, "2ks");
  const cName = clientNameInput ? clientNameInput.value.trim() : "";
  const fullGreeting = currentSelectedTitle === "Hörmətli istifadəçi" ? "Hörmətli istifadəçi" : (cName ? (currentSelectedTitle ? `${cName} ${currentSelectedTitle}` : cName) : "Hörmətli istifadəçi");

  const applyBaseVars = (tpl, linkUrl, amtStr, gameStr) => tpl
    .replace(/\[Məbləğ\]\s*depozitə\s*\[Faiz\]%?\s*Bonus/gi, "[Məbləğ]")
    .replace(/\[Məbləğ\]\s*depozitə\s*\[Faiz\]%?/gi, "[Məbləğ]")
    .replace(/\[Min\]/g, foundAmount).replace(/\[Maks\]/g, foundAmount)
    .replace(/\[Məbləğ\]/g, amtStr).replace(/\[Faiz\]/g, `${fsCount} FS`)
    .replace(/\[Wager\]/g, wager).replace(/\[Cashout\]/g, cashout).replace(/\[Müddət\]/g, md)
    .replace(/\[Ad Soyad\]/g, fullGreeting).replace(/\[Menecer\]/g, managerName || "")
    .replace(/\[Oyun\]/g, gameStr || "").replace(/\[Link\]/g, linkUrl);

  const fillTemplateSms = (tpl, linkUrl) => applyBaseVars(tpl, linkUrl, `${foundAmount} AZN depozitə ${fsCount} FS`, "");
  const fillTemplateMsg = (tpl, linkUrl) => applyBaseVars(tpl, linkUrl, `${foundAmount} AZN depozitə ${gameName} oyunu üçün ${fsCount} FS`, gameName || "");
  const esc = (str) => escapeHtml(str).replace(/\n/g, '&#10;');
  const poolJson = escapeHtml(JSON.stringify(promoPool && promoPool.length > 0 ? promoPool : [promo]));

  return `<div class="res-block">✅ <b>${escapeHtml(gameName)} (${escapeHtml(fsCount)} FS)</b> <div class="info-box">${infoHtml}</div>
      <div class="promo-ticket-row"><span class="promo-code" data-promos="${poolJson}" title="Kopyalamaq və CRM-də axtarmaq üçün klikləyin">${escapeHtml(promo)}</span><button type="button" class="promo-refresh-btn" title="Alternativ promokod göstər">🔄</button></div>
      ${buildCommentActionsHtml(finalCommentText, esc)}
      ${buildTemplateControlsHtml(fillTemplateSms, fillTemplateMsg, esc)}</div>`;
}

function renderNolikSeniorBlock(muddet, promo, promoPool) {
  const key = muddet === "14gun" ? "nolik_previp_14gun" : "nolik_previp_7gun";
  const ayar = userAyarlar[key] || defaultAyarlar[key] || {};
  const faiz = ayar.faiz || (muddet === "14gun" ? "175" : "120");
  const wager = ayar.wager || (muddet === "14gun" ? "30" : "40");
  const cashout = ayar.cashout || "5", md = ayar.muddet || "24 saat", minVal = ayar.min || "30", maks = ayar.maks || "3000";
  const labelTitle = muddet === "14gun" ? `PreVIP / ExVIP (14+ gün · ${faiz}%)` : `PreVIP / ExVIP (7-14 gün · ${faiz}%)`;
  const infoHtml = `<b>Faiz:</b> ${faiz}% &nbsp;|&nbsp; <b>Wager:</b> x${wager} &nbsp;|&nbsp; <b>Cashout:</b> x${cashout}<br><b>Müddət:</b> ${md} &nbsp;|&nbsp; <b>Maks:</b> ${maks} AZN`;
  const etirazText = (Array.isArray(secim.etiraz) && secim.etiraz.length > 0) ? secim.etiraz.join(", ") : "";
  const finalCommentText = buildStructuredComment("kazino", `${minVal}-${maks} azn ${faiz}%`, etirazText, "nolik");
  const cName = clientNameInput ? clientNameInput.value.trim() : "";
  const fullGreeting = currentSelectedTitle === "Hörmətli istifadəçi" ? "Hörmətli istifadəçi" : (cName ? (currentSelectedTitle ? `${cName} ${currentSelectedTitle}` : cName) : "Hörmətli istifadəçi");

  const fillTemplate = (tpl, linkUrl) => tpl.replace(/\[Min\]/g, minVal).replace(/\[Maks\]/g, maks).replace(/\[Məbləğ\]/g, `${minVal}-${maks} AZN-dək`).replace(/\[Faiz\]/g, faiz).replace(/\[Wager\]/g, wager).replace(/\[Cashout\]/g, cashout).replace(/\[Müddət\]/g, md).replace(/\[Ad Soyad\]/g, fullGreeting).replace(/\[Menecer\]/g, managerName || "").replace(/\[Link\]/g, linkUrl);
  const esc = (str) => escapeHtml(str).replace(/\n/g, '&#10;');
  const poolJson = escapeHtml(JSON.stringify(promoPool && promoPool.length > 0 ? promoPool : [promo]));

  resultBox.innerHTML = `<div class="res-block">✅ <b>${escapeHtml(labelTitle)}</b> <div class="info-box">${infoHtml}</div>
      <div class="promo-ticket-row"><span class="promo-code" data-promos="${poolJson}" title="Kopyalamaq və CRM-də axtarmaq üçün klikləyin">${escapeHtml(promo)}</span><button type="button" class="promo-refresh-btn" title="Alternativ promokod göstər">🔄</button></div>
      ${buildCommentActionsHtml(finalCommentText, esc)}
      ${buildTemplateControlsHtml(fillTemplate, fillTemplate, esc)}</div>`;
}

document.querySelectorAll(".game-btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    runNolik7Game(e.target.id === "btn-game1" ? "game1" : "game2");
  });
});

function getAyarKey(ks, bolme, muddet) {
  if (ks === "nolik") {
    if (secim.nolikCat === "previp") return muddet === "14gun" ? "nolik_previp_14gun" : "nolik_previp_7gun";
    return muddet === "14gun" ? "nolik_14gun" : "nolik_7gun";
  }
  if (ks === "1ks") return "1ks_" + bolme;
  if (bolme === "idman") return ks + "_idman";
  return ks + "_kazino_" + muddet;
}

function renderResultBlock(title, promo, ks, bolme, muddet, foundAmount, fbAmount, promoPool) {
  const key = getAyarKey(ks, bolme, muddet), ayar = userAyarlar[key] || defaultAyarlar[key] || {};
  let infoHtml = "", faiz = ayar.faiz || '100';
  const wager = ayar.wager || '50', cashout = ayar.cashout || '10', md = ayar.muddet || '24 saat', minVal = ayar.min || '1', maks = ayar.maks || '600', fAm = foundAmount || "X", fbAm = fbAmount || "X";

  if (ks === "nolik") {
    if (muddet === "14gun") {
      faiz = ayar.faiz || "110";
      infoHtml = `<b>Faiz:</b> ${faiz}% &nbsp;|&nbsp; <b>Wager:</b> x${wager} &nbsp;|&nbsp; <b>Cashout:</b> x${cashout}<br><b>Müddət:</b> ${md} &nbsp;|&nbsp; <b>Maks:</b> ${maks} AZN`;
    } else infoHtml = `<b>Wager:</b> x${wager} &nbsp;|&nbsp; <b>Cashout:</b> x${cashout}<br><b>Müddət:</b> ${md} &nbsp;|&nbsp; <b>Maks:</b> ${maks} AZN`;
  } else if (bolme === "idman") infoHtml = `<b>Cashout:</b> x${cashout} &nbsp;|&nbsp; <b>Müddət:</b> ${md}`;
  else infoHtml = `<b>Faiz:</b> ${faiz}% &nbsp;|&nbsp; <b>Wager:</b> x${wager} &nbsp;|&nbsp; <b>Cashout:</b> x${cashout}<br><b>Müddət:</b> ${md} &nbsp;|&nbsp; <b>Maks:</b> ${maks} AZN`;

  if ((ks === "nolik" || bolme === "kazino") && ayar.fs) infoHtml += `<br><span style="color:var(--hist-accent);"><b>FS:</b> Var &nbsp;|&nbsp; <b>Min çevirmə:</b> ${ayar.fsMin || '0'} AZN</span>`;

  let baseAmt = "";
  if (ks === "nolik") baseAmt = muddet === "14gun" ? `İstənilən məbləğə ${faiz}%` : `İstənilən məbləğə 50 FS (${title})`;
  else if (bolme === "idman") baseAmt = `${fAm !== "X" ? fAm : minVal} azn ${fbAm} FB`;
  else if (foundAmount) baseAmt = `${fAm} azn ${faiz}%`;
  else baseAmt = `${minVal}-${maks} azn ${faiz}%`;
  if ((ks === "nolik" || bolme === "kazino") && ayar.fs && muddet !== "7gun") baseAmt += ` + FS`;

  const etirazText = (Array.isArray(secim.etiraz) && secim.etiraz.length > 0) ? secim.etiraz.join(", ") : "";
  const finalCommentText = buildStructuredComment(bolme, baseAmt, etirazText, ks);
  const cName = clientNameInput ? clientNameInput.value.trim() : "";
  const fullGreeting = currentSelectedTitle === "Hörmətli istifadəçi" ? "Hörmətli istifadəçi" : (cName ? (currentSelectedTitle ? `${cName} ${currentSelectedTitle}` : cName) : "Hörmətli istifadəçi");

  const buildFilled = (tpl, linkUrl, includeGameInNolik7) => {
    const currentMin = foundAmount ? foundAmount : minVal;
    let amtStr = "", cleaned = tpl;
    if (bolme === "idman") {
      amtStr = `${fAm} AZN depozitə ${fbAm} FB`;
      cleaned = cleaned.replace(/\[Məbləğ\]\s*depozitə\s*\[Faiz\]%?\s*Bonus/gi, "[Məbləğ]").replace(/\[Məbləğ\]\s*depozitə\s*\[Faiz\]%?/gi, "[Məbləğ]");
    } else if (ks === "nolik" && muddet === "7gun") {
      amtStr = includeGameInNolik7 ? `İstənilən məbləğdə depozitə ${title} oyunu üçün 50 FS` : `İstənilən məbləğdə depozitə 50 FS`;
      cleaned = cleaned.replace(/\[Məbləğ\]\s*depozitə\s*\[Faiz\]%?\s*Bonus/gi, "[Məbləğ]").replace(/\[Məbləğ\]\s*depozitə\s*\[Faiz\]%?/gi, "[Məbləğ]");
    } else if (ks === "nolik") amtStr = "istənilən məbləğ";
    else if (foundAmount) amtStr = `${fAm}-${maks} AZN-dək`;
    else amtStr = `${minVal}-${maks} AZN-dək`;
    const gameVar = (ks === "nolik" && muddet === "7gun" && !includeGameInNolik7) ? "" : (title || "");
    return cleaned.replace(/\[Min\]/g, currentMin).replace(/\[Maks\]/g, maks).replace(/\[Məbləğ\]/g, amtStr).replace(/\[Faiz\]/g, faiz).replace(/\[Wager\]/g, wager).replace(/\[Cashout\]/g, cashout).replace(/\[Müddət\]/g, md).replace(/\[Ad Soyad\]/g, fullGreeting).replace(/\[Menecer\]/g, managerName || "").replace(/\[Oyun\]/g, gameVar).replace(/\[Link\]/g, linkUrl);
  };

  const fillTemplateSms = (tpl, linkUrl) => buildFilled(tpl, linkUrl, false);
  const fillTemplateMsg = (tpl, linkUrl) => buildFilled(tpl, linkUrl, true);
  const esc = (str) => escapeHtml(str).replace(/\n/g, '&#10;');
  const poolJson = escapeHtml(JSON.stringify(promoPool && promoPool.length > 0 ? promoPool : [promo]));

  return `<div class="res-block">✅ <b>${escapeHtml(title)}</b> <div class="info-box">${infoHtml}</div>
      <div class="promo-ticket-row"><span class="promo-code" data-promos="${poolJson}" title="Kopyalamaq və CRM-də axtarmaq üçün klikləyin">${escapeHtml(promo)}</span><button type="button" class="promo-refresh-btn" title="Alternativ promokod göstər">🔄</button></div>
      ${buildCommentActionsHtml(finalCommentText, esc)}
      ${buildTemplateControlsHtml(fillTemplateSms, fillTemplateMsg, esc)}</div>`;
}

function processSheetData(csvText, targetAmount, type, maxSutun, fbSutun) {
  const rows = csvText.split(/\r?\n/); let bestRow = null, minDiff = Infinity, foundAmount = null;
  for (let i = 1; i < rows.length; i++) {
    if (!rows[i]) continue;
    const cols = parseCsvRow(rows[i]), rAm = parseFloat(cols[0]); if (isNaN(rAm)) continue;
    if (rAm >= targetAmount && (rAm - targetAmount) < minDiff) { minDiff = rAm - targetAmount; bestRow = cols; foundAmount = rAm; }
  }
  if (!bestRow) return null;
  const vp = [];
  for (let j = 1; j <= maxSutun; j++) if (bestRow[j] && bestRow[j].trim() !== "") splitCellPromos(bestRow[j]).forEach(p => vp.push(p));
  return { promo: vp.length > 0 ? vp[Math.floor(Math.random() * vp.length)] : "Tapılmadı", promoPool: vp, foundAmount, fbAmount: type === "idman_fb" ? (bestRow[fbSutun] || "Bilinmir") : null };
}

async function ikiliKazinoHesabla(ks) {
  goToStep("result-box");
  const h90 = promoBaza[`${ks}_kazino_90gun`], hOrt = promoBaza[`${ks}_kazino_ortalama`];
  if ((!csvCache[h90.link] || !csvCache[hOrt.link]) && resultBox) resultBox.innerHTML = t('wait');
  const pageData = await getPageText(), text = pageData.text || "";
  let htmlOutput = "";
  const m90 = text.match(new RegExp(h90.regexAxtaris, "i")), mOrt = text.match(new RegExp(hOrt.regexAxtaris, "i"));

  if (m90) {
    try { const csv = await fetchCsv(h90.link), r90 = processSheetData(csv, parseFloat(m90[1].replace(/,/g, '')) * 1.10, h90.type, h90.maxSutun); htmlOutput += r90 ? renderResultBlock("90 Gün", r90.promo, ks, "kazino", "90gun", r90.foundAmount, null, r90.promoPool) : `${t('not_found')}<hr>`; } catch (e) { htmlOutput += `❌ Xəta: ${e.message}<hr>`; }
  } else htmlOutput += "❌ Məlumat tapılmadı<hr>";

  if (mOrt) {
    try { const csv = await fetchCsv(hOrt.link), rOrt = processSheetData(csv, parseFloat(mOrt[1].replace(/,/g, '')) * 1.10, hOrt.type, hOrt.maxSutun); htmlOutput += rOrt ? renderResultBlock("Ortalama", rOrt.promo, ks, "kazino", "ortalama", rOrt.foundAmount, null, rOrt.promoPool) : t('not_found'); } catch (e) { htmlOutput += `❌ Xəta: ${e.message}`; }
  } else htmlOutput += "❌ Məlumat tapılmadı";

  if (resultBox) resultBox.innerHTML = htmlOutput;
  recordQuickTemplateUsage({
    key: `${ks}_kazino_${secim.actionType}`,
    label: `${ks.toUpperCase()} · Kazino`,
    sub: secim.actionType,
    ks,
    bolme: "kazino",
    actionType: secim.actionType,
    mode: "ikili_kazino"
  });
  saveState();
}

async function promonuGetir() {
  goToStep("result-box");
  const acar = [secim.ks, secim.bolme, secim.muddet].filter(Boolean).join("_"), hedef = promoBaza[acar];
  if (!hedef) { if (resultBox) resultBox.innerHTML = "❌ Baza yoxdur."; saveState(); return; }

  const trackStandardQuick = () => {
    const lbl = secim.ks === "nolik"
      ? "Nolik Regular (14+)"
      : `${secim.ks.toUpperCase()} · ${secim.bolme === "idman" ? "İdman" : "Kazino"}`;
    recordQuickTemplateUsage({
      key: `${acar}_${secim.actionType}`,
      label: lbl,
      sub: secim.actionType,
      ks: secim.ks,
      bolme: secim.bolme,
      muddet: secim.muddet,
      nolikCat: secim.nolikCat,
      actionType: secim.actionType,
      mode: "standard"
    });
  };

  if (hedef.type === "sade_random") {
    if (!csvCache[hedef.link] && resultBox) resultBox.innerHTML = t('wait');
    try {
      const text = await fetchCsv(hedef.link); if (!text) throw new Error("Cədvəldə məlumat yoxdur");
      const rows = text.split(/\r?\n/), vp = [];
      for (let i = hedef.minSetir; i <= hedef.maxSetir; i++) if (rows[i]) { const c = parseCsvRow(rows[i]); splitCellPromos(c[hedef.sutun] || c[0]).forEach(p => vp.push(p)); }
      const randomPromo = vp.length > 0 ? vp[Math.floor(Math.random() * vp.length)] : "Tapılmadı";
      const ayar14 = userAyarlar["nolik_14gun"] || defaultAyarlar["nolik_14gun"] || {};
      const lbl = (secim.ks === "nolik" && secim.muddet === "14gun") ? `Regular (14+ gün · ${ayar14.faiz || 110}%)` : t('success');
      if (resultBox) resultBox.innerHTML = renderResultBlock(lbl, randomPromo, secim.ks, secim.bolme, secim.muddet, null, null, vp);
      trackStandardQuick();
    } catch (e) { if (resultBox) resultBox.innerHTML = `❌ Xəta: ${e.message}`; }
    saveState(); return;
  }

  if (!csvCache[hedef.link] && resultBox) resultBox.innerHTML = t('wait');
  const pageData = await getPageText(), match = (pageData.text || "").match(new RegExp(hedef.regexAxtaris, "i"));
  if (!match) { if (resultBox) resultBox.innerHTML = "❌ Rəqəm tapılmadı"; saveState(); return; }

  try {
    const csv = await fetchCsv(hedef.link); if (!csv) throw new Error("Cədvəldə məlumat yoxdur");
    const res = processSheetData(csv, parseFloat(match[1].replace(/,/g, '')) * 1.10, hedef.type, hedef.promoSutunlarMax || hedef.maxSutun, hedef.fbSutun);
    if (res && resultBox) {
      resultBox.innerHTML = renderResultBlock(t('success'), res.promo, secim.ks, secim.bolme, secim.muddet, res.foundAmount, res.fbAmount, res.promoPool);
      trackStandardQuick();
    } else if (resultBox) resultBox.innerHTML = t('not_found');
  } catch (err) { if (resultBox) resultBox.innerHTML = `❌ Xəta: ${err.message}`; }
  saveState();
}

// ============================================================
// 🆕 YENİLİKLƏR (NEW) MODULU — A2 (Update) + B2 (Ən yuxarıda sola sürüşən elan)
// ============================================================
let cachedWhatsNewText = "";
let cachedUrgentB2Text = "";

async function fetchWhatsNewSheetData(forceNetwork = false) {
  const csv = await fetchCsv(WHATSNEW_CSV_URL, forceNetwork);
  const matrix = parseCsvMatrix(csv);
  const a2 = (matrix && matrix[1] && matrix[1][0] !== undefined) ? String(matrix[1][0]).trim() : "";
  const b2 = (matrix && matrix[1] && matrix[1][1] !== undefined) ? String(matrix[1][1]).replace(/\s+/g, " ").trim() : "";
  cachedWhatsNewText = a2;
  cachedUrgentB2Text = b2;
  return { a2, b2 };
}

function applyTopNewBannerState(a2Text, b2Text, hasUnreadA2) {
  const banner = document.getElementById("top-new-banner");
  const badge = document.getElementById("top-new-badge");
  const marqueeBar = document.getElementById("urgent-marquee-bar");
  const m1 = document.getElementById("urgent-marquee-text-1");
  const m2 = document.getElementById("urgent-marquee-text-2");

  const hasB2 = Boolean(b2Text);
  if (marqueeBar) marqueeBar.classList.toggle("active", hasB2);
  if (m1 && m2) {
    const line = hasB2 ? `⚡ ${b2Text}   •   ` : "";
    m1.textContent = line;
    m2.textContent = line;
  }

  if (banner) banner.classList.toggle("has-new", Boolean(hasUnreadA2));
  if (badge) badge.textContent = hasUnreadA2 ? "YENİ!" : "Bax";
}

async function checkWhatsNewBadge() {
  try {
    const { a2, b2 } = await fetchWhatsNewSheetData(false);
    if (!a2) { applyTopNewBannerState("", b2, false); return; }
    chrome.storage.local.get(["lastSeenWhatsNew"], (d) => {
      const unread = !chrome.runtime.lastError && (!d || d.lastSeenWhatsNew !== a2);
      applyTopNewBannerState(a2, b2, unread);
    });
  } catch (e) {}
}

async function openWhatsNewUI(forceRefresh = false) {
  showScreen("whatsnew-ui");
  const listEl = document.getElementById("whatsnew-list");
  if (!listEl) return;

  if (!csvCache[WHATSNEW_CSV_URL]) {
    listEl.innerHTML = `<div style="text-align:center; padding:16px 0; color:var(--ticket-ink); font-weight:600;">⏳ Yeniliklər yüklənir...</div>`;
  }

  try {
    const { a2, b2 } = await fetchWhatsNewSheetData(forceRefresh);
    if (a2) { try { chrome.storage.local.set({ lastSeenWhatsNew: a2 }); } catch (e) {} }
    applyTopNewBannerState(a2, b2, false);

    let html = "";
    if (a2) {
      html += `<div class="wn-item">
        <div class="wn-ver"><span>📢 Son Yeniləmə Məlumatı</span></div>
        <div class="wn-content">${escapeHtml(a2)}</div>
      </div>`;
    }
    listEl.innerHTML = html || `<div class="info-box">Hazırda yeni yeniləmə qeydi yoxdur.</div>`;
  } catch (err) {
    listEl.innerHTML = `<div class="info-box" style="color:var(--btn-danger);">❌ Yüklənmədi: ${escapeHtml(err.message)}</div>`;
  }
}

const btnOpenWhatsNew = document.getElementById("top-new-banner");
if (btnOpenWhatsNew) btnOpenWhatsNew.addEventListener("click", () => openWhatsNewUI(false));
const btnRefreshWhatsNew = document.getElementById("btn-refresh-whatsnew");
if (btnRefreshWhatsNew) btnRefreshWhatsNew.addEventListener("click", () => openWhatsNewUI(true));
const btnCloseWhatsNew = document.getElementById("close-whatsnew-btn");
if (btnCloseWhatsNew) btnCloseWhatsNew.addEventListener("click", () => { showScreen("main-ui"); });

// ============================================================
// 💬 FEEDBACK MODULU — Update Sheet-də A5-dən aşağıya yazır
// ============================================================
function openFeedbackUI() {
  showScreen("feedback-ui");
  const prevInp = document.getElementById("feedback-user-preview");
  const msgEl = document.getElementById("feedback-status-msg");
  if (prevInp) prevInp.value = managerName || "Naməlum istifadəçi";
  if (msgEl) msgEl.textContent = "";
}

const btnOpenFeedback = document.getElementById("btn-open-feedback");
if (btnOpenFeedback) btnOpenFeedback.addEventListener("click", openFeedbackUI);
const btnCloseFeedback = document.getElementById("close-feedback-btn");
if (btnCloseFeedback) btnCloseFeedback.addEventListener("click", () => { showScreen("main-ui"); });

const btnSendFeedback = document.getElementById("btn-send-feedback");
if (btnSendFeedback) {
  btnSendFeedback.addEventListener("click", async () => {
    const ta = document.getElementById("feedback-textarea");
    const msgEl = document.getElementById("feedback-status-msg");
    const text = ta ? ta.value.trim() : "";
    if (!text) {
      if (msgEl) { msgEl.style.color = "var(--btn-danger)"; msgEl.textContent = "⚠️ Zəhmət olmasa feedback mətni yazın."; }
      return;
    }
    if (!FEEDBACK_SERVER_URL) {
      if (msgEl) { msgEl.style.color = "var(--btn-danger)"; msgEl.textContent = "❌ Feedback server URL hələ təyin edilməyib."; }
      return;
    }

    const now = new Date();
    const stamp = `${String(now.getDate()).padStart(2, "0")}.${String(now.getMonth() + 1).padStart(2, "0")}.${now.getFullYear()} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const userLabel = managerName || "İstifadəçi";
    const entry = `${userLabel} [${stamp}]: ${text}`;

    btnSendFeedback.disabled = true;
    if (msgEl) { msgEl.style.color = "var(--ticket-ink)"; msgEl.textContent = "⏳ Göndərilir..."; }

    try {
      const resp = await fetch(FEEDBACK_SERVER_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "submitFeedback",
          user: userLabel,
          timestamp: stamp,
          feedback: text,
          entry,
          startRow: 5,
          column: "A"
        })
      });
      if (!resp.ok) throw new Error("Server status " + resp.status);
      if (ta) ta.value = "";
      if (msgEl) { msgEl.style.color = "var(--success-green)"; msgEl.textContent = "✅ Feedback göndərildi (A5-dən aşağı qeyd olundu)."; }
    } catch (err) {
      if (msgEl) { msgEl.style.color = "var(--btn-danger)"; msgEl.textContent = "❌ Göndərilmədi: " + err.message; }
    } finally {
      btnSendFeedback.disabled = false;
    }
  });
}
