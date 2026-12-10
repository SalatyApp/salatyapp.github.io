import { config } from "../config.js";
import { playlistEditor, playlistLabels } from "./playlist.js";

const labels = {
  fr: {
    language: "Langue", title: "Panneau imam", login: "Connexion imam",
    tabPassword: "E-mail et mot de passe", tabOtp: "Code par e-mail",
    email: "Adresse e-mail", password: "Mot de passe", signIn: "Se connecter",
    invalidCredentials: "E-mail ou mot de passe incorrect.",
    sendCode: "Envoyer un code", code: "Code reçu par e-mail", verify: "Vérifier le code",
    changeEmail: "Changer d’adresse", mosque: "Mosquée", choose: "Choisir une mosquée",
    refresh: "Actualiser", logout: "Se déconnecter", application: "Conditions du module Janaza",
    fullName: "Nom complet de l’imam", accept: "J’accepte les conditions pour cette mosquée et je prends en charge la vérification des avis que je publie.",
    apply: "Enregistrer mon acceptation", inbox: "Demandes et avis", editor: "Vérifier l’avis",
    newNotice: "Publier un nouvel avis", newNoticeTitle: "Publier un nouvel avis",
    imamCreated: "Avis publié directement par l’imam",
    shareLinkLabel: "Lien public pour les fidèles", copyShareLink: "Copier le lien fidèles",
    openShareLink: "Ouvrir la fiche publique", linkCopied: "Lien public copié.",
    backToPublic: "Voir la page publique Janaza",
    deceased: "Nom du défunt", prayerDate: "Date et heure de la prière", venue: "Lieu public de la prière",
    cemetery: "Cimetière (facultatif)", preview: "Aperçu public",
    duty: "Vérifiez les informations et l’accord de la famille avant de publier.",
    reports: "Signalements", privacy: "Confidentialité", deletion: "Demander la suppression du compte",
    close: "Fermer l’avis", publish: "Publier", update: "Publier la correction", withdraw: "Retirer l’avis", reject: "Refuser la demande",
    confirmed: "Changement enregistré.", confirmWithdraw: "Retirer cet avis du portail et de la TV ?", confirmReject: "Refuser cette demande ?",
    publishedModalTitle: "Avis publié",
    updatedModalTitle: "Avis mis à jour",
    publishedModalBody: "L’avis est maintenant visible sur la page publique et sur l’écran de la mosquée.",
    modalClose: "Fermer",
    available: "Acceptez les conditions pour demander votre rattachement à cette mosquée.",
    terms_required: "Consultez et acceptez les conditions en vigueur pour continuer.",
    pending: "Rattachement en attente de validation par Salaty.", active: "Rattachement validé.",
    revoked: "Ce rattachement a été révoqué.", declined: "Cette demande de rattachement a été refusée.",
    empty: "Aucune demande ni aucun avis actif.", private: "Contact privé", pendingNotice: "À vérifier",
    approved: "Publié", open: "Ouvrir", mark: "Marquer comme traité",
    family_opposition: "Opposition de la famille", incorrect_details: "Information erronée",
    privacyReport: "Information privée", abuse: "Contenu abusif",
    loading: "Chargement…", codeSent: "Saisissez le code envoyé à votre adresse e-mail.",
    invalidCode: "Code incorrect ou expiré. Vérifiez-le ou demandez un nouveau code.",
    limited: "Trop de demandes. Attendez avant de réessayer.", invalid: "Vérifiez les informations saisies.",
    network: "Le service est indisponible. Réessayez plus tard.",
    missingConfig: "Le panneau n’est pas configuré sur cet environnement.",
    noTerms: "Les conditions d’inscription sont indisponibles.",
    expired: "Votre session a expiré. Reconnectez-vous.",
    denied: "Votre habilitation ou les conditions ont changé. Actualisez votre accès.",
    conflict: "Cet avis a été modifié. Actualisez la file avant de reprendre.",
  },
  ar: {
    language: "اللغة", title: "لوحة الإمام", login: "تسجيل دخول الإمام",
    tabPassword: "البريد وكلمة المرور", tabOtp: "رمز عبر البريد",
    email: "البريد الإلكتروني", password: "كلمة المرور", signIn: "تسجيل الدخول",
    invalidCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
    sendCode: "إرسال رمز", code: "الرمز المرسل بالبريد الإلكتروني", verify: "التحقق من الرمز",
    changeEmail: "تغيير البريد الإلكتروني", mosque: "المسجد", choose: "اختر مسجدًا",
    refresh: "تحديث", logout: "تسجيل الخروج", application: "شروط وحدة الجنازة",
    fullName: "الاسم الكامل للإمام", accept: "أوافق على شروط هذا المسجد وأتولى التحقق من الإعلانات التي أنشرها.",
    apply: "حفظ الموافقة", inbox: "الطلبات والإعلانات", editor: "مراجعة الإعلان",
    newNotice: "نشر إعلان جديد", newNoticeTitle: "نشر إعلان جديد",
    imamCreated: "إعلان منشور مباشرة من طرف الإمام",
    shareLinkLabel: "الرابط العام للمصلين", copyShareLink: "نسخ رابط المصلين",
    openShareLink: "فتح البطاقة العامة", linkCopied: "تم نسخ الرابط العام.",
    backToPublic: "عرض الصفحة العامة للجنائز",
    deceased: "اسم المتوفى", prayerDate: "تاريخ الصلاة ووقتها", venue: "المكان العام للصلاة",
    cemetery: "المقبرة (اختياري)", preview: "معاينة الإعلان العام",
    duty: "تحقق من المعلومات وموافقة العائلة قبل النشر.",
    reports: "البلاغات", privacy: "الخصوصية", deletion: "طلب حذف الحساب",
    close: "إغلاق الإعلان", publish: "نشر", update: "نشر التصحيح", withdraw: "سحب الإعلان", reject: "رفض الطلب",
    confirmed: "تم حفظ التغيير.", confirmWithdraw: "هل تريد سحب الإعلان من البوابة والشاشة؟", confirmReject: "هل تريد رفض الطلب؟",
    publishedModalTitle: "تم نشر الإعلان",
    updatedModalTitle: "تم تحديث الإعلان",
    publishedModalBody: "الإعلان متاح الآن على الصفحة العامة وشاشة المسجد.",
    modalClose: "إغلاق",
    available: "وافق على الشروط لطلب اعتمادك في هذا المسجد.", terms_required: "اطلع على الشروط الحالية ووافق عليها للمتابعة.",
    pending: "الطلب في انتظار اعتماد صلاتي.", active: "تم اعتماد صلاحيتك.",
    revoked: "تم إلغاء الصلاحية.", declined: "تم رفض الطلب.",
    empty: "لا توجد طلبات أو إعلانات نشطة.", private: "بيانات تواصل خاصة", pendingNotice: "في انتظار المراجعة",
    approved: "منشور", open: "فتح", mark: "وضع علامة تمت المعالجة",
    family_opposition: "اعتراض العائلة", incorrect_details: "معلومات خاطئة",
    privacyReport: "معلومات خاصة", abuse: "محتوى مسيء",
    loading: "جارٍ التحميل…", codeSent: "أدخل الرمز المرسل إلى بريدك الإلكتروني.",
    invalidCode: "الرمز غير صحيح أو منتهي الصلاحية. تحقّق منه أو اطلب رمزًا جديدًا.",
    limited: "طلبات كثيرة. انتظر ثم حاول مجددًا.", invalid: "راجع المعلومات المدخلة.",
    network: "الخدمة غير متاحة. حاول لاحقًا.", missingConfig: "لم تُضبط اللوحة في هذه البيئة.",
    noTerms: "شروط التسجيل غير متاحة.", expired: "انتهت جلستك. سجّل الدخول من جديد.",
    denied: "تغيرت صلاحيتك أو الشروط. حدّث الوصول.", conflict: "عُدّل الإعلان. حدّث القائمة قبل المتابعة.",
  },
  en: {
    language: "Language", title: "Imam dashboard", login: "Imam sign in",
    tabPassword: "Email & password", tabOtp: "Email code",
    email: "Email address", password: "Password", signIn: "Sign in",
    invalidCredentials: "Incorrect email or password.",
    sendCode: "Send a code", code: "Code sent by email", verify: "Verify code",
    changeEmail: "Change email", mosque: "Mosque", choose: "Select a mosque",
    refresh: "Refresh", logout: "Sign out", application: "Janaza module terms",
    fullName: "Imam’s full name", accept: "I accept the terms for this mosque and take responsibility for verifying the notices I publish.",
    apply: "Save my acceptance", inbox: "Requests and notices", editor: "Review the notice",
    newNotice: "Publish a new notice", newNoticeTitle: "Publish a new notice",
    imamCreated: "Notice published directly by the imam",
    shareLinkLabel: "Public link for worshippers", copyShareLink: "Copy public link",
    openShareLink: "Open public notice", linkCopied: "Public link copied.",
    backToPublic: "View public Janaza page",
    deceased: "Name of the deceased", prayerDate: "Prayer date and time", venue: "Public prayer venue",
    cemetery: "Cemetery (optional)", preview: "Public preview",
    duty: "Verify the information and the family’s permission before publishing.",
    reports: "Reports", privacy: "Privacy notice", deletion: "Request account deletion",
    close: "Close notice", publish: "Publish", update: "Publish correction", withdraw: "Withdraw notice", reject: "Reject request",
    confirmed: "Change saved.", confirmWithdraw: "Withdraw this notice from the portal and the TV?", confirmReject: "Reject this request?",
    publishedModalTitle: "Notice published",
    updatedModalTitle: "Notice updated",
    publishedModalBody: "The notice is now visible on the public page and on the mosque screen.",
    modalClose: "Close",
    available: "Accept the terms to request authorization for this mosque.", terms_required: "Read and accept the current terms to continue.",
    pending: "Authorization is pending Salaty’s approval.", active: "Authorization approved.",
    revoked: "This authorization was revoked.", declined: "This application was declined.",
    empty: "No requests or active notices.", private: "Private contact", pendingNotice: "Awaiting review",
    approved: "Published", open: "Open", mark: "Mark as reviewed",
    family_opposition: "Family objection", incorrect_details: "Incorrect information",
    privacyReport: "Private information", abuse: "Abusive content",
    loading: "Loading…", codeSent: "Enter the code sent to your email address.",
    invalidCode: "Invalid or expired code. Check it or request a new one.",
    limited: "Too many requests. Wait before trying again.", invalid: "Check the information entered.",
    network: "The service is unavailable. Please try again later.", missingConfig: "The dashboard is not configured in this environment.",
    noTerms: "Registration terms are unavailable.", expired: "Your session expired. Sign in again.",
    denied: "Your authorization or terms have changed. Refresh your access.",
    conflict: "This notice changed. Refresh the inbox before continuing.",
  },
};

