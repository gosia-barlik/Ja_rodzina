# Strona one-page — terapia systemowa

Statyczna, responsywna strona przygotowana w HTML, CSS i JavaScript. Nie wymaga instalowania bibliotek ani budowania projektu.

## Najprostsze uruchomienie

Otwórz plik `index.html` w przeglądarce.

## Uruchomienie przez lokalny serwer

W terminalu przejdź do folderu projektu i uruchom jedną z poniższych komend:

```bash
python -m http.server 8000
```

lub, jeżeli masz Node.js:

```bash
npx serve .
```

Następnie otwórz adres `http://localhost:8000` albo adres podany przez `serve`.

## Co edytować

- `index.html` — teksty, dane kontaktowe, sekcje oraz linki;
- `styles.css` — kolory, typografia, odstępy i układ responsywny;
- `script.js` — menu mobilne, animacje pojawiania się sekcji i rok w stopce;
- `assets/` — fotografie i lokalne pliki fontu używane na stronie.

Najważniejsze kolory znajdują się na początku `styles.css` jako zmienne w sekcji `:root`.

## Zdjęcia

Zdjęcia pochodzą z serwisu Pexels. Zdjęcie terapeutki: SHVETS production oraz Pavel Danilyuk. Zdjęcia sezonowe: Christina99999 (jesień i zima), Felix Mittermeier (wiosna) oraz Andre Cogez (lato). Zasady wykorzystania: https://www.pexels.com/license/

## Font

Nagłówki używają lokalnie serwowanego fontu DM Serif Display, dostępnego na licencji SIL Open Font License 1.1. Treść licencji znajduje się w `assets/DM-Serif-Display-OFL.txt`.
