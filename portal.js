import { config } from "./config.js";

const labels = {
  fr: {
    language: "Langue", title: "Avis de janaza", allNotices: "Tous les avis de la mosquée",
    submitTitle: "Proposer un avis", submitIntro: "L’imam vérifie votre demande avant toute diffusion. Vos coordonnées restent privées.",
    openForm: "Ouvrir le formulaire", deceased: "Nom du défunt", prayerDate: "Date et heure de la prière",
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
    challenge: "Effectuez la vérification anti-robot avant l’envoi.",
    challengeLoadError: "La vérification anti-robot n’a pas pu se charger. Cliquez sur « Recharger la vérification ».",
    retryChallenge: "Recharger la vérification",
    invalid: "Vérifiez les informations saisies (nom, date, lieu, contact) et réessayez.",
    submitSuccess: "Demande reçue. L’avis reste privé jusqu’à la validation de l’imam.",
    submitMultiSuccess: "Demande transmise aux mosquées sélectionnées. Elle reste privée jusqu’à la validation de chaque imam.",
    reportSuccess: "Signalement reçu. L’imam pourra le consulter.", sending: "Envoi en cours…",
    termsChanged: "Les règles ont changé. Lisez-les et confirmez à nouveau.",
    appBanner: "Consulter cet avis hors ligne et partager la carte dans l’application Salaty.",
    openApp: "Ouvrir dans Salaty", installApp: "Télécharger Salaty",
    chooseCountry: "Pays", selectCountryOption: "Sélectionnez un pays",
    chooseCity: "Ville (commune uniquement)", selectCityOption: "Sélectionnez une ville",
    chooseMosque: "Choisir votre mosquée", selectMosqueOption: "Sélectionnez une mosquée",
    imamPortal: "Espace imam (publier ou valider un avis)",
    submissionUnavailable: "Le formulaire de proposition est en cours d’activation pour ce portail.",
    selectMosquesTitle: "Choisir les mosquées destinataires (1 à 10)",
    selectAtLeastOneMosque: "Sélectionnez au moins une mosquée.",
    destinationMosque: "Destinataire(s) :",
    destinationWarning: "Vérifiez les mosquées, la ville et le pays avant d’envoyer. Chaque imam valide séparément avant toute diffusion.",
    cancelSubmission: "Erreur de mosquée ? Annuler ma demande",
    cancelling: "Annulation…",
    cancelSuccess: "Demande annulée. Vous pouvez maintenant choisir la bonne ville ou mosquée.",
    cancelFailed: "Annulation impossible (délai expiré ou demande déjà traitée par l’imam).",
    confirmModalTitle: "Demande envoyée",
    reportModalTitle: "Signalement envoyé",
    confirmClose: "OK, fermer",
    submitAnother: "Envoyer un autre avis",
  },
  ar: {
    language: "اللغة", title: "إعلانات صلاة الجنازة", allNotices: "جميع إعلانات المسجد",
    submitTitle: "اقتراح إعلان", submitIntro: "يتحقق الإمام من طلبك قبل نشره. تبقى بيانات التواصل خاصة.",
    openForm: "فتح الاستمارة", deceased: "اسم المتوفى", prayerDate: "تاريخ الصلاة ووقتها",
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
    challenge: "أكمل التحقق قبل الإرسال.",
    challengeLoadError: "تعذّر تحميل أداة التحقق. اضغط على « إعادة تحميل التحقق ».",
    retryChallenge: "إعادة تحميل التحقق",
    invalid: "راجع المعلومات المدخلة وحاول مرة أخرى.",
    submitSuccess: "تم استلام الطلب. يبقى الإعلان خاصًا إلى أن يوافق عليه الإمام.",
    submitMultiSuccess: "تم إرسال الطلب إلى المساجد المختارة. يبقى الإعلان خاصًا حتى يوافق عليه كل إمام.",
    reportSuccess: "تم استلام البلاغ وسيتمكن الإمام من الاطلاع عليه.", sending: "جارٍ الإرسال…",
    termsChanged: "تغيرت القواعد. اقرأها وأعد الموافقة.",
    appBanner: "اعرض هذا الإعلان دون اتصال وشارك البطاقة عبر تطبيق صلاتي.",
    openApp: "فتح في تطبيق صلاتي", installApp: "تحميل صلاتي",
    chooseCountry: "البلد", selectCountryOption: "اختر بلدًا",
    chooseCity: "المدينة (البلدية فقط)", selectCityOption: "اختر مدينة",
    chooseMosque: "اختر مسجدك", selectMosqueOption: "اختر مسجدًا",
    imamPortal: "فضاء الإمام (نشر أو مراجعة إعلان)",
    submissionUnavailable: "استمارة اقتراح الإعلانات قيد التفعيل على هذه البوابة.",
    selectMosquesTitle: "اختر المساجد المستلمة (من 1 إلى 10)",
    selectAtLeastOneMosque: "اختر مسجدًا واحدًا على الأقل.",
    destinationMosque: "المساجد المستلمة:",
    destinationWarning: "تحقّق من المساجد والمدينة والبلد قبل الإرسال. يراجع كل إمام الطلب بشكل مستقل قبل النشر.",
    cancelSubmission: "أخطأت في المسجد؟ إلغاء طلبي",
    cancelling: "جارٍ الإلغاء…",
    cancelSuccess: "تم إلغاء الطلب. يمكنك الآن اختيار المدينة أو المسجد الصحيح.",
    cancelFailed: "تعذر الإلغاء (انتهت المهلة أو تمّت معالجة الطلب من طرف الإمام).",
    confirmModalTitle: "تم إرسال الطلب",
    reportModalTitle: "تم إرسال البلاغ",
    confirmClose: "حسناً، إغلاق",
    submitAnother: "إرسال إعلان آخر",
  },
  en: {
    language: "Language", title: "Janaza notices", allNotices: "All notices from this mosque",
    submitTitle: "Submit a notice", submitIntro: "The imam checks your request before publication. Your contact details remain private.",
    openForm: "Open the form", deceased: "Name of the deceased", prayerDate: "Prayer date and time",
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
    challenge: "Complete the verification before sending.",
    challengeLoadError: "Verification widget could not load. Click “Reload verification”.",
    retryChallenge: "Reload verification",
    invalid: "Check your details and try again.",
    submitSuccess: "Request received. The notice remains private until the imam approves it.",
    submitMultiSuccess: "Request sent to the selected mosques. It stays private until each imam approves it.",
    reportSuccess: "Report received. The imam will be able to review it.", sending: "Sending…",
    termsChanged: "The submission rules changed. Read and accept them again.",
    appBanner: "View this notice offline and share the card in the Salaty app.",
    openApp: "Open in Salaty", installApp: "Download Salaty",
    chooseCountry: "Country", selectCountryOption: "Select a country",
    chooseCity: "City (single city only)", selectCityOption: "Select a city",
    chooseMosque: "Choose your mosque", selectMosqueOption: "Select a mosque",
    imamPortal: "Imam portal (publish or review a notice)",
    submissionUnavailable: "The notice submission form is being activated on this portal.",
    selectMosquesTitle: "Choose recipient mosques (1 to 10)",
    selectAtLeastOneMosque: "Select at least one mosque.",
    destinationMosque: "Recipient(s):",
    destinationWarning: "Verify the mosques, city, and country before sending. Each imam reviews independently before publication.",
    cancelSubmission: "Wrong mosque? Cancel my request",
    cancelling: "Cancelling…",
    cancelSuccess: "Request cancelled. You can now select the right city or mosque.",
    cancelFailed: "Unable to cancel (time window expired or already reviewed by the imam).",
    confirmModalTitle: "Request sent",
    reportModalTitle: "Report sent",
    confirmClose: "OK, close",
    submitAnother: "Send another notice",
  },
};

