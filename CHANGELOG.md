# Änderungen

## 0.49.1 – 22.12.2026

- Rechnung, Angebot und Auftragsbestätigung: Die Rückfrage vor dem Verlassen mit ungespeicherten Eingaben erscheint jetzt im Aussehen von Kontorfreund, mit „Weiter bearbeiten“ und „Ohne Speichern verlassen“. Nur beim Neuladen, Zurückgehen und Schließen des Tabs fragt weiterhin der Browser selbst.
- Rückfragen vor dem Löschen, Sperren, Festschreiben einer Serie und anderen endgültigen Aktionen erscheinen im ganzen Programm im selben Aussehen statt als Fenster des Browsers. Auf dem Bestätigungsknopf steht, was passiert, etwa „Entwurf löschen“.
- Bibliotheken für Verschlüsselung (cryptography 51.0.1) und PDF-Vorschau (pypdfium2 5.15.2) aktualisiert.

## 0.49.0 – 22.12.2026

- Rechnung, Angebot und Auftragsbestätigung: Verlassen Sie die Seite mit Eingaben, die noch nicht gespeichert sind, fragt der Browser vorher nach. Bisher gingen sie ohne Warnung verloren.
- Rechnung: „Skonto“ und „Käuferreferenz“ sind eingeklappt, solange sie leer sind; ein Klick öffnet sie. Hat die Adresse eine Käuferreferenz oder braucht sie eine XRechnung, ist das Feld offen.
- Übersicht: Liegen Ihre Sicherungen nur auf diesem Rechner, steht das deutlicher da, mit einem Knopf zum Eintragen eines zweiten Speicherorts.
- Windows: Kontorfreund schützt seinen Datenordner jetzt selbst vor anderen Konten auf demselben Rechner. Manche Programme geben weiteren Konten Leserechte auf den ganzen Benutzerordner, und die galten auch für Ihre Kundendaten. Zugriff haben noch Sie, Administratoren und Windows selbst. Ein selbst gewählter Datenordner und die portable Fassung bleiben unverändert.
- Im Rechnungsformular ragt das zweite Datum des Leistungszeitraums in schmaleren Fenstern nicht mehr über den Rand.
- Auf dem Handy steht neben den Schritten der Rechnung keine Bildlaufleiste mehr.
- Sicherheitsupdate des Web-Frameworks Django auf 6.1.4.

## 0.48.2 – 18.11.2026

- Übersicht: Überfällige Rechnungen sehen ruhiger aus. Rechts steht in jeder Zeile genau ein Knopf „Zahlung buchen“, gleich breit und an derselben Stelle. Ist eine Zahlungserinnerung oder Mahnung fällig, steht sie als Link unter der Rechnung, etwa „Zahlungserinnerung schreiben“.
- Übersicht: In schmaleren Fenstern rückt der Knopf bei überfälligen Rechnungen und offenen Angeboten unter den Text. Bisher wurden lange Namen dort Wort für Wort umbrochen.

## 0.48.1 – 18.11.2026

- Übersicht: Bei überfälligen Rechnungen steht jetzt immer „Zahlung buchen“. Bisher gab es nur den Knopf für die Zahlungserinnerung oder Mahnung, sobald eines dieser Schreiben fällig war, und eine eingegangene Zahlung ließ sich dort nicht buchen. Ist ein Schreiben fällig, steht sein Knopf darunter.

## 0.48.0 – 18.11.2026

- Neu: SEPA-Lastschrift. Tragen Sie unter Einstellungen Ihre Gläubiger-ID ein und an der Adresse das Mandat des Kunden mit Mandatsreferenz und Datum der Unterschrift. Neue Rechnungen an diese Adresse zieht Kontorfreund dann per Lastschrift ein; im Entwurf wählen Sie den Zahlweg unter „Zahlweg“. Auf der Rechnung steht statt der Bitte zu überweisen, wann welcher Betrag eingezogen wird, mit Mandatsreferenz und Gläubiger-ID; den Wortlaut ändern Sie in den Einstellungen. Einen GiroCode gibt es dann nicht, und die E-Rechnung nennt die Lastschrift (Zahlart 59) mit Mandat und Gläubiger-ID. Buchen Sie eine Zahlung per Lastschrift, merkt sich Kontorfreund den Tag; ein Mandat, das 36 Monate nicht genutzt wurde, gilt als verfallen, und Kontorfreund schlägt wieder Überweisung vor.
- Neu: Serienrechnungen aus einer Teilnehmerliste, unter Angebote & Rechnungen im Reiter „Serien“. Laden Sie die Liste eines Termins hoch (Excel, LibreOffice oder CSV). Die Vorschau zeigt jeden Teilnehmer mit Adresse, Zahlweg und E-Mail: Steht in „Sepa erteilt“ ein Datum, wird eingezogen, sonst überwiesen. Zeilen unter „Stornierung“ und vorausgefüllte leere Zeilen bekommen keine Rechnung, und Kontorfreund speichert nichts davon. Teilen sich mehrere Teilnehmer eine Kd-Nr., geht jede Rechnung an den Verein, zu Händen des Teilnehmers. Danach schreiben Sie alle Entwürfe auf einmal fest, mit Nummern in der Reihenfolge der Liste, und senden jede als eigene E-Mail, auf Wunsch mit einer PDF-Beilage. Rechnungen ohne E-Mail-Adresse gibt es als ein PDF zum Drucken, die Übersicht mit allen Nummern als Excel-Datei.
- Export und Import der Adressen haben Spalten für das SEPA-Mandat.

## 0.47.1 – 17.11.2026

- Zahlungserinnerung und Mahnung: Ist der Kunde am Datum des Schreibens noch nicht in Verzug, sind Mahngebühr, Verzugszinsen und Verzugspauschale gesperrt. Darunter steht, ab wann er in Verzug ist, etwa „Der Kunde ist erst ab dem 28.11.2026 in Verzug, wenn die Frist dieses Schreibens abgelaufen ist.“ Bisher ließ sich die Pauschale ankreuzen, erschien aber nicht im Schreiben. Ändern Sie das Datum des Schreibens, gibt Kontorfreund die Felder sofort frei, sobald der Kunde an diesem Tag in Verzug ist.
- Eine Mahngebühr berechnet Kontorfreund nur noch, wenn der Kunde schon in Verzug ist, auch beim Senden über Telegram. Das Schreiben, das den Verzug erst auslöst, darf nichts kosten.
- In den Kästen neben Rechnung und Mahnung kleben Hinweistexte nicht mehr an den Knöpfen darüber oder darunter.

## 0.47.0 – 13.11.2026

- Neu: 7 % Umsatzsteuer und mehrere Steuersätze auf einem Beleg. Weist ein Beleg Umsatzsteuer aus, wählen Sie je Position 19 % oder 7 %, in Rechnung, Angebot, Auftragsbestätigung und Vertrag. Mit beiden Sätzen nennt jede Position auf dem PDF ihren Satz, und Nettobetrag und Umsatzsteuer stehen je Satz über dem Gesamtbetrag. Die E-Rechnung schlüsselt die Steuer je Satz auf; ein Rabatt gilt je Satz. Bisherige Belege und Entwürfe rechnen weiter mit 19 %.
- Artikel haben einen Steuersatz, den die Position übernimmt. Zu sehen ist er, wenn Sie in den Einstellungen „Umsatzsteuer ausweisen“ gewählt haben. Der Import von Artikeln liest eine Spalte „Steuersatz“ oder „MwSt“ mit Werten wie „7“, „7 %“, „0,07“ oder „ermäßigt“; leer heißt 19 %.
- DATEV: Umsätze zu 7 % gehen auf ein eigenes Erlöskonto, üblich 8300 (SKR 03) bzw. 4300 (SKR 04), einstellbar unter DATEV einstellen. Eine Rechnung mit beiden Sätzen wird zweimal gebucht, mit dem Bruttobetrag je Satz.
- Rechnungsausgangsbuch und Datenpaket für die Betriebsprüfung nennen die Steuersätze jeder Rechnung, das Datenpaket auch den Satz jeder Position.

