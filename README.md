# PDF Werkbank

Eigener PDF-Editor, der komplett im Browser läuft: am Computer, auf dem iPad mit Apple Pencil und auf dem Handy. Keine Installation, kein Server: Die PDF wird lokal bearbeitet und nirgendwo hochgeladen.

## Starten

- **Online:** Unter *Settings → Pages* als Quelle **GitHub Actions** wählen (oder den Branch `main`). Danach läuft der Editor unter `https://<benutzer>.github.io/pdf-werkbank/`.
- **Lokal:** Repository klonen oder als ZIP laden und `index.html` im Browser öffnen.

Beim ersten Start wird ein Beispieldokument geladen. Eigene Dateien öffnest du über **Öffnen** oder per Drag & Drop ins Fenster.

## Neu in Version 2.3

- **Notenrechner:** Unter Studium › Module den Ziel-Gesamtschnitt eintragen – die Werkbank rechnet aus, welchen Schnitt du in den noch offenen Modulen (nach ECTS) brauchst, oder ob das Ziel schon sicher bzw. nicht mehr erreichbar ist.
- **Lernkarten aus der Vorlesung mit Sprungmarke:** Karten aus dem Transkript merken sich die Stelle der Aufnahme; beim Lernen spielt „Anhören“ genau diese Stelle ab.
- **Lerngruppe live:** Beim Modul „Live“ tippen – alle Skripte des Modulordners werden gemeinsam bearbeitbar und mit einem einzigen Link (plus QR-Code) geteilt. Wer ihn öffnet, bekommt das Modul samt Liste der gemeinsamen Dokumente.
- **Kleinunternehmer-Wächter:** Rechnungen › Steuer zeigt, wie viel der Grenze nach § 19 UStG genutzt ist (25.000 € Vorjahr bzw. im Gründungsjahr, 100.000 € laufendes Jahr); ab 90 % erscheint ein Hinweis in der Bibliothek und beim Erstellen von Rechnungen.
- **Export für den Steuerberater:** Ein ZIP mit DATEV-Buchungsstapel (EXTF, SKR03-Vorschlag), EÜR-Liste, Rechnungsausgangsbuch, Ausfüllhilfe und allen Rechnungs- und Beleg-PDFs des Jahres.
- **Angebote online annehmen:** „Online-Link“ beim Angebot erstellt eine Seite (`accept.html`), auf der der Kunde das Angebot ansieht und mit Namen annimmt oder ablehnt; die Antwort erscheint unter „Angebote“. Einmalig nötig: `supabase/offers.sql` im Supabase-SQL-Editor ausführen.
- **Texterkennung im Hintergrund:** Läuft jetzt mit Fortschrittsanzeige unten rechts, die Bibliothek bleibt bedienbar. Importierte Scans ohne Text werden automatisch durchsuchbar gemacht (abschaltbar in den Einstellungen).
- **Barrierefreiheit:** Automatische Prüfung (axe, WCAG 2 A/AA) ohne Fehler auf Bibliothek, Editor, Menü und den wichtigsten Dialogen; höherer Kontrast, wenn er im System eingestellt ist.
- **Android-Widget** „Heute“ und **TestFlight-Vorbereitung** für iOS (siehe README der App).

## Neu in Version 2.2

- **Lernplan:** Pro Modul Kapitel oder Themen eintragen (oder die Skripte aus dem Modulordner übernehmen). Die Werkbank verteilt sie auf deine Lerntage bis zur Prüfung, hält die letzten Tage zum Wiederholen frei und zeigt „Heute lernen“ in der Bibliothek. Abhaken, Lerntage wählen, als Kalenderdatei exportieren; die tägliche Erinnerung nennt die Themen des Tages.
- **Stundenplan abonnieren:** Kalender-Link (iCal/webcal) aus LSF, HISinOne, Stud.IP oder Outlook eintragen; der Plan aktualisiert sich alle 6 Stunden. In Desktop- und Android-App immer, im Browser nur, wenn der Hochschulserver es zulässt.
- **Probeklausur im Stil alter Klausuren:** Alte Klausuren (PDF) als Vorbild wählen – die KI übernimmt Aufgabentypen, Operatoren und Punkteverteilung und stellt neue Aufgaben zum Stoff.
- **Lerngruppe:** Ein Modul mit allen Skripten, Markierungen, Lernkarten und dem Stoffplan als eine Datei (`.lernmodul`) teilen; in der Bibliothek der anderen landet alles im passenden Modulordner.
- **Kontoauszug abgleichen:** CSV (Sparkasse, Volksbank, DKB, ING, Commerzbank, N26 …) oder CAMT.053 einlesen; Zahlungseingänge werden offenen Rechnungen zugeordnet (Rechnungsnummer im Verwendungszweck, sonst Betrag und Name) und nach Bestätigung als bezahlt markiert.
- **Stundenerfassung:** Uhr pro Kunde und Projekt starten (auch in der Bibliothek sichtbar), Zeiten nachtragen, auf Viertelstunden gerundet mit einem Klick abrechnen.
- **Angebot annehmen:** Angebote enthalten eine Auftragsbestätigung mit ausfüllbaren Feldern (Name, Ort/Datum, Unterschrift) und einem Link „Angebot per E-Mail annehmen“.
- **Englisch:** Rund 300 weitere Dialoge, Knöpfe und Meldungen übersetzt.
- **Schnellerer Start:** Selten gebrauchte Module, die Sync-Bibliothek und das englische Wörterbuch werden erst nach dem ersten Bild bzw. nur bei Bedarf geladen (Bibliothek auf langsamem Netz rund 20 % schneller benutzbar).
- **iPhone und iPad:** Die App-Pipeline baut zusätzlich eine iOS-App (siehe README der App).

## Neu in Version 2.1

- **Startseite:** `start.html` stellt die Werkbank mit Video, Bildern und Download-Links (neueste Version automatisch) vor.
- **Studium:** Semester und Module mit ECTS, Note, Prüfungstermin und Raum; Notenschnitt nach ECTS; jedes Modul bekommt auf Wunsch einen Ordner. Stundenplan als .ics (HISinOne, Stud.IP, Moodle, Outlook) einlesen, Wochenansicht. Läuft gerade eine Vorlesung, schlägt die Bibliothek „Mitschrift starten“ im richtigen Modulordner vor; Aufnahmen werden nach der Vorlesung benannt.
- **Lern-Erinnerungen:** täglich zur gewählten Uhrzeit, vor Prüfungen (eine Woche und einen Tag vorher) und vor Vorlesungen. In der Android-App auch bei geschlossener App, im Browser und am Desktop solange die Werkbank offen ist.
- **Handschrift durchsuchbar:** Nach einer Schreibpause wird Geschriebenes im Hintergrund gelesen (KI oder auf dem Gerät). Die Suche, die Bibliothekssuche und jedes andere PDF-Programm finden es (unsichtbarer Text in der gespeicherten PDF).
- **Büro:** Kunden-Adressbuch, Angebote mit „In Rechnung umwandeln“, wiederkehrende Rechnungen (monatlich bis jährlich, werden beim Öffnen vorgeschlagen), Rechnung per E-Mail (Desktop: direkt per SMTP, Zugangsdaten verschlüsselt; sonst Teilen-Menü oder Mail-Programm).
- **Ausfüllhilfe Anlage EÜR:** Einnahmen und Belege nach Kennzahlen (Formular 2025), Vorsteuer getrennt, Bewirtung 70/30, Hinweise zu GWG/AfA; als PDF oder CSV. Keine Steuerberatung.
- **Problem melden:** Fehler werden lokal mitgeschrieben (ohne Dokumentinhalte, Pfade gekürzt). Nach einem Fehler bietet die App einen Bericht an – als GitHub-Issue, E-Mail oder zum Kopieren.
- **Große PDFs:** Scrollen durch Hunderte Seiten ohne Ruckeln (Seitensuche per Binärsuche, kein Rendern beim schnellen Durchfliegen, Vorschaubilder gedrosselt).
- **English interface (beta):** ⋯ › Hilfe › „English interface“ bzw. Bibliothek › Einstellungen › Sprache. Menüs, Werkzeuge, Bibliothek und die wichtigsten Dialoge sind übersetzt, der Rest bleibt deutsch.
- **Handy:** Kopfzeile passt auf schmale Displays (360 px) in eine Zeile.