const byId = (id) => document.getElementById(id);
const url = new URL(window.location.href);
const noticeId = url.searchParams.get("id");
let mosqueSlug = url.searchParams.get("mosque");
const languageSelect = byId("language");
const mosquePicker = byId("mosque-picker");
const countryField = byId("country-field");
const countrySelect = byId("country-select");
const cityField = byId("city-field");
const citySelect = byId("city-select");
const mosqueSelect = byId("mosque-select");
const submitMosquesBox = byId("submit-mosques-box");
const submitMosquesList = byId("submit-mosques-list");
const submitMosquesCount = byId("submit-mosques-count");
const confirmDialog = byId("confirm-dialog");
let language = Object.hasOwn(labels, url.searchParams.get("lang")) ? url.searchParams.get("lang") : "fr";
const pageStatus = byId("page-status");
const notices = byId("notices");
const submitForm = byId("submit-form");
const reportForm = byId("report-form");
let termsVersion;
let feed;
let availableMosques = [];
let selectedCountry = "";
let selectedCity = "";
let selectedTargetSlugs = new Set();
let lastCancelToken = null;
let refreshSequence = 0;
let widgetScript;
let submitWidget;
let reportWidget;
let autoOpenedSubmission = false;

function formatLocation(mosque) {
  return [mosque?.city, mosque?.country].filter(Boolean).join(", ");
}

