# Raporti i testimit: Laboratori RShA

Testuar më 18 dhjetor 2026. Gjatë testimit nuk u ndryshua asnjë rresht kodi.

## 1. Përmbledhja

**Matematika është e saktë.** Në 67 ushtrime të zgjidhura në ndërfaqen reale dhe në mbi një milion kontrolle të funksioneve nuk u gjet asnjë numër i gabuar.

**Aplikacioni nuk është ende gati për dorëzim.** Nuk ka gabime kritike, por ka dy probleme të rënda:

1. Pas “Nënshkruaj përsëri”, “Zgjidh ushtrimin” dhe “Hap pas hapi” japin nënshkrime të ndryshme (H-1).
2. Ky version nuk është në GitHub. Atje ndodhet ende versioni i vjetër, që përmend katër tezat e provimit (H-2).

| Ashpërsia | Numri | Gjetjet |
| --- | --- | --- |
| Critical | 0 | — |
| High | 2 | H-1, H-2 |
| Medium | 4 | M-1 deri M-4 |
| Low | 8 | L-1 deri L-8 |

### Sa teste u kryen

| Grupi | Kryer | Kaluan | Dështuan |
| --- | --- | --- | --- |
| Motori: funksionet e `script.js` kundrejt Python | 1 101 620 | 1 101 620 | 0 |
| Numrat e lexuar nga ekrani kundrejt Python (6081 në Chrome, 6081 në Edge) | 12 162 | 12 162 | 0 |
| Krahasimi “Zgjidh” / “Hap pas hapi” (261 në çdo shfletues) | 522 | 522 | 0 |
| Testet funksionale dhe edge cases (573 në çdo shfletues) | 1 146 | 1 128 | 18 |
| Suita e mëparshme e regresionit (373 në çdo shfletues) | 746 | 746 | 0 |

18 dështimet janë 9 teste që dështuan njësoj në të dy shfletuesit. Ato u përkasin gjashtë gjetjeve: H-1, M-1 (4 teste), L-1, L-2, L-3 dhe L-4. Gjetjet e tjera dolën nga leximi i kodit dhe i dokumentacionit. Suitat mbulojnë pjesërisht të njëjtat sjellje, prandaj numrat nuk janë veçori të ndryshme.

Në ekzekutimet e para dështuan edhe disa teste për shkak të gabimeve në vetë testet, jo në aplikacion. Një test lexonte bllokun “Si u gjetën çelësat?” në vendin e gabuar. Një tjetër priste gabim për m bosh te “Hap pas hapi”, ku aplikacioni i shfaq me qëllim çelësat. I korrigjova testet dhe i përsërita suitat nga fillimi. Tabela jep ekzekutimin e fundit.

## 2. Versioni i testuar

Dega `main`, commit-i `9897ce9`, me ndryshime lokale të pakomituara në pesë skedarë. SHA-256 u kontrollua para dhe pas testimit dhe nuk ndryshoi.

| Skedari | SHA-256 |
| --- | --- |
| `index.html` | `b51fa33182071be2b56e531cb67d95cd72036a4df4613b5df9d376d449532032` |
| `style.css` | `15ea6864895dbbeeecc5602e3575a48e8e78e061916424bd6c0840d7dbf43833` |
| `script.js` | `ceb0a08020317c3410777f7b204f7d0459a510172505513f28e5449a2e856c18` |
| `README.md` | `455aeadc6efc200a285697541242113bf093c3832ab5349b8f9223bfc1636a94` |
| `ACADEMIC_SOURCES.md` | `b5dce74a513b1ce18ae9454d9abb19c21de4fd856c59e0d09e921e2b7231b7f0` |

**Mjedisi:** Windows 11, Chrome 159 dhe Edge 159 pa dritare (headless), me klikime dhe shtypje reale të tastierës. Faqja u hap nga disku me rrjetin të shkëputur. Referenca: Python 3.15.2 me `pow()`, `math.gcd`, `math.isqrt` dhe `divmod`, pa kopjuar kod nga `script.js`.

## 3. Saktësia matematikore

### 3.1 Funksionet

| Funksioni | Çfarë u kontrollua | Raste | Gabime |
| --- | --- | --- | --- |
| `isPrime` | Çdo numër nga 0 deri në 1 000 000, kundrejt sitës së Eratostenit | 1 000 001 | 0 |
| `fermatFactor` | Të gjitha çiftet e mundshme p < q: t, r, p, q, prova e parë dhe numri i provave | 13 861 | 0 |
| `gcd` | Çifte të rastit (e, φ(n)) | 19 869 | 0 |
| `modInverse` | d e saktë, ose `null` kur inversi nuk ekziston | 19 869 | 0 |
| Euklidi dhe Bézout | Çdo pjesëtim, çdo rresht “mbetja = a · φ(n) + b · e” dhe barazimi i fundit | 6 151 | 0 |
| `modPow`, rezultati | Edhe me vlerat më të mëdha të lejuara | 20 004 | 0 |
| `modPow`, tabela | Çdo bit, katror dhe shumëzim | 20 004 | 0 |
| Vajtje-ardhje | Çdo m nga 0 deri në n − 1 për tre shembujt: shifrim-deshifrim dhe nënshkrim-verifikim | 1 861 | 0 |

