# Kytka z nápisů lásky

Projekt vykresluje 3D květinu složenou z vět „Miluji tě“ v mnoha jazycích. Zdrojové soubory jsou připravené pro Visual Studio Code.

## Uživatelsky nejjednodušší spuštění

Ve složce je přiložený Node.js, takže není potřeba nic dalšího instalovat.

1. Otevři složku `kytka` ve Visual Studio Code.
2. V menu zvol **Terminal → New Terminal**.
3. Vlož tento příkaz a stiskni Enter:

   ```sh
   export PATH="$PWD/.runtime/node/bin:$PATH" && npm run dev -- --host 127.0.0.1
   ```

4. Otevři v prohlížeči adresu `http://127.0.0.1:5173/`.
5. Květina se přibližně 30 sekund skládá. Potom ji lze otáčet tažením myši a přibližovat kolečkem. Klávesou **R** spustíš animaci znovu.

Spouštěcí soubor `SPUSTIT-KYTKU.command` otevře místní stránku v prohlížeči a spustí vývojový server. Server ukončíš v jeho okně klávesami **Ctrl+C**.

## Soubory

- `src/` obsahuje React komponenty, animaci, shadery, fonty a jazyková data.
- `tools/build_fonts.py` slouží k obnově fontů při úpravách jazykových dat.
- `package.json` a `package-lock.json` popisují závislosti projektu.

Zdroj projektu: https://github.com/Argupta99/creative-code-reels/tree/main/love-words-flower
