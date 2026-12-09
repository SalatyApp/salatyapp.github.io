import { config } from "./config.js";

const labels = {
  fr: {
    language: "Langue", title: "Avis de janaza", allNotices: "Tous les avis de la mosquée",
    submitTitle: "Proposer un avis", submitIntro: "L’imam vérifie votre demande avant toute diffusion. Vos coordonnées restent privées.",
    openForm: "Ouvrir le formulaire", deceased: "Nom du défunt", prayerDate: "Date et heure de la prière (Algérie)",
    prayerPlace: "Lieu public de la prière", cemeteryOptional: "Cimetière (facultatif)", cemetery: "Cimetière",
    contact: "Votre contact privé (téléphone ou e-mail)", terms: "Règles de soumission",
    accept: "J’ai l’accord de la famille pour transmettre cet avis et j’accepte les règles de soumission.",
    privacy: "Notice sur les données personnelles", send: "Envoyer à la mosquée",
    report: "Signaler un avis", reportIntro: "Le signalement est transmis à l’imam de la mosquée.",
    openReport: "Choisir un motif", reason: "Motif du signalement", chooseReason: "Choisir le motif",
    familyOpposition: "Opposition de la famille", incorrectDetails: "Information erronée",
    privateInformation: "Information privée", abuse: "Contenu abusif", sendReport: "Envoyer le signalement",
    loading: "Chargement…", network: "Le service est momentanément indisponible. Réessayez plus tard.",
    noticeUnavailable: "Cet avis n’est plus disponible.", mosqueUnavailable: "Cette mosquée n’est pas disponible.",
    invalidLink: "Ouvrez le lien ou scannez le QR de votre mosquée.", empty: "Aucun avis en cours.",
    missingConfig: "Le portail est en cours de configuration.", details: "Voir l’avis",
    challenge: "Effectuez la vérification avant l’envoi.", invalid: "Vérifiez les informations et réessayez.",
    submitSuccess: "Demande reçue. L’avis reste privé jusqu’à la validation de l’imam.",
    reportSuccess: "Signalement reçu. L’imam pourra le consulter.", sending: "Envoi…",
    termsChanged: "Les règles ont changé. Lisez-les et confirmez à nouveau.",
    appBanner: "Consulter cet avis hors ligne et partager la carte dans l’application Salaty.",
    openApp: "Ouvrir dans Salaty", installApp: "Télécharger Salaty",
  },
  ar: {
    language: "اللغة", title: "إعلانات صلاة الجنازة", allNotices: "جميع إعلانات المسجد",
    submitTitle: "اقتراح إعلان", submitIntro: "يتحقق الإمام من طلبك قبل نشره. تبقى بيانات التواصل خاصة.",
    openForm: "فتح الاستمارة", deceased: "اسم المتوفى", prayerDate: "تاريخ الصلاة ووقتها (الجزائر)",
    prayerPlace: "المكان العام للصلاة", cemeteryOptional: "المقبرة (اختياري)", cemetery: "المقبرة",
    contact: "بيانات التواصل الخاصة بك (هاتف أو بريد إلكتروني)", terms: "قواعد إرسال الطلب",
    accept: "حصلت على موافقة العائلة لإرسال هذا الإعلان، وأوافق على قواعد الإرسال.",
    privacy: "إشعار حماية البيانات الشخصية", send: "إرسال إلى المسجد",
    report: "الإبلاغ عن إعلان", reportIntro: "يُرسل البلاغ إلى إمام المسجد.",
    openReport: "اختيار السبب", reason: "سبب الإبلاغ", chooseReason: "اختر السبب",
    familyOpposition: "اعتراض العائلة", incorrectDetails: "معلومات خاطئة",
    privateInformation: "معلومات خاصة", abuse: "محتوى مسيء", sendReport: "إرسال البلاغ",
    loading: "جارٍ التحميل…", network: "الخدمة غير متاحة مؤقتًا. حاول لاحقًا.",
    noticeUnavailable: "هذا الإعلان لم يعد متاحًا.", mosqueUnavailable: "هذا المسجد غير متاح.",
    invalidLink: "افتح رابط مسجدك أو امسح رمز الاستجابة السريعة.", empty: "لا توجد إعلانات حالية.",
    missingConfig: "البوابة قيد الإعداد.", details: "عرض الإعلان",
    challenge: "أكمل التحقق قبل الإرسال.", invalid: "راجع المعلومات وحاول مرة أخرى.",
    submitSuccess: "تم استلام الطلب. يبقى الإعلان خاصًا إلى أن يوافق عليه الإمام.",
    reportSuccess: "تم استلام البلاغ وسيتمكن الإمام من الاطلاع عليه.", sending: "جارٍ الإرسال…",
    termsChanged: "تغيرت القواعد. اقرأها وأعد الموافقة.",
    appBanner: "اعرض هذا الإعلان دون اتصال وشارك البطاقة عبر تطبيق صلاتي.",
    openApp: "فتح في تطبيق صلاتي", installApp: "تحميل صلاتي",
  },
  en: {
    language: "Language", title: "Janaza notices", allNotices: "All notices from this mosque",
    submitTitle: "Submit a notice", submitIntro: "The imam checks your request before publication. Your contact details remain private.",
    openForm: "Open the form", deceased: "Name of the deceased", prayerDate: "Prayer date and time (Algeria)",
    prayerPlace: "Public prayer venue", cemeteryOptional: "Cemetery (optional)", cemetery: "Cemetery",
    contact: "Your private contact (phone or email)", terms: "Submission rules",
    accept: "I have the family’s permission to submit this notice and I accept the submission rules.",
    privacy: "Personal data notice", send: "Send to the mosque",
    report: "Report a notice", reportIntro: "Your report is sent to the mosque’s imam.",
    openReport: "Choose a reason", reason: "Reason for reporting", chooseReason: "Choose a reason",
    familyOpposition: "Family objection", incorrectDetails: "Incorrect information",
    privateInformation: "Private information", abuse: "Abusive content", sendReport: "Send report",
    loading: "Loading…", network: "The service is temporarily unavailable. Please try again later.",
    noticeUnavailable: "This notice is no longer available.", mosqueUnavailable: "This mosque is unavailable.",
    invalidLink: "Open your mosque’s link or scan its QR code.", empty: "There are no active notices.",
    missingConfig: "The portal is being configured.", details: "View notice",
    challenge: "Complete the verification before sending.", invalid: "Check your details and try again.",
    submitSuccess: "Request received. The notice remains private until the imam approves it.",
    reportSuccess: "Report received. The imam will be able to review it.", sending: "Sending…",
    termsChanged: "The submission rules changed. Read and accept them again.",
    appBanner: "View this notice offline and share the card in the Salaty app.",
    openApp: "Open in Salaty", installApp: "Download Salaty",
  },
};