Saktësia e `Number` mjafton. Prodhimi më i madh para “mod” është nën 10<sup>12</sup>, ndërsa kufiri i saktë është rreth 9 · 10<sup>15</sup>.

### 3.2 Hapat H1–H4 në ekran

Për çdo ushtrim u lexuan nga faqja formula, zëvendësimi, rezultati dhe të gjitha tabelat. Python i rillogariti veçmas.

| Çfarë u kontrollua në ekran | Kontrolle | Gabime |
| --- | --- | --- |
| Fermati: rreshtat, zëvendësimi, p, q dhe φ(n) | 1 782 | 0 |
| n dhe φ(n) kur jepen p dhe q | 44 | 0 |
| Euklidi, PMP, Bézout, d, e · d mod φ(n) dhe çelësat | 1 470 | 0 |
| Square & Multiply: zëvendësimi, biti, katrori, shumëzimi, rezultati | 2 444 | 0 |
| Rishifrimi, m′ = m, vendimi, përmbledhja, raporti dhe etiketat | 341 | 0 |

### 3.3 Parametrat, rezultati i pritur dhe ai real

Rreshtat 1–3 janë shembujt e aplikacionit. 64 të tjerët u gjeneruan për këtë test. Kolona “I pritur” vjen nga Python, “Real” u lexua nga ekrani. “Po” do të thotë se rezultati përputhet në të dyja mënyrat, në të dy shfletuesit dhe në çdo rresht të tabelave.

<details>
<summary>Hap tabelën me 67 ushtrime</summary>