## 0.46.1 – 13.11.2026

- Behoben: Ließ sich eine Adresse nicht speichern, etwa weil bei „Rechnungen zusätzlich als XRechnung“ die Käuferreferenz fehlte, stand der Grund nur klein am Feld weit unten, und es sah aus, als passiere nichts. Jetzt meldet Kontorfreund oben auf der Seite „Nicht gespeichert“ und nennt das Feld.

## 0.46.0 – 13.11.2026

- Verträge bieten Ihre Artikel an wie die Rechnung: beim Tippen der Bezeichnung oder mit „Artikel einfügen“ unter den Positionen. Die Position übernimmt Beschreibung, Einheit und Preis.

## 0.45.0 – 13.11.2026

- Neu: Knöpfe in Telegram. Ist der E-Mail-Versand eingerichtet, kommen fällige Mahnungen und neue Entwürfe aus Verträgen als eigene Nachricht mit Knöpfen. „Senden“ erstellt die Zahlungserinnerung oder Mahnung mit Ihren Vorgaben und schickt sie per E-Mail an den Kunden; „Festschreiben und senden“ macht dasselbe mit einem Rechnungsentwurf, mit dem heutigen Datum. „Ist bezahlt“ bucht den offenen Betrag als Überweisung von heute, „Später“ erinnert morgen wieder. Kontorfreund sieht alle fünf Minuten nach und schreibt dann unter die Nachricht, was geschehen ist. Knöpfe aus einem anderen Chat wirken nicht.

## 0.44.0 – 13.11.2026

- Neu: Verträge für Rechnungen, die sich wiederholen, etwa Wartungsverträge. Unter Angebote & Rechnungen im Reiter „Verträge“ legen Sie einmal Empfänger, Positionen, Rhythmus (monatlich, vierteljährlich, halbjährlich oder jährlich), Beginn und Rabatt fest. Am ersten Tag jedes Zeitraums legt Kontorfreund den Rechnungsentwurf über den ganzen Zeitraum an. Zusatzstunden ergänzen Sie dort, dann schreiben Sie ihn wie gewohnt fest. Von selbst verschickt wird nichts.
- Auf der Seite einer Rechnung macht „Als Vertrag wiederholen“ aus ihr einen Vertrag mit denselben Positionen.
- Vor jeder Verlängerung erinnert Kontorfreund auf Wunsch mit einer Wiedervorlage, 2, 4 oder 8 Wochen vorher: Fortsetzung und Preis mit dem Kunden klären.
- Die Telegram-Übersicht am Morgen nennt neue Entwürfe aus Verträgen, etwa „Neue Entwürfe: Wartung Server 276,00 €“.

## 0.43.0 – 12.11.2026

- Neu: Rabatt in Prozent für Rechnungen, Angebote und Auftragsbestätigungen. Sie tragen ihn unter den Positionen ein, etwa 8 % für einen Wartungsvertrag mit halbjährlicher Zahlung. Er gilt für die Summe aller Positionen. Auf dem Beleg stehen Zwischensumme und Rabatt über dem Betrag, und auch die E-Rechnung (ZUGFeRD und XRechnung) weist ihn aus. Aus dem Angebot geht er in Auftragsbestätigung und Rechnung über; Stornorechnung und Rechnungskorrektur übernehmen ihn.
- Neu unter Einstellungen: „Speichern und Test-E-Mail senden“. Kontorfreund speichert Ihre Angaben zum E-Mail-Versand und schickt eine kurze E-Mail an Ihre eigene Adresse. Klappt es nicht, sagt Kontorfreund, woran es liegt, etwa an einem falschen Passwort oder Port.
- Das Datenpaket für die Betriebsprüfung hat in der Tabelle der Rechnungen eine Spalte „Rabatt“.

## 0.42.0 – 12.11.2026

- Neu unter Offene Posten › „Mahnwesen einstellen“: „Verzugspauschale 40 € bei Firmenkunden“ für jede Stufe. Ist der Schalter an, ist der Haken für die Pauschale im Schreiben an Firmenkunden schon gesetzt. Für einen guten Stammkunden entfernen Sie ihn dort einfach. Privatkunden zahlen die Pauschale nie, das Gesetz sieht sie nur gegenüber Unternehmen vor. Bisher mussten Sie den Haken jedes Mal selbst setzen; ohne Änderung bleibt es dabei.

## 0.41.0 – 12.11.2026

- Die Tagesübersicht über Telegram sagt jetzt, wann gemahnt werden sollte: „Zu mahnen: Rechnung 260012 450,00 € (Zahlungserinnerung)“, später ebenso für die 1. und 2. Mahnung. Wann eine Stufe fällig ist, stellen Sie wie bisher unter Offene Posten › „Mahnwesen einstellen“ ein. Jede Stufe kommt einmal. Verschickt wird nichts von selbst: Sie prüfen, ob das Geld schon da ist, und erstellen das Schreiben in den offenen Posten.

## 0.40.1 – 12.11.2026

- Ein Entwurf bekommt beim Öffnen an einem späteren Tag das heutige Datum. Bisher blieb das Datum des Tages stehen, an dem Sie ihn angelegt hatten, und eine Rechnung konnte mit einem Datum von vor einer Woche festgeschrieben werden. Unter dem Feld steht das bisherige Datum, falls Sie es doch behalten möchten. Übernommen wird das neue Datum, sobald Sie speichern, die Vorschau ansehen oder festschreiben. Ein früheres Datum, das Sie am selben Tag bewusst eingetragen und gespeichert haben, bleibt, ebenso ein Datum in der Zukunft. Gilt auch für Angebote und Auftragsbestätigungen.

## 0.40.0 – 12.11.2026

- Neu: „Nach Updates suchen“ oben rechts auf der Übersicht. Ein Klick sieht sofort bei GitHub nach, ob es eine neue Version gibt, auch wenn die tägliche Suche ausgeschaltet ist; danach bleiben Sie auf der Übersicht. Bisher ging das nur unter Einstellungen › Updates.
- Gibt es eine neue Version, steht oben rechts auf jeder Seite „Update“ mit der neuen Versionsnummer. Ein Klick führt zu Neuerungen und Download. Beides sieht nur der Inhaber.

## 0.39.0 – 12.11.2026

- Neu: Einstellungen › „Briefkopf gestalten“. Auf einer eigenen Seite legen Sie fest, wie die erste Seite von Rechnungen, Angeboten, Auftragsbestätigungen, Mahnungen und der Auskunft nach der DSGVO beginnt. Oben zeigt eine Vorschau den Kopf mit Anschriftfeld, nach dem Speichern sofort mit Ihren Änderungen.
- Das Logo lässt sich 6 bis 20 mm hoch stellen (bisher fest 12 mm) und links, in der Mitte oder rechts setzen. Firmenname mit Zusatz und die Anschrift mit Telefon und E-Mail können Sie einzeln ausblenden, etwa wenn Ihr Logo den Namen schon enthält. Im Anschriftfeld und in der Fußzeile bleibt Ihr Absender.
- „Weißen Rand um das Logo abschneiden“ entfernt beim Drucken weiße oder durchsichtige Ränder eines PNG oder JPG. Ein Logo mit viel Rand wird so endlich so groß wie eingestellt; die gespeicherte Datei bleibt unverändert.
- Neu: ein eigenes Kopfbild statt Logo und Angaben, etwa der Briefkopf Ihrer Druckerei. Es steht so breit wie der Text oder über die ganze Seitenbreite bis an den Rand und endet spätestens 44 mm unter der Blattkante, damit es nicht in den Infoblock reicht.
- Die Farbe von Firmenname und Linie unter dem Kopf ist wählbar, die Linie lässt sich abschalten.
- Logo und Marke stehen deshalb nicht mehr direkt unter Einstellungen, sondern auf der Seite Briefkopf. Ohne Änderung sieht jeder Beleg aus wie bisher. Schon festgeschriebene Belege bleiben unverändert.

