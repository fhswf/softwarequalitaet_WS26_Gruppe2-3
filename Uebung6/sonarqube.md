# Übung 6 – SonarQube

Gruppe 2-3 · TMMH, BNFT, TNKR, JSOS

[Python-Projekt](https://github.com/fhswf/SWQ26_G2-3_SonarQube) · [SonarQube](https://sonarqube.fh-swf.cloud/dashboard?id=SWQ26_G2-3_SonarQube)

## Erste Analyse

Wir haben 22 Issues gefunden. Im MQR-Modus konnten wir nach Security, Reliability und Maintainability filtern. Die Einteilung in Bugs, Vulnerabilities und Code Smells aus dem Aufgabenblatt stand uns nicht zur Verfügung.

| Bereich | Erste Analyse | Nach den Korrekturen |
| --- | ---: | --- |
| Security | 5 | offen |
| Reliability | 9 | offen |
| Maintainability | 8 | offen |
| Gesamt | 22 | offen |

### Auffällige Issues

- In `S2115.py` war das Datenbankpasswort leer. Ohne Passwortschutz könnten Unbefugte auf die Datenbank zugreifen.
- In `S2115.py` und `S2734.py` gab `__init__` den Wert `self` zurück. Dadurch entsteht beim Anlegen eines Objekts ein `TypeError`. Die Gruppe hat beide Rückgaben entfernt.
- In `s1720.py` prüfte `assert (a, b)` ein Tupel. Auch `(False, False)` ist ein nicht leeres Tupel und die Prüfung bestand. Mit `assert a and b` müssen beide Werte wahr sein.

Im MQR-Modus haben wir für die Frage zu „Critical“ ein Issue mit „High“ betrachtet. In `S4830.py` war die Zertifikatsprüfung deaktiviert. Dadurch konnte sich ein Dritter als Server ausgeben. Die Gruppe hat `verify=False` bei beiden Aufrufen entfernt.

## Fehler provozieren und beheben

In `S2115.py` haben wir zuerst `return self` auskommentiert. SonarQube hat den auskommentierten Code beanstandet. Solche Zeilen werden nicht ausgeführt und können mit der Zeit veralten. Danach haben wir die Zeile gelöscht.

Der [Build mit auskommentierter Zeile](https://github.com/fhswf/SWQ26_G2-3_SonarQube/actions/runs/49139593176) und der [Build nach dem Löschen](https://github.com/fhswf/SWQ26_G2-3_SonarQube/actions/runs/49141027427) waren beide grün. Der Workflow wartete damals noch nicht auf das Quality Gate.

Beim ersten Versuch stand das Passwort direkt im Quellcode. Damit war es für alle mit Zugriff auf das öffentliche Repository lesbar. Die Gruppe hat es anschließend durch `os.getenv('DB_PASSWORD')` ersetzt.

## Ergänzungen von TNKR

[Änderungen an Code, Tests und Workflow](https://github.com/fhswf/SWQ26_G2-3_SonarQube/pull/1)

- In `S2115.py` wird das Passwort mit `password=password` übergeben. Fehlt es oder ist es leer, wird keine Verbindung aufgebaut.
- In `S6321.py` verwendet `scrypt` für jedes Passwort ein zufällig erzeugtes Salt.
- In `s5756.py` bleibt der Taschenrechner ein Objekt und die fehlerhafte Rechnung in `fpn` ist korrigiert.
- Der Listenzugriff in `s1720.py` liefert das letzte Element. Der Test prüft jetzt den Wert statt eines Fehlers.
- Die doppelte Suchlogik in `S2734.py` und die vier Definitionen von `fun` in `s1940.py` wurden zusammengefasst. `is_positive` in `s2589.py` liefert auch für null und negative Zahlen einen booleschen Wert.

## Prüfung

Lokal bestanden die Syntaxprüfung und alle 10 Tests. Vorher gab es zwei Syntaxfehler und pytest hielt die importierte Funktion `test_values` für einen eigenen Test.

Der neue Workflow prüft Syntax und Tests bereits im Pull Request. Bei einem Push auf `main` oder einem manuellen Start wartet er zusätzlich auf das Quality Gate. Ist es rot, schlägt der Build fehl.

Die Abschlusswerte sind noch offen. Nach dem Scan auf `main` prüfen wir das Quality Gate, die Anzahl der Issues und die Ratings. Ziel sind möglichst 0 Issues, jeweils A für Security und Reliability und eine bessere Maintainability.