| Nr. | Ushtrimi | Hyrjet | I pritur | Real | Përputhet |
| --- | --- | --- | --- | --- | --- |
| 1 | Plotë: Leximi i sensorit (shembulli) | n=779, e=43, C=362 | p=19, q=41, d=67, m=58, S=438 | p=19, q=41, d=67, m=58, S=438 | Po |
| 2 | Shifrim: Numri i raftit (shembulli) | p=17, q=29, e=53, m=81 | n=493, d=93, C=455, m′=81 | n=493, d=93, C=455, m′=81 | Po |
| 3 | Nënshkrim: Konfirmimi i porosisë (shembulli) | p=19, q=31, e=37, m=86 | n=589, d=73, S=105, m′=86 | n=589, d=73, S=105, m′=86 | Po |
| 4 | Plotë: n më i vogël | n=15, e=3, C=6 | p=3, q=5, d=3, m=6, S=6 | p=3, q=5, d=3, m=6, S=6 | Po |
| 5 | Plotë: n më i madh | n=988027, e=280769, C=292472 | p=991, q=997, d=343649, m=861996, S=614357 | p=991, q=997, d=343649, m=861996, S=614357 | Po |
| 6 | Plotë: faktorë shumë larg | n=2991, e=1871, C=1829 | p=3, q=997, d=1103, m=1712, S=2192 | p=3, q=997, d=1103, m=1712, S=2192 | Po |
| 7 | Shifrim: n më i vogël | p=3, q=5, e=3, m=10 | n=15, d=3, C=10, m′=10 | n=15, d=3, C=10, m′=10 | Po |
| 8 | Shifrim: n më i madh | p=991, q=997, e=209801, m=856256 | n=988027, d=542921, C=141381, m′=856256 | n=988027, d=542921, C=141381, m′=856256 | Po |
| 9 | Shifrim: faktorë shumë larg | p=3, q=997, e=1097, m=69 | n=2991, d=641, C=2601, m′=69 | n=2991, d=641, C=2601, m′=69 | Po |
| 10 | Nënshkrim: n më i vogël | p=3, q=5, e=3, m=2 | n=15, d=3, S=8, m′=2 | n=15, d=3, S=8, m′=2 | Po |
| 11 | Nënshkrim: n më i madh | p=991, q=997, e=184303, m=918585 | n=988027, d=72847, S=854277, m′=918585 | n=988027, d=72847, S=854277, m′=918585 | Po |
| 12 | Nënshkrim: faktorë shumë larg | p=3, q=997, e=617, m=1657 | n=2991, d=113, S=1216, m′=1657 | n=2991, d=113, S=1216, m′=1657 | Po |
| 13 | C e dhënë: n më i vogël | p=3, q=5, e=3, C=4 | n=15, d=3, m=4 | n=15, d=3, m=4 | Po |
| 14 | C e dhënë: n më i madh | p=991, q=997, e=616211, C=332967 | n=988027, d=753011, m=560395 | n=988027, d=753011, m=560395 | Po |
| 15 | C e dhënë: faktorë shumë larg | p=3, q=997, e=1085, C=2450 | n=2991, d=1757, m=2204 | n=2991, d=1757, m=2204 | Po |
| 16 | S e dhënë: n më i vogël | n=15, e=3, m=9, S=8 | m′=2, i pavlefshëm | m′=2, i pavlefshëm | Po |
| 17 | S e dhënë: n më i madh | n=988027, e=754451, m=539667, S=665898 | m′=328834, i pavlefshëm | m′=328834, i pavlefshëm | Po |
| 18 | S e dhënë: faktorë shumë larg | n=2991, e=121, m=1442, S=851 | m′=1442, i vlefshëm | m′=1442, i vlefshëm | Po |
| 19 | Plotë | n=101263, e=18657, C=58172 | p=131, q=773, d=59833, m=52194, S=51162 | p=131, q=773, d=59833, m=52194, S=51162 | Po |
| 20 | Plotë | n=11219, e=8351, C=9728 | p=13, q=863, d=1583, m=4573, S=10001 | p=13, q=863, d=1583, m=4573, S=10001 | Po |
| 21 | Plotë | n=100259, e=34109, C=84885 | p=107, q=937, d=7973, m=3422, S=37856 | p=107, q=937, d=7973, m=3422, S=37856 | Po |
| 22 | Plotë | n=48493, e=9073, C=24534 | p=71, q=683, d=15317, m=47680, S=35752 | p=71, q=683, d=15317, m=47680, S=35752 | Po |
| 23 | Plotë | n=796153, e=746845, C=347717 | p=857, q=929, d=33013, m=47391, S=672662 | p=857, q=929, d=33013, m=47391, S=672662 | Po |
| 24 | Plotë | n=328021, e=235259, C=180026 | p=331, q=991, d=185939, m=165680, S=146045 | p=331, q=991, d=185939, m=165680, S=146045 | Po |
| 25 | Plotë | n=298289, e=266405, C=128519 | p=313, q=953, d=134189, m=118232, S=205022 | p=313, q=953, d=134189, m=118232, S=205022 | Po |
| 26 | Plotë | n=85541, e=52669, C=11882 | p=113, q=757, d=10837, m=68733, S=42019 | p=113, q=757, d=10837, m=68733, S=42019 | Po |
| 27 | Plotë | n=355, e=213, C=167 | p=5, q=71, d=117, m=57, S=267 | p=5, q=71, d=117, m=57, S=267 | Po |
| 28 | Plotë | n=245227, e=90521, C=241710 | p=251, q=977, d=231881, m=192039, S=211985 | p=251, q=977, d=231881, m=192039, S=211985 | Po |
| 29 | Shifrim | p=571, q=919, e=109507, m=433264 | n=524749, d=52423, C=8516, m′=433264 | n=524749, d=52423, C=8516, m′=433264 | Po |
| 30 | Shifrim | p=71, q=523, e=25783, m=21653 | n=37133, d=31567, C=6432, m′=21653 | n=37133, d=31567, C=6432, m′=21653 | Po |
| 31 | Shifrim | p=673, q=941, e=103793, m=128393 | n=633293, d=368657, C=248422, m′=128393 | n=633293, d=368657, C=248422, m′=128393 | Po |
| 32 | Shifrim | p=389, q=461, e=173619, m=121069 | n=179329, d=94619, C=176566, m′=121069 | n=179329, d=94619, C=176566, m′=121069 | Po |
| 33 | Shifrim | p=197, q=617, e=40395, m=19977 | n=121549, d=8067, C=94174, m′=19977 | n=121549, d=8067, C=94174, m′=19977 | Po |
| 34 | Shifrim | p=13, q=47, e=71, m=464 | n=611, d=311, C=575, m′=464 | n=611, d=311, C=575, m′=464 | Po |
| 35 | Shifrim | p=647, q=947, e=530223, m=474171 | n=612709, d=407111, C=23310, m′=474171 | n=612709, d=407111, C=23310, m′=474171 | Po |
| 36 | Shifrim | p=373, q=859, e=262687, m=310680 | n=320407, d=251215, C=124885, m′=310680 | n=320407, d=251215, C=124885, m′=310680 | Po |
| 37 | Shifrim | p=557, q=577, e=33521, m=209157 | n=321389, d=274961, C=161306, m′=209157 | n=321389, d=274961, C=161306, m′=209157 | Po |
| 38 | Shifrim | p=563, q=839, e=409471, m=418904 | n=472357, d=114903, C=108027, m′=418904 | n=472357, d=114903, C=108027, m′=418904 | Po |
| 39 | Nënshkrim | p=29, q=907, e=22859, m=3557 | n=26303, d=10859, S=9472, m′=3557 | n=26303, d=10859, S=9472, m′=3557 | Po |
| 40 | Nënshkrim | p=521, q=827, e=299597, m=144213 | n=430867, d=2053, S=255265, m′=144213 | n=430867, d=2053, S=255265, m′=144213 | Po |
| 41 | Nënshkrim | p=37, q=619, e=19363, m=2284 | n=22903, d=2059, S=18786, m′=2284 | n=22903, d=2059, S=18786, m′=2284 | Po |
| 42 | Nënshkrim | p=19, q=571, e=5239, m=7882 | n=10849, d=1459, S=7293, m′=7882 | n=10849, d=1459, S=7293, m′=7882 | Po |
| 43 | Nënshkrim | p=139, q=523, e=57953, m=18744 | n=72697, d=55949, S=72589, m′=18744 | n=72697, d=55949, S=72589, m′=18744 | Po |
| 44 | Nënshkrim | p=331, q=509, e=87211, m=104010 | n=168479, d=145171, S=61563, m′=104010 | n=168479, d=145171, S=61563, m′=104010 | Po |
| 45 | Nënshkrim | p=199, q=239, e=20905, m=32434 | n=47561, d=5773, S=14294, m′=32434 | n=47561, d=5773, S=14294, m′=32434 | Po |
| 46 | Nënshkrim | p=701, q=743, e=410099, m=155987 | n=520843, d=400899, S=246379, m′=155987 | n=520843, d=400899, S=246379, m′=155987 | Po |
| 47 | Nënshkrim | p=23, q=569, e=2373, m=12063 | n=13087, d=2317, S=5941, m′=12063 | n=13087, d=2317, S=5941, m′=12063 | Po |
| 48 | Nënshkrim | p=389, q=953, e=304477, m=361924 | n=370717, d=310901, S=166204, m′=361924 | n=370717, d=310901, S=166204, m′=361924 | Po |
| 49 | C e dhënë | p=73, q=787, e=22687, C=23690 | n=57451, d=36751, m=41733 | n=57451, d=36751, m=41733 | Po |
| 50 | C e dhënë | p=193, q=251, e=20633, C=24625 | n=48443, d=32297, m=21054 | n=48443, d=32297, m=21054 | Po |
| 51 | C e dhënë | p=139, q=367, e=39863, C=48085 | n=51013, d=30803, m=4685 | n=51013, d=30803, m=4685 | Po |
| 52 | C e dhënë | p=89, q=947, e=82525, C=39835 | n=84283, d=41221, m=78980 | n=84283, d=41221, m=78980 | Po |
| 53 | C e dhënë | p=163, q=587, e=42377, C=20639 | n=95681, d=91397, m=70774 | n=95681, d=91397, m=70774 | Po |
| 54 | S e dhënë | n=187741, e=68995, m=51753, S=43515 | m′=120751, i pavlefshëm | m′=120751, i pavlefshëm | Po |
| 55 | S e dhënë | n=137759, e=116051, m=122775, S=36761 | m′=122775, i vlefshëm | m′=122775, i vlefshëm | Po |
| 56 | S e dhënë | n=221057, e=107221, m=125244, S=31211 | m′=125244, i vlefshëm | m′=125244, i vlefshëm | Po |
| 57 | S e dhënë | n=239693, e=228427, m=211055, S=52922 | m′=211055, i vlefshëm | m′=211055, i vlefshëm | Po |
| 58 | S e dhënë | n=321089, e=3673, m=43263, S=129616 | m′=305410, i pavlefshëm | m′=305410, i pavlefshëm | Po |
| 59 | S e dhënë | n=461927, e=272387, m=332706, S=273667 | m′=260710, i pavlefshëm | m′=260710, i pavlefshëm | Po |
| 60 | Shifrim: m = 0 | p=101, q=103, e=4543, m=0 | n=10403, d=4807, C=0, m′=0 | n=10403, d=4807, C=0, m′=0 | Po |
| 61 | Nënshkrim: m = 0 | p=101, q=103, e=8029, m=0 | n=10403, d=8269, S=0, m′=0 | n=10403, d=8269, S=0, m′=0 | Po |
| 62 | Shifrim: m = 1 | p=101, q=103, e=10093, m=1 | n=10403, d=4957, C=1, m′=1 | n=10403, d=4957, C=1, m′=1 | Po |
| 63 | Nënshkrim: m = 1 | p=101, q=103, e=761, m=1 | n=10403, d=7841, S=1, m′=1 | n=10403, d=7841, S=1, m′=1 | Po |
| 64 | Shifrim: m = p | p=101, q=103, e=8783, m=101 | n=10403, d=4247, C=9797, m′=101 | n=10403, d=4247, C=9797, m′=101 | Po |
| 65 | Nënshkrim: m = p | p=101, q=103, e=10003, m=101 | n=10403, d=4867, S=7272, m′=101 | n=10403, d=4867, S=7272, m′=101 | Po |
| 66 | Shifrim: m = n − 1 | p=101, q=103, e=7697, m=10402 | n=10403, d=7433, C=10402, m′=10402 | n=10403, d=7433, C=10402, m′=10402 | Po |
| 67 | Nënshkrim: m = n − 1 | p=101, q=103, e=3731, m=10402 | n=10403, d=4571, S=10402, m′=10402 | n=10403, d=4571, S=10402, m′=10402 | Po |