const ERROR_KEYS = new Set([
  "invalidCredentials", "invalidCode", "limited", "invalid", "network",
  "missingConfig", "noTerms", "expired", "denied", "conflict",
  "revoked", "declined", "screenInvalid", "screensUnavailable",
]);
const SUCCESS_KEYS = new Set(["confirmed", "linkCopied", "active", "codeSent"]);

const byId = (id) => document.getElementById(id);
const url = new URL(location.href);
const passwordForm = byId("password-form");
const otpPanel = byId("otp-panel");
const tabPassword = byId("tab-password");
const tabOtp = byId("tab-otp");
const emailForm = byId("email-form");
const codeForm = byId("code-form");
const applicationForm = byId("application-form");
const noticeForm = byId("notice-form");
const mosqueSelect = byId("mosque");
const status = byId("status");
const languageSelect = byId("language");
const confirmDialog = byId("imam-confirm-dialog");
let language = Object.hasOwn(labels, url.searchParams.get("lang")) ? url.searchParams.get("lang") : "fr";
let email;
let session;
let busy = false;
let mosques = [];
let currentMosque;
let terms;
let notices = [];
let currentNotice;
let creatingNotice = false;
let lastPublishedUrl = "";

const registrationLabels = {
  fr: { registrationIntro: "Publiez et validez les avis de janaza de votre mosquée.", stepEmail: "Se connecter", stepMosque: "Choisir la mosquée", stepApplication: "Valider l’accès", readTerms: "Lire les conditions" },
  ar: { registrationIntro: "انشر وراجع إعلانات صلاة الجنازة الخاصة بمسجدك.", stepEmail: "تسجيل الدخول", stepMosque: "اختيار المسجد", stepApplication: "تأكيد الصلاحية", readTerms: "قراءة الشروط" },
  en: { registrationIntro: "Publish and review Janaza notices for your mosque.", stepEmail: "Sign in", stepMosque: "Choose the mosque", stepApplication: "Verify access", readTerms: "Read the terms" },
};

