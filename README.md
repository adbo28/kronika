# Obecní kronika Stará Ves

Web [kronikastaraves.cz](https://kronikastaraves.cz/): digitalizovaná obecní kronika Staré Vsi s rejstříky osob, čísel popisných, témat a roků a s fulltextovým hledáním.

Toto repo obsahuje jen hotový web. Obsah se upravuje v editoru a web z něj generuje neveřejné repo `kronika-build` (příkaz `flask build-web`). Soubory v `docs/` a `_source/` se ručně neupravují, při dalším nasazení se přepíšou.

| Složka | Obsah |
| --- | --- |
| `docs/` | statický web (HTML, CSS, obrázky, index hledání [Pagefind](https://pagefind.app/)), zveřejňuje ho GitHub Pages z větve `master` |
| `_source/` | textová kopie obsahu databáze editoru (osnova, stránky, entity), slouží k obnově databáze (`flask restore-from-read`) |

## Nasazení (párkrát ročně)

1. V editoru: **Změny → Stáhnout zálohu** (soubor `kronika-RRRR-MM-DD.sqlite`).
2. V repu `kronika-build` vygenerovat web do tohoto repa (záloha se jen čte):

   ```bash
   uv run flask build-web C:\Users\…\Downloads\kronika-RRRR-MM-DD.sqlite ..\kronika
   ```

   Příkaz přepíše jen `docs/` a `_source/`. Když najde rozbitý odkaz, nezapíše nic.
3. Náhled: `uv run python -m http.server -d ..\kronika\docs` a otevřít http://localhost:8000.
4. Tady: `git status`, commit a push. GitHub Pages web zaktualizuje zhruba do minuty.

Nastavení GitHub Pages: **Settings → Pages → Deploy from a branch**, větev `master`, složka `/docs`. Doménu určuje soubor `docs/CNAME`.

## Historie

Do prosince 2026 se web generoval z PDF a markdownu skripty v tomto repu (MkDocs Material). Ten postup je uložený pod tagem `stary-postup`.