## 0.38.1 – 11.11.2026

- Die Suche oben (Strg+K) findet jetzt auch Rechnungen, Angebote und Auftragsbestätigungen, über Nummer, Empfänger, Ansprechpartner, Ort und Datum; je Belegart die neuesten 200. Adressen findet sie auch über den Ansprechpartner und die Straße. Das hilft, wenn viele Firmen gleich heißen, etwa „Betreuung“.
- Neu in der Suche: „In allen Adressen suchen“ führt mit dem Suchbegriff in die Adressliste. Die schnelle Suche kennt bis zu 500 Adressen, die Adressliste durchsucht alle. Sie findet jetzt auch die Straße.
- Die Empfängerauswahl in Rechnung, Angebot und Auftragsbestätigung zeigt Ansprechpartner und Ort, etwa „Betreuung – Lena Brandt, Alzey (K-0012)“, statt nur den Firmennamen.
- Die Hilfe erklärt die Suche und warum die E-Mail an einen Kunden auch bei Ihnen ankommt: „Kopie an mich“ schickt eine Blindkopie an Ihre eigene Adresse.

## 0.38.0 – 11.11.2026

- Neu: Kontorfreund sagt Bescheid, wenn es eine neue Version gibt. Die Übersicht fragt einmal, ob es danach suchen soll; erst nach Ihrem Ja fragt es einmal am Tag bei GitHub nach, wo die Installationspakete liegen. GitHub sieht dabei nur die IP-Adresse Ihres Rechners, Kontorfreund schickt weder seine Version noch eine Kennung oder Daten. Gibt es eine neue Version, steht auf der Übersicht ein Hinweis.
- Neu: Einstellungen › Updates zeigt die installierte Version, die Neuerungen einer neuen Version und den Download des Pakets, das zu Ihrer Installation passt (Windows, portabel, macOS oder Linux), dazu wie das Update geht. „Jetzt nach Updates suchen“ geht jederzeit, die tägliche Suche lässt sich dort ein- und ausschalten. Installiert wird nichts von selbst.
- Ist die Suche eingeschaltet, nennen Verfahrensdokumentation und Verzeichnis von Verarbeitungstätigkeiten sie. Ohne Ihr Ja bleibt alles wie bisher.

## 0.37.0 – 11.11.2026

- Neu: steuerfreie Leistungen nach § 4 UStG, etwa für Unterricht, Bildung oder Heilbehandlung. Rechnungen, Angebote und Auftragsbestätigungen haben dafür bei „Umsatzsteuer“ den Steuerfall „§ 4 – steuerfreie Leistung“. Auf dem Beleg steht dann Ihr eigener Hinweis auf die Befreiung, etwa „Umsatzsteuerfrei nach § 4 Nr. 21 UStG“; Sie tragen ihn einmal in den Einstellungen ein. Ohne ihn lässt sich ein steuerfreier Beleg nicht festschreiben. Die E-Rechnung kennzeichnet die Leistung als steuerbefreit und nennt Ihren Hinweis als Grund; Stornorechnung und Rechnungskorrektur übernehmen den Hinweis des Originals. Der DATEV-Export bucht auf 8100 (SKR 03) bzw. 4100 (SKR 04).
- In den Einstellungen wird aus dem Kästchen „Ich bin Kleinunternehmer“ eine Auswahl: Kleinunternehmer nach § 19 UStG, Umsatzsteuer ausweisen (19 %) oder steuerfreie Leistungen. Sie bestimmt den Steuerfall neuer Belege. Nach dem Update steht dort, was Sie bisher angekreuzt hatten; als Kleinunternehmer sehen Sie die Umsatzgrenzen wie gewohnt.
- Steuerfreie Rechnungen zählen nicht mehr zum Umsatz für die Kleinunternehmergrenzen, wie es § 19 Abs. 2 UStG für die meisten Befreiungen vorsieht.

## 0.36.0 – 10.11.2026

- Gruß und Name reißen am Seitenende nicht mehr auseinander. Passt der Schluss einer Rechnung, eines Angebots, einer Auftragsbestätigung oder Mahnung nicht mehr auf die Seite, wechselt er samt Zahlungshinweis auf die nächste. So steht dort nie nur der Name oder nur der Gruß. Ein sehr langer Text nach den Positionen (über 6 cm) trennt nur zwischen zwei Zeilen; Gruß und Name bleiben beisammen. Belege ohne Seitenwechsel bleiben pixelgleich, schon festgeschriebene Belege unverändert.
- Neu: ein eigener Zahlungshinweis unter Einstellungen › Kontakt und Bank. Er ersetzt auf Rechnungen die Zeilen „Zahlbar ohne Abzug …“, „Bitte überweisen Sie …“ und „Verwendungszweck …“. Platzhalter: {betrag}, {nummer}, {datum}, {faellig}, {iban} und {bank}. Leer bleibt der bisherige Text. Skonto und der Hinweis auf Zahlungsverzug stehen weiter darunter; Stornorechnung, Rechnungskorrektur und Mahnung behalten ihren Text.
- Neu: die Einheit „ohne“ für Positionen und Artikel. Auf dem Beleg steht dann nur die Menge, etwa „1“ statt „1 Stück“. Der Import von Artikeln versteht „ohne“ und „-“.

## 0.35.0 – 07.11.2026

- Neu: eine portable Fassung für Windows, `Kontorfreund-windows-portabel.zip`. Entpacken, etwa auf einen USB-Stick, und `Kontorfreund.exe` starten, ohne Installation und ohne Administratorrechte. Alle Daten liegen im Ordner „Daten“ neben dem Programm, nichts im Benutzerordner. Sie läuft unter http://127.0.0.1:8766/, damit sie sich nicht mit einer installierten Fassung auf demselben Rechner vermischt; dort bleiben Sie in beiden zugleich angemeldet. Den Start beim Anmelden an Windows bietet sie nicht an. Die Hilfe nennt in der portablen Fassung den Ordner der Daten und wie ein Update geht.
- An der installierten Fassung ändert sich nichts.

## 0.34.1 – 07.11.2026

- Das Installationsprogramm ersetzt jetzt eine frühere Version aus dem Benutzerordner (bis Version 0.28). Bisher blieb sie neben der neuen liegen, und ihre Verknüpfungen starteten weiter das alte Programm. Ihre Daten bleiben unverändert, ein eingeschalteter Start beim Anmelden bleibt eingeschaltet.

## 0.34.0 – 07.11.2026

- Den Speicherort des Programms können Sie jetzt auf der ersten Seite des Installationsprogramms ändern. Vorgegeben bleibt `C:\Program Files\Kontorfreund`. Ihre Daten liegen davon unabhängig weiter im Benutzerordner.

## 0.33.0 – 07.11.2026

- Das Installationsprogramm sieht jetzt aus wie Kontorfreund selbst: links die Seitenleiste mit den Schritten, rechts der Inhalt, in den Farben und der Schrift des Programms, hell oder dunkel wie Ihr Windows. Statt mehrerer Seiten gibt es eine Startseite mit den Hinweisen zu Urheber und Lizenz und der Frage nach dem Desktop-Symbol, ein Klick auf „Installieren“ genügt. Die Adressen von Quellcode und Internetauftritt lassen sich anklicken.

## 0.32.0 – 07.11.2026

- Unter Einstellungen gibt es bei „Kontakt und Bank“ das neue Feld „Internetadresse“. Ist es ausgefüllt, steht die Adresse in der Fußzeile von Rechnungen, Angeboten, Auftragsbestätigungen und Mahnungen unter Telefon und E-Mail, auch im Auskunftsbrief nach der DSGVO. Schon festgeschriebene Belege bleiben unverändert.

## 0.31.5 – 07.11.2026

- Das Installationsprogramm nennt unter dem Link zum Quellcode jetzt auch die Internetadresse https://it-lsg-reimann.de.

## 0.31.4 – 07.11.2026