const byId = (id) => document.getElementById(id);
const url = new URL(window.location.href);
const noticeId = url.searchParams.get("id");
const mosqueSlug = url.searchParams.get("mosque");
const languageSelect = byId("language");
let language = Object.hasOwn(labels, url.searchParams.get("lang")) ? url.searchParams.get("lang") : "fr";
const pageStatus = byId("page-status");
const notices = byId("notices");
const submitForm = byId("submit-form");
const reportForm = byId("report-form");
let termsVersion;
let feed;
let refreshSequence = 0;
let widgetScript;
let submitWidget;
let reportWidget;

function setStatus(node, key) {
  node.dataset.status = key;
  node.textContent = key ? labels[language][key] : "";
}

function refreshLabels() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.title = labels[language].title + " – Salaty";
  languageSelect.value = language;
  for (const node of document.querySelectorAll("[data-label]")) {
    node.textContent = labels[language][node.dataset.label];
  }
  for (const node of document.querySelectorAll("[data-status]")) setStatus(node, node.dataset.status);
}

function noticeLink(params) {
  const next = new URL(url);
  next.search = new URLSearchParams({ ...params, lang: language });
  return next.href;
}

function renderFeed() {
  const mosque = byId("mosque-name");
  const allNotices = byId("all-notices");
  mosque.textContent = feed?.mosque.name ?? "";
  mosque.hidden = !feed;
  allNotices.hidden = !feed || !noticeId;
  if (feed && noticeId) allNotices.href = noticeLink({ mosque: feed.mosque.slug });
  const appBanner = byId("app-banner");
  const openApp = byId("open-app");
  const installApp = byId("install-app");
  const deepTarget = noticeId ? { id: noticeId } : mosqueSlug ? { mosque: mosqueSlug } : null;
  if (appBanner && openApp && deepTarget && config.appScheme) {
    const appBase = config.appScheme.replace(/\/?$/, "/");
    openApp.href = appBase + "?" + new URLSearchParams(deepTarget).toString();
    if (installApp) {
      installApp.hidden = !config.playStoreUrl;
      if (config.playStoreUrl) installApp.href = config.playStoreUrl;
    }
    appBanner.hidden = false;
  } else if (appBanner) {
    appBanner.hidden = true;
  }
  byId("submission").hidden = !feed || Boolean(noticeId) || !config.privacyUrl || !config.turnstileSiteKey;
  byId("reporting").hidden = !feed || !noticeId || !config.turnstileSiteKey;
  notices.replaceChildren();
  if (!feed) return;

  const formatter = new Intl.DateTimeFormat(language === "ar" ? "ar-DZ" : language, {
    dateStyle: "full", timeStyle: "short", timeZone: "Africa/Algiers",
  });
  for (const item of feed.items) {
    const prayer = new Date(item.prayer_at);
    const expiry = Date.parse(item.published_until);
    if (!Number.isFinite(expiry) || expiry <= Date.now() || !Number.isFinite(prayer.getTime())) continue;
    const card = document.createElement("article");
    card.className = "notice";
    const heading = document.createElement("h2");
    heading.dir = "auto";
    heading.textContent = item.deceased_name;
    const details = document.createElement("dl");
    const fields = [
      ["prayerDate", formatter.format(prayer)],
      ["prayerPlace", item.prayer_place],
      ["cemetery", item.cemetery],
    ];
    for (const [label, value] of fields) {
      if (!value) continue;
      const group = document.createElement("div");
      const term = document.createElement("dt");
      const description = document.createElement("dd");
      term.textContent = labels[language][label];
      description.dir = "auto";
      description.textContent = value;
      group.append(term, description);
      details.append(group);
    }
    card.append(heading, details);
    if (!noticeId) {
      const link = document.createElement("a");
      link.href = noticeLink({ id: item.id });
      link.textContent = labels[language].details;
      card.append(link);
    }
    notices.append(card);
  }
  if (notices.childElementCount === 0 && noticeId) byId("reporting").hidden = true;
  setStatus(pageStatus, notices.childElementCount ? "" : noticeId ? "noticeUnavailable" : "empty");
}