function activeMosqueMeta() {
  const fromDirectory = availableMosques.find((m) => m.slug === (feed?.mosque.slug || mosqueSlug));
  return fromDirectory || feed?.mosque || null;
}

function mosquesInSameCity(meta) {
  if (!meta?.country || !meta?.city) return [];
  const c = meta.country.trim().toLowerCase();
  const city = meta.city.trim().toLowerCase();
  return availableMosques.filter(
    (m) => (m.country || "").trim().toLowerCase() === c && (m.city || "").trim().toLowerCase() === city,
  );
}

function localInputToIso(value, timeZone = "Africa/Algiers") {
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

function setStatus(node, key, tone = "") {
  if (!node) return;
  node.dataset.status = key || "";
  if (key && tone) node.dataset.tone = tone;
  else delete node.dataset.tone;
  node.textContent = key ? (labels[language][key] || "") : "";
}

function refreshLabels() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.title = labels[language].title + " – Salaty";
  languageSelect.value = language;
  for (const node of document.querySelectorAll("[data-label]")) {
    const key = node.dataset.label;
    if (key in labels[language]) node.textContent = labels[language][key];
  }
  for (const node of document.querySelectorAll("[data-status]")) {
    setStatus(node, node.dataset.status, node.dataset.tone || "");
  }
  updateImamPortalLink();
  if (availableMosques.length) renderMosquePicker();
  if (!submitForm.hidden) renderSubmitDestination();
}

function updateImamPortalLink() {
  const link = byId("imam-portal-link");
  if (!link) return;
  const target = new URL("../imam/", url);
  const params = new URLSearchParams({ lang: language });
  const activeSlug = feed?.mosque.slug || mosqueSlug;
  if (activeSlug) params.set("mosque", activeSlug);
  target.search = params.toString();
  link.href = target.href;
}

