# Laboratori RShA

Shifrimi dhe nënshkrimi digjital me numra të vegjël. Alice shifron një mesazh, Bobi e deshifron dhe e nënshkruan, pastaj nënshkrimi verifikohet me çelësin publik të Bobit.

Universiteti “Aleksandër Moisiu” Durrës (UAMD), Master i Shkencave Kompjuterike të Aplikuara. Lënda: Laboratori i Kriptografisë. Studenti: Sabian Zhupa. Pedagogu: Prof. Artur Baxhaku.

> Vetëm për ushtrime me numra të vegjël. Pa hash ose padding.

## Hapja

Hap `index.html` me dy klikime. Faqja punon pa internet, pa server dhe pa instalim.

## Përdorimi

Faqja ka tri skeda. Secila ka një shembull të shkruar për këtë laborator. Shembulli ngarkohet kur hapet skeda për herë të parë. Kur kthehesh në një skedë, gjen vlerat dhe rezultatin që kishe lënë.

| Skeda | Shembulli | Hyrjet | Hapat |
| --- | --- | --- | --- |
| Ushtrimi i plotë | Leximi i sensorit | n = 779, e = 43, C = 362 | H1 Fermati dhe φ(n), H2 d, H4 m. Pastaj H1 S, H2 verifikimi |
| Shifrim dhe deshifrim | Numri i raftit | p = 17, q = 29, e = 53, m = 81 | H1 n dhe φ(n), H2 d, H3 C, H4 m′ |
| Nënshkrim dhe verifikim | Konfirmimi i porosisë | p = 19, q = 31, e = 37, m = 86 | H1 S, H2 verifikimi |

Përgjigjet nuk janë të ruajtura në kod. Ato llogariten kur shtypet një buton.

- **Zgjidh ushtrimin:** jep përfundimin dhe raportin menjëherë. “Shiko hapat” shfaq të gjitha llogaritjet.
- **Hap pas hapi:** zbulon një hap në një kohë. Përdor “Mbrapa”, “Hapi tjetër” ose “Shfaq përfundimin”. Raporti shfaqet te hapi i fundit.
- **Shiko llogaritjet:** hap tabelat e gjata të Euklidit dhe Square & Multiply.
- **Vlerat e mia:** shfaqet kur ndryshon një hyrje. Vlerat e tjera ruhen. “Rikthe shembullin” ringarkon shembullin e skedës, “Pastro” i zbraz fushat.
- **Kam një tekst të shifruar C:** te shifrimi, gjen m nga C pa kërkuar m. Rezultati kontrollohet me rishifrim.
- **Kam një nënshkrim S:** te nënshkrimi, verifikon S vetëm me n, e, m dhe S.

## Raporti i ushtrimit

Te shifrimi raporti tregon rrugën e numrit dhe krahasimin e fundit. Te ushtrimi i plotë dhe te nënshkrimi i përgjigjet pyetjes “A vlen i njëjti nënshkrim nëse ndryshon mesazhi?”

“Provo me një mesazh tjetër” kontrollon m + 1 me të njëjtën S, ose 0 kur m = n − 1. Mesazhi i provës ka fushën e vet, prandaj hyrjet nuk ndryshojnë. Pas çdo ndryshimi shtyp “Verifiko përsëri”. Vetëm “Nënshkruaj përsëri” krijon një S të re, për mesazhin e provës.

## Kufijtë

p dhe q janë të thjeshtë, tekë, të ndryshëm, nga 3 deri në 997. Duhet 1 < e < φ(n) dhe PMP(e, φ(n)) = 1. Vlerat m, C dhe S janë nga 0 deri në n − 1. Gabimi shfaqet poshtë fushës dhe vlerat e tjera mbeten.

Te “Kam një nënshkrim S” faktorët nuk kërkohen. Kontrollohet vetëm që n të jetë tek, i përbërë dhe jo katror i plotë, dhe që e të jetë tek me 1 < e < n.

## Formulat

| Hapi | Formula |
| --- | --- |
| Metoda e Fermatit | t<sup>2</sup> − n = r<sup>2</sup>, p = t − r, q = t + r |
| Moduli dhe φ | n = p · q, φ(n) = (p − 1)(q − 1) |
| Eksponenti privat | 1 = a · φ(n) + b · e, d = b mod φ(n) |
| Shifrimi | C = m<sup>e</sup> mod n |
| Deshifrimi | m′ = C<sup>d</sup> mod n |
| Nënshkrimi | S = m<sup>d</sup> mod n |
| Verifikimi | m′ = S<sup>e</sup> mod n, i vlefshëm kur m′ = m |

## Skedarët

- `index.html`: struktura, fushat dhe dialogët
- `style.css`: pamja
- `script.js`: llogaritjet, validimi, formulat e hapave dhe veprimet e butonave
- `ACADEMIC_SOURCES.md`: burimet e metodave matematikore. U shkrua për versionin e mëparshëm, me më shumë algoritme, prandaj përmend edhe skedarë që nuk janë këtu.

Versioni i mëparshëm ruhet në degën lokale `rezerve-astro`.
