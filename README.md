# aleksa-art.com

Privater Quellcodebestand der bestehenden Webseite. Ausgangspunkt sind die am 25. Dezember 2026 per FileZilla vom Hoster heruntergeladenen Dateien.

## Hosting

- Anbieter: Strato
- Serververzeichnis des Imports: `/WordPress_01`
- Einstieg: `index.html`
- HTML, CSS, JavaScript und PHP; PHP wird beim bisherigen Hoster ausgeführt.
- Es ist keine automatische Veröffentlichung eingerichtet. Änderungen auf GitHub ändern die laufende Webseite nicht automatisch.

## Arbeit am Projekt

Änderungen in einem separaten Branch vorbereiten, prüfen und anschließend übernehmen. Für eine Veröffentlichung nur die benötigten Webdateien per FileZilla übertragen. `.git`, `.gitignore`, diese README und lokale Zugangsdaten nicht auf den Webserver hochladen.

Die heruntergeladenen Originaldateien bleiben separat im lokalen Ordner `website-import` erhalten. Finder-Metadaten und Dreamweaver-Synchronisationsdaten sind nicht Bestandteil dieses Repositorys.

Der historische Serverordner heißt `WordPress_01`; die importierte Webseite verwendet dort HTML-Dateien und ein PHP-Kontaktformular.