function renderMosquePicker() {
  if (!mosquePicker || !mosqueSelect || !countrySelect || !citySelect) return;
  if (noticeId || availableMosques.length === 0) {
    mosquePicker.hidden = true;
    return;
  }
  const active = activeMosqueMeta();
  if (active?.country && !selectedCountry) selectedCountry = active.country;
  if (active?.city && !selectedCity) selectedCity = active.city;

  const countries = [...new Set(availableMosques.map((m) => m.country).filter(Boolean))].sort();
  if (countries.length === 1 && !selectedCountry) selectedCountry = countries[0];
  countryField.hidden = countries.length <= 1;
  countrySelect.replaceChildren(new Option(labels[language].selectCountryOption, ""));
  for (const country of countries) countrySelect.add(new Option(country, country));
  countrySelect.value = selectedCountry;

  const byCountry = selectedCountry
    ? availableMosques.filter((m) => m.country === selectedCountry)
    : availableMosques;
  const cities = [...new Set(byCountry.map((m) => m.city).filter(Boolean))].sort();
  cityField.hidden = cities.length === 0;
  citySelect.replaceChildren(new Option(labels[language].selectCityOption, ""));
  for (const city of cities) citySelect.add(new Option(city, city));
  if (selectedCity && !cities.includes(selectedCity)) selectedCity = "";
  citySelect.value = selectedCity;

  const filtered = selectedCity
    ? byCountry.filter((m) => m.city === selectedCity)
    : byCountry;
  mosqueSelect.replaceChildren(new Option(labels[language].selectMosqueOption, ""));
  for (const mosque of filtered) {
    const loc = formatLocation(mosque);
    const label = loc && !selectedCity ? `${mosque.name} — ${loc}` : mosque.name;
    const option = new Option(label, mosque.slug);
    option.dir = "auto";
    mosqueSelect.add(option);
  }
  mosqueSelect.value = mosqueSlug || "";
  mosquePicker.hidden = false;
}

function candidateMosquesForMultiSelect(meta) {
  if (!meta) return [];
  const sameCity = mosquesInSameCity(meta);
  if (sameCity.length >= 2) return sameCity;
  if (meta.country) {
    const c = meta.country.trim().toLowerCase();
    const sameCountry = availableMosques.filter((m) => (m.country || "").trim().toLowerCase() === c);
    if (sameCountry.length >= 2) return sameCountry;
  }
  return availableMosques.length >= 2 ? availableMosques : [];
}

function selectedMosqueObjects() {
  const meta = activeMosqueMeta();
  const candidates = candidateMosquesForMultiSelect(meta);
  if (candidates.length >= 2 && submitMosquesBox && !submitMosquesBox.hidden) {
    return candidates.filter((m) => selectedTargetSlugs.has(m.slug));
  }
  return meta ? [meta] : [];
}

function renderSubmitDestination() {
  const meta = activeMosqueMeta();
  const destNode = byId("submit-destination");
  if (!meta || !destNode) return;
  const candidates = candidateMosquesForMultiSelect(meta);
  const currentSlug = meta.slug || mosqueSlug;
  if (selectedTargetSlugs.size === 0 && currentSlug) selectedTargetSlugs = new Set([currentSlug]);
  if (candidates.length >= 2 && submitMosquesBox && submitMosquesList && submitMosquesCount) {
    const validSlugs = new Set(candidates.map((m) => m.slug));
    selectedTargetSlugs = new Set([...selectedTargetSlugs].filter((slug) => validSlugs.has(slug)));
    if (selectedTargetSlugs.size === 0 && currentSlug && validSlugs.has(currentSlug)) {
      selectedTargetSlugs.add(currentSlug);
    }
    submitMosquesBox.hidden = false;
    submitMosquesCount.textContent = `${selectedTargetSlugs.size} / 10`;
    submitMosquesList.replaceChildren();
    for (const candidate of candidates) {
      const row = document.createElement("label");
      row.className = "mosque-check";
      const box = document.createElement("input");
      box.type = "checkbox";
      box.value = candidate.slug;
      box.checked = selectedTargetSlugs.has(candidate.slug);
      box.disabled = !box.checked && selectedTargetSlugs.size >= 10;
      box.addEventListener("change", () => {
        if (box.checked) {
          if (selectedTargetSlugs.size < 10) selectedTargetSlugs.add(candidate.slug);
          else box.checked = false;
        } else {
          selectedTargetSlugs.delete(candidate.slug);
        }
        renderSubmitDestination();
      });
      const text = document.createElement("span");
      text.dir = "auto";
      const loc = formatLocation(candidate);
      text.textContent = loc ? `${candidate.name} — ${loc}` : candidate.name;
      row.append(box, text);
      submitMosquesList.append(row);
    }
    const chosen = candidates.filter((m) => selectedTargetSlugs.has(m.slug));
    if (chosen.length === 0) {
      destNode.textContent = labels[language].selectAtLeastOneMosque;
    } else {
      const names = chosen.map((m) => {
        const loc = formatLocation(m);
        return loc ? `${m.name} (${loc})` : m.name;
      }).join(" · ");
      destNode.textContent = `${labels[language].destinationMosque} ${names}. ${labels[language].destinationWarning}`;
    }
  } else {
    if (submitMosquesBox) submitMosquesBox.hidden = true;
    const loc = formatLocation(meta);
    const target = loc ? `${meta.name} — ${loc}` : meta.name;
    destNode.textContent = `${labels[language].destinationMosque} ${target}. ${labels[language].destinationWarning}`;
  }
  destNode.hidden = false;
}