</details>

## 4. Testet funksionale

| Çfarë u provua | Rezultati |
| --- | --- |
| Tri skedat, shembujt, “Pastro”, “Rikthe shembullin”, “Ndrysho vlerat” | Kaloi |
| “Hap pas hapi”: “Mbrapa”, “Hapi tjetër”, “Shfaq përfundimin”, rendi H1, H2, H4, H1, H2 | Kaloi |
| “Zgjidh” dhe “Hap pas hapi” nga fillimi: hapat, përmbledhja dhe raporti njësoj në 67 ushtrime | Kaloi |
| “Zgjidh” dhe “Hap pas hapi” pas “Nënshkruaj përsëri” | **Dështoi (H-1)** |
| Prova me mesazh tjetër: 59 me S = 438 del i pavlefshëm, hyrjet nuk preken | Kaloi |
| “Kam një tekst të shifruar C” dhe “Kam një nënshkrim S” | Kaloi, por shih M-1 |
| Ndryshimi i çdo fushe pas zgjidhjes: rezultati dhe raporti i vjetër hiqen (22 raste) | Kaloi |
| Dy dialogët: hapja, Escape, “Mbyll”, kthimi i fokusit | Kaloi |
| Tastiera: çdo kontroll arrihet me Tab, Enter zgjidh, fokusi duket | Kaloi |
| Gjerësitë 320, 360, 390, 768, 1280 dhe 1920 px, edhe me tabelat hapur | Kaloi |
| Kontrasti i tekstit: më i ulëti 6,7 : 1 | Kaloi |
| Pa internet, pa burime të jashtme, konsola pa gabime | Kaloi |

