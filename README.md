# Notstället

Hugos notvisningsapp för iPad: pdf-noter med anteckningar (Apple Pencil), låtlistor i mappar, bläddringspunkter, zoom och metronom.
Allt sparas lokalt på iPaden. Appen fungerar helt offline när den väl är installerad.

**Installera:** öppna https://indie-pekka.github.io/notstallet/ i Safari på iPaden → dela-knappen → *Lägg till på hemskärmen*.

Version 2026.12.26c. Byggd av samma källkod som Claude-artefakten "Notstället". pdf.js (Apache 2.0) ingår, se LICENSE-pdfjs.txt.

Öva (spelbara noter ur MusicXML) ritar noterna med *Verovio* 6.5.0 från RISM Digital, licens LGPL-3.0 (https://github.com/rism-digital/verovio). Filen `verovio/verovio-toolkit-wasm.js` är oförändrad från npm-paketet `verovio`, delas av båda lägena och kan bytas ut mot en annan version.

Pianoljudet till Toner, Piano och Öva är *Salamander Grand Piano* (Yamaha C5) av Alexander Holm, licens CC BY 3.0 (https://creativecommons.org/licenses/by/3.0/). Filerna i `ljud/piano/` är förkortade till 7 sekunder och gjorda till mono 64 kbit/s; se ljud/piano/README-salamander.txt.

## Medlemsläget (medlem/)

Mappen `medlem/` är samma app i medlemsläge (`APP_MODE = 'wix'`). Den visas i en helskärmsruta på popkörernas låtsida
(Enstöring produktion) och får noter, konserternas låtlistor och medlemmens egna anteckningar från hemsidan.
Medlemmen läser och antecknar men kan inte ladda upp, ändra eller ta bort något.

## Bygga

Källan är `bygg/notstallet.html` (artefaktläget). Allt annat byggs från den:

```
node bygg/build-pwa.mjs . <version>             # hemskärmsappen i roten
node bygg/build-pwa.mjs medlem <version> wix    # medlemsläget
```