- Positionen reißen auf Rechnungen, Angeboten und Auftragsbestätigungen nicht mehr mitten im Text über zwei Seiten. Passt eine Position nicht mehr auf die Seite, steht sie ganz auf der nächsten. Ist sie höher als 6 cm, trennt die Seite nur zwischen zwei Zeilen der Beschreibung. Schon festgeschriebene Belege bleiben unverändert.

## 0.31.3 – 07.11.2026

- Der Abstand zwischen Gruß und Unterschrift ist kleiner und entspricht jetzt dem üblichen Absatzabstand im Beleg. Schon festgeschriebene Belege bleiben unverändert.

## 0.31.2 – 07.11.2026

- Steht Ihr Name im Text unter der Unterschrift, stand er am Ende von Rechnungen, Angeboten, Auftragsbestätigungen und Mahnungen zweimal. Jetzt fällt die Zeile im Gruß weg, auch bei schon gespeicherten Entwürfen. Schon festgeschriebene Belege bleiben unverändert.

## 0.31.1 – 07.11.2026

- Auf Rechnungen, Angeboten, Auftragsbestätigungen und Mahnungen berührte die Linie über dem Gesamtbetrag die Schrift. Jetzt steht ein kleiner Abstand dazwischen. Schon festgeschriebene Belege bleiben unverändert.

## 0.31.0 – 06.11.2026

- Unterschrift: Die Einstellungen haben den neuen Abschnitt „Unterschrift“. Dort laden Sie ein Bild Ihrer Unterschrift hoch (PNG, JPG oder SVG bis 1 MB) und tragen auf Wunsch einen Text darunter ein, etwa Ihren Namen und Ihre Funktion. Beides steht ab jetzt am Ende von Rechnungen, Angeboten, Auftragsbestätigungen und Mahnungen, nach Ihrem Schlusstext und auch schon in der Vorschau. Reicht der Platz auf der Seite nicht, rücken Schlusstext und Unterschrift gemeinsam auf die nächste Seite. Schon festgeschriebene Belege bleiben unverändert.

## 0.30.0 – 06.11.2026

- Entwürfe auf der Übersicht: Rechts steht jetzt der Abschnitt „Entwürfe“ mit allen noch nicht festgeschriebenen Rechnungen und allen noch nicht fertiggestellten Angeboten und Auftragsbestätigungen. Sie sehen Kunde, Belegart und wann Sie zuletzt daran gearbeitet haben, die zuletzt geänderten stehen oben, ein Klick öffnet den Entwurf. Gibt es keine Entwürfe, fehlt der Abschnitt.

## 0.29.0 – 06.11.2026

- Unter Windows installiert sich Kontorfreund jetzt nach `C:\Program Files\Kontorfreund` statt in den Benutzerordner. Dort sind die Programmdateien vor Veränderungen geschützt, und jedes Windows-Konto auf dem Rechner kann das Programm starten, jedes mit eigenen Daten.
- Installation und Updates brauchen dafür Administratorrechte: Windows fragt jedes Mal nach Ihrer Bestätigung. Kontorfreund selbst läuft weiter ohne diese Rechte.
- Ihre Daten bleiben unverändert in `%LOCALAPPDATA%\Kontorfreund`. Eine Installation im alten Ordner deinstallieren Sie vor dem Update; die Daten bleiben dabei erhalten.

## 0.28.1 – 06.11.2026

- Mehr Platz für die Leistung auf Rechnungen, Angeboten und Auftragsbestätigungen: Die Spalten Menge, Einzelpreis und Gesamt sind jetzt nur noch so breit, wie ihr Inhalt es braucht. Bei üblichen Beträgen wächst die Spalte „Leistung“ von 7 auf rund 9,5 cm, lange Beschreibungen brechen seltener um und der Beleg wird kürzer. Große Beträge bleiben in einer Zeile; die Leistung wird dann entsprechend schmaler. Schon festgeschriebene Belege bleiben unverändert.

## 0.28.0 – 03.11.2026

- Hilfe: Der Bereich „Hilfe“ in der Seitenleiste hat jetzt eine kurze Anleitung zu jedem Bereich, von den ersten Schritten über Adressen, Rechnungen, Angebote, Zahlungen und Mahnungen bis zu Datensicherung, Einstellungen und den Pflichten gegenüber Finanzamt und Datenschutz. Jede Anleitung erklärt Schritt für Schritt, welcher Knopf was tut, und verweist auf die passenden Seiten im Programm.
- Häufige Fragen auf der Seite „Hilfe“ zum Aufklappen, etwa wie Sie Kontorfreund beenden, wo Ihre Daten liegen, was bei einem Fehler in einer festgeschriebenen Rechnung zu tun ist, wie die Rechnungsnummer entsteht und was bei einem vergessenen Kennwort hilft.
- Die Suche oben (Strg K) findet auch die Anleitungen: Tippen Sie etwa „storn“ oder „Mahnung“.

## 0.27.1 – 03.11.2026

- Der Selbsttest des Installationspakets prüft jetzt auch die Datensicherung: Er legt in einem Wegwerf-Ordner eine eigene Datenbank mit einer Adresse und einem Beleg an, sichert sie verschlüsselt, löscht beides und stellt es wieder her. Das läuft bei jeder neuen Version auf frischen Rechnern mit Windows, macOS und Linux. Ihre Daten und Ihre Sicherungen fasst der Selbsttest nicht an.

## 0.27.0 – 03.11.2026

- Mehrere Anschriften je Adresse: Unter der Anschrift im Formular der Adresse fügen Sie mit „Weitere Anschrift“ beliebig viele hinzu, jede mit der Art Rechnung, Lieferung oder Sonstige und auf Wunsch einer Zusatzzeile wie „Buchhaltung“ oder „Lager Nord“. Den Ort trägt Kontorfreund auch dort zur PLZ ein. Die Anschrift oben bleibt die Standardanschrift.
- Neue Rechnungen gehen an die Rechnungsanschrift, wenn es eine gibt; Angebote und Auftragsbestätigungen an die Standardanschrift. Gibt es eine Lieferanschrift, ist sie auf allen dreien vorgewählt und steht im PDF unter dem Betreff, in der E-Rechnung als Lieferanschrift. Beides wählen Sie im Beleg unter „Anschrift“ und „Lieferanschrift“ um. Die Zusatzzeile steht im Anschriftfeld anstelle des Ansprechpartners.
- Aus einem Angebot oder einer Auftragsbestätigung übernimmt die Rechnung die Lieferanschrift. Stornorechnung, Rechnungskorrektur und Mahnung gehen an dieselbe Anschrift wie die Rechnung.
- Eine Anschrift, die auf einem festgeschriebenen oder fertigen Beleg steht, lässt sich nicht entfernen, nur ändern. Entfernen Sie eine, die nur ein Entwurf nutzt, nimmt er wieder die Standardanschrift.
- Weitere Anschriften stehen im Verlauf und in der Adressliste, im Export der Liste, in der Auskunft nach der DSGVO und im Gesamtexport (`anschriften.csv`). Das Änderungsprotokoll verzeichnet jede Änderung mit altem und neuem Stand.

## 0.26.0 – 03.11.2026

- Die Kundennummer lässt sich ändern, solange es zu der Adresse noch keinen Beleg gibt: im Formular der Adresse unter „Kundennummer“, als „K-0012“ oder einfach „12“. Bei einer neuen Adresse können Sie sie gleich selbst wählen; leer gelassen vergibt Kontorfreund wie bisher die nächste Nummer. Jede Nummer gibt es nur einmal.
- Gibt es schon eine Rechnung, ein Angebot, eine Auftragsbestätigung, eine Mahnung, einen Altbeleg oder eine Eingangsrechnung zu der Adresse, bleibt die Nummer fest: Sie steht auf diesen Belegen, und beim DATEV-Export mit eigenem Konto je Kunde ergibt sie das Debitorenkonto. Entwürfe zählen nicht.
- Das Änderungsprotokoll verzeichnet jede geänderte Kundennummer mit alter und neuer Nummer. Dateien, die schon an der Adresse liegen, bleiben im Ordner der alten Nummer und werden weiter gefunden. Die Verfahrensdokumentation sagt das; beim nächsten Herunterladen entsteht eine neue Fassung.