## 5. Edge cases dhe validimi

U provuan 65 hyrje të gabuara, secila me të dy butonat. Asnjë nuk dha përfundim, raport ose gabim JavaScript. Në çdo rast mesazhi doli nën fushën e duhur dhe fokusi shkoi atje.

| Hyrja | Pritej | Real |
| --- | --- | --- |
| Negative: p = −17, e = −5, m = −1, C = −1, S = −1 | Refuzohen | Refuzohen me kufirin e saktë |
| 17.5, 17,5, 1e2, +17, “1 7”, abc, HTML | Refuzohen | “duhet të jetë numër i plotë, i shkruar vetëm me shifra” |
| Fushë bosh ose vetëm hapësira | Refuzohet | “fusha … është bosh”. Te hapat, m ose C bosh lejon vetëm çelësat |
| p = 15, 561; q = 27 | Refuzohen | “nuk është numër i thjeshtë” |
| p = 0, 1, 2, 999, 1009 dhe një numër 30-shifror | Refuzohen | “nga 3 deri në 997” |
| p = q = 17; n = 361 | Refuzohen | “të ndryshëm”; “n = 19 · 19” |
| e = 0, 1, φ(n), φ(n) + 1 | Refuzohen | “duhet 1 < e < φ(n)” |
| e = 7 me φ(n) = 448; e = 15 me φ(n) = 720 | Refuzohen | “PMP(7, 448) = 7, jo 1” |
| n = 14, 778, 787, 105, 3027, 988029 | Refuzohen | Arsyeja e saktë për secilin, por shih M-1 dhe L-3 |
| m = n, C = n, S = n | Refuzohen | “duhet 0 ≤ m < n, ku n = …” |
| m = 0 dhe m = 1 | C = m dhe S = m | Po |
| m = p dhe m = q | Deshifrohet saktë | Po |
| m = n − 1 | C = n − 1 dhe S = n − 1 | Po |
| p > q | I njëjti rezultat | Po |
| 0081 | 81 | 81 |
| −0 | Refuzohet ose 0 | Pranohet si 0, pa pasojë |

## 6. Gabimet e gjetura

### High

#### H-1. Dy mënyrat japin nënshkrime të ndryshme pas “Nënshkruaj përsëri”

**Vendi:** `script.js:939` (`startSteps`). Rikthimi i mesazhit origjinal ekziston vetëm te `solveExercise`, `script.js:926–929`.

**Riprodhimi**
1. Hap faqen dhe shtyp “Zgjidh ushtrimin”. Del S = 438 për m = 58.
2. Shtyp “Provo me një mesazh tjetër”, pastaj “Nënshkruaj përsëri”.
3. Shtyp “Hap pas hapi” dhe shko te hapi 5. Del **S = 611, për m = 59**.
4. Shtyp “Zgjidh ushtrimin”. Del **S = 438, për m = 58**.

**Pse ka rëndësi:** hyrjet janë të njëjta, por përgjigjet jo. Hapi H4 gjen m = 58, ndërsa hapi tjetër nënshkruan 59 pa e shpjeguar. Raporti e quan 59 “Origjinal”. Aritmetika është e saktë, sepse 59<sup>67</sup> mod 779 = 611, por zinxhiri i ushtrimit prishet.

**Korrigjimi:** nxirr rreshtat 926–929 në një funksion të vogël dhe thirre në fillim të `solveExercise` dhe të `startSteps`.

![Hapi 5 me S = 611 për m = 59, ndërsa teksti i hapur është 58](test-screenshots/11-g1-hapa.png)

#### H-2. Versioni i testuar nuk është në GitHub, dhe atje ka ende referenca provimi

**Vendi:** `origin/main` dhe `HEAD` janë të dyja te `9897ce9`. Pesë skedarët e rinj janë të pakomituar.

**Riprodhimi:** `git status`, pastaj `git show HEAD:ACADEMIC_SOURCES.md`. Rreshti 8 thotë “four exam papers that carry the name of the lecturer”. Edhe rreshtat 19, 27, 29, 42, 51, 52, 66, 85, 102 dhe 107 përmendin pyetje provimi. Në skedarët aktualë kjo lidhje u hoq.

