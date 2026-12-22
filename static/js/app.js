// Kontorfreund – kleine Helfer ohne Framework und ohne Inline-Skripte (CSP).
"use strict";

const ansage = (text) => {
  const region = document.querySelector("[data-announce]");
  if (region) region.textContent = text;
};

// ---------- Hell / Dunkel ----------

const themeKnopf = document.querySelector("[data-theme-toggle]");
if (themeKnopf) {
  const root = document.documentElement;
  const istDunkel = () =>
    root.dataset.theme === "dark" ||
    (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
  themeKnopf.setAttribute("aria-pressed", String(istDunkel()));
  themeKnopf.addEventListener("click", () => {
    const neu = istDunkel() ? "light" : "dark";
    root.dataset.theme = neu;
    try {
      localStorage.setItem("kf-theme", neu);
    } catch {
      // Wahl gilt dann nur für diese Seite.
    }
    themeKnopf.setAttribute("aria-pressed", String(neu === "dark"));
  });
}

// ---------- Navigation auf schmalen Bildschirmen ----------

const navKnopf = document.querySelector("[data-nav-toggle]");
const seitenleiste = document.getElementById("navigation");
if (navKnopf && seitenleiste) {
  const setzen = (offen) => {
    seitenleiste.classList.toggle("is-open", offen);
    navKnopf.setAttribute("aria-expanded", String(offen));
  };
  navKnopf.addEventListener("click", (e) => {
    e.stopPropagation();
    const offen = !seitenleiste.classList.contains("is-open");
    setzen(offen);
    if (offen) seitenleiste.querySelector("a").focus();
  });
  document.addEventListener("click", (e) => {
    if (seitenleiste.classList.contains("is-open") && !seitenleiste.contains(e.target)) setzen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && seitenleiste.classList.contains("is-open")) {
      setzen(false);
      navKnopf.focus();
    }
  });
}

// ---------- Suche (Strg+K) ----------

const palette = document.getElementById("suche");
if (palette) {
  const eingabe = palette.querySelector("[data-palette-input]");
  const treffer = [...palette.querySelectorAll("[data-palette-item]")];
  const leer = palette.querySelector("[data-palette-empty]");
  let aktiv = -1;

  const normal = (text) =>
    text.toLocaleLowerCase("de").normalize("NFD").replace(/\p{Diacritic}/gu, "");
  const sichtbare = () => treffer.filter((li) => !li.hidden);

  const markieren = (index) => {
    const liste = sichtbare();
    treffer.forEach((li) => li.setAttribute("aria-selected", "false"));
    aktiv = liste.length ? (index + liste.length) % liste.length : -1;
    if (aktiv >= 0) {
      liste[aktiv].setAttribute("aria-selected", "true");
      liste[aktiv].scrollIntoView({ block: "nearest" });
      eingabe.setAttribute("aria-activedescendant", liste[aktiv].id);
    } else {
      eingabe.removeAttribute("aria-activedescendant");
    }
  };

  // Steht immer zuletzt: führt mit dem Suchbegriff in die Adressliste, die alle Adressen
  // durchsucht, auch die über die ersten 500 hinaus.
  const alle = palette.querySelector("[data-palette-alle]");

  const filtern = () => {
    const begriff = eingabe.value.trim();
    const suche = normal(begriff);
    treffer.forEach((li) => {
      if (li === alle) return;
      li.hidden = suche !== "" && !normal(li.textContent).includes(suche);
    });
    if (alle) {
      alle.hidden = begriff === "";
      alle.querySelector("a").href = `${alle.dataset.paletteAlle}?q=${encodeURIComponent(begriff)}`;
      alle.querySelector("[data-palette-begriff]").textContent = begriff ? `„${begriff}“` : "";
    }
    leer.hidden = sichtbare().some((li) => li !== alle);
    markieren(0);
  };

  const oeffnen = () => {
    if (palette.open) return;
    palette.showModal();
    eingabe.value = "";
    filtern();
    eingabe.focus();
  };

  document.querySelectorAll("[data-open-search]").forEach((knopf) => knopf.addEventListener("click", oeffnen));
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      oeffnen();
    }
  });
  eingabe.addEventListener("input", filtern);
  eingabe.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      markieren(aktiv + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      markieren(aktiv - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const ziel = sichtbare()[aktiv];
      if (ziel) ziel.querySelector("a").click();
    }
  });
  // Klick auf den abgedunkelten Hintergrund schließt die Suche.
  palette.addEventListener("click", (e) => {
    if (e.target === palette) palette.close();
  });
}

// ---------- Zeilen aufklappen, Wiedervorlagen erledigen ----------

document.addEventListener("click", (e) => {
  const aufklappen = e.target.closest("[data-expand]");
  if (aufklappen) {
    const details = document.getElementById(aufklappen.getAttribute("aria-controls"));
    const offen = aufklappen.getAttribute("aria-expanded") === "true";
    aufklappen.setAttribute("aria-expanded", String(!offen));
    details.hidden = offen;
    aufklappen.closest("tr").classList.toggle("is-open", !offen);
    return;
  }

  const erledigen = e.target.closest("[data-done]");
  if (erledigen) {
    const zeile = erledigen.closest("[data-task]");
    const erledigt = !zeile.classList.contains("is-done");
    zeile.classList.toggle("is-done", erledigt);
    ansage(erledigt ? "Wiedervorlage erledigt. Mit „Rückgängig“ nehmen Sie das zurück." : "Wiedervorlage wieder offen.");
  }
});

// ---------- Auswahlfelder, die ihr Formular sofort absenden ----------