## 0.25.0 – 03.11.2026

- Spalten wählen: Mit „Spalten“ rechts über der Adressliste legen Sie fest, was die Liste neben Nummer und Name zeigt: Straße, PLZ, Ort, Land, Kategorien, Telefon, E-Mail, Website und USt-IdNr. „Wie vorgegeben“ stellt Ort, Kategorien und Telefon wieder her. Die Wahl gilt für Ihr Benutzerkonto, auf jedem Gerät. Nach der PLZ lässt sich wie nach dem Ort sortieren.
- Auf schmaleren Bildschirmen wie einem Tablet bleiben die gewählten Spalten stehen, auch das Telefon; ist die Tabelle zu breit, schieben Sie sie seitlich. Auf dem Handy zeigt die Liste wie bisher Nummer, Name und Kategorien.
- Behoben: War eine Tabelle breiter als der Bildschirm, ließ sich die ganze Seite seitlich verschieben statt nur die Tabelle.

## 0.24.0 – 03.11.2026

- Die Adressliste lässt sich sortieren: Ein Klick auf „Nr.“, „Name“ oder „Ort“ sortiert danach, ein zweiter dreht die Reihenfolge um; ein Pfeil am Spaltenkopf zeigt die Richtung. Umlaute stehen beim Grundbuchstaben, „Ärztehaus“ also bei A und nicht mehr hinter Z, und Groß- und Kleinschreibung zählen nicht. Adressen ohne Ort stehen am Ende. Der Export der Liste übernimmt die Reihenfolge.
- Neben der Kategorie filtert die Liste jetzt nach dem Ort („Alle Orte“). Verschiedene Schreibweisen wie „Überlingen“ und „überlingen“ gelten als ein Ort. Suche, Kategorie und Ort lassen sich kombinieren.
- Behoben: Der Export nach Excel und LibreOffice brach ab, wenn der Name der gewählten Kategorie oder des Orts einen Schrägstrich oder ein anderes in Blattnamen verbotenes Zeichen enthielt, etwa „Frankfurt/Main“.
- Behoben: Auf dem Handy hatten Adressen ohne Kategorie in der Liste unten eine leere Zeile.

## 0.23.0 – 03.11.2026

- Eigene Kategorien: Neben Kunde, Interessent und Lieferant legen Sie eigene an, etwa „Wartungsvertrag“ oder „Webdesign“, und eine Adresse kann mehrere davon haben. Sie wählen sie beim Bearbeiten der Adresse; eine neue tragen Sie dort direkt unter „Neue Kategorie“ ein. Jede Adresse behält ihre bisherige Kategorie.
- Auf der neuen Seite Adressen › Kategorien benennen Sie Kategorien um, löschen eigene und sehen, wie viele Adressen jede hat. Kunde, Interessent und Lieferant lassen sich umbenennen, aber nicht löschen.
- Die Adressliste filtert nach jeder Kategorie und zeigt alle Kategorien einer Adresse, auf dem Handy unter dem Namen.
- Der Import liest mehrere Kategorien je Zeile, getrennt durch Komma oder Semikolon, und legt unbekannte neu an; der Probelauf nennt sie vorher. Steht in der Datei keine, gilt die gewählte Kategorie oder „keine“.
- Export der Liste, Auskunft nach Art. 15 DSGVO, Gesamtexport (neue Tabelle `kategorien.csv`) und Datenpaket für die Betriebsprüfung enthalten alle Kategorien, und das Änderungsprotokoll verzeichnet Änderungen daran.

## 0.22.0 – 03.11.2026

- Mehrere Telefonnummern und E-Mail-Adressen je Adresse: Unter Telefon und E-Mail fügen Sie mit „Weitere Telefonnummer“ und „Weitere E-Mail-Adresse“ weitere hinzu, jeweils mit einer Bezeichnung wie „Mobil“, „Fax“ oder „Buchhaltung“, bis zu 20 je Adresse. Sie stehen in der Adressliste, auf der Seite der Adresse und im Export der Liste. Für Rechnungen und die XRechnung gilt weiter die Adresse im Feld „E-Mail“.
- Position: Bei Personen und beim Ansprechpartner einer Firma lässt sich die Position eintragen, etwa „Geschäftsführerin“. Bei einem Ansprechpartner steht dann „Geschäftsführerin bei …“ statt „Ansprechpartner bei …“, und die Firma nennt sie in ihrer Liste der Ansprechpartner.
- Die Suche in der Adressliste findet auch die weiteren E-Mail-Adressen, und die Warnung vor Dubletten beim Anlegen vergleicht sie mit. Hat eine Adresse nur eine weitere Telefonnummer, zeigt die Liste diese in der Spalte „Telefon“.
- Der Import erkennt Spalten wie „Mobil“, „Handy“, „Fax“ und „Position“ und übernimmt die weiteren Nummern und Adressen aus dem eigenen Export der Adressliste.
- Die Auskunft nach Art. 15 DSGVO und der Gesamtexport (neue Tabelle `telefon-email.csv`) enthalten die weiteren Nummern und Adressen, das Änderungsprotokoll verzeichnet Änderungen daran. Das Verzeichnis von Verarbeitungstätigkeiten nennt die Position; beim nächsten Herunterladen entsteht eine neue Fassung.

## 0.21.0 – 03.11.2026

- Ansprechpartner: Eine Person lässt sich einer Firma zuordnen (im Formular der Person unter „Ansprechpartner bei“). Die Firma zeigt ihre Ansprechpartner rechts auf ihrer Seite, mit Telefon und E-Mail; dort legen Sie mit „Ansprechpartner anlegen“ gleich einen neuen an. Bei der Person steht, zu welcher Firma sie gehört, in der Adressliste ebenso.
- Im Verlauf einer Firma stehen auch die Anrufe, Notizen und übrigen Einträge ihrer Ansprechpartner, jeweils mit deren Namen. Mit der Auswahl „ohne Ansprechpartner“ blenden Sie sie aus. „Nachfassen“ legt die Wiedervorlage bei der Person an, zu der der Eintrag gehört.
- Ansprechpartner ohne eigene Anschrift gelten in der Liste nicht mehr als „Anschrift unvollständig“.
- Die Auskunft nach Art. 15 DSGVO nennt bei einer Person die Firma, der Gesamtexport hat dafür die Spalte „Kundennummer der Firma“.

## 0.20.0 – 02.11.2026

- Adressen und Artikel lassen sich aus Excel (.xlsx), LibreOffice (.ods) oder einer CSV-Datei übernehmen: in der Liste der Adressen bzw. Artikel unter „Importieren“. Die Spalten erkennt Kontorfreund selbst bei seinen eigenen Exporten, bei Lexware Office und Google Kontakte und bei üblichen Namen wie „PLZ“ oder „E-Mail“; alles andere ordnen Sie per Auswahl zu.
- Vor der Übernahme zeigt ein Probelauf, was angelegt wird, welche Zeilen Fehler haben und welche Einträge es vermutlich schon gibt (gleiche E-Mail-Adresse oder gleicher Name am selben Ort, bei Artikeln gleiche Bezeichnung). Mögliche Dubletten überspringt Kontorfreund, wenn Sie nichts anderes wählen.
- Eine Zuordnung lässt sich unter einem Namen speichern; Dateien mit denselben Spalten erkennt Kontorfreund dann beim nächsten Mal selbst.
- Kunden- und Artikelnummern aus der Datei bleiben erhalten, wenn sie noch frei sind. Typische Eigenheiten von Excel gleicht der Import aus, etwa eine deutsche PLZ ohne die Null vorn, „Stk“ oder „h“ als Einheit und Preise wie „1.234,50 €“.
- Jede übernommene Adresse und jeder Artikel steht wie eine Eingabe von Hand im Änderungsprotokoll. Die Verfahrensdokumentation beschreibt den Import; beim nächsten Herunterladen entsteht eine neue Fassung.
- Der Quellcode liegt jetzt in der Organisation „Reimann IT & Web“ unter github.com/Reimann-IT-Web/kontorfreund; der Link in der Hilfe und im Installationsprogramm zeigt dorthin.