**Pse ka rëndësi:** kush hap repository-n sheh versionin e vjetër dhe materialin që pedagogu nuk e lejon. Edhe pas një commit-i të ri, versioni i vjetër mbetet në histori. Nuk kontrollova nëse repository-ja është publike.

**Korrigjimi:** vendos ti. Mënyra më e thjeshtë është dorëzimi i dosjes pa `.git`. Nëse dorëzohet lidhja e GitHub-it, duhen commit dhe push, si dhe një vendim për historinë.

### Medium

#### M-1. Verifikimi i pavarur pranon çelësa që faqja i quan të palejuar

**Vendi:** `script.js:418–435` (`readPublicKey`), `script.js:333–356` (`readN`), udhëzimi te `script.js:811–814`.

**Riprodhimi:** te “Nënshkrim dhe verifikim” shëno “Kam një nënshkrim S” dhe vendos një nga këto. Të gjitha japin “✓ I vlefshëm”.

| n | e | m | S | Problemi |
| --- | --- | --- | --- | --- |
| 105 | 5 | 32 | 2 | n = 3 · 5 · 7 |
| 3027 | 5 | 32 | 2 | n = 3 · 1009, jashtë kufirit |
| 589 | 3 | 8 | 2 | PMP(3, 540) = 3, pra d nuk ekziston |
| 589 | 541 | 8 | 8 | e > φ(n) = 540 |

**Pse ka rëndësi:** në të njëjtin ekran shkruhet “n = p · q” dhe “PMP(e, φ(n)) = 1”. Te rasti i tretë, nëntë S të ndryshme (2, 33, 41, 174, 250, 382, 413, 515, 546) japin 8, prandaj nënshkrimi nuk është i vetëm. Barazimi S<sup>e</sup> mod n = m llogaritet saktë. README e përshkruan kontrollin më të dobët, por faqja jo.

**Korrigjimi:** te ky veprim shfaq një udhëzim tjetër, p.sh. “Verifikuesi njeh vetëm (n, e). Pa faktorët nuk kontrollohet dot PMP(e, φ(n)) = 1.”

![n = 105 pranohet si çelës i vlefshëm](test-screenshots/12-g3-n105.png)

#### M-2. Historia e ushtrimit të plotë nuk shpjegon kush e faktorizon n

**Vendi:** `script.js:121–126` dhe `script.js:624`.

**Riprodhimi:** lexo kërkesën e “Leximit të sensorit”, pastaj hapin H1 të nënshkrimit.

**Pse ka rëndësi:** Bobi i njeh p, q dhe d, prandaj nuk ka arsye ta faktorizojë modulin e vet. Ushtrimi e gjen d vetëm nga çelësi publik, pastaj thotë se atë “e ka vetëm ai”. Një pedagog mund ta kapë këtë kundërthënie.

**Korrigjimi:** shto një fjali, p.sh. “Moduli është i vogël, prandaj në ushtrim e gjejmë d nga çelësi publik. Me module reale kjo nuk është praktike.”

#### M-3. Euklidi nuk paraqitet si në shënimet e kursit

**Vendi:** `script.js:517–529` (`euclidTable`), krahasuar me `ACADEMIC_SOURCES.md:77`, pika “Inverse”.

**Riprodhimi:** hap “Shiko llogaritjet: Euklidi i zgjeruar”. Burimi përshkruan rreshtat e pjesëtimit, pastaj zëvendësimin mbrapsht, pastaj Bézout. Faqja jep koeficientët a dhe b në çdo rresht, pa zëvendësim mbrapsht.

**Pse ka rëndësi:** rezultati është i saktë dhe metoda e njohur, por nuk është mënyra që sipas burimit përdoret në kurs.

**Korrigjimi:** krahasoje me fletoren. Nëse pedagogu kërkon zëvendësimin mbrapsht, shto ata rreshta. Përndryshe, përgatit shpjegimin te pjesa 8.

#### M-4. `ACADEMIC_SOURCES.md` përshkruan një projekt tjetër

**Vendi:** `ACADEMIC_SOURCES.md:32`, `:57`, `:88`, `:101`.

**Riprodhimi:** kërko `Biblioteka`, `/rreth-projektit/`, `src/lib` dhe `BigInt`. Asnjë nuk ekziston këtu. Dokumenti flet edhe për Hill, Playfair, ElGamal, Shamir e të tjera. Rreshti 29 thotë se Fermati për RSA përmendet në shënime. Versioni i mëparshëm thoshte se ai dilte vetëm te pyetjet e provimit, prandaj fjalia duhet kontrolluar me fletoren.

**Pse ka rëndësi:** pedagogu mund të pyesë për pjesë që nuk janë në projekt. README e paralajmëron (rreshti 61), por nuk e zgjidh.

**Korrigjimi:** mbaj vetëm pjesët për RSA, Euklidin, inversin, Square & Multiply dhe Fermatin, me burimin e saktë për secilën.

### Low