async function api(path, query, body) {
  const endpoint = new URL(path, config.functionsUrl.replace(/\/?$/, "/"));
  if (query) endpoint.search = new URLSearchParams(query);
  const response = await fetch(endpoint, {
    method: body ? "POST" : "GET",
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "service_unavailable");
  return result;
}

async function refreshFeed() {
  if (!config.functionsUrl || (!noticeId && !mosqueSlug)) return;
  const sequence = ++refreshSequence;
  try {
    const fresh = await api("public-janaza", noticeId ? { id: noticeId } : { mosque_slug: mosqueSlug });
    if (sequence !== refreshSequence) return;
    feed = fresh;
    renderFeed();
  } catch (error) {
    if (sequence !== refreshSequence) return;
    feed = undefined;
    renderFeed();
    const errors = { notice_unavailable: "noticeUnavailable", mosque_unavailable: "mosqueUnavailable", invalid_input: "invalidLink" };
    setStatus(pageStatus, errors[error.message] ?? "network");
  }
}

function loadWidget() {
  if (!widgetScript) {
    widgetScript = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      function fail() {
        clearTimeout(timer);
        script.remove();
        widgetScript = undefined;
        reject(new Error("service_unavailable"));
      }
      const timer = setTimeout(fail, 10000);
      script.addEventListener("load", () => {
        if (!window.turnstile) {
          fail();
          return;
        }
        window.turnstile.ready(() => {
          clearTimeout(timer);
          resolve();
        });
      }, { once: true });
      script.addEventListener("error", fail, { once: true });
      document.head.append(script);
    });
  }
  return widgetScript;
}