function t(key) {
  if (key in screenLabels.fr) return screenLabels[language]?.[key] ?? screenLabels.fr[key];
  return registrationLabels[language][key] ?? labels[language][key];
}

const screenLabels = {
  fr: { screens: "Mes écrans", screenCode: "Code affiché sur la TV", screenName: "Nom de l’écran", addScreen: "Ajouter une TV", screenMode: "Affichage", screenMessage: "Information à afficher", saveScreen: "Enregistrer", removeScreen: "Retirer", confirmScreenRemoval: "Retirer cet écran de la mosquée ?", screenWaiting: "Confirmez l’association sur la TV, puis actualisez la page.", screenInvalid: "Code expiré, incorrect ou déjà utilisé.", screenFull: "10 écrans actifs. Retirez un écran pour en ajouter un.", screensUnavailable: "La gestion des écrans est indisponible.", screenNone: "Dernière connexion inconnue", principal: "Horaires et iqama", janaza: "Janaza", courses: "Cours et conférences", women: "Espace femmes", donations: "Projets et dons", zakat: "Zakat", entrance: "Entrée" },
  ar: { screens: "شاشاتي", screenCode: "الرمز المعروض على التلفاز", screenName: "اسم الشاشة", addScreen: "إضافة شاشة", screenMode: "نوع العرض", screenMessage: "المعلومات المعروضة", saveScreen: "حفظ", removeScreen: "إزالة", confirmScreenRemoval: "هل تريد إزالة هذه الشاشة من المسجد؟", screenWaiting: "أكّد الربط على التلفاز ثم حدّث الصفحة.", screenInvalid: "الرمز غير صالح أو منتهي أو مستخدم.", screenFull: "عشر شاشات نشطة. أزل شاشة لإضافة أخرى.", screensUnavailable: "إدارة الشاشات غير متاحة.", screenNone: "آخر اتصال غير معروف", principal: "المواقيت والإقامة", janaza: "الجنائز", courses: "الدروس والمحاضرات", women: "قسم النساء", donations: "المشاريع والتبرعات", zakat: "الزكاة", entrance: "المدخل" },
  en: { screens: "My screens", screenCode: "Code shown on the TV", screenName: "Screen name", addScreen: "Add a TV", screenMode: "Display", screenMessage: "Information to display", saveScreen: "Save", removeScreen: "Remove", confirmScreenRemoval: "Remove this screen from the mosque?", screenWaiting: "Confirm the pairing on the TV, then refresh this page.", screenInvalid: "The code is invalid, expired or already used.", screenFull: "10 active screens. Remove a screen to add another.", screensUnavailable: "Screen management is unavailable.", screenNone: "Last connection unknown", principal: "Prayers and iqama", janaza: "Janaza", courses: "Classes and lectures", women: "Women’s space", donations: "Projects and donations", zakat: "Zakat", entrance: "Entrance" },
};
const screenModes = ["principal", "janaza", "courses", "women", "donations", "zakat", "entrance"];
const pairScreenForm = byId("pair-screen");
const remoteScreensEnabled = config.enableRemoteScreens === true;
let screens = [];
let pairingCode = remoteScreensEnabled ? url.hash.match(/^#pair=([0-9a-f]{8})$/i)?.[1] : undefined;
if (pairingCode) {
  url.hash = "";
  history.replaceState(null, "", url);
}

function selectLoginTab(mode) {
  const isPassword = mode === "password";
  tabPassword.setAttribute("aria-selected", String(isPassword));
  tabOtp.setAttribute("aria-selected", String(!isPassword));
  passwordForm.hidden = !isPassword;
  otpPanel.hidden = isPassword;
  setStatus(status, "");
}

function updatePublicPortalLink() {
  const link = byId("public-portal-link");
  if (!link) return;
  const target = new URL("../janaza/", url);
  const params = new URLSearchParams({ lang: language });
  const slug = currentMosque?.slug || url.searchParams.get("mosque");
  if (slug) params.set("mosque", slug);
  target.search = params.toString();
  link.href = target.href;
}

function renderScreens() {
  const container = byId("screen-list");
  container.replaceChildren();
  byId("screen-count").textContent = screens.length >= 10 ? t("screenFull") : `${screens.length} / 10`;
  pairScreenForm.hidden = screens.length >= 10;
  for (const screen of screens) {
    const form = document.createElement("form");
    form.className = "notice";
    const name = document.createElement("input");
    name.required = true;
    name.maxLength = 60;
    name.dir = "auto";
    name.value = screen.name;
    const mode = document.createElement("select");
    for (const key of screenModes) mode.add(new Option(t(key), key));
    mode.value = screen.mode;
    const message = document.createElement("textarea");
    message.maxLength = 600;
    message.dir = "auto";
    message.value = screen.message;
    const lastSeen = document.createElement("p");
    lastSeen.textContent = screen.last_seen_at
      ? new Intl.DateTimeFormat(language, { dateStyle: "medium", timeStyle: "short" }).format(new Date(screen.last_seen_at))
      : t("screenNone");
    for (const [key, control] of [["screenName", name], ["screenMode", mode], ["screenMessage", message]]) {
      const label = document.createElement("label");
      label.append(t(key), control);
      form.append(label);
    }
    const playlist = playlistEditor(mode, screen.slides, (key) => playlistLabels[language][key] ?? t(key));
    form.append(playlist.box);
    const save = document.createElement("button");
    save.className = "secondary";
    save.textContent = t("saveScreen");
    const remove = document.createElement("button");
    remove.className = "danger";
    remove.type = "button";
    remove.textContent = t("removeScreen");
    const configure = (removing) => act(async () => {
      const payload = {
        p_mosque_slug: currentMosque.slug, p_id: screen.id, p_name: name.value.trim(),
        p_mode: mode.value, p_message: message.value,
      };
      if (removing) await rpc("janaza_tv_configure", { ...payload, p_remove: true });
      else await rpc("janaza_tv_save_playlist", { ...payload, p_slides: playlist.read() });
      await loadScreens();
    });
    form.addEventListener("submit", (event) => { event.preventDefault(); configure(false); });
    remove.addEventListener("click", () => { if (!busy && confirm(t("confirmScreenRemoval"))) configure(true); });
    const actions = document.createElement("div");
    actions.className = "actions";
    actions.append(save, remove);
    form.append(lastSeen, actions);
    container.append(form);
  }
}

async function loadScreens() {
  screens = await rpc("janaza_tv_playlist_list", { p_mosque_slug: currentMosque.slug });
  if (pairingCode) pairScreenForm.elements.pairCode.value = pairingCode;
  renderScreens();
  byId("screens").hidden = false;
}

pairScreenForm.addEventListener("submit", (event) => {
  event.preventDefault();
  act(async () => {
    const result = await rpc("janaza_tv_claim", {
      p_mosque_slug: currentMosque.slug,
      p_code: pairScreenForm.elements.pairCode.value,
      p_name: pairScreenForm.elements.screenName.value,
    });
    if (result === "limited") return "limited";
    if (result !== "waiting") return "screenInvalid";
    pairingCode = undefined;
    pairScreenForm.reset();
    return "screenWaiting";
  });
});

function renderRegistrationSteps() {
  const steps = byId("registration-steps");
  steps.hidden = currentMosque?.access_status === "active";
  const active = !byId("login").hidden ? 0 : !byId("application").hidden ? 2 : 1;
  Array.from(steps.children).forEach((step, index) => {
    if (index === active) step.setAttribute("aria-current", "step");
    else step.removeAttribute("aria-current");
  });
}

function setStatus(element, key) {
  if (!element) return;
  element.dataset.status = key || "";
  if (key && ERROR_KEYS.has(key)) element.dataset.tone = "error";
  else if (key && SUCCESS_KEYS.has(key)) element.dataset.tone = "success";
  else delete element.dataset.tone;
  element.textContent = key ? (t(key) || "") : "";
}

function translate() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.title = t("title") + " — Salaty";
  languageSelect.value = language;
  for (const element of document.querySelectorAll("[data-label]")) {
    const text = t(element.dataset.label);
    if (text) element.textContent = text;
  }
  for (const element of document.querySelectorAll("[data-status]")) setStatus(element, element.dataset.status);
  updatePublicPortalLink();
}

