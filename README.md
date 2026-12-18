# Laboratori RSA

Shifrimi dhe nënshkrimi digjital me numra të vegjël. Projekt për lëndën e Kriptografisë, Universiteti “Aleksandër Moisiu” Durrës. Punoi Sabian Zhupa, pedagogu prof. Artur Baxhaku.

> RSA aritmetik për ushtrime. Parametra të vegjël, pa hash ose padding. Vetëm për demonstrim.

## Hapja

Hap `index.html` me dy klikime. Faqja punon pa internet, pa server dhe pa instalim.

## Përdorimi

1. **Çelësat:** shtyp “Ngarko shembull”, pastaj “Gjenero çelësat”.
2. **Shifrimi:** shtyp “Shifro”, pastaj “Deshifro”. Fusha C mund të plotësohet edhe me dorë.
3. **Nënshkrimi:** shtyp “Nënshkruaj” dhe “Verifiko”. Pastaj ndrysho vetëm M dhe verifiko përsëri: S mbetet e njëjtë, por nënshkrimi del i pavlefshëm.

## Formulat

| Hapi | Formula |
| --- | --- |
| Moduli dhe φ | n = p · q, φ(n) = (p − 1)(q − 1) |
| Eksponenti privat | 1 = a · φ(n) + b · e, d = b mod φ(n) |
| Shifrimi | C = M<sup>e</sup> mod n |
| Deshifrimi | M′ = C<sup>d</sup> mod n |
| Nënshkrimi | S = M<sup>d</sup> mod n |
| Verifikimi | M′ = S<sup>e</sup> mod n, i vlefshëm kur M′ = M |

## Shembuj për kontroll

| p, q, e | n, φ(n), d | Mesazhi | C | S |
| --- | --- | --- | --- | --- |
| 29, 37, 853 | 1073, 1008, 13 | 123 | 83 | 460 |
| 11, 13, 7 | 143, 120, 103 | 15 | 115 | 141 |
| 23, 43, 853 | 989, 924, 13 | 222 | 953 | 695 |

## Skedarët

- `index.html`: struktura, formulat dhe fushat
- `style.css`: pamja
- `script.js`: llogaritjet, validimi dhe veprimet e butonave
- `ACADEMIC_SOURCES.md`: burimet akademike. U shkrua për versionin e mëparshëm, me më shumë algoritme, prandaj përmend edhe skedarë që nuk janë këtu.

Versioni i mëparshëm ruhet në degën lokale `rezerve-astro`.