### Testen auf echten Geräten

Automatisch getestet wird in Chromium (Desktop- und Handy-Größe). Vor einem Release auf echten Geräten kurz prüfen:

- **iPad + Apple Pencil (Safari, als Web-App installiert):** Schreiben mit Druck, „Nur Pencil zeichnet“, Handballen auflegen, zwei Finger zoomen, Doppeltippen am Pencil, offline starten.
- **Android-App:** PDF aus Dateien öffnen, Speichern über Teilen, Foto einfügen (Zuschnitt), Erinnerung kommt bei geschlossener App, Aufnahme mit Bildschirm aus.
- **Windows:** Doppelklick auf PDF öffnet direkt, Speichern überschreibt (Sicherheitskopie), SmartScreen-Hinweis beim ersten Start, Rechnung per SMTP.
- **Mac (Apple-Chip und Intel):** Gatekeeper-Hinweis, Öffnen aus dem Finder, Trackpad-Zoom.
- **Große Datei:** 500+ Seiten öffnen, schnell scrollen, suchen, speichern.

## Neu in Version 2.0

- **Suche neu:** findet Treffer auch über Zeilenumbrüche und Silbentrennung, in eigenen Notizen und Textfeldern und in Vorlesungs-Transkripten. Trefferliste mit Zusammenhang, Optionen für Groß-/Kleinschreibung und ganze Wörter, Sprung in die Bibliothekssuche. In schmalen Fenstern klappt die Kopfzeile schrittweise ein; die Suche wird zum Symbol und öffnet sich über der Leiste.
- **Vorlesung als Transkript:** Chrome und Edge schreiben während der Aufnahme live mit. Ältere Aufnahmen werden auf dem Gerät mit Whisper verschriftlicht (einmalig ca. 80 MB) oder mit einem OpenAI-Schlüssel in der Cloud. Ein Klick auf einen Satz springt an die Stelle im Ton. Aus dem Transkript entstehen auf Wunsch eine Zusammenfassung als Seite oder Lernkarten.
- **Bibliothek fragen:** Die KI antwortet aus allen Dokumenten der Bibliothek, mit anklickbaren Quellen (Dokument und Seite). Es werden nur die passendsten Ausschnitte gesendet.
- **Anki und Lerngruppe:** Lernkarten als Anki-Stapel (.apkg, mit Lernstand) oder Text exportieren, aus Anki (.apkg), CSV oder Text importieren. Lernpakete (.wblern) mit Karten und Markierungen für Kommilitonen; doppelte Karten werden erkannt.
- **Rechnungsbuch:** Jede Rechnung aus dem Assistenten landet in „Rechnungen“ (Bibliothek): offen, überfällig, bezahlt. Zahlungserinnerung, 1. und 2. Mahnung per Klick als PDF. Export der Einnahmen-Überschuss-Rechnung (EÜR) als CSV, inklusive gescannter Belege.
- **Verträge auswerten:** Die KI fasst Laufzeit, Kündigungsfrist, Kosten, Pflichten und auffällige Klauseln zusammen; Fristen werden auf Wunsch Aufgaben mit Erinnerung.
- **Automatische Regeln:** Neue PDFs werden nach Name und Inhalt erkannt und automatisch per Texterkennung durchsuchbar gemacht, umbenannt, als Favorit markiert und in Ordner verschoben. In der Desktop-App kann ein Ordner (Scanner, Downloads) überwacht werden.
- **Gemeinsam bearbeiten:** Zeiger der anderen in Echtzeit; @Name in einer Notiz benachrichtigt die Person.
- **Android-App:** APK im Release; Speichern läuft über „Teilen“. Fotos werden beim Einfügen automatisch zugeschnitten und gerade gerückt.
- **Versionen:** Versionen mit Namen speichern und mit dem aktuellen Stand vergleichen (neu, geändert, entfernt je Seite).
- **Einführung** für neue Nutzer (⋯ › Hilfe › Einführung).

## Neu in Version 1.9

- **Zitieren und Literaturliste:** Quellenangabe pro Dokument (DOI oder ISBN werden automatisch nachgeschlagen). Eine Markierung antippen und „Zitieren“ kopiert den Text mit Beleg und echter Buchseite (APA, Harvard, deutsche Zitierweise, IEEE). In der Bibliothek entsteht daraus die Literaturliste, auch als BibTeX oder für Zotero/Citavi.
- **Probeklausur:** Die KI stellt aus dem Skript, bestimmten Seiten oder deinen Markierungen eine Klausur mit Multiple Choice und offenen Fragen zusammen, mit Zeitlimit. Danach korrigiert sie mit Teilpunkten, gibt eine Note und zeigt schwache Themen; Fehler werden auf Wunsch Lernkarten. Ohne KI entsteht die Klausur aus den Lernkarten.
- **Mindmap:** Kapitel aus den Überschriften, dazu deine Markierungen und Notizen. Antippen springt zur Seite; mit KI gibt es Kapitel-Zusammenfassungen (einzeln oder alle als neue Seite). Export als Bild.
- **Lernstatistik und Pomodoro:** Lernzeit pro Tag und Dokument, Serie, wiederholte Karten, Probeklausuren. Pomodoro-Timer (25/5 oder 50/10) mit Ton und Benachrichtigung, läuft über Dokumente hinweg.
- **Formel als LaTeX:** Rahmen um eine gedruckte oder handschriftliche Formel ziehen; die KI liefert LaTeX mit Vorschau, kopierbar auch als MathML für Word.
- **E-Rechnung:** Der Rechnungsassistent erstellt ZUGFeRD 2 (EN 16931) als PDF/A-3 mit eingebetteter factur-x.xml, für Behörden zusätzlich XRechnung 3.0 (mit Leitweg-ID). Geprüft mit dem offiziellen EN-16931- und XRechnung-Regelwerk. Eingehende E-Rechnungen (ZUGFeRD, XRechnung CII und UBL) werden lesbar angezeigt, mit GiroCode und CSV für die Buchhaltung.
- **Serienbrief:** Platzhalter wie {Name} in Textfeldern plus Tabelle (CSV oder Excel) ergeben eine PDF mit allen Briefen oder eine Datei je Zeile. Vorschau direkt im Dokument.
- **Belege scannen:** Kassenbon fotografieren, er wird automatisch zugeschnitten, entzerrt und als Seite abgelegt. Händler, Datum, Betrag und Mehrwertsteuer werden erkannt (KI oder Texterkennung auf dem Gerät). Export als CSV. In der Bibliothek: „Neu › Belegmappe“.
- **Stapelverarbeitung:** Viele PDFs auf einmal: Texterkennung, Verkleinern, Wasserzeichen, Seitenzahlen, PDF/A, Passwort, Umwandeln in Word/Text/Bilder, Zusammenführen und Umbenennen nach Inhalt ({datum} {art} {titel} {nr} oder per KI).
- **PDF/A und Barrierefreiheit:** Speichern als PDF/A-2b (Schriften werden eingebettet, Standardschriften durch maßgleiche freie Schriften ersetzt, sRGB-Profil, XMP). Prüfung auf Titel, Sprache, Text, Lesezeichen, Tags, Unicode und Kontrast, mit Ein-Klick-Korrekturen.