async function request(path, payload, accessToken) {
  const headers = { "Content-Type": "application/json", apikey: config.supabasePublicKey };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  const response = await fetch(new URL(path, config.supabaseUrl), {
    method: "POST", headers, body: JSON.stringify(payload), cache: "no-store",
    signal: AbortSignal.timeout(12000),
  });
  if (response.status === 204) return null;
  const result = await response.json().catch(() => null);
  if (!response.ok) {
    throw Object.assign(new Error("Request failed"), { status: response.status, code: result?.code || result?.error_code });
  }
  return result;
}

function clearEditor() {
  currentNotice = undefined;
  creatingNotice = false;
  noticeForm.reset();
  byId("private-contact").textContent = "";
  byId("private-contact").hidden = true;
  byId("share-link-box").hidden = true;
  byId("preview").replaceChildren();
  byId("report-list").replaceChildren();
  byId("editor").hidden = true;
}

function signedOut() {
  session = undefined;
  mosques = [];
  currentMosque = undefined;
  notices = [];
  terms = undefined;
  mosqueSelect.replaceChildren();
  byId("notices").replaceChildren();
  byId("screens").hidden = true;
  byId("screen-list").replaceChildren();
  screens = [];
  pairScreenForm.reset();
  byId("terms-body").textContent = "";
  applicationForm.reset();
  clearEditor();
  passwordForm.reset();
  codeForm.reset();
  codeForm.hidden = true;
  emailForm.hidden = false;
  byId("workspace").hidden = true;
  byId("login").hidden = false;
  selectLoginTab("password");
  renderRegistrationSteps();
  updatePublicPortalLink();
}