document.querySelectorAll("[data-auto-submit]").forEach((feld) => {
  feld.addEventListener("change", () => feld.form.requestSubmit());
});

// ---------- Aufklappmenüs: Klick daneben oder Esc schließt ----------

document.querySelectorAll("details[data-menue]").forEach((menue) => {
  document.addEventListener("click", (e) => {
    if (!menue.contains(e.target)) menue.open = false;
  });
  menue.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menue.open) {
      e.preventDefault();
      menue.open = false;
      menue.querySelector("summary").focus();
    }
  });
});

// ---------- Dateien hineinziehen (Spezifikation K-3) ----------

const ablagen = document.querySelectorAll("[data-ablage]");
ablagen.forEach((zone) => {
  const feld = zone.querySelector("input[type=file]");
  zone.addEventListener("dragover", (e) => {
    if (!e.dataTransfer.types.includes("Files")) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
    zone.classList.add("is-ziel");
  });
  zone.addEventListener("dragleave", (e) => {
    if (!zone.contains(e.relatedTarget)) zone.classList.remove("is-ziel");
  });
  zone.addEventListener("drop", (e) => {
    zone.classList.remove("is-ziel");
    if (!e.dataTransfer.files.length) return;
    e.preventDefault();
    feld.files = e.dataTransfer.files;
    const anzahl = feld.files.length === 1 ? "1 Datei" : `${feld.files.length} Dateien`;
    if (zone.hasAttribute("data-sofort")) {
      ansage(`${anzahl} werden hochgeladen.`);
      feld.form.requestSubmit();
    } else {
      ansage(`${anzahl} ausgewählt.`);
    }
  });
});
// Daneben fallen gelassen, würde der Browser die Datei öffnen und die Seite verlassen.
if (ablagen.length) {
  for (const art of ["dragover", "drop"]) {
    window.addEventListener(art, (e) => {
      if (e.target.closest?.("[data-ablage]")) return;
      e.preventDefault();
      if (art === "dragover") e.dataTransfer.dropEffect = "none";
    });
  }
}

// ---------- Briefkopf: Abschnitte für Logo oder Kopfbild ----------

const briefkopfForm = document.querySelector("[data-briefkopf]");
if (briefkopfForm) {
  const umschalten = () => {
    const art = briefkopfForm.querySelector("[name=kopf_art]:checked")?.value ?? "logo";
    briefkopfForm.querySelectorAll("[data-nur-kopfart]").forEach((el) => {
      // Ein Abschnitt mit Fehlermeldung bleibt sichtbar, sonst fände man den Fehler nicht.
      el.hidden = el.dataset.nurKopfart !== art && !el.querySelector(".has-error");
    });
  };
  briefkopfForm.addEventListener("change", (e) => {
    if (e.target.name === "kopf_art") umschalten();
  });
  umschalten();
}

// ---------- Adressformular: Firmenfeld nur bei Firmen, „Ansprechpartner bei“ nur bei Personen ----------

const kontaktForm = document.querySelector("[data-kontakt-form]");
if (kontaktForm) {
  const titel = kontaktForm.querySelector("[data-titel-firma]");
  const nurFirma = kontaktForm.querySelectorAll("[data-nur-firma]");
  const nurPerson = kontaktForm.querySelectorAll("[data-nur-person]");
  const umschalten = () => {
    const firma = kontaktForm.querySelector("[name=art]:checked")?.value !== "person";
    nurFirma.forEach((el) => {
      el.hidden = !firma;
    });
    nurPerson.forEach((el) => {
      el.hidden = firma;
    });
    titel.textContent = firma ? titel.dataset.titelFirma : titel.dataset.titelPerson;
  };
  kontaktForm.addEventListener("change", (e) => {
    if (e.target.name === "art") umschalten();
  });
  umschalten();
}

// Weitere Telefonnummern und E-Mail-Adressen: Zeilen hinzufügen und entfernen.
const kontaktwege = document.querySelector("[data-kontaktwege]");
if (kontaktwege) {
  const liste = kontaktwege.querySelector("[data-kontaktwege-liste]");
  kontaktwege.addEventListener("click", (e) => {
    const neu = e.target.closest("[data-kontaktweg-neu]");
    if (neu) {
      liste.append(document.getElementById(`kontaktweg-${neu.dataset.kontaktwegNeu}`).content.cloneNode(true));
      liste.lastElementChild.querySelector("[name=weg_bezeichnung]").focus();
      return;
    }
    const entfernen = e.target.closest("[data-kontaktweg-entfernen]");
    if (entfernen) {
      entfernen.closest("[data-kontaktweg]").remove();
      kontaktwege.querySelector("[data-kontaktweg-neu]").focus();
      ansage("Entfernt. Wirksam, sobald Sie die Adresse speichern.");
    }
  });
}

// ---------- Anschrift: Ort zur Postleitzahl ----------