| Kodi | Vendi | Problemi dhe riprodhimi | Korrigjimi |
| --- | --- | --- | --- |
| L-1 | `script.js:631` | Gabim gramatikor në çdo hap verifikimi: “me çelësin publik **i** Bobit” | “me çelësin publik **të** Bobit” |
| L-2 | `script.js:1040–1045` | Shkruaj m = 999, shtyp “Zgjidh”, ndërro skedën dhe kthehu. Vlera e gabuar mbetet, mesazhi jo. Rishfaqet kur shtyp “Zgjidh” | Ruaj edhe gabimet, ose pranoje si sjellje |
| L-3 | `script.js:350–352` | n = 81 jep “n = 9 · 9, por p dhe q duhet të jenë të ndryshëm”. Problemi i vërtetë është që 9 nuk është i thjeshtë | Jep këtë mesazh vetëm kur `isPrime(root)` |
| L-4 | `script.js:568` | n = 11237: “√11237 ≈ 106,00, prandaj nisim nga t = ⌈√n⌉ = 107”. Duket si gabim. Ndodh për 58 nga 13 861 module | `toFixed(4)` |
| L-5 | `script.js:750–758` | Te “Ushtrimi i plotë” ka dy H1 dhe dy H2, pa titull ndarës, dhe H3 mungon. Te nënshkrimi gjetja e d fshihet te “Si u gjetën çelësat?” | Shto “Nënshkrimi” para H1 të dytë |
| L-6 | `script.js:1118` | Shëno “Kam një nënshkrim S”, ndrysho n dhe hiqe shenjën. p dhe q janë zbrazur pa njoftim, edhe kur n kthehet si ishte | Shto një njoftim |
| L-7 | `script.js:125`, `:1065`; `index.html:29` | “firma” përzihet me “nënshkrimi”. Komenti “për fjalinë e ushtrimit” është i vjetër. Komenti “USHTRIMI” qëndron mbi skedat | Njësoji dhe zhvendos komentin |
| L-8 | `README.md:63` | Përmend degën `rezerve-astro`, që nuk ekziston në këtë repository | Hiqe fjalinë |

### Vërejtje konceptuale, jo gabime

- **C mund të jetë e barabartë me m.** Te “Numri i raftit” m = 86 jep C = 86. Kjo ndodh për 25 nga 493 mesazhet, dhe te çelësi i nënshkrimit për 133 nga 589. Është veti e RSA-së së thjeshtë me numra të vegjël, por faqja nuk e shpjegon.
- **Nënshkrim i falsifikuar pa d.** Me n = 589, e = 37 zgjidh S = 2 dhe llogarit m = 2<sup>37</sup> mod 589 = 97. Verifikimi thotë “✓ I vlefshëm”. Kjo është arsyeja pse në praktikë duhen hash dhe padding. Faqja thotë “Pa hash ose padding”, por jo pasojën.
- **d mund të jetë e barabartë me e.** Për p = 3, q = 5, e = 3 del d = 3.
- **I njëjti çelës për shifrim dhe nënshkrim.** Për ushtrim është në rregull. Në praktikë çelësat ndahen.

Faqja nuk pretendon se demonstrimi provon sigurinë e sistemeve reale.

## 7. Kontrolli akademik dhe teknik

- **Terminologjia:** “RShA” është shkruar njësoj në faqe dhe në README. “RSA” ka mbetur te `ACADEMIC_SOURCES.md`, te titujt dhe përshkrimi i burimeve.
- **Ushtrimet:** ka vetëm tre, një për skedë. Në skedarët aktualë nuk u gjet parametër, kod ose tekst provimi. Fjalia e vetme për provimin është deklarata se nuk përdoret material provimi.
- **Përgjigjet** nuk janë të shkruara në kod. Ato llogariten pas klikimit.
- **Metoda:** Square & Multiply lexon bitet nga e majta, si në burim. Për Euklidin shih M-3.
- **Kodi:** vetëm HTML, CSS dhe JavaScript, pa biblioteka. Pjesa e llogaritjeve është e qartë. `script.js` ka 1 215 rreshta, dhe pjesa më e vështirë është gjendja e ndërfaqes, jo matematika.

## 8. Pjesët që mund të jenë të vështira në mbrojtje