async function rpc(name, payload, authenticated = true) {
  const path = "/rest/v1/rpc/" + name;
  try {
    return await request(path, payload, authenticated ? session?.access_token : undefined);
  } catch (error) {
    if (!authenticated || error.status !== 401) throw error;
    try {
      if (!session?.refresh_token) throw new Error("No session");
      session = await request("/auth/v1/token?grant_type=refresh_token", { refresh_token: session.refresh_token });
    } catch {
      signedOut();
      throw Object.assign(new Error("Session ended"), { code: "expired" });
    }
    return request(path, payload, session.access_token);
  }
}

function errorLabel(error) {
  if (error.code === "expired") return "expired";
  if (error.code === "40001") return "conflict";
  if (error.code === "42501" || error.status === 403) return "denied";
  if (error.status === 429) return "limited";
  if (["22023", "23502", "23514"].includes(error.code)) return "invalid";
  return "network";
}

async function act(work, failure = errorLabel) {
  if (busy) return;
  busy = true;
  const focus = document.activeElement;
  setStatus(status, "loading");
  try {
    setStatus(status, (await work()) || "");
  } catch (error) {
    setStatus(status, failure(error));
  } finally {
    busy = false;
    if (document.activeElement === document.body && focus && !focus.closest("[hidden]")) focus.focus();
  }
}

function renderMosques() {
  mosqueSelect.replaceChildren(new Option(t("choose"), ""));
  for (const mosque of mosques) {
    const loc = [mosque.city, mosque.country].filter(Boolean).join(", ");
    const label = loc ? `${mosque.name} — ${loc}` : mosque.name;
    const option = new Option(label, mosque.slug);
    option.dir = "auto";
    mosqueSelect.add(option);
  }
  mosqueSelect.value = currentMosque?.slug || "";
}

function renderNotices() {
  const container = byId("notices");
  container.replaceChildren();
  setStatus(byId("inbox-status"), notices.length ? "" : "empty");
  for (const notice of notices) {
    const article = document.createElement("article");
    article.className = "notice";
    const name = document.createElement("h3");
    name.dir = "auto";
    name.textContent = notice.deceased_name;
    const venue = document.createElement("p");
    venue.dir = "auto";
    venue.textContent = notice.prayer_place;
    const state = document.createElement("p");
    state.textContent = t(notice.status === "approved" ? "approved" : "pendingNotice");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "secondary";
    button.textContent = t("open");
    button.addEventListener("click", () => { if (!busy) openNotice(notice); });
    article.append(name, venue, state, button);
    container.append(article);
  }
}