// Bei einer deutschen PLZ trägt Kontorfreund den Ort ein, solange er nicht von Hand
// geändert wurde. Teilen sich mehrere Orte die PLZ, stehen sie im Feld Ort zur Auswahl.
// Mit mehreren Anschriften im Formular gilt das Feld Ort im selben [data-plz-bereich].
let ortNr = 0;
const plzVerbinden = (plz) => {
  const bereich = plz.closest("[data-plz-bereich]") ?? plz.form;
  const ort = bereich.querySelector("[data-ort]");
  const land = bereich.querySelector("[data-land]");
  if (!ort) return;
  ort.id ||= `ort-${++ortNr}`;
  const vorschlaege = document.createElement("datalist");
  vorschlaege.id = `${ort.id}-vorschlaege`;
  ort.setAttribute("list", vorschlaege.id);
  const hinweis = document.createElement("p");
  hinweis.className = "hint";
  hinweis.hidden = true;
  hinweis.setAttribute("aria-live", "polite");
  ort.after(vorschlaege, hinweis);
  let vonHand = false;
  ort.addEventListener("input", () => {
    vonHand = true;
  });
  plz.addEventListener("input", async () => {
    const wert = plz.value.trim();
    vorschlaege.replaceChildren();
    hinweis.hidden = true;
    if (!/^\d{5}$/.test(wert) || !/^(deutschland|germany|de)?$/i.test(land?.value.trim() ?? "")) return;
    let daten;
    try {
      const antwort = await fetch(`${plz.dataset.plz}?plz=${wert}`);
      if (!antwort.ok) return;
      daten = await antwort.json();
    } catch {
      return; // Dann trägt man den Ort selbst ein.
    }
    if (plz.value.trim() !== wert) return; // inzwischen weitergetippt
    vorschlaege.replaceChildren(...daten.orte.map((o) => new Option(o)));
    if (vonHand) return;
    if (daten.ort) {
      ort.value = daten.ort;
    } else if (daten.orte.length > 1) {
      if (!daten.orte.includes(ort.value)) ort.value = "";
      hinweis.textContent = `Zur PLZ ${wert} gehören mehrere Orte. Wählen Sie den richtigen im Feld Ort aus.`;
      hinweis.hidden = false;
    }
  });
};
document.querySelectorAll("[data-plz]").forEach(plzVerbinden);

// Weitere Anschriften im Adressformular: Zeilen hinzufügen und entfernen.
const anschriften = document.querySelector("[data-anschriften]");
if (anschriften) {
  const liste = anschriften.querySelector("[data-anschriften-liste]");
  const neu = anschriften.querySelector("[data-anschrift-neu]");
  anschriften.addEventListener("click", (e) => {
    if (e.target.closest("[data-anschrift-neu]")) {
      liste.append(document.getElementById("anschrift-vorlage").content.cloneNode(true));
      const zeile = liste.lastElementChild;
      plzVerbinden(zeile.querySelector("[data-plz]"));
      zeile.querySelector("[name=anschrift_art]").focus();
      return;
    }
    const entfernen = e.target.closest("[data-anschrift-entfernen]");
    if (entfernen) {
      entfernen.closest("[data-anschrift]").remove();
      neu.focus();
      ansage("Entfernt. Wirksam, sobald Sie die Adresse speichern.");
    }
  });
}

// ---------- Artikel in Positionen: Rechnung, Angebot, Auftragsbestätigung, Vertrag ----------

// Verbindet „Artikel einfügen“ und die Vorschläge im Feld Bezeichnung mit den Positionen.
// Vor dem Rechnen ans Formular hängen, damit übernommene Preise gleich mitzählen.
const artikelVerbinden = (formular, tbody, vorlage, rechnen) => {
  // Artikelauswahl schließt bei Klick daneben und mit Esc.
  const artikelMenue = formular.querySelector("[data-artikel-menue]");
  if (artikelMenue) {
    document.addEventListener("click", (e) => {
      if (!artikelMenue.contains(e.target)) artikelMenue.open = false;
    });
    artikelMenue.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && artikelMenue.open) {
        e.preventDefault();
        artikelMenue.open = false;
        artikelMenue.querySelector("summary").focus();
      }
    });
    // Artikel füllen die letzte Position, wenn sie noch leer ist, sonst eine neue.
    formular.addEventListener("click", (e) => {
      const artikel = e.target.closest("[data-artikel]");
      if (!artikel) return;
      let zeile = tbody.lastElementChild;
      const leer = ["bezeichnung", "beschreibung", "preis"].every((name) => !zeile.querySelector(`[name=${name}]`).value.trim());
      if (!leer) {
        tbody.append(vorlage.content.cloneNode(true));
        zeile = tbody.lastElementChild;
      }
      for (const name of ["bezeichnung", "beschreibung", "einheit", "preis", "steuersatz"]) {
        zeile.querySelector(`[name=${name}]`).value = artikel.dataset[name];
      }
      zeile.dataset.artikelName = artikel.dataset.bezeichnung;
      artikelMenue.open = false;
      rechnen();
      zeile.querySelector("[name=menge]").select();
      ansage(`${artikel.dataset.bezeichnung} eingefügt. Bitte die Menge prüfen.`);
    });
  }

  // Artikel auch über die Bezeichnung: Wer einen Artikel aus der Liste wählt oder seinen
  // Namen tippt, bekommt Beschreibung, Einheit, Preis und Steuersatz dazu. Nur beim Wechsel
  // zu einem anderen Artikel, damit ein geänderter Preis bleibt.
  const artikelListe = document.getElementById("artikel-liste");
  if (artikelListe) {
    tbody.querySelectorAll("[data-position]").forEach((zeile) => {
      zeile.dataset.artikelName = zeile.querySelector("[name=bezeichnung]").value;
    });
    formular.addEventListener("input", (e) => {
      if (e.target.name !== "bezeichnung") return;
      const zeile = e.target.closest("[data-position]");
      const gewaehlt = [...artikelListe.options].find((o) => o.value === e.target.value);
      if (!gewaehlt || zeile.dataset.artikelName === gewaehlt.value) return;
      zeile.dataset.artikelName = gewaehlt.value;
      for (const name of ["beschreibung", "einheit", "preis", "steuersatz"]) {
        zeile.querySelector(`[name=${name}]`).value = gewaehlt.dataset[name];
      }
      ansage(`Beschreibung, Einheit und Preis von ${gewaehlt.value} übernommen.`);
    });
  }
};