| Pjesa | Pyetja e mundshme | Përgjigjja e shkurtër |
| --- | --- | --- |
| `fermatFactor`, `script.js:97` | Pse nis nga ⌈√n⌉ dhe pse ndalet te 997? | t<sup>2</sup> − n duhet të jetë ≥ 0. t = (p + q) / 2, dhe p e q nuk e kalojnë 997. |
| `modInverse`, `script.js:36` | Çfarë janë a dhe b? | Çdo mbetje shkruhet a · φ(n) + b · e. Kur mbetja është 1, b është inversi i e. |
| `script.js:69` | Pse shtohet φ(n)? | b mund të jetë negativ, dhe `%` në JavaScript e ruan shenjën. |
| `modPow`, `script.js:74` | Pse katror në çdo bit? | Biti tjetër e dyfishon eksponentin. Biti 1 i shton edhe 1. |
| Saktësia e deshifrimit | Pse C<sup>d</sup> kthen m? | e · d = 1 + k · φ(n). Nga Euleri m<sup>ed</sup> ≡ m. Kur m ka faktor p ose q, vlen sepse barazimi plotësohet veçmas modulo p dhe modulo q. |
| Historia e ushtrimit | Pse Bobi faktorizon modulin e vet? | Në praktikë nuk e bën. Këtu tregohet pse n i vogël nuk është i sigurt (M-2). |
| Nënshkrimi | A mund të falsifikohet? | Po, në këtë formë pa hash: zgjidh S dhe llogarit m = S<sup>e</sup> mod n. |
| `stepLists` dhe `runSteps`, `script.js:754` | Si përdorin dy mënyrat të njëjtin kod? | Çdo hap ka `run`, `isReady` dhe `html`. “Zgjidh” i kryen të gjithë, “Hap pas hapi” deri te hapi i hapur. |
| `saveWork` dhe `chooseTab`, `script.js:1019–1048` | Si ruhet puna e skedave? | Gjendja kopjohet në një objekt për skedë dhe rikthehet kur skeda hapet. |
| `dropStaleView`, `script.js:778` | Pse zhduket rezultati kur ndryshoj një vlerë? | Që faqja të mos tregojë një rezultat të llogaritur me vlera të vjetra. |

## 9. Pamjet nga testimi

| Hapja | “Leximi i sensorit” i zgjidhur |
| --- | --- |
| ![Faqja pas hapjes](test-screenshots/01-hapja.png) | ![Përfundimi i ushtrimit të plotë](test-screenshots/02-full-zgjidh.png) |

| Fermati | Euklidi i zgjeruar |
| --- | --- |
| ![Provat me t](test-screenshots/04-fermati.png) | ![Tabela e Euklidit](test-screenshots/05-euklidi.png) |

| Mesazhi i ndryshuar | Shifrim dhe deshifrim |
| --- | --- |
| ![Prova me 59 del e pavlefshme](test-screenshots/03-mesazh-i-ndryshuar.png) | ![Numri i raftit](test-screenshots/07-shifrim.png) |

| Nënshkrim dhe verifikim | Verifikim me S të dhënë |
| --- | --- |
| ![Konfirmimi i porosisë](test-screenshots/08-nenshkrim.png) | ![Verifikimi i pavarur](test-screenshots/09-verifikim.png) |

| L-4: rrënja 106,00 dhe t = 107 | C = m për m = 86 |
| --- | --- |
| ![Rrënja e rrumbullakosur](test-screenshots/13-rrenja.png) | ![C e barabartë me m](test-screenshots/14-c-baraz-m.png) |

| Telefon, 360 px | Raporti në telefon |
| --- | --- |
| ![Hapja në telefon](test-screenshots/15-telefon-hapja.png) | ![Raporti në telefon](test-screenshots/16-telefon-raporti.png) |

Të tjera: [Rreth projektit](test-screenshots/06-rreth.png), [H-1 në përmbledhje](test-screenshots/10-g1-nenshkruaj-perseri.png), [Edge](test-screenshots/17-edge.png).

## 10. Çfarë nuk u testua

- **Firefox dhe Safari.** Nuk janë në këtë kompjuter. Chrome dhe Edge përdorin të njëjtin motor, prandaj nuk janë dy prova krejt të pavarura.
- **Telefon i vërtetë.** U provuan vetëm përmasat e ekranit në Chrome dhe Edge.
- **Lexues ekrani dhe printimi.**
- **Përputhja e plotë me metodën e Prof. Baxhakut.** Fletorja origjinale nuk është në projekt. Krahasimi u bë vetëm me përshkrimin te `ACADEMIC_SOURCES.md`.
- **Origjinaliteti i tri ushtrimeve.** Tezat e provimit nuk janë në projekt, prandaj nuk kishte me çfarë të krahasohej drejtpërdrejt.
- **Përdorues të vërtetë.** Rolet e studentit dhe të pedagogut u simuluan.
- **Faqja e publikuar në internet** dhe dukshmëria e repository-t.

## 11. Vlerësimi përfundimtar

| Fusha | Vlerësimi |
| --- | --- |
| Saktësia matematikore | Gati |
| Validimi i hyrjeve | Gati, me përjashtim të M-1 |
| Punimi pa internet, desktop dhe telefon | Gati në Chrome dhe Edge |
| Përputhja e dy mënyrave | Jo gati, për shkak të H-1 |
| Dokumentacioni | Jo gati, për shkak të M-4 |
| Dorëzimi përmes GitHub-it | Jo gati, për shkak të H-2 |

**Përfundimi: gati pas pak korrigjimeve.** Para dorëzimit duhen zgjidhur H-1, H-2 dhe L-1. Rekomandohen fort M-1, M-2 dhe M-4, që prekin vetëm tekste. M-3 kërkon krahasim me fletoren. Gjetjet e tjera Low mund të mbeten, por L-3 dhe L-4 kërkojnë vetëm nga një ndryshim të vogël.

Pas korrigjimeve duhet të përsëriten të gjitha testet.