async function loadMosqueDirectory() {
  if (!config.functionsUrl || noticeId) return;
  try {
    const { mosques } = await api("public-janaza", { mosques: "1" });
    if (Array.isArray(mosques) && mosques.length) {
      availableMosques = mosques;
      renderMosquePicker();
      if (submitForm.hidden || submitMosquesList.childElementCount === 0) renderSubmitDestination();
      if (!mosqueSlug) setStatus(pageStatus, "chooseMosque");
      return;
    }
  } catch {
    // Fall back to the static hint when the directory endpoint is unavailable.
  }
  if (!mosqueSlug) setStatus(pageStatus, "invalidLink");
}

function noticeLink(params) {
  const next = new URL(url);
  next.search = new URLSearchParams({ ...params, lang: language });
  return next.href;
}

function renderFeed() {
  const mosque = byId("mosque-name");
  const allNotices = byId("all-notices");
  const meta = activeMosqueMeta();
  const loc = formatLocation(meta);
  mosque.textContent = feed ? (loc ? `${feed.mosque.name} — ${loc}` : feed.mosque.name) : "";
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

  const canSubmit = Boolean(feed && !noticeId && config.privacyUrl && config.turnstileSiteKey);
  const submissionRequested = window.location.hash === "#submission";
  if (submitForm.hidden) {
    byId("submission").hidden = !canSubmit && !(feed && !noticeId && submissionRequested);
    byId("open-submission").hidden = !canSubmit;
    if (feed && !noticeId && !canSubmit && submissionRequested) {
      setStatus(byId("submission-status"), "submissionUnavailable", "error");
    }
    if (canSubmit && submissionRequested && !autoOpenedSubmission) {
      autoOpenedSubmission = true;
      byId("submission").scrollIntoView?.({ behavior: "smooth" });
      void openSubmission();
    }
    renderSubmitDestination();
  } else {
    byId("submission").hidden = false;
    byId("open-submission").hidden = true;
  }

  if (reportForm.hidden) {
    byId("reporting").hidden = !feed || !noticeId || !config.turnstileSiteKey;
  }
  updateImamPortalLink();

  notices.replaceChildren();
  if (!feed) return;

  const tz = meta?.timezone || "Africa/Algiers";
  const formatter = new Intl.DateTimeFormat(language === "ar" ? "ar-DZ" : language, {
    dateStyle: "full", timeStyle: "short", timeZone: tz,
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
  if (notices.childElementCount === 0 && noticeId && reportForm.hidden) {
    byId("reporting").hidden = true;
  }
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
  const result = await response.json().catch(() => ({}));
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
    const permanentError = error.message === "notice_unavailable" || error.message === "mosque_unavailable";
    if (!feed || permanentError) {
      feed = undefined;
      renderFeed();
      const errors = { notice_unavailable: "noticeUnavailable", mosque_unavailable: "mosqueUnavailable", invalid_input: "invalidLink" };
      setStatus(pageStatus, errors[error.message] ?? "network", "error");
    }
  }
}

function clearChallenge(container, widgetId) {
  if (widgetId !== undefined && window.turnstile) {
    try {
      window.turnstile.remove(widgetId);
    } catch {
      // Widget already removed or detached.
    }
  }
  if (container) container.replaceChildren();
}

function loadWidget() {
  if (window.turnstile && typeof window.turnstile.render === "function") {
    return Promise.resolve();
  }
  if (!widgetScript) {
    widgetScript = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      function fail() {
        clearTimeout(timer);
        script.remove();
        widgetScript = undefined;
        reject(new Error("challenge_load_failed"));
      }
      const timer = setTimeout(fail, 15000);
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

async function mountChallenge(container, action, previousId) {
  clearChallenge(container, previousId);
  await loadWidget();
  return window.turnstile.render(container, {
    sitekey: config.turnstileSiteKey,
    action,
    theme: "light",
    language,
    "error-callback": () => {
      if (action === "janaza_submit") {
        const retryBox = byId("challenge-retry-box");
        if (retryBox) retryBox.hidden = false;
        setStatus(byId("submit-status"), "challengeLoadError", "error");
      }
    },
  });
}

async function refreshTerms() {
  const { terms } = await api("public-janaza", { terms: "submitter" });
  if (termsVersion !== terms.version) byId("accepted").checked = false;
  termsVersion = terms.version;
  byId("terms-body").textContent = terms.body;
}

async function loadSubmitChallenge() {
  const retryBox = byId("challenge-retry-box");
  if (retryBox) retryBox.hidden = true;
  try {
    submitWidget = await mountChallenge(byId("submit-challenge"), "janaza_submit", submitWidget);
    if (byId("submit-status").dataset.status === "challengeLoadError") {
      setStatus(byId("submit-status"), "");
    }
  } catch {
    submitWidget = undefined;
    if (retryBox) retryBox.hidden = false;
    setStatus(byId("submit-status"), "challengeLoadError", "error");
  }
}

async function openSubmission() {
  const button = byId("open-submission");
  button.disabled = true;
  byId("privacy-link").href = config.privacyUrl;
  submitForm.hidden = false;
  button.hidden = true;
  setStatus(byId("submission-status"), "");
  setStatus(byId("submit-status"), "loading");
  if (byId("cancel-box")) byId("cancel-box").hidden = true;
  renderSubmitDestination();
  try {
    await refreshTerms();
    setStatus(byId("submit-status"), "");
  } catch {
    setStatus(byId("submit-status"), "network", "error");
  }
  await loadSubmitChallenge();
  button.disabled = false;
  submitForm.elements.name?.focus();
}

async function openReport() {
  const button = byId("open-report");
  button.disabled = true;
  reportForm.hidden = false;
  button.hidden = true;
  setStatus(byId("reporting-status"), "");
  setStatus(byId("report-status"), "loading");
  try {
    reportWidget = await mountChallenge(byId("report-challenge"), "janaza_report", reportWidget);
    setStatus(byId("report-status"), "");
    byId("reason").focus();
  } catch {
    reportWidget = undefined;
    setStatus(byId("report-status"), "challengeLoadError", "error");
  } finally {
    button.disabled = false;
  }
}

function openConfirmDialog({ titleKey, bodyKey, summary, showCancel, showAnother }) {
  if (!confirmDialog) return;
  byId("confirm-title").textContent = labels[language][titleKey] || "";
  byId("confirm-body").textContent = labels[language][bodyKey] || "";
  const summaryNode = byId("confirm-summary");
  summaryNode.textContent = summary || "";
  summaryNode.hidden = !summary;
  setStatus(byId("confirm-cancel-status"), "");
  byId("confirm-cancel").hidden = !showCancel;
  byId("confirm-another").hidden = !showAnother;
  if (typeof confirmDialog.showModal === "function") {
    if (!confirmDialog.open) confirmDialog.showModal();
  } else {
    confirmDialog.setAttribute("open", "");
  }
}

function closeConfirmDialog() {
  if (!confirmDialog) return;
  if (typeof confirmDialog.close === "function" && confirmDialog.open) confirmDialog.close();
  else confirmDialog.removeAttribute("open");
}

function buildSubmissionSummary(values) {
  const meta = activeMosqueMeta();
  const tz = meta?.timezone || "Africa/Algiers";
  const iso = localInputToIso(values.get("prayer"), tz);
  const date = iso ? new Date(iso) : null;
  const formatted = date && Number.isFinite(date.getTime())
    ? new Intl.DateTimeFormat(language === "ar" ? "ar-DZ" : language, {
        dateStyle: "full", timeStyle: "short", timeZone: tz,
      }).format(date)
    : values.get("prayer");
  const mosquesList = selectedMosqueObjects()
    .map((m) => {
      const loc = formatLocation(m);
      return loc ? `${m.name} (${loc})` : m.name;
    })
    .join(" · ");
  return [
    `${labels[language].deceased} : ${values.get("name")}`,
    `${labels[language].prayerDate} : ${formatted}`,
    `${labels[language].prayerPlace} : ${values.get("place")}`,
    values.get("cemetery")?.trim() ? `${labels[language].cemetery} : ${values.get("cemetery").trim()}` : "",
    mosquesList ? `${labels[language].destinationMosque} ${mosquesList}` : "",
  ].filter(Boolean).join("\n");
}

async function cancelLastSubmission(statusNode, triggerButton) {
  if (!lastCancelToken) return;
  if (triggerButton) triggerButton.disabled = true;
  setStatus(statusNode, "cancelling");
  try {
    await api("cancel-janaza", undefined, { cancel_token: lastCancelToken });
    lastCancelToken = null;
    if (byId("cancel-box")) byId("cancel-box").hidden = true;
    if (byId("confirm-cancel")) byId("confirm-cancel").hidden = true;
    setStatus(byId("submission-status"), "cancelSuccess", "success");
    setStatus(byId("confirm-cancel-status"), "cancelSuccess", "success");
  } catch {
    setStatus(statusNode, "cancelFailed", "error");
  } finally {
    if (triggerButton) triggerButton.disabled = false;
  }
}

function bindWrite(form, status, sectionStatus, action, payload, widget, success) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (form === submitForm) {
      if (submitMosquesBox && !submitMosquesBox.hidden && selectedTargetSlugs.size === 0) {
        setStatus(status, "selectAtLeastOneMosque", "error");
        return;
      }
      if (!termsVersion) {
        try {
          await refreshTerms();
        } catch {
          setStatus(status, "network", "error");
          return;
        }
      }
    }
    const widgetId = widget();
    const challenge = widgetId !== undefined && window.turnstile?.getResponse(widgetId);
    if (!challenge) {
      setStatus(status, "challenge", "error");
      return;
    }
    const values = new FormData(form);
    const summary = form === submitForm ? buildSubmissionSummary(values) : "";
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    setStatus(status, "sending");
    try {
      const response = await api(action, undefined, { ...payload(values), challenge_token: challenge });
      form.reset();
      form.hidden = true;
      setStatus(status, "");
      if (form === submitForm) {
        clearChallenge(byId("submit-challenge"), submitWidget);
        submitWidget = undefined;
        byId("open-submission").hidden = false;
        const isMulti = response?.count > 1;
        const msgKey = isMulti ? "submitMultiSuccess" : success;
        setStatus(sectionStatus, msgKey, "success");
        lastCancelToken = typeof response?.cancel_token === "string" ? response.cancel_token : null;
        if (byId("cancel-box")) byId("cancel-box").hidden = !lastCancelToken;
        openConfirmDialog({
          titleKey: "confirmModalTitle",
          bodyKey: msgKey,
          summary,
          showCancel: Boolean(lastCancelToken),
          showAnother: true,
        });
      } else {
        clearChallenge(byId("report-challenge"), reportWidget);
        reportWidget = undefined;
        byId("open-report").hidden = false;
        setStatus(sectionStatus, success, "success");
        openConfirmDialog({
          titleKey: "reportModalTitle",
          bodyKey: success,
          summary: "",
          showCancel: false,
          showAnother: false,
        });
      }
    } catch (error) {
      let message = error.message === "challenge_failed" ? "challenge" :
        error.message === "invalid_input" ? "invalid" : "network";
      if (error.message === "invalid_input" && form === submitForm) {
        const oldVersion = termsVersion;
        await refreshTerms().catch(() => {});
        if (oldVersion !== termsVersion) message = "termsChanged";
      }
      setStatus(status, message, "error");
      if (widgetId !== undefined) window.turnstile?.reset(widgetId);
    } finally {
      button.disabled = false;
    }
  });
}