// ---------- Umsatzsteuer je Steuersatz: Rechnung, Angebot, Auftragsbestätigung, Vertrag ----------

// Beträge je Steuersatz wie auf dem Beleg (invoicing.models.steuergruppen): Rabatt und Steuer
// je Satz aus der Summe seiner Positionen; ohne ausgewiesene Steuer eine Gruppe mit Satz 0.
const steuergruppen = (posten, regel, rabattProzent) => {
  const cent = (wert) => Math.round(wert * 100) / 100;
  const summe = new Map();
  posten.forEach(({ gesamt, satz }) => {
    const s = regel ? satz : 0;
    summe.set(s, cent((summe.get(s) ?? 0) + gesamt));
  });
  return [...summe.entries()]
    .sort(([a], [b]) => b - a)
    .map(([satz, zwischen]) => {
      const rabatt = cent((zwischen * rabattProzent) / 100);
      const netto = cent(zwischen - rabatt);
      return { satz, zwischen, rabatt, netto, ust: cent((netto * satz) / 100) };
    });
};

// Nettobetrag und Umsatzsteuer über dem Gesamtbetrag, bei mehreren Sätzen je Satz, wie auf
// dem Beleg; die Spalte „USt“ der Positionen nur, wenn der Beleg Umsatzsteuer ausweist.
const steuerZeigen = (formular, gruppen, regel, euro) => {
  formular.querySelectorAll("[data-satz-spalte]").forEach((el) => {
    el.hidden = !regel;
  });
  const gesamt = formular.querySelector(".totals-sum");
  gesamt.parentElement.querySelectorAll("[data-steuerzeile]").forEach((el) => el.remove());
  if (!regel) return;
  const netto = Math.round(gruppen.reduce((s, g) => s + g.netto, 0) * 100) / 100;
  const zeilen =
    gruppen.length > 1
      ? gruppen.flatMap((g) => [
          [`Nettobetrag zu ${g.satz} %`, g.netto],
          [`Umsatzsteuer ${g.satz} %`, g.ust],
        ])
      : [
          ["Nettobetrag", netto],
          [`Umsatzsteuer ${gruppen[0]?.satz ?? 19} %`, gruppen[0]?.ust ?? 0],
        ];
  zeilen.forEach(([titel, betrag]) => {
    const zeile = document.createElement("div");
    zeile.dataset.steuerzeile = "";
    const dt = document.createElement("dt");
    dt.textContent = titel;
    const dd = document.createElement("dd");
    dd.className = "amount";
    dd.textContent = euro.format(betrag);
    zeile.append(dt, dd);
    gesamt.before(zeile);
  });
};

// Gesamtbetrag und Satz je Position für steuergruppen.
const positionPosten = (zeile, gesamt) => ({
  gesamt,
  satz: Number(zeile.querySelector("[name=steuersatz]").value),
});

// ---------- Rechnung, Angebot und Auftragsbestätigung: rechnen und Pflichtangaben prüfen ----------