async function showMosque() {
  clearEditor();
  applicationForm.reset();
  byId("application").hidden = true;
  byId("inbox").hidden = true;
  byId("screens").hidden = true;
  byId("screen-list").replaceChildren();
  screens = [];
  pairScreenForm.reset();
  byId("notices").replaceChildren();
  byId("terms-body").textContent = "";
  notices = [];
  terms = undefined;
  const access = currentMosque?.access_status;
  renderRegistrationSteps();
  updatePublicPortalLink();
  setStatus(byId("mosque-status"), access || "");
  if (access === "active") {
    notices = await rpc("janaza_imam_inbox", { p_mosque_slug: currentMosque.slug });
    renderNotices();
    byId("inbox").hidden = false;
    if (remoteScreensEnabled) {
      try {
        await loadScreens();
      } catch (error) {
        if (error.code === "expired") throw error;
        return "screensUnavailable";
      }
    }
  }
  if (access === "available" || access === "terms_required") {
    [terms] = await rpc("janaza_active_terms", { p_audience: "imam" }, false);
    if (!terms) return "noTerms";
    const fullName = applicationForm.elements.fullName;
    fullName.required = access === "available";
    byId("full-name-field").hidden = !fullName.required;
    byId("terms-body").textContent = terms.body;
    byId("application").hidden = false;
    renderRegistrationSteps();
  }
  return "";
}

async function loadMosques(preferredSlug) {
  mosques = await rpc("janaza_imam_mosques", {});
  currentMosque =
    mosques.find((mosque) => mosque.slug === preferredSlug) ||
    mosques.find((mosque) => mosque.access_status === "active");
  renderMosques();
  return showMosque();
}

function mosqueTimeZone() {
  return currentMosque?.timezone || "Africa/Algiers";
}

function localInputToIso(value, timeZone = mosqueTimeZone()) {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(value || "");
  if (!match) return "";
  const [, y, mo, d, h, mi] = match.map(Number);
  const utcGuess = Date.UTC(y, mo - 1, d, h, mi);
  try {
    const formatter = new Intl.DateTimeFormat("en-CA", {
      timeZone, year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    });
    const parts = Object.fromEntries(
      formatter.formatToParts(new Date(utcGuess)).map(({ type, value: part }) => [type, part]),
    );
    const tzAsUtc = Date.UTC(
      Number(parts.year), Number(parts.month) - 1, Number(parts.day),
      Number(parts.hour), Number(parts.minute),
    );
    const offsetMinutes = Math.round((tzAsUtc - utcGuess) / 60000);
    const sign = offsetMinutes >= 0 ? "+" : "-";
    const abs = Math.abs(offsetMinutes);
    const oh = String(Math.floor(abs / 60)).padStart(2, "0");
    const om = String(abs % 60).padStart(2, "0");
    return `${value}:00${sign}${oh}:${om}`;
  } catch {
    return `${value}:00+01:00`;
  }
}

function toMosqueInput(value) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return "";
  const format = new Intl.DateTimeFormat("en-CA", {
    timeZone: mosqueTimeZone(), year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  });
  const parts = Object.fromEntries(format.formatToParts(date).map(({ type, value: part }) => [type, part]));
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
}

function renderPreview() {
  const fields = noticeForm.elements;
  const iso = fields.prayer.value ? localInputToIso(fields.prayer.value) : "";
  const date = iso ? new Date(iso) : null;
  const formatted = date && Number.isFinite(date.getTime()) ?
    new Intl.DateTimeFormat(language, { timeZone: mosqueTimeZone(), dateStyle: "full", timeStyle: "short" }).format(date) : "";
  byId("preview").textContent = [fields.deceased.value, formatted, fields.venue.value, fields.cemetery.value]
    .filter(Boolean).join("\n");
}

function publicNoticeUrl(id) {
  const link = new URL("../janaza/", url);
  link.search = new URLSearchParams({ id, lang: language }).toString();
  return link.href;
}

async function copyOrShareUrl(shareUrl, statusNode) {
  if (!shareUrl) return "";
  if (navigator.share) {
    try {
      await navigator.share({ url: shareUrl });
      return "";
    } catch (error) {
      if (error.name === "AbortError") return "";
    }
  }
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(shareUrl);
    if (statusNode) setStatus(statusNode, "linkCopied");
    return "linkCopied";
  }
  return "";
}

