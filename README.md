# Zdjęcia

Prosta galeria na GitHub Pages: jedno zdjęcie na ekranie, strzałki do przewijania,
powiększanie do pełnej rozdzielczości, parametry zdjęcia (aparat, obiektyw, przysłona,
czas, ISO) i przycisk pobrania oryginału.
Zdjęcia (JPG) są w folderze na Dysku Google. Listę zdjęć podaje mały Google Apps Script,
więc żeby dodać zdjęcie, wystarczy wrzucić je do folderu. Nie ma żadnych kluczy API.

## Konfiguracja (jednorazowo)

### 1. Folder na Dysku Google
1. Utwórz folder i wrzuć do niego zdjęcia JPG.
2. Prawy przycisk na folderze → **Udostępnij** → Dostęp ogólny: **Każdy, kto ma link** (Przeglądający).
3. Otwórz folder i skopiuj jego ID z adresu:
   `https://drive.google.com/drive/folders/`**`1AbCdEf...`**

### 2. Google Apps Script
1. Wejdź na <https://script.google.com> → **Nowy projekt**.
2. Usuń przykładowy kod i wklej zawartość pliku [`apps-script.gs`](apps-script.gs).
3. W linii `const FOLDER_ID = '...'` wpisz ID folderu z kroku 1. Zapisz (Ctrl+S).
4. **Wdróż → Nowe wdrożenie** → ikona zębatki przy „Wybierz typ” → **Aplikacja internetowa**:
   - Wykonaj jako: **Ja**
   - Kto ma dostęp: **Każdy**
5. **Wdróż** → **Autoryzuj dostęp** → wybierz swoje konto.
   Google pokaże ostrzeżenie „Google nie zweryfikował tej aplikacji”. To normalne, bo to Twój własny skrypt:
   kliknij **Zaawansowane** → **Przejdź do … (niebezpieczne)** → **Zezwól**.
6. Skopiuj **URL aplikacji internetowej** (kończy się na `/exec`).
7. Sprawdź go: otwórz ten adres w przeglądarce. Powinien pokazać coś w rodzaju
   `{"photos":[{"id":"...","name":"DSC_0001.JPG"}, ...]}`.

### 3. Uzupełnij `index.html`
Na górze skryptu w `index.html`:

```js
const CONFIG = {
  listUrl: 'https://script.google.com/macros/s/.../exec',
  reverse: false,
  defaultLens: '7artisans 25 mm F1.8',
};
```

Zdjęcia są ułożone po nazwie pliku (DSC_0001, DSC_0002…). `reverse: true` odwraca kolejność.

`defaultLens` to nazwa obiektywu pokazywana przy zdjęciach, w których aparat nie zapisał obiektywu
(manualne szkła na adapterze). Przy takich zdjęciach strona pomija też ogniskową z pliku, bo to tylko
ustawienie adaptera w aparacie, a nie prawdziwa ogniskowa. Zdjęcia z obiektywów z elektroniką pokazują
własne dane. Ustaw `defaultLens: ''`, żeby wyłączyć.

### 4. GitHub Pages
1. Wypchnij repozytorium na GitHub.
2. Na GitHubie: **Settings → Pages → Build and deployment**: Source **Deploy from a branch**,
   branch **main**, folder **/ (root)** → **Save**.
3. Po około minucie strona będzie pod adresem <https://lwilanski.github.io/photos/>.
   Każdy kolejny push na `main` aktualizuje ją automatycznie.

## Zmiana kodu skryptu później
Jeśli zmienisz kod w Apps Script, trzeba go wdrożyć ponownie z tym samym adresem:
**Wdróż → Zarządzaj wdrożeniami** → ołówek → Wersja: **Nowa wersja** → **Wdróż**.
(„Nowe wdrożenie” dałoby nowy adres i trzeba by go zmienić w `index.html`.)
Samo dodawanie zdjęć do folderu nie wymaga niczego.

## Obsługa
| | Komputer | Telefon |
|---|---|---|
| Następne / poprzednie | strzałki po bokach, klawisze ← → | przesunięcie palcem |
| Powiększenie | kliknięcie (skala 100%), kółko myszy | dwa palce, podwójne stuknięcie |
| Przesuwanie powiększonego | przeciąganie myszą | jednym palcem |
| Pomniejszenie | kliknięcie, Esc | podwójne stuknięcie, dwa palce |
| Ukrycie paska | — | pojedyncze stuknięcie |

Na telefonie obróconym poziomo zdjęcie zajmuje cały ekran.

## Jak to działa
- Lista zdjęć: Apps Script działa na Twoim koncie i zwraca ID oraz nazwy plików JPG z folderu.
- Podgląd: pomniejszona wersja dopasowana do ekranu (szybko się ładuje).
- Po powiększeniu strona dociąga wersję w pełnej rozdzielczości (pasek u góry pokazuje ładowanie).
- Parametry zdjęcia są czytane z danych EXIF zapisanych przez aparat w pliku JPG
  (strona pobiera tylko początek pliku, ok. 100 KB).
- Ikona pobierania: plik oryginalny prosto z Dysku.
- Numer zdjęcia jest w adresie (`.../photos/#12`), więc można podać link do konkretnego zdjęcia.
