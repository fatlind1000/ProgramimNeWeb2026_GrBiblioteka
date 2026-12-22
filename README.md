# Fletë – Katalog Librash

## Të dhënat e projektit

- Lënda: Programimi në Web
- Viti: 2026
- Studenti: Fatlind Krasniqi
- Tema: Katalog librash
- Lloji i projektit: Individual, me miratimin e profesorit

## Përshkrimi i projektit

Fletë është një website i thjeshtë për prezantimin e librave.
Qëllimi i projektit është që përdoruesit të kenë mundësi të
shfletojnë libra të ndryshëm, të kërkojnë libra sipas titullit
dhe të planifikojnë leximin e tyre gjatë javës.

Website-i përmban tri faqe të lidhura ndërmjet tyre.

- Ballina – Prezantimi i website-it dhe plani i leximit.
- Katalogu – Paraqitja e gjashtë librave dhe kërkimi sipas titullit.
- Kontakti – Formulari për sugjerime dhe pyetje rreth librave.

## Teknologjitë e përdorura

- HTML5 – Struktura dhe përmbajtja e faqeve.
- CSS3 – Dizajni dhe përshtatja e faqeve për pajisje të ndryshme.
- JavaScript – Funksionalitetet interaktive të website-it.

## Struktura e projektit

- index.html
- katalogu.html
- kontakti.html
- css/
  - style.css
- js/
  - index.js
  - katalogu.js
  - kontakti.js
- images/
  - plaku-dhe-deti.jpg
  - princi-i-vogel.jpg
  - keshtjella.jpg
  - metamorfoza.jpg
  - ishulli-i-thesarit.jpg
  - kronike-ne-gur.jpg
- README.md

## Mënyra e hapjes së projektit

1. Shkarko projektin nga GitHub përmes Download ZIP.
2. Ekstrakto folderin e shkarkuar.
3. Hape folderin e projektit.
4. Hape skedarin index.html në një shfletues.

Projekti nuk kërkon instalime shtesë, databazë ose lidhje
me internetin për të funksionuar.

## Funksionet e JavaScript-it

### 1. Kërkimi i librave

Skedari: js/katalogu.js

Funksioni kerkoLibra mundëson kërkimin e librave sipas
titullit. Gjatë shkrimit në fushën e kërkimit shfaqen
vetëm librat që përputhen me tekstin e shkruar.

Nëse nuk gjendet asnjë libër, shfaqet një mesazh për
përdoruesin. Pas fshirjes së tekstit shfaqen përsëri
të gjithë librat.

### 2. Validimi i formularit

Skedari: js/kontakti.js

Funksioni kontrolloFormularin kontrollon të dhënat
e formularit të kontaktit.

Formulari përmban katër fusha:

- Emri
- Email
- Tema
- Mesazhi

Mesazhi duhet të përmbajë të paktën 10 karaktere pas
largimit të hapësirave në fillim dhe në fund të tekstit.

Nëse kushti nuk plotësohet, shfaqet një mesazh gabimi.
Nëse të dhënat janë të sakta, shfaqet një konfirmim
demonstrues.

Përmes preventDefault() ndalohet dërgimi real i formularit.
Të dhënat nuk dërgohen dhe nuk ruhen në server.

### 3. Llogaritësi i planit të leximit

Skedari: js/index.js

Funksioni llogaritFaqet mundëson llogaritjen e numrit
të faqeve që përdoruesi mund të lexojë gjatë një jave.

Përdoruesi vendos numrin e ditëve të leximit nga 1 deri
në 7, duke pasur si synim leximin e 10 faqeve në ditë.

Formula e llogaritjes:

Numri i faqeve = Numri i ditëve × 10

Shembull:

4 ditë × 10 faqe = 40 faqe

Nëse fusha është e zbrazët ose vendoset një vlerë e
pavlefshme, shfaqet një mesazh për përdoruesin.

## Dizajni Responsive

Për organizimin e elementeve të website-it janë përdorur
CSS Grid, Flexbox dhe Media Queries.

Në ekranet e mëdha kartelat e librave paraqiten në tri
kolona, ndërsa në ekranet me gjerësi deri në 760px
paraqiten në një kolonë.

Paraqitja e website-it është testuar në gjerësi 360px
dhe 1000px.

## Kontributi individual

Projekti është individual, me miratimin e profesorit.

