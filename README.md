# Dikke Poes Zoekboek (1,5 jaar)

Interactief, rustig Nederlands prentenboek- en kiekeboespel in staande telefoonweergave, ontworpen als een echt kartonnen zoekboek voor dreumesen rond 1,5 jaar.

## Kenmerken

- **8 zoekplaten in één handgeïnkte gouache-stijl**: *In de woonkamer*, *In de keuken*, *In de tuin*, *In het washok*, *Op de boerderij*, *In het bos*, *Aan het strand* en *In de sneeuw*.
- **Woordjes leren zoals de blauwe plaatjesrand in het boek**: In elke plaat staan 4 tikbare voorwerpen of dieren zowel in de tekening als in de duifblauwe zoekrand onderaan, met bijpassend geluidje en rustig uitgesproken Nederlands woord.
- **7 tekenfilmbewegingen van de dikke oranje poes**:
  1. Nieuwsgierig gluren (kopje/oortjes of zwiepende staartpunt achter de verstopplek)
  2. Waggelend binnenlopen met vier stappende pootjes en hoge vlag-staart
  3. Zitten met zwiepende staart, knipperende oogleden en pupillen die naar je vinger kijken
  4. Blij omhoog springen
  5. Op de rug rollen met alle vier de pootjes (en bruine voetzooltjes) sprelend in de lucht
  6. Kattenrug rekken en groot gapen wanneer het bedtijd wordt
  7. Rechtop gedag zwaaien (*"Dag dag!"*) en opgerold in het rieten mandje gaan slapen
- **4 niveaus** (oudermenu, standaard niveau 1): hele grote poes, halve poes, alleen het kopje, en klein kopje of staartpunt.
- **Opgenomen stem en muziek** in de mappen `stem/` en `muziek/` (stem: ElevenLabs v4, "Annie"; muziek: eigen melodie). Elke zin in `SPOKEN_LINES` (app.js) hoort een opname te hebben; ontbreekt die, dan spreekt het toestel zelf.
- **Opduiken en wegduiken**: tijdens het zoeken komt de poes steeds even tevoorschijn; op een hoger niveau korter. Tikken op de verstopplek telt altijd, ook als hij weg is.
- **Poezengeluiden** (miauwen en spinnen) in de map `geluid/`, zelf gemaakt. De stemopnames zijn 1,15 keer versneld (toonhoogte gelijk); doe dat ook bij nieuwe opnames en hoog `VOICE_VERSION` in audio.js op.
- **Onthoudt instellingen** op het toestel: niveau, laatst gekozen speeltijd en de geluidsknoppen. De speeltijd start opnieuw bij het openen van het boek.
- **Ouder-slot (2 seconden vasthouden)**: Geen afleidende navigatiebalk voor het kind. Alleen via het slotje rechtsboven kies je een andere activiteit (*Aaien & Voeren*, *Dierengeluiden*, *Kleuren & Muziek*), een specifieke zoekplaat of het instelbare slaap-slot (*Uit / 3 / 5 / 10 / 15 min* of *Nu slapen*).

## Lokaal starten

Open de map met een lokale webserver, bijvoorbeeld:

```bash
python3 -m http.server 4173
```
