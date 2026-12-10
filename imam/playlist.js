export const playlistLabels = {
  fr: { deck: "Cartes à afficher", general: "Information générale", card: "Carte", kind: "Catégorie", title: "Titre", detail: "Texte", when: "Jour et heure", where: "Lieu", seconds: "Durée (secondes)", link: "Lien HTTPS du cours ou de l’inscription", progress: "Progression (%)", addCard: "Ajouter une carte", deleteCard: "Supprimer la carte", up: "Monter", down: "Descendre" },
  en: { deck: "Cards to display", general: "General information", card: "Card", kind: "Category", title: "Title", detail: "Text", when: "Date and time", where: "Location", seconds: "Duration (seconds)", link: "HTTPS link for the class or registration", progress: "Progress (%)", addCard: "Add card", deleteCard: "Delete card", up: "Move up", down: "Move down" },
  ar: { deck: "البطاقات المعروضة", general: "معلومات عامة", card: "بطاقة", kind: "الفئة", title: "العنوان", detail: "النص", when: "اليوم والوقت", where: "المكان", seconds: "المدة (ثانية)", link: "رابط HTTPS للدرس أو التسجيل", progress: "التقدم (%)", addCard: "إضافة بطاقة", deleteCard: "حذف البطاقة", up: "نقل لأعلى", down: "نقل لأسفل" },
};

const categories = ["general", "courses", "women", "donations", "zakat"];

export function playlistEditor(mode, slides, translate) {
  const box = document.createElement("fieldset");
  box.className = "screen-playlist";
  const legend = document.createElement("legend");
  legend.textContent = translate("deck");
  const list = document.createElement("div");
  list.className = "notices";
  const add = button("addCard", () => {
    const cards = read();
    cards.push({ kind: allowed()[0], title: "", seconds: 15 });
    render(cards);
    list.querySelector("fieldset:last-child input[name=title]")?.focus();
  });
  box.append(legend, list, add);

  function allowed() {
    if (mode.value === "janaza") return [];
    if (mode.value === "entrance") return categories;
    return [mode.value === "principal" ? "general" : mode.value];
  }

  function button(key, onClick) {
    const control = document.createElement("button");
    control.type = "button";
    control.className = "secondary";
    control.textContent = translate(key);
    control.addEventListener("click", onClick);
    return control;
  }

  function read() {
    return [...list.children].map((element) => {
      const get = (name) => element.querySelector(`[name=${name}]`).value.trim();
      const kind = get("kind");
      const card = { kind, title: get("title"), detail: get("detail"), when: get("when"), where: get("where"), seconds: Number(get("seconds")) };
      if (["courses", "women"].includes(kind) && get("link")) card.link = get("link");
      if (kind === "donations" && get("progress")) card.progress = Number(get("progress"));
      return card;
    });
  }

  function render(cards) {
    const possible = allowed();
    box.hidden = possible.length === 0;
    add.disabled = cards.length >= 8;
    list.replaceChildren();
    if (!possible.length) return;
    cards.forEach((card, index) => {
      const entry = document.createElement("fieldset");
      const heading = document.createElement("legend");
      heading.textContent = `${translate("card")} ${index + 1}`;
      const fields = document.createElement("div");
      fields.className = "fields";
      function field(key, properties, tag = "input") {
        const control = Object.assign(document.createElement(tag), { name: key, ...properties });
        const label = document.createElement("label");
        label.append(translate(key), control);
        fields.append(label);
        return { label, control };
      }
      const { control: kind } = field("kind", {}, "select");
      for (const value of possible) kind.add(new Option(translate(value), value));
      kind.value = possible.includes(card.kind) ? card.kind : possible[0];
      field("title", { value: card.title, maxLength: 90, required: true, dir: "auto" });
      field("detail", { value: card.detail || "", maxLength: 220, dir: "auto" });
      field("when", { value: card.when || "", maxLength: 80, dir: "auto" });
      field("where", { value: card.where || "", maxLength: 80, dir: "auto" });
      field("seconds", { type: "number", value: card.seconds || 15, min: 8, max: 60, required: true });
      const link = field("link", { type: "url", value: card.link || "", maxLength: 240, pattern: "https://.+" });
      const progress = field("progress", { type: "number", value: card.progress ?? "", min: 0, max: 100 });
      function syncFields() {
        link.label.hidden = link.control.disabled = !["courses", "women"].includes(kind.value);
        progress.label.hidden = progress.control.disabled = kind.value !== "donations";
      }
      kind.addEventListener("change", syncFields);
      syncFields();
      function move(delta) {
        const current = read();
        const target = index + delta;
        [current[index], current[target]] = [current[target], current[index]];
        render(current);
        list.children[target].querySelector("input[name=title]")?.focus();
      }
      const actions = document.createElement("div");
      actions.className = "actions";
      const up = button("up", () => move(-1));
      up.disabled = index === 0;
      const down = button("down", () => move(1));
      down.disabled = index === cards.length - 1;
      actions.append(up, down, button("deleteCard", () => {
        const current = read();
        current.splice(index, 1);
        render(current);
        (list.children[Math.min(index, current.length - 1)]?.querySelector("input[name=title]") || add).focus();
      }));
      entry.append(heading, fields, actions);
      list.append(entry);
    });
  }

  let retained = slides || [];
  render(retained);
  mode.addEventListener("change", () => {
    if (list.children.length) retained = read();
    render(retained);
  });
  return { box, read };
}