| Studenti | Puna e realizuar | Commit-et |
|---|---|---|
| Fatlind Krasniqi | Krijimi i repository-t, shqyrtimi i strukturës së projektit dhe ushtrimi praktik i ndryshimit të kolonave në CSS Grid | [Commit-i i parë](https://github.com/fatlind1000/ProgramimNeWeb2026_GrBiblioteka/commit/825ab4d) |

## Testimi i projektit

Më poshtë janë paraqitur tetë testet e realizuara gjatë
zhvillimit të projektit me ndihmën e ChatGPT Codex,
përmes Playwright në shfletuesin Chromium.

| Nr. | Testi dhe hapat | Rezultati i pritur | Rezultati i arritur |
|---|---|---|---|
| 1 | Klikimi i lidhjeve Ballina, Katalogu dhe Kontakti. Përdorimi i tastit Tab. | Hapja e faqeve përkatëse dhe fokusi i dukshëm. | Faqet u hapën saktë dhe fokusi u shfaq me kontur blu. |
| 2 | Hapja e faqeve në 360px dhe 1000px. | Një kolonë në telefon dhe tri kolona në desktop, pa lëvizje horizontale. | Kartelat dhe fotografitë u paraqitën saktë në të dyja madhësitë. |
| 3 | Vendosja e numrit 4 te plani i leximit. | Shfaqja e rezultatit 40 faqe. | U shfaqën 40 faqe. |
| 4 | Vendosja e vlerave 0, 8, 2.5 dhe -1, si dhe zbrazja e fushës. | Shfaqja e mesazhit për vlerë të pavlefshme. | U shfaq mesazhi për vendosjen e një numri të plotë nga 1 deri në 7. |
| 5 | Shkrimi i fjalës PLAKU në kërkim. | Shfaqja vetëm e librit Plaku dhe deti. | U shfaq vetëm libri Plaku dhe deti. |
| 6 | Shkrimi i tekstit zzz dhe më pas fshirja e tij. | Mesazh kur nuk ka rezultate dhe rikthimi i të gjithë librave. | U shfaq mesazhi dhe pas fshirjes u rikthyen gjashtë librat. |
| 7 | Plotësimi i formularit me emrin Era, emailin era@example.com, një temë dhe mesazhin 123456789. | Shfaqja e gabimit për mesazh me më pak se 10 karaktere. | U shfaq mesazhi i gabimit. |
| 8 | Plotësimi i formularit me të njëjtat të dhëna dhe mesazhin 1234567890. | Shfaqja e konfirmimit pa dërgim real. | U shfaq konfirmimi demonstrues pa dërgimin e të dhënave. |

Gjatë ekzekutimit të këtyre testeve nuk janë raportuar
gabime në Console.

## Burimet e imazheve

Fotografitë e kopertinave të librave janë marrë nga
libraria online Shtëpia e Librit.

- [Plaku dhe deti – Ernest Hemingway](https://www.shtepiaelibrit.com/store/6854/plaku-dhe-deti-ernest-hemingway.jpg)
- [Princi i vogël – Antoine de Saint-Exupéry](https://www.shtepiaelibrit.com/store/8412/princi-i-vogel-antoine-de-saint-exupery.jpg)
- [Kështjella – Ismail Kadare](https://www.shtepiaelibrit.com/store/4040/keshtjella-ismail-kadare.jpg)
- [Metamorfoza – Franz Kafka](https://www.shtepiaelibrit.com/store/9185/metamorfoza-franz-kafka.jpg)
- [Ishulli i thesarit – Robert Louis Stevenson](https://www.shtepiaelibrit.com/store/4360/ishulli-i-thesarit-pershtatje-per-femije-robert-luis-stivenson.jpg)
- [Kronikë në gur – Ismail Kadare](https://www.shtepiaelibrit.com/store/722/kronike-ne-gur-ismail-kadare.jpg)

Të drejtat e imazheve u përkasin pronarëve përkatës.
Burimi nuk përcakton licencë të lirë për ripërdorim.

## Burimet e materialeve dhe përdorimi i AI-së

Projekti është bazuar në kërkesat e detyrës përfundimtare
të lëndës Programimi në Web 2026.

Gjatë realizimit të projektit kam përdorur ChatGPT (Codex)
si mjet ndihmës përgjatë procesit të zhvillimit, duke
përfshirë organizimin e strukturës së projektit, gjenerimin
e kodit HTML, CSS dhe JavaScript, përshkrimet e librave,
gjetjen e imazheve, testimin dhe dokumentimin.

Personalisht kam shqyrtuar strukturën e skedarëve,
kam hapur website-in në shfletues dhe kam ushtruar si
ndryshimin e numrit të kolonave të kartelave nga tri
në dy përmes CSS Grid, duke kontrolluar rezultatin
në shfletues, e të tjera, të ngjashme.