const rechnung = document.querySelector("[data-invoice]");
if (rechnung) {
  const angebot = rechnung.dataset.beleg === "angebot";
  const auftrag = rechnung.dataset.beleg === "auftrag";
  const euro = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });
  const zahl = (text) => {
    const wert = Number(String(text).trim().replace(/\./g, "").replace(",", "."));
    return Number.isFinite(wert) ? wert : 0;
  };
  const cent = (wert) => Math.round(wert * 100) / 100;
  const feld = (name) => rechnung.elements[name];
  const tbody = rechnung.querySelector("[data-positions]");
  const vorlage = document.getElementById("position-vorlage");
  const festschreibenDialog = document.querySelector("[data-abschluss-dialog]");

  const STEUERHINWEIS = {
    kleinunternehmer: "Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.",
    regel: "",
    "13b": "Steuerschuldnerschaft des Leistungsempfängers.",
    // Wortlaut aus den Firmendaten, bei der Korrektur der des Originals.
    steuerfrei: rechnung.dataset.steuerfrei || "",
  };
  const PRUEFPUNKT = {
    empfaenger: "Empfänger mit Anschrift",
    absender: "Ihre Firmendaten",
    datum: "Rechnungsdatum",
    leistung: "Menge und Art der Leistung",
    zeitraum: "Leistungszeitraum",
    entgelt: "Rechnungsbetrag",
    xrechnung: "Angaben für die XRechnung",
    steuer: "Hinweis auf die Steuerbefreiung",
  };
  // Rechnungskorrektur: nur Minderungen (negative Mengen), höchstens um den offenen Betrag.
  const korrektur = rechnung.dataset.korrektur;
  if (korrektur) PRUEFPUNKT.entgelt = "Korrekturbetrag";
  if (angebot) {
    PRUEFPUNKT.datum = "Angebotsdatum";
    PRUEFPUNKT.entgelt = "Angebotsbetrag";
  }
  if (auftrag) {
    PRUEFPUNKT.datum = "Datum";
    PRUEFPUNKT.entgelt = "Auftragssumme";
  }
  const abschluss = angebot || auftrag ? ["fertigstellen", "Fertigstellen"] : ["festschreiben", "Festschreiben"];

  const pruefen = (ergebnis) => {
    const punkte = [...rechnung.querySelectorAll("[data-check]")].filter((li) => !li.hidden);
    const fehlt = [];
    punkte.forEach((li) => {
      const ok = ergebnis[li.dataset.check] ?? true;
      li.classList.toggle("is-ok", ok);
      li.classList.toggle("is-missing", !ok);
      if (!ok) fehlt.push(PRUEFPUNKT[li.dataset.check]);
    });
    rechnung.querySelector("[data-check-count]").textContent = `${punkte.length - fehlt.length} von ${punkte.length}`;
    const meldung = rechnung.querySelector("[data-check-message]");
    meldung.textContent = fehlt.length
      ? `Es fehlt noch: ${fehlt.join(", ")}.`
      : `Alles vollständig. Sie können ${abschluss[0]}.`;
    meldung.classList.toggle("is-ok", fehlt.length === 0);
    rechnung.querySelector("[data-submit]").disabled = fehlt.length > 0;

    const leiste = rechnung.querySelector("[data-check-bar]");
    leiste.classList.toggle("is-ok", fehlt.length === 0);
    leiste.classList.toggle("is-missing", fehlt.length > 0);
    rechnung.querySelector("[data-check-bar-state]").textContent = fehlt.length
      ? `${punkte.length - fehlt.length} von ${punkte.length} · Es fehlt: ${fehlt.join(", ")}`
      : `${punkte.length} von ${punkte.length} · bereit zum ${abschluss[1]}`;
  };

  const auswahl = feld("kontakt");
  const skontoHinweis = rechnung.querySelector("[data-skonto-hinweis]");
  const ohneSkonto = skontoHinweis?.textContent;
  const verzugshinweis = rechnung.querySelector("[data-verzugshinweis]");
  // Neuer Empfänger: Lastschrift, wenn er ein gültiges SEPA-Mandat hat (B-12).
  const zahlweg = feld("zahlweg");
  if (zahlweg && !zahlweg.disabled) {
    auswahl.addEventListener("change", () => {
      zahlweg.value = auswahl.selectedOptions[0]?.dataset.lastschrift === "1" ? "lastschrift" : "ueberweisung";
    });
  }
  // Eingeklappte Käuferreferenz öffnen, wenn die Adresse eine hat oder die XRechnung sie braucht.
  const referenzBereich = rechnung.querySelector("[data-referenz-bereich]");
  const referenzOeffnen = () => {
    const daten = auswahl.selectedOptions[0]?.dataset;
    if (referenzBereich && (daten?.referenz || daten?.xrechnung === "1")) referenzBereich.open = true;
  };
  auswahl.addEventListener("change", referenzOeffnen);
  referenzOeffnen();
  const karte = rechnung.querySelector("[data-address-card]");
  const anschriftFehlt = rechnung.querySelector("[data-address-missing]");

  // Weitere Anschriften (Anschrift, Lieferanschrift) zeigen nur die des Empfängers.
  // Wechselt er, gilt die erste seiner Art aus data-vorgabe, sonst die Standardanschrift.
  const anschriftWahlen = [...rechnung.querySelectorAll("[data-anschrift-wahl]")].map((wahl) => {
    const liste = wahl.querySelector("select");
    const [leer, ...alle] = liste.options;
    return { wahl, liste, leer, alle };
  });
  const anschriftenFiltern = (vorwaehlen) => {
    anschriftWahlen.forEach(({ wahl, liste, leer, alle }) => {
      const eigene = alle.filter((o) => o.dataset.kontakt === auswahl.value);
      const bisher = liste.value;
      liste.replaceChildren(leer, ...eigene);
      const vorgabe = eigene.find((o) => o.dataset.art === wahl.dataset.vorgabe);
      liste.value = vorwaehlen ? (vorgabe?.value ?? "") : eigene.some((o) => o.value === bisher) ? bisher : "";
      wahl.hidden = eigene.length === 0 && !wahl.querySelector(".field-error");
    });
  };
  auswahl.addEventListener("change", () => anschriftenFiltern(true));
  anschriftenFiltern(false);

  // Anschrift des gewählten Empfängers zeigen; liefert, ob sie für eine Rechnung reicht.
  const anschriftZeigen = () => {
    const option = auswahl.selectedOptions[0];
    const gewaehlt = Boolean(option && option.value);
    const weitere = feld("anschrift").selectedOptions[0];
    const quelle = weitere?.value ? weitere : option;
    const zeilen = gewaehlt ? quelle.dataset.anschrift.split("|") : [];
    karte.replaceChildren(...zeilen.flatMap((zeile, i) => (i ? [document.createElement("br"), zeile] : [zeile])));
    karte.hidden = !gewaehlt;
    const vollstaendig = gewaehlt && quelle.dataset.vollstaendig === "1";
    anschriftFehlt.hidden = !gewaehlt || vollstaendig;
    if (gewaehlt) anschriftFehlt.querySelector("a").href = `${rechnung.dataset.adressen}${option.value}/`;
    return vollstaendig;
  };

  // Die Anrede im Text folgt dem gewählten Empfänger, solange sie nicht von Hand geändert wurde.
  auswahl.addEventListener("change", () => {
    const anrede = auswahl.selectedOptions[0]?.dataset.briefanrede;
    const kopf = feld("kopftext");
    if (anrede && /^Sehr geehrte/.test(kopf.value)) kopf.value = kopf.value.replace(/^.*$/m, anrede);
  });

  const rechnen = () => {
    const posten = [];
    let leistungOk = tbody.children.length > 0;
    tbody.querySelectorAll("[data-position]").forEach((zeile, i) => {
      zeile.querySelector("[data-pos-nr]").textContent = i + 1;
      const menge = zahl(zeile.querySelector("[name=menge]").value);
      const gesamt = cent(menge * zahl(zeile.querySelector("[name=preis]").value));
      zeile.querySelector("[data-line-total]").textContent = euro.format(gesamt);
      posten.push(positionPosten(zeile, gesamt));
      if (!zeile.querySelector("[name=bezeichnung]").value.trim() || (korrektur ? menge >= 0 : menge <= 0)) leistungOk = false;
    });
    // Rabatt auf die Summe der Positionen, Rabatt und Steuer je Steuersatz, wie auf dem Beleg.
    const fall = feld("steuerfall").value;
    const rabattProzent = feld("rabatt_prozent") ? zahl(feld("rabatt_prozent").value) : 0;
    const gruppen = steuergruppen(posten, fall === "regel", rabattProzent);
    const addieren = (name) => cent(gruppen.reduce((s, g) => s + g[name], 0));
    const zwischen = addieren("zwischen");
    const rabatt = addieren("rabatt");
    const netto = addieren("netto");
    const ust = addieren("ust");
    rechnung.querySelector("[data-row-zwischen]").hidden = !rabattProzent;
    rechnung.querySelector("[data-row-rabatt]").hidden = !rabattProzent;
    rechnung.querySelector("[data-sum-zwischen]").textContent = euro.format(zwischen);
    rechnung.querySelector("[data-rabatt-titel]").textContent = `Rabatt ${String(rabattProzent).replace(".", ",")} %`;
    rechnung.querySelector("[data-sum-rabatt]").textContent = euro.format(-rabatt);

    const summe = cent(netto + ust);
    steuerZeigen(rechnung, gruppen, fall === "regel", euro);
    rechnung.querySelector("[data-sum-total]").textContent = euro.format(summe);
    rechnung.querySelector("[data-sum-side]").textContent = euro.format(summe);
    const steuerhinweis = rechnung.querySelector("[data-tax-note]");
    steuerhinweis.textContent = STEUERHINWEIS[fall];
    steuerhinweis.hidden = !STEUERHINWEIS[fall];
    // Steuerfrei verlangt einen Hinweis auf die Befreiung (§ 14 Abs. 4 S. 1 Nr. 8 UStG).
    const steuerOk = fall !== "steuerfrei" || Boolean(STEUERHINWEIS.steuerfrei);
    rechnung.querySelector("[data-steuerfrei-fehlt]").hidden = steuerOk;

    // Fälligkeit der Rechnung bzw. Gültigkeit des Angebots; die Auftragsbestätigung hat keine Frist.
    const datum = feld("datum").valueAsDate;
    const frist = feld(angebot ? "bindefrist" : "zahlungsziel");
    if (datum && frist) {
      const faellig = new Date(datum);
      faellig.setDate(faellig.getDate() + Number(frist.value));
      const text = faellig.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
      rechnung.querySelectorAll("[data-due]").forEach((el) => {
        el.textContent = text;
      });
    }

    // Skonto zum Mitlesen; ob Frist und Satz passen, prüft der Server.
    if (skontoHinweis) {
      const prozent = zahl(feld("skonto_prozent").value);
      const tage = Number(feld("skonto_tage").value);
      if (datum && prozent > 0 && tage > 0 && summe > 0) {
        const bis = new Date(datum);
        bis.setDate(bis.getDate() + tage);
        const text = bis.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
        skontoHinweis.textContent = `Zahlt der Kunde bis ${text}, überweist er ${euro.format(cent(summe - cent((summe * prozent) / 100)))}.`;
      } else {
        skontoHinweis.textContent = ohneSkonto;
      }
    }

    // Empfänger mit XRechnung: Käuferreferenz aus der Adresse und eigene Pflichtangaben.
    // Angebote und Auftragsbestätigungen kennen keine XRechnung.
    const empfaenger = auswahl.selectedOptions[0];
    const xrechnung = !angebot && !auftrag && empfaenger?.dataset.xrechnung === "1";
    if (verzugshinweis) verzugshinweis.hidden = empfaenger?.dataset.verbraucher !== "1";
    if (!angebot && !auftrag) {
      rechnung.querySelector("[data-check=xrechnung]").hidden = !xrechnung;
      rechnung.querySelector("[data-format]").textContent = xrechnung ? "ZUGFeRD und XRechnung" : "ZUGFeRD";
      feld("referenz").placeholder = empfaenger?.dataset.referenz || "";
    }

    const von = feld("leistung_von")?.value;
    const bis = feld("leistung_bis")?.value;
    pruefen({
      empfaenger: anschriftZeigen(),
      absender: rechnung.dataset.absender === "1",
      datum: Boolean(feld("datum").value),
      leistung: leistungOk,
      zeitraum: Boolean(von) && (!bis || bis >= von),
      entgelt: korrektur ? summe < 0 && -summe <= Number(korrektur) : summe > 0,
      xrechnung: !xrechnung || rechnung.dataset.xrechnungAbsender === "1",
      steuer: steuerOk,
    });
  };

  artikelVerbinden(rechnung, tbody, vorlage, rechnen);

  rechnung.addEventListener("input", rechnen);
  rechnung.addEventListener("change", rechnen);
  rechnung.addEventListener("click", (e) => {
    if (e.target.closest("[data-add-position]")) {
      tbody.append(vorlage.content.cloneNode(true));
      rechnen();
      tbody.lastElementChild.querySelector("[name=bezeichnung]").focus();
      return;
    }
    const entfernen = e.target.closest("[data-remove-position]");
    if (entfernen) {
      if (tbody.children.length > 1) {
        entfernen.closest("tr").remove();
        rechnen();
        ansage("Position entfernt.");
      } else {
        ansage(`${angebot ? "Ein Angebot" : auftrag ? "Eine Auftragsbestätigung" : "Eine Rechnung"} braucht mindestens eine Position.`);
      }
      return;
    }
    const festschreiben = e.target.closest("[data-submit]");
    if (festschreiben && !festschreiben.disabled) festschreibenDialog.showModal();
  });

  // Aktuellen Schritt in der Schrittleiste markieren.
  const schrittLinks = [...rechnung.querySelectorAll(".steps a")];
  const beobachter = new IntersectionObserver(
    (eintraege) => {
      eintraege
        .filter((eintrag) => eintrag.isIntersecting)
        .forEach((eintrag) => {
          schrittLinks.forEach((link) => {
            if (link.hash === `#${eintrag.target.id}`) link.setAttribute("aria-current", "step");
            else link.removeAttribute("aria-current");
          });
        });
    },
    { rootMargin: "-35% 0px -60% 0px" },
  );
  rechnung.querySelectorAll(".step").forEach((schritt) => beobachter.observe(schritt));

  rechnen();

  // Vor dem Verlassen warnen, solange Eingaben nicht gespeichert sind. Hat der Server die
  // Eingaben beanstandet, steht die Seite schon mit ungespeicherten Eingaben da (data-ungespeichert).
  const eingaben = () => new URLSearchParams(new FormData(rechnung)).toString();
  const gespeichert = "ungespeichert" in rechnung.dataset ? null : eingaben();
  let absenden = false;
  const offen = () => !absenden && eingaben() !== gespeichert;

  // Links und andere Formulare der Seite (Abmelden) fragen im eigenen Dialog nach.
  const verlassenDialog = document.getElementById("ungespeichert-dialog");
  let weiter = null;
  const nachfragen = (e, aktion) => {
    e.preventDefault();
    weiter = aktion;
    e.target.closest("dialog")?.close();
    verlassenDialog.returnValue = "";
    verlassenDialog.showModal();
  };
  verlassenDialog.addEventListener("close", () => {
    if (verlassenDialog.returnValue !== "verlassen") return;
    absenden = true;
    weiter();
  });
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[href]");
    if (!link || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if ((link.target && link.target !== "_self") || link.hasAttribute("download")) return;
    if (!/^https?:$/.test(link.protocol)) return;
    // Sprünge innerhalb der Seite, z. B. in der Schrittleiste, verlassen sie nicht.
    if (link.getAttribute("href").startsWith("#")) return;
    if (offen()) nachfragen(e, () => window.location.assign(link.href));
  });
  document.addEventListener("submit", (e) => {
    if (e.defaultPrevented || (e.submitter?.formMethod || e.target.method) === "dialog") return;
    if (e.target === rechnung || e.target.id === "loeschen-form") absenden = true;
    else if (offen()) nachfragen(e, () => e.target.requestSubmit(e.submitter));
  });
  window.addEventListener("pageshow", () => {
    absenden = false;
  });
  // Neu laden, Zurück und Schließen des Tabs kann nur der Browser selbst abfragen; das Aussehen
  // seiner Meldung lässt sich nicht ändern.
  window.addEventListener("beforeunload", (e) => {
    if (offen()) e.preventDefault();
  });
}