## 0.19.0 – 02.11.2026

- Sicherheitsprüfung nach OWASP ASVS 5.0, Stufe 2: Alle 253 Anforderungen sind durchgegangen und in `docs/sicherheit.md` festgehalten, mit Begründung, wo Kontorfreund bewusst abweicht. Daraus die folgenden Änderungen.
- Kennwörter: Kontorfreund lehnt jetzt auch Kennwörter ab, die aus Datenlecks bekannt sind (eine Liste mit 36 701 Einträgen im Programm, ohne Abfrage im Internet), und solche, die fast nur aus dem eigenen Namen, dem Firmennamen oder „Kontorfreund“ bestehen. Ihr bisheriges Kennwort bleibt gültig.
- Wer ein Konto vom Inhaber bekommt oder dessen Kennwort der Inhaber neu setzt, wählt bei der nächsten Anmeldung ein eigenes. Das gilt auch für den Prüfer.
- Unter „Mein Konto“ stehen die angemeldeten Geräte mit Browser und Uhrzeit; alle anderen lassen sich nach Eingabe des Kennworts abmelden. Der Inhaber kann einen Benutzer auf allen Geräten abmelden.
- Spätestens 12 Stunden nach der Anmeldung meldet Kontorfreund ab, auch wenn ständig gearbeitet wird; wie bisher auch nach 8 Stunden ohne Eingabe.
- Ein neues Kennwort oder eine geänderte Zwei-Faktor-Anmeldung meldet alle anderen Geräte ab. Die Zwei-Faktor-Anmeldung einzuschalten verlangt jetzt das Kennwort.
- Fünf falsche Kennwörter beim Bestätigen (Kennwort ändern, Zwei-Faktor-Anmeldung ausschalten, Geräte abmelden) sperren das Konto 15 Minuten, wie bei der Anmeldung.
- Das Protokoll verzeichnet jetzt auch Abmeldungen mit Grund, verweigerte Zugriffe, abgelehnte Formulare und das Ein- und Ausschalten der Zwei-Faktor-Anmeldung. Das Fehlerprotokoll schreibt zu jedem Eintrag Datum und Uhrzeit.
- Seiten und Belege bleiben nicht mehr im Zwischenspeicher des Browsers. Ein angehängtes Bild oder PDF zeigt Kontorfreund nur dann im Browser an, wenn der Inhalt zur Dateiendung passt, sonst gibt es die Datei als Download.
- Kleinere Härtungen: Anfragearten außer GET und POST lehnt das Programm ab, Telegram folgt keiner Umleitung, der Code zum Verbinden mit Telegram ist länger. Jedes Release enthält eine Stückliste aller Bibliotheken (SBOM).
- Die Verfahrensdokumentation beschreibt die neuen Regeln; beim nächsten Herunterladen entsteht eine neue Fassung.

## 0.18.0 – 02.11.2026

- Zugang für den Betriebsprüfer: Verlangt das Finanzamt bei einer Betriebsprüfung Zugriff auf Ihre Daten (§ 147 Abs. 6 AO), legen Sie unter Einstellungen › Benutzer › „Zugang für einen Betriebsprüfer“ ein Konto an, mit den Jahren der Prüfung und einem letzten Tag, höchstens ein Jahr voraus. Der Prüfer sieht nach der Anmeldung nur einen eigenen Bereich: Rechnungsausgangsbuch, Rechnungen mit Positionen, Zahlungen, Mahnungen, Eingangsrechnungen, Belege aus dem früheren Programm, die zugehörigen Adressen, das Änderungsprotokoll und die Verfahrensdokumentation, nur für diese Jahre. Er kann jede Tabelle durchsuchen und sortieren und die Belege öffnen, aber nichts ändern, nichts anlegen und keine anderen Bereiche aufrufen. Nach dem letzten Tag ist keine Anmeldung mehr möglich, auch eine offene Sitzung endet. Verlängern oder vorzeitig sperren können Sie den Zugang jederzeit; „So sieht es der Prüfer“ zeigt Ihnen vorher seine Ansicht.
- Die Verfahrensdokumentation beschreibt den Zugang für den Prüfer.

## 0.17.0 – 02.11.2026

- Dokumentation: Unter Einstellungen › Dokumentation erstellt Kontorfreund die Verfahrensdokumentation nach den GoBD, nach der das Finanzamt bei einer Betriebsprüfung fragt, und das Verzeichnis von Verarbeitungstätigkeiten nach Art. 30 DSGVO mit den technischen und organisatorischen Maßnahmen (Art. 32 DSGVO), beide als PDF. Was das Programm betrifft, schreibt Kontorfreund selbst und aus Ihren Einstellungen: wie Rechnungen entstehen, festgeschrieben, abgelegt, geprüft und gesichert werden, wer Zugang hat, welche Daten über Personen wofür gespeichert und wann sie gelöscht werden. Sie ergänzen ein paar Sätze zu Ihrem Betrieb, etwa wie Sie Kontoauszüge und Papierbelege aufbewahren, und kreuzen an, wie Rechner und Akten geschützt sind. Was noch fehlt, steht im Dokument als „Noch offen“.
- Jede Änderung ergibt beim Herunterladen eine neue Fassung mit Datum, Programmversion und den geänderten Abschnitten. Alle Fassungen bleiben in der Ablage, werden täglich mitgeprüft und gesichert und stehen im Gesamtexport.

## 0.16.0 – 02.11.2026

- Gesamtexport: Unter Datensicherung lädt „Gesamtexport herunterladen“ alle Daten und Belege in einer ZIP-Datei herunter, die sich ohne Kontorfreund öffnen lässt: je Tabelle eine CSV-Datei für Excel oder LibreOffice (Adressen, Artikel, Angebote, Auftragsbestätigungen und Rechnungen samt Positionen, Zahlungen, Mahnungen, Eingangsrechnungen, Altbelege, Verlauf, Dateien, Wiedervorlagen, Änderungsprotokoll und die eigenen Firmendaten), alle Belege und Dateien im Original und eine LIESMICH.txt, die erklärt, wie alles zusammenhängt. So bleiben Ihre Daten lesbar, auch wenn Sie einmal das Programm wechseln. Der Export ist nicht verschlüsselt; zum Wiederherstellen dient weiter die Datensicherung.

## 0.15.0 – 01.11.2026

- Aufbewahrungsfristen: Einmal im Jahr zeigt die Übersicht dem Inhaber, für wie viele Belege die Aufbewahrungsfrist abgelaufen ist (Rechnungen 8 Jahre, Angebote, Mahnungen und andere Geschäftsbriefe 6 Jahre, jeweils ab Ende des Jahres). Die neue Seite „Aufbewahrungsfristen“ unter Ablage listet sie nach Jahren; Sie wählen aus, was gelöscht wird, oder behalten alles. Gelöscht werden die Belege mit ihren Dateien und Zahlungen; im Änderungsprotokoll bleibt nur, wann wer etwas getan hat. Belege, auf die noch ein aufzubewahrender Beleg verweist, etwa eine spätere Mahnung oder Stornorechnung, bleiben. Gesperrte Adressen, deren Frist abgelaufen ist, lassen sich dort ebenfalls endgültig löschen. Ihre Entscheidung steht im Protokoll und gilt bis zum Jahresende.

## 0.14.0 – 01.11.2026