bindWrite(submitForm, byId("submit-status"), byId("submission-status"), "submit-janaza", (form) => {
  const meta = activeMosqueMeta();
  const tz = meta?.timezone || "Africa/Algiers";
  const slugs = submitMosquesBox && !submitMosquesBox.hidden
    ? [...selectedTargetSlugs]
    : [mosqueSlug];
  return {
    ...(slugs.length > 1 ? { mosque_slugs: slugs } : { mosque_slug: slugs[0] }),
    deceased_name: String(form.get("name") || "").trim(),
    prayer_at: localInputToIso(form.get("prayer"), tz),
    prayer_place: String(form.get("place") || "").trim(),
    cemetery: String(form.get("cemetery") || "").trim() || null,
    contact: String(form.get("contact") || "").trim(),
    terms_version: termsVersion,
    accepted: form.has("accepted"),
  };
}, () => submitWidget, "submitSuccess");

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
byId("retry-challenge")?.addEventListener("click", loadSubmitChallenge);
byId("cancel-submission")?.addEventListener("click", () => {
  cancelLastSubmission(byId("submission-status"), byId("cancel-submission"));
});
byId("confirm-close")?.addEventListener("click", closeConfirmDialog);
byId("confirm-cancel")?.addEventListener("click", () => {
  cancelLastSubmission(byId("confirm-cancel-status"), byId("confirm-cancel"));
});
byId("confirm-another")?.addEventListener("click", () => {
  closeConfirmDialog();
  void openSubmission();
});