function openPublishedModal(notice, isUpdate) {
  if (!confirmDialog || !notice) return;
  const shareUrl = publicNoticeUrl(notice.id);
  lastPublishedUrl = shareUrl;
  byId("imam-confirm-title").textContent = t(isUpdate ? "updatedModalTitle" : "publishedModalTitle");
  byId("imam-confirm-body").textContent = t("publishedModalBody");
  const date = new Date(notice.prayer_at);
  const formatted = Number.isFinite(date.getTime())
    ? new Intl.DateTimeFormat(language === "ar" ? "ar-DZ" : language, {
        timeZone: mosqueTimeZone(), dateStyle: "full", timeStyle: "short",
      }).format(date)
    : notice.prayer_at;
  byId("imam-confirm-summary").textContent = [
    notice.deceased_name,
    formatted,
    notice.prayer_place,
    notice.cemetery || "",
  ].filter(Boolean).join("\n");
  byId("imam-confirm-url").textContent = shareUrl;
  byId("imam-confirm-open").href = shareUrl;
  byId("imam-confirm-share").hidden = false;
  setStatus(byId("imam-confirm-copy-status"), "");
  if (typeof confirmDialog.showModal === "function") {
    if (!confirmDialog.open) confirmDialog.showModal();
  } else {
    confirmDialog.setAttribute("open", "");
  }
}

function closePublishedModal() {
  if (!confirmDialog) return;
  if (typeof confirmDialog.close === "function" && confirmDialog.open) confirmDialog.close();
  else confirmDialog.removeAttribute("open");
}

function renderEditorLabels() {
  if (!currentNotice && !creatingNotice) return;
  const titleNode = byId("editor-title");
  if (titleNode) titleNode.textContent = t(creatingNotice ? "newNoticeTitle" : "editor");
  const contactNode = byId("private-contact");
  const shareBox = byId("share-link-box");
  if (creatingNotice) {
    contactNode.textContent = "";
    contactNode.hidden = true;
    shareBox.hidden = true;
    byId("publish").textContent = t("publish");
    byId("remove").hidden = true;
    byId("report-list").replaceChildren();
    byId("reports").hidden = true;
    renderPreview();
    return;
  }
  contactNode.hidden = false;
  contactNode.textContent = currentNotice.contact
    ? t("private") + " · " + currentNotice.contact
    : t("imamCreated");
  const approved = currentNotice.status === "approved";
  byId("publish").textContent = t(approved ? "update" : "publish");
  byId("remove").hidden = false;
  byId("remove").textContent = t(approved ? "withdraw" : "reject");
  if (approved) {
    const shareUrl = publicNoticeUrl(currentNotice.id);
    byId("share-link-url").textContent = shareUrl;
    byId("open-share-link").href = shareUrl;
    shareBox.hidden = false;
  } else {
    shareBox.hidden = true;
  }
  const reportList = byId("report-list");
  reportList.replaceChildren();
  for (const report of currentNotice.unresolved_reports) {
    const item = document.createElement("li");
    item.textContent = t(report.reason === "privacy" ? "privacyReport" : report.reason);
    const mark = document.createElement("button");
    mark.type = "button";
    mark.className = "secondary";
    mark.textContent = t("mark");
    mark.addEventListener("click", () => act(async () => {
      await rpc("janaza_resolve_report", { p_report_id: report.id });
      currentNotice.unresolved_reports = currentNotice.unresolved_reports.filter((row) => row.id !== report.id);
      renderEditorLabels();
      return "confirmed";
    }));
    item.append(mark);
    reportList.append(item);
  }
  byId("reports").hidden = reportList.childElementCount === 0;
  renderPreview();
}

function openNotice(notice) {
  creatingNotice = false;
  currentNotice = notice;
  const fields = noticeForm.elements;
  fields.deceased.value = notice.deceased_name;
  fields.prayer.value = toMosqueInput(notice.prayer_at);
  fields.venue.value = notice.prayer_place;
  fields.cemetery.value = notice.cemetery ?? "";
  renderEditorLabels();
  byId("editor").hidden = false;
  fields.deceased.focus();
}

function openNewNotice() {
  if (!currentMosque) return;
  currentNotice = undefined;
  creatingNotice = true;
  noticeForm.reset();
  const fields = noticeForm.elements;
  fields.venue.value = currentMosque.name;
  renderEditorLabels();
  byId("editor").hidden = false;
  fields.deceased.focus();
}

function applyChange(action, details = {}) {
  if (!currentNotice) return;
  const editedId = currentNotice.id;
  return act(async () => {
    await rpc("janaza_review", {
      p_id: editedId, p_action: action, p_expected_version: currentNotice.version, ...details,
    });
    await showMosque();
    if (action === "publish" || action === "update") {
      const updated = notices.find((item) => item.id === editedId);
      if (updated) {
        openNotice(updated);
        openPublishedModal(updated, action === "update");
      }
    }
    return "confirmed";
  });
}

tabPassword.addEventListener("click", () => { if (!busy) selectLoginTab("password"); });
tabOtp.addEventListener("click", () => { if (!busy) selectLoginTab("otp"); });

passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  act(async () => {
    const loginEmail = passwordForm.elements.email.value.trim();
    const loginPassword = passwordForm.elements.password.value;
    session = await request("/auth/v1/token?grant_type=password", {
      email: loginEmail,
      password: loginPassword,
    });
    if (!session?.access_token) {
      throw Object.assign(new Error("Missing session"), { code: "invalid_credentials" });
    }
    passwordForm.reset();
    byId("login").hidden = true;
    byId("workspace").hidden = false;
    return loadMosques(url.searchParams.get("mosque"));
  }, (error) => {
    if (error.status === 429) return "limited";
    if (!session?.access_token && (error.status === 400 || error.status === 401 || error.code === "invalid_credentials")) {
      return "invalidCredentials";
    }
    return errorLabel(error);
  });
});