- Datenschutz: Jede Adresse hat für den Inhaber den neuen Knopf „Datenschutz“. Verlangt jemand Auskunft über seine Daten (Art. 15 DSGVO), lädt „Auskunft herunterladen“ eine ZIP-Datei herunter: ein Brief mit allen gespeicherten Angaben, Belegen, Zahlungen, Einträgen im Verlauf, Dateien, Wiedervorlagen und früheren Angaben samt den Informationen, die die DSGVO verlangt, dazu dieselben Daten maschinenlesbar (auskunft.json) und Kopien der Belege und Dateien.
- Verlangt jemand die Löschung (Art. 17 DSGVO) und gibt es zu ihm keine Belege, die noch aufbewahrt werden müssen, löscht „Endgültig löschen“ die Adresse mit Verlauf, Dateien, Wiedervorlagen und Entwürfen, auch Belege, deren Aufbewahrungsfrist abgelaufen ist. Im Änderungsprotokoll bleibt nur, wann wer etwas getan hat; Namen und Werte werden geschwärzt.
- Müssen Belege noch aufbewahrt werden (Rechnungen 8 Jahre, Angebote und Mahnungen 6 Jahre, jeweils ab Ende des Jahres), sperrt „Adresse sperren“ sie bis dahin (Art. 18 DSGVO): Sie erscheint in keiner Liste und Suche mehr, niemand kann sie ändern, und nur der Inhaber sieht sie unter Adressen bei „gesperrt“. Die Seite zeigt, welcher Beleg bis wann aufbewahrt werden muss.

## 0.13.0 – 01.11.2026

- Betriebsprüfung: Unter Auswertungen gibt es für den Inhaber den neuen Reiter „Betriebsprüfung“. Er erstellt das Datenpaket, das ein Prüfer des Finanzamts nach § 147 Abs. 6 AO verlangen kann: eine ZIP-Datei nach dem „Beschreibungsstandard für die Datenträgerüberlassung“ der Finanzverwaltung. Darin stehen die Beschreibung index.xml mit der zugehörigen Datei gdpdu-01-08-2002.dtd, Tabellen zu Rechnungsausgang, Rechnungspositionen, Zahlungen, Mahnungen, Eingangsrechnungen, Altbelegen und den beteiligten Adressen sowie alle Belege des Zeitraums als PDF und XML mit ihren Prüfsummen. Die Prüfsoftware der Finanzverwaltung liest das Paket ohne weitere Erklärung ein. Wählen Sie Jahr, Quartal oder Monat; für eine Prüfung über mehrere Jahre laden Sie je Jahr ein Paket herunter.

## 0.12.1 – 01.11.2026

- Behoben: Die tägliche Prüfung der Ablage konnte mit „database is locked“ scheitern, wenn Sie gerade arbeiteten. Sie hielt die Datenbank gesperrt, während sie die Prüfsummen aller Belege rechnete; schrieb in dieser Zeit eine Seite etwas, ließ sich das Ergebnis der Prüfung nicht speichern. Jetzt sperrt sie nur noch für das Speichern. Außerdem warten gleichzeitige Schreibzugriffe bis zu 20 Sekunden aufeinander, statt abzubrechen. Ihre Daten waren davon nicht betroffen; es fehlte nur das Ergebnis der betroffenen Prüfung.

## 0.12.0 – 01.11.2026

- Dateien an Adressen und Einträgen: Auf der Seite einer Adresse (Verlauf und Notizen) gibt es den Bereich „Dateien“. Verträge, Fotos, PDFs oder andere Dateien wählen Sie dort aus oder ziehen sie einfach hinein, auch mehrere auf einmal. An einen Anruf, eine E-Mail, eine Notiz oder einen Termin hängen Sie Dateien gleich beim Eintragen oder später auf der Seite des Eintrags. PDF und Bilder öffnen sich im Browser, alle anderen Dateien werden heruntergeladen; eine HTML-Datei wird nie im Browser ausgeführt. Höchstens 50 MB je Datei.
- Gelöschte Dateien holen Sie mit „Rückgängig“ sofort zurück. Endgültig entfernt werden sie nach 30 Tagen. Hochladen, Löschen und Zurückholen stehen im Protokoll.
- Die Dateien liegen im Datenordner unter „archiv/dateien“, je Adresse ein Ordner mit der Kundennummer, und sind damit in jeder Datensicherung enthalten.

## 0.11.0 – 01.11.2026

- Adressen und offene Posten herunterladen: Unter beiden Listen steht „Herunterladen als Excel, LibreOffice oder CSV“. Heruntergeladen wird genau die Liste, die Sie gerade sehen, also mit Suche, Kategorie, Archiv, Ansicht (offen, überfällig, bezahlt, alle) und Kunde. Die Adressen enthalten alle Felder bis zur Notiz, die offenen Posten Fälligkeit, Betrag, Bezahltes, Offenes, Stand und die letzte Mahnung.
- In CSV-Dateien bleiben Telefonnummern wie „+49 6131 12345“ unverändert. Bisher setzte Kontorfreund jedem Text, der mit Plus oder Minus beginnt, ein Hochkomma voran, damit Excel ihn nicht als Formel ausführt. Das gilt jetzt nur noch für Text, der mehr als Ziffern und Rechenzeichen enthält.

## 0.10.0 – 01.11.2026

- Artikel beim Tippen auswählen: In Rechnungen, Angeboten und Auftragsbestätigungen bietet das Feld Bezeichnung jeder Position Ihre Artikel mit Preis und Einheit an, sobald Sie zu tippen beginnen. Wählen Sie einen aus, übernimmt die Position Beschreibung, Einheit und Preis. Ein Preis, den Sie danach von Hand ändern, bleibt stehen. Das Menü „Artikel einfügen“ gibt es weiterhin.

## 0.9.0 – 01.11.2026

- Originale zurückholen: Findet die Prüfung der Ablage eine fehlende oder veränderte Datei, holt „Originale zurückholen“ (Ablage, nur für den Inhaber) das Original aus den Datensicherungen zurück, ohne die übrigen Daten anzufassen. Kontorfreund nimmt eine Datei nur, wenn ihre Prüfsumme stimmt, beginnt bei der neuesten Sicherung und legt eine veränderte Fassung in den Ordner „abweichungen“, statt sie zu löschen. Jede zurückgeholte Datei steht im Protokoll.
- Ort zur Postleitzahl: In Adressen und Firmendaten trägt Kontorfreund nach einer deutschen PLZ den Ort ein, solange Sie ihn nicht von Hand geändert haben. Teilen sich mehrere Gemeinden eine PLZ, stehen sie im Feld Ort zur Auswahl. Die Daten (aus OpenStreetMap) sind im Programm enthalten; es geht nichts ins Internet.

## 0.8.0 – 01.11.2026

- Tägliche Prüfung der Ablage: Einmal am Tag vergleicht Kontorfreund jede abgelegte Datei – Rechnungen samt XML, Angebote, Auftragsbestätigungen, Mahnungen, Eingangsrechnungen und die Belege aus dem bisherigen Programm – mit der Prüfsumme, die beim Ablegen gespeichert wurde. Fehlt eine Datei oder wurde sie außerhalb des Programms verändert, steht das auf der Übersicht, an der Ablage in der Seitenleiste und auf der Seite Ablage mit dem Hinweis, wie Sie das Original zurückbekommen. Jede neue Abweichung kommt ins Protokoll und, wenn eingerichtet, per Telegram. Unter Ablage lässt sich auch sofort prüfen.
- Die Prüfung läuft nach dem ersten Seitenaufruf des Tages im Hintergrund und, wenn Kontorfreund mit eingeschalteten Benachrichtigungen nur im Hintergrund läuft, auch ohne dass jemand eine Seite öffnet.

## 0.7.0 – 01.11.2026

- Auftragsbestätigungen: Sagt ein Kunde zu, machen Sie aus dem Angebot mit „Auftrag bestätigen“ eine Auftragsbestätigung mit denselben Positionen, oder Sie schreiben sie ohne Angebot neu (Angebote & Rechnungen → Auftragsbestätigungen). Auf Wunsch mit dem Zeitraum der Ausführung. Beim Fertigstellen bekommt sie eine Nummer aus einem eigenen Nummernkreis und wird als PDF abgelegt; danach lässt sie sich per E-Mail senden, kopieren und mit einem Klick in einen Rechnungsentwurf übernehmen, der Ausführung als Leistungszeitraum mitnimmt. Jeder Schritt lässt sich weiterhin überspringen.
- Auftragsbestätigungen stehen im Verlauf der Adresse und im Änderungsprotokoll.