function selectMosqueSlug(nextSlug) {
  mosqueSlug = nextSlug || null;
  selectedTargetSlugs = mosqueSlug ? new Set([mosqueSlug]) : new Set();
  const next = new URL(url);
  if (mosqueSlug) next.searchParams.set("mosque", mosqueSlug);
  else next.searchParams.delete("mosque");
  next.searchParams.set("lang", language);
  history.replaceState(null, "", next);
  feed = undefined;
  lastCancelToken = null;
  if (byId("cancel-box")) byId("cancel-box").hidden = true;
  clearChallenge(byId("submit-challenge"), submitWidget);
  submitWidget = undefined;
  submitForm.reset();
  submitForm.hidden = true;
  autoOpenedSubmission = false;
  setStatus(byId("submit-status"), "");
  setStatus(byId("submission-status"), "");
  renderFeed();
  if (mosqueSlug) {
    setStatus(pageStatus, "loading");
    refreshFeed();
  } else {
    setStatus(pageStatus, availableMosques.length ? "chooseMosque" : "invalidLink");
  }
}

countrySelect?.addEventListener("change", () => {
  selectedCountry = countrySelect.value;
  selectedCity = "";
  renderMosquePicker();
  selectMosqueSlug(null);
});
citySelect?.addEventListener("change", () => {
  selectedCity = citySelect.value;
  renderMosquePicker();
  selectMosqueSlug(null);
});
mosqueSelect?.addEventListener("change", () => {
  selectMosqueSlug(mosqueSelect.value);
});

refreshLabels();
if (!config.functionsUrl) {
  setStatus(pageStatus, "missingConfig", "error");
} else {
  if (!noticeId && !mosqueSlug) {
    setStatus(pageStatus, "loading");
    loadMosqueDirectory();
  } else {
    setStatus(pageStatus, "loading");
    if (!noticeId) loadMosqueDirectory();
    refreshFeed();
  }
  window.setInterval(refreshFeed, 60_000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refreshFeed();
  });
}