async function showWidget(container, action) {
  await loadWidget();
  return window.turnstile.render(container, { sitekey: config.turnstileSiteKey, action, size: "compact" });
}

async function refreshTerms() {
  const { terms } = await api("public-janaza", { terms: "submitter" });
  if (termsVersion !== terms.version) byId("accepted").checked = false;
  termsVersion = terms.version;
  byId("terms-body").textContent = terms.body;
}

async function openSubmission() {
  const button = byId("open-submission");
  button.disabled = true;
  setStatus(byId("submission-status"), "loading");
  try {
    await refreshTerms();
    byId("privacy-link").href = config.privacyUrl;
    submitForm.hidden = false;
    submitWidget = await showWidget(byId("submit-challenge"), "janaza_submit");
    button.hidden = true;
    submitForm.elements.name.focus();
    setStatus(byId("submission-status"), "");
  } catch {
    submitForm.hidden = true;
    setStatus(byId("submission-status"), "network");
  } finally {
    button.disabled = false;
  }
}

async function openReport() {
  const button = byId("open-report");
  button.disabled = true;
  setStatus(byId("reporting-status"), "loading");
  try {
    reportForm.hidden = false;
    reportWidget = await showWidget(byId("report-challenge"), "janaza_report");
    button.hidden = true;
    byId("reason").focus();
    setStatus(byId("reporting-status"), "");
  } catch {
    reportForm.hidden = true;
    setStatus(byId("reporting-status"), "network");
  } finally {
    button.disabled = false;
  }
}

function bindWrite(form, status, sectionStatus, action, payload, widget, success) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const widgetId = widget();
    const challenge = widgetId !== undefined && window.turnstile?.getResponse(widgetId);
    if (!challenge) {
      setStatus(status, "challenge");
      return;
    }
    const values = new FormData(form);
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    setStatus(status, "sending");
    try {
      await api(action, undefined, { ...payload(values), challenge_token: challenge });
      form.reset();
      form.hidden = true;
      setStatus(status, "");
      setStatus(sectionStatus, success);
    } catch (error) {
      let message = error.message === "challenge_failed" ? "challenge" :
        error.message === "invalid_input" ? "invalid" : "network";
      if (error.message === "invalid_input" && form === submitForm) {
        const oldVersion = termsVersion;
        await refreshTerms().catch(() => {});
        if (oldVersion !== termsVersion) message = "termsChanged";
      }
      setStatus(status, message);
    } finally {
      window.turnstile?.reset(widgetId);
      button.disabled = false;
    }
  });
}

bindWrite(submitForm, byId("submit-status"), byId("submission-status"), "submit-janaza", (form) => ({
  mosque_slug: mosqueSlug,
  deceased_name: form.get("name"),
  prayer_at: form.get("prayer") + ":00+01:00",
  prayer_place: form.get("place"),
  cemetery: form.get("cemetery").trim() || null,
  contact: form.get("contact"),
  terms_version: termsVersion,
  accepted: form.has("accepted"),
}), () => submitWidget, "submitSuccess");
bindWrite(reportForm, byId("report-status"), byId("reporting-status"), "report-janaza", (form) => ({
  id: noticeId, reason: form.get("reason"),
}), () => reportWidget, "reportSuccess");

languageSelect.addEventListener("change", () => {
  language = languageSelect.value;
  url.searchParams.set("lang", language);
  history.replaceState(null, "", url);
  refreshLabels();
  if (feed) renderFeed();
});
byId("open-submission").addEventListener("click", openSubmission);
byId("open-report").addEventListener("click", openReport);

refreshLabels();
if (!config.functionsUrl) setStatus(pageStatus, "missingConfig");
else if (!noticeId && !mosqueSlug) setStatus(pageStatus, "invalidLink");
else {
  setStatus(pageStatus, "loading");
  refreshFeed();
  window.setInterval(refreshFeed, 60_000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refreshFeed();
  });
}