// Sicherheitsabfrage vor endgültigen Aktionen, z. B. dem Löschen eines Entwurfs.
// Die Bestätigung trägt die Beschriftung des Knopfs, der gefragt hat.
const rueckfrage = document.getElementById("rueckfrage-dialog");
let gefragt = null;
document.addEventListener("click", (e) => {
  const knopf = e.target.closest("[data-confirm]");
  if (!knopf) return;
  e.preventDefault();
  gefragt = knopf;
  const text = rueckfrage.querySelector("#rueckfrage-text");
  rueckfrage.querySelector("#rueckfrage-titel").textContent = knopf.dataset.confirm;
  text.textContent = knopf.dataset.confirmText ?? "";
  text.hidden = !text.textContent;
  rueckfrage.querySelector("[data-rueckfrage-ja]").textContent = knopf.textContent.trim();
  rueckfrage.returnValue = "";
  rueckfrage.showModal();
});
rueckfrage.addEventListener("close", () => {
  if (rueckfrage.returnValue === "ja") gefragt.form.requestSubmit(gefragt);
});

// Knöpfe mit data-dialog öffnen eine Rückfrage, z. B. vor dem Stornieren.
document.addEventListener("click", (e) => {
  const knopf = e.target.closest("[data-dialog]");
  if (knopf) document.getElementById(knopf.dataset.dialog)?.showModal();
});