## 0.6.0 – 01.11.2026

- Benachrichtigungen kommen jetzt kostenlos über Telegram statt per SMS. Unter Einstellungen → Benachrichtigungen legen Sie in drei Schritten einen eigenen Telegram-Bot an und verbinden ihn per QR-Code. Inhalt und Zeitpunkte wie bisher; Namen von Kunden und Lieferanten gehen nicht an Telegram, nur Titel der Wiedervorlagen, Rechnungsnummern und Beträge.
- Die SMS über seven.io sind entfernt: Kontorfreund unterstützt keine Dienste, die Geld kosten.

## 0.5.0 – 01.11.2026

- Mehrere Firmen: Unter Einstellungen → Firmen legen Sie eine weitere Firma an und wechseln zwischen ihnen, auch schon auf der Anmeldeseite. Jede Firma hat eigene Adressen, Rechnungen, Nummernkreise, Benutzer und Datensicherung in einem eigenen Ordner; die erste bleibt, wo sie ist. Beim Wechseln startet Kontorfreund in wenigen Sekunden neu, angemeldet bleibt man in jeder Firma. Sicherungen weiterer Firmen tragen die Firma im Dateinamen, damit sich an einem gemeinsamen Speicherort nichts verwechselt.
- Benachrichtigungen per SMS (Einstellungen → Benachrichtigungen, über seven.io): morgens eine Übersicht mit den Wiedervorlagen des Tages, nicht bezahlten Rechnungen und bald fälligen Eingangsrechnungen, vor Terminen eine Erinnerung. Mit Testnachricht. Steht nichts an, kommt keine SMS.
- Auf Wunsch startet Kontorfreund beim Anmelden an Windows im Hintergrund, damit SMS und die tägliche Sicherung auch ohne Doppelklick kommen.

## 0.4.0 – 01.11.2026

- Wiedervorlagen: Erinnerungen mit Fälligkeit und auf Wunsch Uhrzeit, zu einer Adresse, einem Angebot oder einer Rechnung, mit zuständigem Mitarbeiter. Die Übersicht zeigt fällige und die der nächsten sieben Tage, die Seitenleiste zählt die fälligen. Direkt aus jeder Liste auf morgen, um eine Woche oder einen Monat verschieben oder erledigen; erledigt mit einer Notiz zum Ergebnis.
- Verlauf je Adresse („Verlauf und Notizen“ in der Adressliste): Anrufe, E-Mails, Termine und Notizen in Sekunden eintragen; dazu stehen Angebote, Rechnungen, Zahlungen, Mahnungen, erledigte Wiedervorlagen, Eingangsrechnungen und die Belege aus dem bisherigen Programm von selbst in der Zeitleiste, filterbar nach Art. Aus jedem Eintrag lässt sich mit „Nachfassen“ eine Wiedervorlage anlegen.
- Auf den Seiten von Angeboten und Rechnungen gibt es einen Knopf „Wiedervorlage“.

## 0.3.1 – 01.11.2026

Ergebnisse einer Sicherheitsprüfung des gesamten Codes:

- Anhänge aus empfangenen E-Rechnungen bekommen beim Herunterladen die Endung ihres Dateityps, nicht die des Absenders. Ein präparierter Anhang „Rechnung.pdf.exe“ wird so zu „Rechnung.pdf.bin“ und startet nicht per Doppelklick.
- Exporte als Excel und CSV: Text, der mit „=“, „+“, „-“ oder „@“ beginnt, etwa ein Name aus einer fremden E-Rechnung, wird nicht mehr als Formel ausgeführt.
- E-Rechnungen mit einer Dokumenttyp-Definition werden jetzt in jeder Zeichenkodierung abgelehnt, nicht nur in UTF-8.
- Unter macOS und Linux ist der Datenordner nur noch für den eigenen Benutzer lesbar.
- Neuer Befehl `Kontorfreund entsperren` für den Notfall, etwa wenn der Inhaber das Telefon für die Zwei-Faktor-Anmeldung verloren hat.

## 0.3.0 – 01.11.2026

- DATEV-Export unter „Auswertungen“: alle Rechnungen, Stornos und Korrekturen eines Jahres, Quartals oder Monats als Buchungsstapel im DATEV-Format für den Steuerberater, auf Wunsch zusammen mit den Rechnungs-PDFs als ZIP. Kontenrahmen SKR 03 oder SKR 04, ein Debitorenkonto je Kunde oder ein Sammelkonto, Erlöskonten je Umsatzsteuer einstellbar. Vor dem Herunterladen zeigt eine Vorschau jede Buchung.
- Installationsprogramm und Hilfe nennen den Urheber Reimann IT & Web und die Lizenz AGPL-3.0; der Lizenztext liegt im Programmordner.

## 0.2.0 – 01.11.2026

- Rechnungsausgangsbuch unter „Auswertungen“: alle Rechnungen, Stornos und Korrekturen eines Jahres, Quartals oder Monats mit Kunde, Netto, Umsatzsteuer, Brutto, bezahltem und offenem Betrag. Die aus dem bisherigen Programm übernommenen Belege stehen mit dem gedruckten Betrag dabei.
- Export des Rechnungsausgangsbuchs als CSV, Excel (XLSX) und LibreOffice (ODS), mit echten Zahlen und Daten zum Weiterrechnen.

## 0.1.0 – 01.11.2026

Die erste Version zum Installieren.

**Installation**

- Windows: Installationsprogramm `Kontorfreund-Setup-0.1.0.exe`, ohne Administratorrechte. Kontorfreund startet aus dem Startmenü oder vom Desktop und öffnet sich im Browser.
- macOS und Linux: Programmordner als Archiv, gestartet mit `Kontorfreund`.
- Die Daten liegen getrennt vom Programm im Benutzerordner (Windows: `%LOCALAPPDATA%\Kontorfreund`). Ein Update bringt die Datenbank selbst auf den neuen Stand und sichert sie vorher, wenn die Datensicherung eingerichtet ist. Beim Deinstallieren bleiben die Daten erhalten.

**Funktionen**

- Adressen für Kunden, Interessenten und Lieferanten mit Dublettenprüfung und Archiv.
- Artikel und Leistungen mit Preisen, einzufügen in Angebote und Rechnungen.
- Angebote mit Gültigkeit und Antwort des Kunden; aus dem angenommenen Angebot wird mit einem Klick die Rechnung.
- Rechnungen als PDF/A-3 mit ZUGFeRD, auf Wunsch als XRechnung, mit GiroCode und Versand per E-Mail. Festgeschriebene Rechnungen sind unveränderbar; korrigiert wird per Stornorechnung oder Rechnungskorrektur.
- Kleinunternehmer nach § 19 UStG, Regelbesteuerung mit 19 % und Steuerschuldnerschaft nach § 13b UStG. Warnung vor den Umsatzgrenzen der Kleinunternehmer.
- Skonto und der Hinweis nach § 286 Abs. 3 BGB für Verbraucher.
- Offene Posten mit Zahlungen, Teilzahlungen, Skonto und Ausbuchen; Mahnwesen in drei Stufen mit Verzugszinsen nach § 288 BGB.
- Eingangsrechnungen: XRechnung und ZUGFeRD hochladen, lesbar anzeigen, dem Lieferanten zuordnen und unverändert aufbewahren.
- Ablage der aus dem bisherigen Programm übernommenen Belege.
- Anmeldung mit Kennwort und auf Wunsch Zwei-Faktor-Anmeldung, Konten für Mitarbeiter.
- Änderungsprotokoll: wer wann was geändert hat.
- Verschlüsselte Datensicherung, täglich und vor jedem Update, mit zweitem Speicherort und Wiederherstellung.