emailForm.addEventListener("submit", (event) => {
  event.preventDefault();
  act(async () => {
    email = emailForm.elements.email.value.trim();
    await request("/auth/v1/otp", { email, create_user: true });
    emailForm.hidden = true;
    codeForm.hidden = false;
    codeForm.elements.code.focus();
    return "codeSent";
  });
});

codeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  act(async () => {
    session = await request("/auth/v1/verify", { email, token: codeForm.elements.code.value.trim(), type: "email" });
    if (!session?.access_token) throw Object.assign(new Error("Missing session"), { code: "invalid_code" });
    codeForm.reset();
    byId("login").hidden = true;
    byId("workspace").hidden = false;
    return loadMosques(url.searchParams.get("mosque"));
  }, (error) => {
    if (error.status === 429) return "limited";
    if (!session?.access_token && (error.status === 400 || error.status === 403 || error.code === "invalid_code")) return "invalidCode";
    return errorLabel(error);
  });
});

byId("change-email").addEventListener("click", () => {
  if (busy) return;
  codeForm.reset();
  codeForm.hidden = true;
  emailForm.hidden = false;
  setStatus(status, "");
  emailForm.elements.email.focus();
});
byId("logout").addEventListener("click", () => act(async () => {
  const token = session?.access_token;
  signedOut();
  if (token) await request("/auth/v1/logout?scope=local", {}, token).catch(() => {});
}));

mosqueSelect.addEventListener("change", () => {
  if (busy) {
    mosqueSelect.value = currentMosque?.slug || "";
    return;
  }
  act(async () => {
    currentMosque = mosques.find((mosque) => mosque.slug === mosqueSelect.value);
    return showMosque();
  });
});
byId("mosque-form").addEventListener("submit", (event) => {
  event.preventDefault();
  act(() => loadMosques(currentMosque?.slug));
});

applicationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  act(async () => {
    const args = {
      p_mosque_slug: currentMosque.slug, p_version: terms.version,
      p_accepted: byId("accepted").checked,
    };
    if (currentMosque.access_status === "available") {
      await rpc("janaza_apply_imam", { ...args, p_full_name: applicationForm.elements.fullName.value.trim() });
    } else {
      await rpc("janaza_accept_imam_terms", args);
    }
    return loadMosques(currentMosque.slug);
  });
});

noticeForm.addEventListener("input", renderPreview);
byId("new-notice").addEventListener("click", () => { if (!busy) openNewNotice(); });
byId("copy-share-link").addEventListener("click", () => act(() =>
  copyOrShareUrl(byId("share-link-url").textContent, null),
));
byId("imam-confirm-copy")?.addEventListener("click", () => {
  void copyOrShareUrl(lastPublishedUrl, byId("imam-confirm-copy-status"));
});
byId("imam-confirm-close")?.addEventListener("click", closePublishedModal);

noticeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(noticeForm);
  const details = {
    p_deceased_name: fields.get("deceased").trim(),
    p_prayer_at: localInputToIso(fields.get("prayer")),
    p_prayer_place: fields.get("venue").trim(),
    p_cemetery: fields.get("cemetery").trim() || null,
    p_family_confirmed: true,
  };
  if (creatingNotice) {
    act(async () => {
      const createdId = await rpc("janaza_imam_publish", {
        p_mosque_slug: currentMosque.slug,
        ...details,
      });
      await showMosque();
      const created = notices.find((item) => item.id === createdId);
      if (created) {
        openNotice(created);
        openPublishedModal(created, false);
      }
      return "confirmed";
    });
    return;
  }
  applyChange(currentNotice?.status === "approved" ? "update" : "publish", details);
});
byId("remove").addEventListener("click", () => {
  if (busy || !currentNotice) return;
  const approved = currentNotice.status === "approved";
  if (confirm(t(approved ? "confirmWithdraw" : "confirmReject"))) applyChange(approved ? "withdraw" : "reject");
});
byId("close-editor").addEventListener("click", () => { if (!busy) clearEditor(); });

languageSelect.addEventListener("change", () => {
  language = languageSelect.value;
  url.searchParams.set("lang", language);
  history.replaceState(null, "", url);
  translate();
  renderMosques();
  renderNotices();
  if (!byId("screens").hidden) renderScreens();
  renderEditorLabels();
});

translate();
for (const [id, destination] of [["privacy", config.privacyUrl], ["deletion", config.accountDeletionUrl]]) {
  if (!destination) continue;
  const target = new URL(destination, location.href);
  if (target.protocol === "https:") {
    byId(id).href = target.href;
    byId(id).hidden = false;
  }
}
if (config.supabaseUrl && config.supabasePublicKey && !config.supabasePublicKey.startsWith("sb_secret_")) {
  signedOut();
} else {
  setStatus(status, "missingConfig");
}