// Vorschau nach dem Speichern direkt öffnen.
document.querySelector("dialog[data-open-on-load]")?.showModal();

// Offene Posten: „Zahlung“ in einer Zeile bucht im Dialog statt auf der Rechnungsseite.
const zahlungDialog = document.getElementById("zahlung-dialog");
if (zahlungDialog) {
  const formular = zahlungDialog.querySelector("form");
  document.addEventListener("click", (e) => {
    const knopf = e.target.closest("[data-zahlung]");
    if (!knopf) return;
    e.preventDefault();
    formular.action = knopf.dataset.zahlung;
    formular.elements["zahlung-betrag"].value = knopf.dataset.betrag;
    zahlungDialog.querySelector("[data-zahlung-titel]").textContent = knopf.dataset.titel;
    zahlungDialog.showModal();
    formular.elements["zahlung-betrag"].select();
  });
}

// Zahlungserinnerung und Mahnung: Mahngebühr, Zinsen und Pauschale nur im Verzug, wie
// zahlungen.forms.MahnungForm. Ist der Kunde am Datum des Schreibens nicht in Verzug, sind
// die Felder gesperrt und leer; der Hinweis nennt den ersten Tag des Verzugs (Tag nach der
// Frist oder früher data-verzug-ab). Beim Entsperren kommt der Wert aus data-wert zurück.
const mahnForm = document.querySelector("form[data-verzug-ab]");
if (mahnForm) {
  const { datum, frist } = mahnForm.elements;
  const felder = mahnForm.querySelectorAll("[data-wert]");
  const hinweis = mahnForm.querySelector("[data-verzug-hinweis]");
  const naechsterTag = (iso) => {
    const [j, m, t] = iso.split("-").map(Number);
    return new Date(Date.UTC(j, m - 1, t + 1)).toISOString().slice(0, 10);
  };
  const pruefen = (melden) => {
    const ab = mahnForm.dataset.verzugAb;
    const imVerzug = Boolean(ab && datum.value && datum.value >= ab);
    let geaendert = false;
    felder.forEach((feld) => {
      if (feld.disabled === !imVerzug) return;
      const box = feld.type === "checkbox";
      if (imVerzug) {
        if (box) feld.checked = feld.dataset.wert === "1";
        else feld.value = feld.dataset.wert;
      } else {
        feld.dataset.wert = box ? (feld.checked ? "1" : "") : feld.value;
        if (box) feld.checked = false;
        else feld.value = "0,00";
      }
      feld.disabled = !imVerzug;
      geaendert = true;
    });
    hinweis.hidden = imVerzug;
    if (!imVerzug) {
      const ende = frist.value ? naechsterTag(frist.value) : "";
      const tag = [ab, ende].filter(Boolean).sort()[0];
      hinweis.querySelector("[data-verzug-tag]").textContent = tag
        ? tag.split("-").reverse().join(".")
        : "Ablauf der Frist";
      hinweis.querySelector("[data-verzug-frist]").hidden = !ende || tag !== ende;
    }
    if (melden && geaendert) {
      ansage(imVerzug ? "Der Kunde ist an diesem Datum in Verzug, die gesperrten Felder sind frei." : hinweis.textContent.trim());
    }
  };
  mahnForm.addEventListener("input", (e) => {
    if (e.target === datum || e.target === frist) pruefen(true);
  });
  pruefen(false);
}