## Neu in Version 1.8

- **Vorlesung aufnehmen:** Mikrofon im Kopfbereich. Jede Notiz und Markierung merkt sich die Stelle in der Aufnahme. Beim Abspielen springt ein Tipp auf die Notiz zur passenden Sekunde; noch nicht Geschriebenes wird ausgegraut. Aufnahmen landen in der Bibliothek, in .werkbank-Dateien und im Sync.
- **Lernkarten und Quiz:** Aus Markierungen entstehen Lückentexte, ein Kommentar daran wird zur Frage. Mit eingerichteter KI auch Frage-Antwort-Karten. Wiederholung im passenden Abstand, fällige Karten zeigt die Bibliothek unter „Lernen und Aufgaben".
- **Bibliothek durchsuchen aus dem Editor:** Strg+Umschalt+F sucht in allen Dokumenten und öffnet den Treffer.
- **Zweites Dokument daneben:** Ein weiteres PDF aus der Bibliothek oder vom Gerät nebeneinander anzeigen.
- **Handschrift in Text:** Freihand-Striche auswählen und in Text umwandeln (KI, sonst Texterkennung).
- **Digitale Signatur:** Eigenes Zertifikat (.p12/.pfx) laden oder ein persönliches erzeugen, PDF signieren (PKCS#7, SHA-256) und vorhandene Signaturen prüfen.
- **Umwandeln:** PDF in Word (.docx mit Überschriften, Tabellen, Bildern), Excel (.xlsx), Bilder (PNG/JPG als ZIP) oder Text.
- **Vorlagen:** Rechnung und Angebot mit Assistent (fortlaufende Nummern, Kleinunternehmer nach § 19 UStG), Besprechungsprotokoll, Cornell-Notizen, Lernplan, Wochenplaner, Stundenplan, To-do-Liste.
- **Inhaltsverzeichnis und Kopf-/Fußzeilen:** Verzeichnis aus erkannten Überschriften mit Links; Kopf- und Fußzeilen mit Platzhaltern wie {seite}, {seiten}, {datum}.
- **Aufgaben aus Kommentaren:** „[ ]", „TODO" oder „bis Freitag" in einer Notiz machen sie zur Aufgabe mit Fälligkeit. Erinnerungen und Export als .ics für den Kalender.

## Neu in Version 1.7

- **Cloud-Dienste:** Neben Google Drive jetzt auch **Dropbox**, **iCloud Drive**, **WebDAV** (Nextcloud, ownCloud, MagentaCLOUD, GMX, WEB.DE, pCloud, Strato HiDrive, NAS) und **jeder Ordner** (z. B. ein synchronisierter Cloud-Ordner oder USB-Stick). Jeder Dienst sichert die Bibliothek automatisch als PDFs in „PDF Werkbank“, mehrere gleichzeitig. Alles unter *Cloud-Dienste* unten links in der Bibliothek.
- **Aus der Cloud öffnen und dorthin speichern:** Datei-Browser für alle verbundenen Dienste, im Editor (⋯ › Datei) und in der Bibliothek (Neu › *Aus der Cloud importieren*, Auswahl › Wolke).
- **Anmelden mit Apple, Microsoft oder Google** für den Sync (siehe unten).
- **Texterkennung (OCR):** Scans und Fotos werden durchsuchbar, markierbar und vorlesbar. Läuft lokal mit [Tesseract](https://github.com/naptha/tesseract.js), in der Desktop-App auch offline.
- **Formulare erstellen:** Textfelder, mehrzeilige Felder, Kontrollkästchen, Auswahllisten, Datum und Unterschriftsfelder als echte PDF-Formularfelder. *Formular erkennen* macht aus Linien (`_____`) und Kästchen automatisch Felder.
- **Suchen und schwärzen:** Begriffe, E-Mail-Adressen, Telefonnummern, IBANs, Geldbeträge und Daten im ganzen Dokument finden und auf einmal endgültig schwärzen.
- **Vergleichen:** Zwei Fassungen nebeneinander, Wort für Wort, Entferntes rot, Neues grün, Liste aller Änderungen. Mit dem Original, einer Datei, einem Bibliotheks- oder Cloud-Dokument.
- **PDF verkleinern:** Fotos und Scans werden in drei Stufen verkleinert und neu komprimiert, Text und Markierungen bleiben.
- **Seitenübersicht:** Alle Seiten im Raster, mehrere auswählen, per Ziehen (auch mit dem Finger) sortieren, drehen, duplizieren, löschen, extrahieren.
- **Stapel-Werkzeuge in der Bibliothek:** Mehrere Dokumente auswählen → zusammenführen, vergleichen, verkleinern oder Texterkennung für alle.
- **Aufgeräumt:** Das ⋯-Menü ist in Gruppen sortiert (Datei, Teilen, Einfügen, Seiten, Werkzeuge, Ansicht), dazu die Übersicht **Alle Werkzeuge** mit Suche. Die Befehlspalette (Strg+K) findet jetzt auch alle Menüpunkte.

## Neu in Version 1.6

- **Gemeinsam bearbeiten per Link:** In der Bibliothek (⋯ am Dokument) oder im Editor (⋯ › *Gemeinsam bearbeiten*) einen Link erstellen und per Nachricht, Mail oder QR-Code verschicken. Wer ihn öffnet, arbeitet im Browser mit – ohne Konto, ohne App. Änderungen aller erscheinen in Sekunden, gleichzeitige Änderungen an verschiedenen Stellen bleiben beide erhalten, Avatare zeigen, wer gerade da ist und auf welcher Seite. Wahlweise „nur ansehen“. Der Link lässt sich jederzeit beenden. Einrichtung: einmal [`supabase/share.sql`](supabase/share.sql) ausführen (siehe unten).
- **Eigenes Dateiformat `.werkbank`:** ⋯ › *Als Werkbank-Datei speichern*. Enthält Original-PDFs und den kompletten Bearbeitungsstand (Ebenen, Live-Graphen, Tabellen, Lesezeichen, Formulare) – der Empfänger kann alles weiter bearbeiten, statt nur eine flache PDF zu bekommen. Öffnen per Doppelklick (Desktop-App), über *Öffnen* oder durch Ziehen in die Bibliothek.
- **Live-Graphen im Dokument:** Im Rechner *Live-Graph einfügen*. Der Graph bleibt bearbeitbar (Doppelklick): Formeln, Regler für Parameter (`a = 2`), Ausschnitt, Grad/Bogenmaß. Beim Export wird er scharf eingebettet.
- **Rechner mit Statistik und Verteilungen:** `median`, `var`, `sd`, `binompdf/binomcdf`, `poissonpdf`, `normpdf/normcdf/invnorm`, `erf`, `clamp`, `lerp`, `frac` u. a.; Dezimalkomma wird erkannt (`round(2,345; 2)`).
- **Tabellen:** ⋯ › *Tabelle einfügen*. Zellen mit `|` trennen oder direkt aus Excel/Numbers einfügen, Kopfzeile, Zebra-Streifen, Zahlen rechtsbündig. Im Export echter, durchsuchbarer Text.
- **Präsentieren:** Vollbild, eine Seite pro Bildschirm, ← → / Leertaste / Klick blättern, `L` Laserpointer, `B` schwarz, `W` weiß, `Esc` beenden.
- **Vorlesen** ab der aktuellen Seite mit den Stimmen des Systems (Tempo umschaltbar), **Diktieren** in ein Textfeld (Browser; in der Desktop-App die Diktierfunktion des Systems).
- **QR-Code einfügen** (z. B. Link zum gemeinsamen Dokument), **Versionsverlauf** für Bibliotheksdokumente (automatische Zwischenstände, mit einem Klick zurück), **Sepia-Lesefarbe**, **Dokument-Statistik** (Wörter, Lesezeit, Elemente) und **Markierungen und Kommentare als Text** mit Seitenzahlen.
- **Stabilität:** Doppelklick auf ausgewählte Graphen/Tabellen funktioniert zuverlässig; Sync lädt den Bearbeitungsstand mit Wiederholung, statt ihn bei einem kurzen Netzfehler zu verwerfen; gleichzeitige Änderungen beim gemeinsamen Bearbeiten werden gegen den neuesten lokalen Stand zusammengeführt.

## Neu in Version 1.5

- **Standard-PDF-Programm (Desktop-App):** PDF Werkbank meldet sich bei Windows und macOS als PDF-Programm an. In der Bibliothek (Einstellungen › App oder Hinweis beim Start) bzw. am Mac unter *Hilfe › Als Standard-PDF-Programm festlegen*. Windows 10/11 lässt Apps den Standard nicht selbst setzen: Die App öffnet dafür die passende Einstellungsseite, dort PDF Werkbank wählen.
- **Dateien direkt bearbeiten wie in Acrobat:** Doppelklick auf eine PDF öffnet sie in einem eigenen Fenster, `Strg/⌘+S` speichert in dieselbe Datei, *Speichern unter …* im ⋯-Menü. Mehrere PDFs gleichzeitig in eigenen Fenstern. Wer lieber importiert: Einstellungen › App › „Doppelklick auf eine PDF“.
- **Sicher speichern:** Erst in eine Zwischendatei schreiben, dann austauschen (keine halb geschriebenen PDFs), vor dem ersten Überschreiben eine Sicherheitskopie des Originals (die letzten 30), Nachfrage beim Schließen mit ungespeicherten Änderungen, Wiederherstellen nach einem Absturz.
- **Stabilität:** abgestürzte oder hängende Ansichten werden wiederbelebt, Fehler landen in einem Protokoll (Einstellungen › App › Fehlerprotokoll kopieren), Warnung bei knappem Speicher.
- **Schneller bei großen PDFs:** Seiten werden parallel geladen, gerendert wird nach Nähe zum Sichtbereich mit begrenzter Parallelität, nicht mehr sichtbare Seiten geben ihren Grafikspeicher sofort frei (wichtig fürs iPad).
- **Zuletzt geöffnet** im Dock (Mac) und in der Sprungliste der Taskleiste (Windows).

## Neu in Version 1.4

- **KI-Assistent im Editor** (Knopf ✦ oben oder Taste `Y`): Dokument oder Seite zusammenfassen, einfach erklären, Lernkarten und Quiz erstellen, Aufgaben und Termine finden, übersetzen, Handschrift in Text umwandeln, freie Fragen mit Seitenangaben (antippen springt zur Seite). Antworten lassen sich kopieren oder als Notiz, Text oder neue Seite einfügen.
  - **Mit ChatGPT anmelden** (nur Desktop-App): nutzt dein Plus- oder Pro-Abo über OpenAIs „Sign in with ChatGPT“ für Open-Source- und lokale Apps. Das Limit je App stellst du in den ChatGPT-Einstellungen ein.
  - **Eigener API-Schlüssel** (Webseite und App): OpenAI oder Claude, Bezahlung pro Nutzung. Der Schlüssel bleibt auf dem Gerät (Desktop: verschlüsselt im System-Schlüsselbund).
  - Ein **Claude-Abo** (Pro/Max) lässt sich nicht anbinden: Anthropic erlaubt die Abo-Anmeldung seit Februar 2026 nur in den eigenen Apps. Für Claude bleibt der API-Schlüssel.
  - Gesendet werden nur der Text des Dokuments bzw. der Seite und, wo nötig (Handschrift, Scans), ein Bild der Seite.
- **Schnellleiste an markiertem Text:** Farbe wechseln, Kommentar, kopieren, mit KI erklären oder übersetzen. An eigenen Textfeldern: Rechtschreibung mit KI korrigieren.
- **Aufgeräumte Werkzeugleiste:** Ähnliche Werkzeuge sind gruppiert (PDF bearbeiten, Markieren, Formen, Stempel, Bild/Unterschrift). Ecke antippen, lange drücken oder Rechtsklick öffnet die Gruppe. Abschaltbar unter *Einstellungen → Ansicht*.
- **Schlanke Kopfzeile** für Dokumente aus der Bibliothek (Name und Sicherungsstatus vorn, Öffnen/Anhängen im ⋯-Menü).
- **Einstellungen an einem Ort:** In der Bibliothek unten links (Darstellung, KI, Sync und Backup, App), im Editor unter ⋯ → *Einstellungen* (Dokument, Kommentare, Messen, Ansicht, KI).
- **Hell- und Dunkelmodus** wählbar (oder wie das System).
- **Weiterlesen:** Die zuletzt geöffneten Dokumente stehen oben in der Bibliothek, mit Lesefortschritt.

## Neu in Version 1.3

- **Flüssiges Zoomen auf Tablets:** Pinch-Zoom läuft jetzt über die Grafikkarte und folgt den Fingern ohne Ruckeln, erst am Ende wird scharf neu gerendert. **Doppeltipp** wechselt zwischen Seitenbreite und Vergrößerung. Beim Drehen des iPads bleibt „Seitenbreite“ erhalten, Zoom bis 600 %. Am Mac funktioniert der Trackpad-Pinch auch in Safari.
- **Backup einstellbar:** Google Drive sichert wahlweise *nach jeder Änderung*, *höchstens stündlich*, *beim Schließen eines Dokuments*, *einmal am Tag* oder *nur manuell*. Einzelne Ordner lassen sich ausnehmen, auf dem Handy auf Wunsch nur im WLAN.
- **Sync einstellbar:** sofort (live), alle 5, 15 oder 60 Minuten oder nur über „Jetzt synchronisieren“.
- **16 Schriftarten:** neben Helvetica, Times und Courier jetzt Roboto, Open Sans, Inter, Montserrat, Nunito, Merriweather, Lora, Playfair Display, JetBrains Mono und die Handschriften Caveat, Dancing Script, Patrick Hand und Permanent Marker. Sie werden beim Speichern als Teilmenge in die PDF eingebettet und sehen überall gleich aus.
- **Werkzeugleiste anpassen:** Werkzeuge ein- und ausblenden, Reihenfolge ändern, Trennlinien setzen, fertige Vorlagen („Schreiben und Lernen“, „PDF bearbeiten“, „Formulare und Verträge“). Das **⋯**-Menü ist jetzt nach Datei, Ansicht, Seite und Export gegliedert.
- **Stift-Favoriten:** Stiftart, Farbe, Stärke und Deckkraft mit einem Tipp; eigene Favoriten mit „+“, entfernen durch Gedrückthalten.
- **Formen:** Rechteck und Ellipse hell oder voll gefüllt, Linien, Pfeile und Formen gestrichelt oder gepunktet.
- **Textausrichtung:** links, zentriert oder rechtsbündig.
- **Weiterlesen:** Jedes Dokument öffnet auf der zuletzt gelesenen Seite, das Cover zeigt den Lesefortschritt.
- **Mit Passwort speichern:** PDF mit AES-256 verschlüsseln, Drucken, Kopieren und Bearbeiten einzeln erlauben.
- **Fotos und Scans:** Bilder oder Kamera direkt als Seiten einfügen bzw. als neues Dokument anlegen, auf Wunsch mit Scan-Aufbereitung (Papier weiß, Schrift kräftig).
- **ZIP-Export:** mehrere Dokumente oder ganze Ordner (mit Unterordnern) als ZIP herunterladen.
- **Seiten aus der Bibliothek einfügen:** Seiten aus einem anderen Dokument übernehmen, z. B. „1-3, 5“.
- **Tastenkürzel-Übersicht:** `?` zeigt alle Kürzel und Touch-Gesten.
- **Cover-Größe:** Regler über den Dokumenten, Pinch oder `Strg` + Mausrad.

Seit 1.2: Volltextsuche über alle PDFs, Befehlspalette (`Strg+K`/`⌘K`), Laserpointer (J), Notizbuch-Vorlagen (Cornell, To-do, Woche, Millimeter, Noten), Link teilen, automatische Updates, „Teilen → PDF Werkbank“ auf Android, geschützte Vorlesungsfolien bearbeiten.

## Bibliothek und Sync

Unter **`library.html`** (Knopf ganz links im Editor) liegt die Bibliothek, aufgebaut wie bei GoodNotes:

- **Ordner und Unterordner** mit 12 Farben und 32 Symbolen, Ordnerbaum in der Seitenleiste
- Dokumente als **Cover mit Vorschau**, Kachel- oder Listenansicht, Sortierung, Suche über alle Ordner
- **Zuletzt geöffnet**, **Favoriten**, **Papierkorb** mit Wiederherstellen
- **Neues Notizbuch** (blanko, liniert, kariert, punktiert; A4, A5, Letter; mit farbigem Deckblatt)
- PDFs importieren per Knopf oder Drag & Drop, Elemente per Drag & Drop in Ordner verschieben, Mehrfachauswahl
- Dokumente aus der Bibliothek werden im Editor **automatisch gesichert**, mit allen Markierungen, Kommentaren und Änderungen (bleibt bearbeitbar, „Exportieren“ erzeugt die PDF-Datei)

**Sync zwischen Webseite und Desktop-App** ([pdf-werkbank-app](https://github.com/conlog06/pdf-werkbank-app)) läuft über ein kostenloses [Supabase](https://supabase.com)-Projekt:

1. Bei Supabase ein Projekt anlegen.
2. Im Dashboard unter **SQL Editor** den Inhalt von [`supabase/schema.sql`](supabase/schema.sql) ausführen. Das legt Tabelle, Dateispeicher und Zugriffsregeln an (jeder sieht nur seine eigenen Daten).
3. Unter **Project Settings → API** die *Project URL* und den *anon public key* in [`js/config.js`](js/config.js) eintragen und pushen. Alternativ in der Bibliothek unten links unter **Sync** eintragen.
4. Optional: unter **Authentication → Providers → Email** „Confirm email“ ausschalten, dann entfällt die Bestätigungsmail.
5. In der Bibliothek unten links **Konto erstellen** bzw. **Anmelden**. Auf jedem weiteren Gerät mit demselben Konto anmelden.

Abgeglichen werden Ordner (Name, Farbe, Symbol), Dokumente samt Bearbeitungsstand, Favoriten, Papierkorb und „Zuletzt geöffnet“. Änderungen anderer Geräte kommen live an. Offline geht alles weiter und wird beim nächsten Online-Sein nachgeholt. Wurde dasselbe Dokument auf zwei Geräten gleichzeitig geändert, bleibt die eigene Fassung als „Konflikt“-Kopie erhalten.

### Gemeinsam bearbeiten einrichten

Einmal im Supabase-Dashboard unter **SQL Editor** den Inhalt von [`supabase/share.sql`](supabase/share.sql) ausführen (kann gefahrlos mehrfach laufen). Das legt die Tabelle `wb_shares`, die Funktionen für den Zugriff per Link und den öffentlichen Speicher `werkbank-share` an. Wer einen Link erstellt, muss in der Bibliothek angemeldet sein; Gäste brauchen kein Konto. Gelesen und geschrieben wird nur über den geheimen Link-Token (18 Zeichen), beim Beenden wird der Link ungültig und die hochgeladenen PDFs werden gelöscht.

## Google Drive (automatisches Backup)

Wie bei GoodNotes: Jedes Dokument der Bibliothek liegt automatisch als PDF mit allen Markierungen in Google Drive, unter **Meine Ablage › PDF Werkbank** in derselben Ordnerstruktur. Je nach Einstellung (im Drive-Dialog unter *Automatisch sichern*) wird die PDF nach jeder Änderung, stündlich, beim Schließen, täglich oder nur manuell aktualisiert, Umbenennen und Verschieben ziehen mit, Gelöschtes wandert in den Drive-Papierkorb. Die Werkbank sieht nur Dateien, die sie selbst angelegt hat (Bereich `drive.file`).

- **Desktop-App:** einmal im Browser anmelden, danach läuft das Backup dauerhaft im Hintergrund.
- **Webseite:** Google erlaubt im Browser nur Anmeldungen für eine Stunde. Danach zeigt die Bibliothek „Anmeldung abgelaufen“, ein Tipp darauf setzt das Backup fort.

**Einrichten (einmalig, kostenlos):**
1. [Google Cloud Console](https://console.cloud.google.com/) → neues Projekt „PDF Werkbank“.
2. *APIs & Dienste → Bibliothek* → **Google Drive API** aktivieren.
3. *Google Auth Platform* (OAuth-Zustimmungsbildschirm): App-Name und E-Mail eintragen, Zielgruppe **Extern**. Unter *Datenzugriff* den Bereich `…/auth/drive.file` hinzufügen. Unter *Zielgruppe* auf **App veröffentlichen** (sonst läuft die Anmeldung der Desktop-App nach 7 Tagen ab; für `drive.file` ist keine Prüfung durch Google nötig).
4. *Clients → Client erstellen* → Typ **Webanwendung**, unter *Autorisierte JavaScript-Quellen* `https://conlog06.github.io` eintragen. Die Client-ID kommt in [`js/config.js`](js/config.js) als `googleClientId`.
5. Noch einen Client → Typ **Desktop-App**. Die Client-ID kommt in `js/config.js` als `googleDesktopClientId`. Den **Clientschlüssel** im Repo *pdf-werkbank-app* unter *Settings → Secrets and variables → Actions* als `GOOGLE_DESKTOP_SECRET` speichern (nicht ins Repo schreiben).
6. In der Bibliothek unten links auf **Google Drive** tippen und verbinden.

## Cloud-Dienste einrichten

**Dropbox** braucht eine kostenlose App-Registrierung (einmalig, ohne Geheimnis):

*Dropbox:*
1. [Dropbox App Console](https://www.dropbox.com/developers/apps) → *Create app* → *Scoped access*, **Full Dropbox**, Name „PDF Werkbank“.
2. *Permissions:* `files.content.write`, `files.content.read`, `account_info.read` → *Submit*.
3. *Settings → Redirect URIs:* `https://conlog06.github.io/pdf-werkbank/library.html` und `http://localhost:53682/`. *Allow public clients (Implicit Grant & PKCE)* auf **Allow**.
4. Den **App key** (nicht das Secret) in `js/config.js` als `dropboxAppKey` eintragen.

**iCloud Drive:** Apple bietet keine Schnittstelle für fremde Apps. Die Desktop-App findet den iCloud-Drive-Ordner selbst (Mac; Windows mit „iCloud für Windows“), in Chrome und Edge wählt man ihn einmal aus. iCloud lädt die PDFs von dort hoch. Auf iPhone und iPad: ⋯ › *Teilen* › *In Dateien sichern*.

**WebDAV / Nextcloud:** Nichts einzurichten, Adresse, Benutzer und (App-)Passwort im Dialog eintragen. Im Browser muss der Server Zugriffe von anderen Seiten (CORS) erlauben; die Desktop-App verbindet sich immer.

**Anmelden mit Apple, Microsoft oder Google (Sync):** Im Supabase-Dashboard unter *Authentication → Sign In / Providers* den Anbieter einschalten (Microsoft = „Azure“, braucht eine eigene App-Registrierung im Azure-Portal; Google mit einem Web-Client; Apple braucht ein Apple-Developer-Konto). Unter *URL Configuration → Redirect URLs* `https://conlog06.github.io/pdf-werkbank/library.html` und `http://localhost:53682/` erlauben. Dann in `js/config.js` z. B. `authProviders: ['apple', 'azure', 'google']`.

## iPad und Apple Pencil

- **Pencil-Erkennung:** Sobald der Pencil das erste Mal die Seite berührt, schaltet die Werkbank auf **„Nur Pencil zeichnet“**. Dann zeichnet nur der Pencil, Finger scrollen und zoomen, und der aufgelegte Handballen hinterlässt keine Striche. Der Schalter „Nur Pencil“ in der Eigenschaftsleiste (oder im **⋯**-Menü) stellt um, die Einstellung bleibt gespeichert.
- **Druckstärke:** Der Füller wird dicker, je fester du drückst. Alle Zwischenpunkte des Pencil (bis 240 Hz) fließen ein, die Linien bleiben dadurch glatt.
- **Hover-Vorschau:** Auf iPads mit Hover-Unterstützung zeigt ein Kreis vor dem Aufsetzen, wo und wie breit Stift oder Radierer treffen.
- **Gesten:** zwei Finger tippen = rückgängig, drei Finger tippen = wiederholen, zwei Finger ziehen = zoomen und verschieben, Doppeltipp = Seitenbreite / Vergrößern.
- **Layout:** Im Hoch- und Querformat bleiben die Werkzeuge erreichbar. Seitenfunktionen wandern ins **⋯**-Menü.
- **Teilen:** Im **⋯**-Menü sendet „Teilen …“ die fertige PDF an *Dateien*, Mail, AirDrop oder andere Apps.

Als App installieren: die Online-Version in Safari öffnen, *Teilen → Zum Home-Bildschirm*. Danach startet sie im Vollbild und funktioniert auch offline.

## Auf dem Handy

- Die Werkzeugleiste sitzt unten, in Reichweite des Daumens. Seitenfunktionen, Wasserzeichen, Export usw. stehen im **⋯**-Menü.
- **Zwei Finger** zoomen und verschieben die Seite, auch während ein Zeichenwerkzeug aktiv ist. **Ein Finger** zeichnet, wählt aus oder verschiebt das berührte Element.

## Funktionen

**Inhalte der PDF direkt bearbeiten**
- **Inhalte (M):** Texte, Flächen, Bilder und Icons der PDF antippen oder mit einem Rahmen auswählen. Dann:
  - **verschieben:** in die Auswahl tippen und ziehen, oder mit den Pfeiltasten (`Umschalt` = 10 pt)
  - **skalieren:** am Eckgriff ziehen
  - **drehen:** mit den Dreh-Knöpfen in der Leiste um 90°
  - **entfernen:** mit `Entf`. Der Hintergrund bleibt erhalten, es entsteht kein weißer Kasten.
  - **Ebenen:** ganz nach vorne oder ganz nach hinten legen. Ein seitenfüllendes Hintergrundbild bleibt dabei hinten.
  - **hervorheben:** Auswahl mit dem Textmarker markieren, der Text der Elemente landet in der Kommentarliste.
- **Hilfslinien:** Beim Verschieben rasten Elemente an Seitenrand, Seitenmitte und an Kanten anderer Elemente ein. `Alt` gedrückt halten schaltet das Einrasten ab.
- **Text ändern (E):** Vorhandenen Text antippen und direkt umschreiben. Sind alle Zeichen in der eingebetteten Schrift vorhanden, bleibt die Originalschrift. Sonst wird die Zeile in Helvetica neu gesetzt. Leer lassen entfernt die Zeile.
- **Schwärzen (B):** Bereich aufziehen. Ein schwarzer Balken deckt ihn ab, und der Text darunter wird **zeichengenau aus der Datei gelöscht**, sodass er weder kopiert noch gesucht werden kann. Der Rest der Zeile bleibt an seinem Platz. Flächen und Bilder, die zu mindestens 90 % im Bereich liegen, werden ebenfalls entfernt.

**Schreiben und Zeichnen**
- **Stiftarten (P):** Füller (Strich folgt dem Druck), Kugelschreiber (gleichmäßig) und Textmarker (breit, durchscheinend). Jede Art merkt sich eigene Farbe und Stärke.
- **Formerkennung:** Am Ende eines Strichs kurz halten (das Zittern des Pencil beim Halten wird ignoriert). Die Werkbank macht daraus eine gerade Linie, ein Rechteck oder eine Ellipse. Eine erkannte Linie folgt danach noch dem Stift.
- **Radierer (G):** Über eigene Striche und Elemente wischen, um sie zu löschen. Die Größe ist einstellbar. Stifte mit Radiertaste radieren automatisch.
- **Messen (Q):** Strecke ziehen, die Länge erscheint in der gewählten Einheit (mm, cm, m, Zoll, Fuß oder pt) mit einstellbaren Nachkommastellen. Mit Maßstab (1:1 bis 1:1000) für Zeichnungen und Pläne. Einheit pro Messung oder für alle in den Dokumenteinstellungen umstellbar.
- Rechteck, Ellipse, Linie, Pfeil, Haken und Kreuz, Weiß abdecken.
- Neuer Text mit Schriftart, Größe, Fett, Farbe und farbigem Hintergrund.
- Bilder einfügen, Unterschrift zeichnen oder tippen.

**Kommentieren**
- **Markieren, Unterstreichen, Durchstreichen:** Über den Text ziehen (auch über mehrere Zeilen) oder eine Zeile antippen. Die Markierung folgt Zeichen für Zeichen dem Text und merkt sich den markierten Wortlaut. Ein Strich oder Rahmen über Text, der daneben beginnt, rastet ebenfalls auf die Zeichen ein.
- **Kommentar an jedem Element:** Markierungen, Formen, Striche und Textfelder können einen Kommentar bekommen (Sprechblasen-Knopf). Eine kleine Blase zeigt, wo einer steht.
- **Notizen:** Als echter PDF-Kommentar gespeichert, sichtbar in Acrobat, Vorschau und Browsern.
- **Stempel:** Genehmigt, Erledigt, Bezahlt, Entwurf, Kopie, Vertraulich, Abgelehnt, Dringend und das heutige Datum.
- **Kommentarliste:** In der Seitenleiste stehen alle Notizen, Markierungen (mit Zitat), Stempel und Zeichnungen nach Seiten geordnet, filterbar nach Art. Antippen springt hin. Export als TXT.
- **Beim Speichern:** wahlweise als echte PDF-Kommentare (Markierung, Unterstreichung, Freihand, Formen, Textfelder, Stempel bleiben in Acrobat und Vorschau bearbeitbar, mit Autor und Text) oder fest in die Seite eingebettet.
- Eigene Elemente in den Vorder- oder Hintergrund legen, oder **hinter den PDF-Inhalt** (z. B. eine Farbfläche unter dem Text). Auch so gespeichert.

**Kopieren und Mehrfachauswahl**
- Rahmen aufziehen, `Umschalt`/`Strg`+Klick oder `Strg+A` wählt mehrere Elemente. Gemeinsam verschieben, färben, löschen.
- `Strg+C`, `Strg+X`, `Strg+V`, `Strg+D` für eigene Elemente, auch auf andere Seiten. Auf Touch-Geräten über die Knöpfe Kopieren, Einfügen und Duplizieren.
- Auch PDF-Inhalte (Werkzeug M) lassen sich kopieren: auf derselben Seite als echte Vektor-Kopie, auf anderen Seiten als Bild.
- Text oder Bilder aus anderen Programmen per Einfügen direkt auf die Seite.

**Rechner und Graphen (Z)**
- Formeln als Text eingeben oder mit Stift/Finger ins Schreibfeld schreiben (Ziffern, Rechenzeichen, Klammern, Potenzen, Brüche, Wurzeln).
- Grundrechenarten, Potenzen, Wurzeln, Trigonometrie (RAD/DEG), Logarithmen, Fakultät, Binomialkoeffizient, ggT/kgV, Runden, Konstanten π und e.
- Variablen (`a=5`), eigene Funktionen (`f(x)=x^2-2`), Gleichungen lösen (`2x+3=7`), Integral `int(f;a;b)`, Ableitung `diff`, Summe und Produkt.
- Graphen mehrerer Funktionen mit Nullstellen, Hoch- und Tiefpunkten, Verschieben, Zoomen und Nachfahren.
- Ergebnis oder Graph mit einem Tipp in die PDF einfügen.

**Formulare**
- **Formularfelder ausfüllen:** Textfelder, Kontrollkästchen, Optionsfelder und Auswahllisten in PDF-Formularen sind direkt bearbeitbar (Werkzeug „Auswählen“). Beim Speichern werden die Werte fest in die Seite eingebettet. Seite 2 des Beispiels hat echte Formularfelder zum Ausprobieren.

**Dokument und Seiten**
- **Lesezeichen:** Vorhandene Inhaltsverzeichnisse werden übernommen. Eigene Lesezeichen setzen, umbenennen (Doppelklick) und löschen. Sie werden beim Speichern als Gliederung in die PDF geschrieben.
- **Notizpapier:** Neue Seiten leer, liniert, kariert oder punktiert einfügen, in A4, A5 oder Letter. Auch als neues Notizdokument.
- Wasserzeichen auf allen oder einzelnen Seiten
- Seitenzahlen in verschiedenen Formaten und Positionen, Deckblatt auf Wunsch ohne Nummer
- Seiten drehen, löschen, duplizieren, per Drag & Drop umsortieren
- Einzelne oder mehrere Seiten als eigene PDF speichern
- Weitere PDFs anhängen und alles gemeinsam speichern
- **Dokumenteinstellungen:** Titel, Autor, Betreff, Stichwörter, Ansicht beim Öffnen; Kommentar-Autor, Speicherart der Kommentare, Farben für Markieren/Unterstreichen/Durchstreichen, Messeinheit und Maßstab, Einrasten, Formerkennung, Nachtmodus, Nur-Pencil

**Lesen**
- **Lesemodus (F):** Blendet alle Leisten aus, öffnet den Vollbildmodus und passt die Seiten an die Breite an. Pfeiltasten und Leertaste blättern.
- **Nachtmodus:** Stellt die Seiten dunkel dar, zum Lesen am Abend. Die gespeicherte PDF bleibt unverändert.

**Export**
- PDF mit allen Änderungen
- Aktuelle Seite als Bild (PNG)
- Gesamten Text als TXT-Datei

**Allgemein**
- Automatisches Zwischenspeichern: Nach dem Schließen oder einem Absturz lässt sich die letzte Sitzung mit allen Änderungen fortsetzen
- Suche im Dokument, Zoom (auch `Strg` + Mausrad oder zwei Finger)
- Rückgängig und Wiederholen für alle Schritte
- Heller und dunkler Modus

## Tastenkürzel

| Taste | Funktion | Taste | Funktion |
|---|---|---|---|
| `V` | Auswählen | `P` | Stift |
| `M` | PDF-Inhalte | `G` | Radierer |
| `E` | Text ändern | `H` | Markieren |
| `T` | Neuer Text | `N` / `D` | Unterstreichen / Durchstreichen |
| `W` | Abdecken | `R` / `O` | Rechteck / Ellipse |
| `B` | Schwärzen | `L` / `A` | Linie / Pfeil |
| `Q` | Messen | `K` / `X` | Haken / Kreuz |
| `J` | Laserpointer | `Strg+K` | Befehlspalette |
| `Y` | KI-Assistent | | |
| `S` | Stempel | `I` / `U` | Bild / Unterschrift |
| `C` | Notiz | `F` | Lesemodus |
| `Entf` | Löschen | `Strg+Z` / `Strg+Y` | Rückgängig / Wiederholen |
| `Strg+S` | Speichern | `Strg+F` | Suchen |
| `Strg+C` / `Strg+V` | Kopieren / Einfügen | `Strg+D` | Duplizieren |
| `Strg+X` | Ausschneiden | `Strg+A` | Alles auswählen |
| `Z` | Rechner und Graphen | `?` | Alle Kürzel und Gesten |

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Oberfläche und Gestaltung |
| `js/app.js` | Editor: Ansicht, Werkzeuge, Pencil und Touch-Gesten, Formulare, Lesezeichen, Seitenverwaltung, Export, Zwischenspeicher |
| `js/calc.js` | Rechner: Formel-Parser, Gleichungslöser, Graphen und Handschrifterkennung |
| `library.html`, `js/library.js` | Bibliothek: Ordner, Cover, Notizbücher, Papierkorb, Drag & Drop |
| `js/store.js` | Lokale Bibliothek in IndexedDB (Ordner, Dokumente, Bearbeitungsstände) |
| `js/search.js` | Volltextindex aller Dokumente (lokal) |
| `js/palette.js` | Befehlspalette Strg+K |
| `js/update.js` | Hinweis auf neue Versionen, Aktualisieren mit einem Tipp |
| `js/decrypt.js` | Entschlüsseln geschützter PDFs, Passwortschutz beim Export |
| `js/photos.js` | Fotos und Scans als PDF-Seiten |
| `js/diag.js` | Fehlerprotokoll und Speicherprüfung |
| `js/wbfile.js` | Werkbank-Dateiformat (ZIP mit Original-PDFs und Bearbeitungsstand) |
| `js/share.js`, `supabase/share.sql` | Gemeinsam bearbeiten per Link: Freigaben, Zusammenführen, Echtzeit, QR-Code ([qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), MIT) |
| `js/ai.js` | KI-Anbindung: ChatGPT-Abo (Desktop), OpenAI- und Claude-API, Streaming, Einrichtung |
| `fonts/` | Mitgelieferte Schriften (Google Fonts, SIL Open Font License bzw. Apache 2.0), eingebettet mit [fontkit](https://github.com/Hopding/fontkit) |
| `js/gdrive.js` | Automatisches Backup aller Dokumente als PDF in Google Drive |
| `js/cloud.js` | Dropbox, WebDAV, iCloud Drive und Ordner: Anmeldung (OAuth mit PKCE), Backup, Datei-Browser |
| `js/tools.js` | Texterkennung (Tesseract), PDF verkleinern, Zusammenführen |
| `js/tasks.js` | Aufgaben aus Kommentaren, Fälligkeiten, .ics-Export |
| `js/convert.js` | Umwandeln in Word, Excel, Bilder, Text |
| `js/templates.js` | Vorlagen und Rechnungs-/Angebotsassistent |
| `js/sign.js` | Zertifikate, digitale Signatur und Prüfung |
| `js/cite.js` | Quellenangaben, Zitierstile, BibTeX und RIS |
| `js/einvoice.js` | E-Rechnung: ZUGFeRD/XRechnung erzeugen und lesen |
| `js/pdfa.js` | PDF/A erzeugen, Schriften einbetten, Vorabprüfung |
| `js/stats.js` | Lernstatistik und Pomodoro |
| `js/scan.js` | Belegfotos zuschneiden und entzerren, Belegtext auswerten |
| `js/batch.js` | Stapelverarbeitung |
| `js/libchat.js` | Fragen an die ganze Bibliothek (KI mit Quellen) |
| `js/anki.js` | Anki-Export und -Import (sql.js) |
| `js/ledger.js` | Rechnungsbuch, Mahnungen, EÜR |
| `src/app/` | Quelltext des Editors in Abschnitten; `node tools/build.mjs` baut daraus `js/app.js` |
| `tests/smoke.mjs` | Rauchtests, laufen bei jedem Push (GitHub Actions) |
| `fonts/pdfa/` | Liberation-Schriften (OFL) als „WB Sans/Serif/Mono“ für PDF/A |
| `js/compare.js` | Zwei PDFs Wort für Wort vergleichen |
| `js/sync.js`, `js/config.js`, `supabase/schema.sql` | Abgleich mit Supabase: Konto, Live-Updates, Konflikte |
| `js/content-engine.js` | Liest den Inhaltsstrom einer PDF-Seite, ermittelt jedes gezeichnete Objekt mit Position und schreibt den Strom mit gelöschten, geänderten, verschobenen oder geschwärzten Objekten neu |
| `sw.js`, `manifest.webmanifest`, `icons/` | Installierbare App und Offline-Betrieb |
| `.github/workflows/pages.yml` | Veröffentlichung auf GitHub Pages |

Verwendete Bibliotheken (per CDN geladen, offline aus dem Cache): [pdf.js](https://github.com/mozilla/pdf.js) 3.11 zum Anzeigen und [pdf-lib](https://github.com/Hopding/pdf-lib) 1.17 zum Schreiben.

### So funktioniert das echte Entfernen

1. `content-engine.js` zerlegt den Inhaltsstrom der Seite in Operatoren und spielt den Grafikzustand nach (Matrizen, Textposition, Schriftbreiten, auch für die 14 PDF-Standardschriften).
2. Jeder Text-, Flächen- und Bild-Operator bekommt eine Box in Seitenkoordinaten, jedes Zeichen zusätzlich seine eigene Position. Textstücke auf derselben Grundlinie werden zu Zeilen zusammengefasst.
3. Beim Entfernen wird der Operator im Strom ersetzt: Flächen enden ohne Zeichnen (`n`), Bilder fallen weg, und Text wird durch einen gleich langen Leerschritt ersetzt, damit nachfolgender Text an seiner Stelle bleibt.
4. Beim Schwärzen geschieht dasselbe pro Zeichen: Zeichen im Bereich werden aus dem `TJ`-Operator gestrichen und durch ihre Breite als Abstand ersetzt.
5. Geänderter Text wird mit den Zeichencodes der eingebetteten Schrift neu geschrieben.
6. Verschobene, skalierte oder gedrehte Objekte werden an der alten Stelle entfernt und am Ende der Seite als Kopie neu gezeichnet, mit der Matrix `CTM × A`, ihrem Farb- und Linienzustand und eng anliegenden Beschneidungspfaden.

## Grenzen

- Passwortgeschützte oder verschlüsselte PDFs lassen sich nicht öffnen bzw. nicht inhaltlich bearbeiten.
- Inhalte innerhalb eingebetteter Formular-XObjects werden als ein Element behandelt.
- Neuer Text in der Originalschrift ist nur mit Zeichen möglich, die in der PDF schon vorkommen (Schriften sind meist nur teilweise eingebettet).
- Ausgefüllte Formulare werden beim Speichern eingebettet und sind danach keine bearbeitbaren Felder mehr.
- Beim Schwärzen werden Bilder nur entfernt, wenn sie fast ganz im Bereich liegen. Teile größerer Bilder (z. B. ein eingescannter Hintergrund) bleiben unter dem Balken in der Datei.
- Der Vollbild-Lesemodus hängt vom Browser ab. Safari auf dem iPhone blendet die Leisten aus, öffnet aber kein echtes Vollbild.
- Die Handschrifterkennung im Rechner kennt Ziffern, Rechenzeichen und Klammern. Funktionsnamen und Buchstaben über die Tastatur (auf dem iPad geht auch Kritzeln mit dem Pencil ins Eingabefeld).
- Kopierte PDF-Inhalte landen auf anderen Seiten als Bild, nicht als Vektor.
- Beim allerersten Start braucht der Browser eine Internetverbindung, um die Bibliotheken zu laden.

## Entwicklung

Der Editor-Code liegt in `src/app/` (nummerierte Abschnitte). Nach Änderungen `node tools/build.mjs` ausführen; die CI prüft, dass `js/app.js` aktuell ist, und startet die Rauchtests (`tests/smoke.mjs`).
