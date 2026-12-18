# Burimet akademike

Ky dokument tregon nga vijnë metodat matematikore të projektit “Laboratori RShA”. Lënda: Kriptografi. Pedagogu: Prof. Artur Baxhaku.

## Burimi kryesor

**Laboratori i Kriptografisë · Baza akademike e njohurive** (33 faqe, e kontrolluar më 4 dhjetor 2026). U përgatit për projektin nga shënimet e fotografuara të lëndës në UAMD, Master i Shkencave Kompjuterike të Aplikuara.

Prej tij vijnë metodat, shënimet matematikore dhe radha e hapave. Ushtrimet nuk vijnë prej tij.

## Ushtrimet

Tri ushtrimet (Leximi i sensorit, Numri i raftit, Konfirmimi i porosisë) janë origjinale. Historitë dhe parametrat u shkruan për këtë projekt dhe nuk i atribuohen pedagogut. Projekti nuk përmban tekste, parametra, zgjidhje ose pamje nga provimet.

## Burimi i çdo metode

Kodet P01–P24 janë faqet e fotografuara të shënimeve. “Plotësuese” do të thotë se hapat vijnë nga literatura, jo nga shënimet.

| Metoda | Burimi | Ku është në `script.js` |
| --- | --- | --- |
| Mbetjet dhe kongruencat | P02–P04, P07–P09 | të gjitha llogaritjet mod n |
| PMP dhe algoritmi i Euklidit | P04, P08, P13–P16, P23 | `gcd`, `modInverse` |
| Inversi modular dhe barazimi i Bézout-it | P10, P13 | `modInverse`, `euclidTables` |
| Square & Multiply, bitet nga e majta në të djathtë | P15–P18 | `modPow` |
| RShA | P05 vetëm e përmend. Formulat janë plotësuese | `encrypt`, `decrypt` |
| Nënshkrimi dhe verifikimi RShA | Plotësuese | `signMessage`, `checkSignature` |
| Faktorizimi i Fermatit | Plotësuese | `fermatFactor` |

Literatura plotësuese: Menezes, A. J., van Oorschot, P. C., Vanstone, S. A. *Handbook of Applied Cryptography*, CRC Press, 1996, §8.2 RSA.

## Si ndiqet metoda e kursit

**Inversi modular.** Eksponenti privat d gjendet në këtë radhë:

1. PMP(φ(n), e).
2. Pjesëtimet e njëpasnjëshme me mbetje.
3. Zëvendësimet nga poshtë lart.
4. Barazimi i Bézout-it: 1 = a · φ(n) + b · e.
5. Koeficienti b pranë e.
6. Kthimi i b në pozitiv modulo φ(n).
7. Kontrolli: e · d mod φ(n) = 1.

**Mbetjet.** Çdo rezultat kthehet në mbetjen më të vogël jonegative, nga 0 deri në n − 1.

**Square & Multiply.** Tabela tregon çdo bit, katrorin dhe shumëzimin.

## Vendime të laboratorit

- Faktorizimi i n bëhet për qëllime didaktike. Në praktikë Bobi i njeh p dhe q, sepse i zgjedh vetë kur krijon çelësat.
- p dhe q kufizohen nga 3 deri në 997, që llogaritjet të ndiqen me dorë dhe të mbeten të sakta me `Number`.
- Nënshkrimi llogaritet drejt mbi m, pa hash dhe pa padding. Demonstrimi nuk provon sigurinë e sistemeve reale.

## Kodi i jashtëm

Nuk përdoret asnjë bibliotekë. Të gjitha llogaritjet janë shkruar te `script.js`.