// Firmenwechsel: warten, bis der Server mit der gewählten Firma wieder läuft.
const firmaWarten = document.querySelector("[data-firma-warten]");
if (firmaWarten) {
  const { firmaWarten: adresse, firma, weiter } = firmaWarten.dataset;
  const beginn = Date.now();
  const pruefen = async () => {
    try {
      const antwort = await fetch(adresse, { cache: "no-store" });
      if (antwort.ok && (await antwort.text()) === firma) {
        window.location.href = weiter;
        return;
      }
    } catch {
      // Der Server startet gerade neu.
    }
    if (Date.now() - beginn > 90000) {
      firmaWarten.querySelector("[data-zu-lange]").hidden = false;
      return;
    }
    setTimeout(pruefen, 700);
  };
  setTimeout(pruefen, 1500);
}

// Vertrag (B-10): Positionen hinzufügen und entfernen, Summen wie auf dem Entwurf.
const vertrag = document.querySelector("form[data-vertrag]");
if (vertrag) {
  const euro = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });
  const zahl = (text) => {
    const wert = Number(String(text).trim().replace(/\./g, "").replace(",", "."));
    return Number.isFinite(wert) ? wert : 0;
  };
  const cent = (wert) => Math.round(wert * 100) / 100;
  const tbody = vertrag.querySelector("[data-positions]");
  const vorlage = document.getElementById("position-vorlage");
  const zeigen = (name, wert, sichtbar) => {
    vertrag.querySelector(`[data-row-${name}]`).hidden = !sichtbar;
    vertrag.querySelector(`[data-sum-${name}]`).textContent = euro.format(wert);
  };
  const rechnen = () => {
    const posten = [];
    tbody.querySelectorAll("[data-position]").forEach((zeile, i) => {
      zeile.querySelector("[data-pos-nr]").textContent = i + 1;
      const menge = zahl(zeile.querySelector("[name=menge]").value);
      const gesamt = cent(menge * zahl(zeile.querySelector("[name=preis]").value));
      zeile.querySelector("[data-line-total]").textContent = euro.format(gesamt);
      posten.push(positionPosten(zeile, gesamt));
    });
    const prozent = zahl(vertrag.elements["vertrag-rabatt_prozent"].value);
    const regel = vertrag.elements["vertrag-steuerfall"].value === "regel";
    const gruppen = steuergruppen(posten, regel, prozent);
    const addieren = (name) => cent(gruppen.reduce((s, g) => s + g[name], 0));
    zeigen("zwischen", addieren("zwischen"), prozent > 0);
    zeigen("rabatt", -addieren("rabatt"), prozent > 0);
    vertrag.querySelector("[data-rabatt-titel]").textContent = `Rabatt ${String(prozent).replace(".", ",")} %`;
    steuerZeigen(vertrag, gruppen, regel, euro);
    vertrag.querySelector("[data-sum-total]").textContent = euro.format(addieren("netto") + addieren("ust"));
  };
  artikelVerbinden(vertrag, tbody, vorlage, rechnen);
  vertrag.addEventListener("input", rechnen);
  vertrag.addEventListener("change", rechnen);
  vertrag.addEventListener("click", (e) => {
    if (e.target.closest("[data-add-position]")) {
      tbody.append(vorlage.content.cloneNode(true));
      rechnen();
      tbody.lastElementChild.querySelector("[name=bezeichnung]").focus();
      return;
    }
    const entfernen = e.target.closest("[data-remove-position]");
    if (entfernen && tbody.children.length > 1) {
      entfernen.closest("tr").remove();
      rechnen();
    }
  });
  rechnen();
}
