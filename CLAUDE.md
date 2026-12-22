# Eskalation – Website

Gabelseite der Reihe: verteilt auf Eskalation Essen und Eskalation Frankfurt. Nuxt 3 + Bulma 1. Layout und Bausteine
kommen aus dem [Competitions-Layer](https://github.com/steffkes/competitions-layer), Anleitung in dessen README
(Branch `competitions-template`). Dev-Server nur über Docker, kein npm/node auf dem Host.
Das Vorschaubild `public/og.jpg` entsteht nach den Vorgaben im README des Layers, Abschnitt „Vorschaubild“.

## Grundregeln fürs Bauen

1. **Komponente vor Eigenbau.** Erst nachsehen, was es im Layer und in den Schwesterseiten schon gibt.
2. **Bulma vor eigenem CSS.** Eigenes CSS nur, wo Bulma nichts hat, dann `scoped`.
3. **Daten an einer Stelle.** Name, Unterzeile und Kontakt stehen in `event.js`.
4. **Texte** folgen dem Styleguide `../../eskalation-frankfurt/styleguide-kommunikation.md`.
