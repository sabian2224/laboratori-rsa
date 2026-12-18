// Laboratori RShA
// 1. Llogaritjet   2. Gjendja dhe fushat   3. Veprimet RShA   4. Teksti i hapave dhe raporti
// 5. Shfaqja   6. Lidhja me faqen   7. Dialogët
//
// Numrat janë të vegjël: n < 997 · 997, pra çdo prodhim para "mod" është nën 10^12.
// Number është i saktë deri në 2^53 − 1 (rreth 9 · 10^15), prandaj nuk duhet BigInt.

// ---------------------------------------------------------------
// 1. LLOGARITJET (nuk e prekin faqen)
// ---------------------------------------------------------------

function isPrime(x) {
  if (x < 2) {
    return false;
  }
  // Nëse x = i · k, njëri faktor është të shumtën √x. Mjafton i · i ≤ x.
  for (let i = 2; i * i <= x; i++) {
    if (x % i === 0) {
      return false;
    }
  }
  return true;
}

function gcd(a, b) {
  // PMP(a, b) = PMP(b, a mod b). Mbetja e fundit jozero është PMP.
  while (b !== 0) {
    const remainder = a % b;
    a = b;
    b = remainder;
  }
  return a;
}

// Euklidi i zgjeruar. Çdo mbetje mbahet si kombinim: mbetja = a · phi + b · e.
function modInverse(e, phi) {
  let r0 = phi; // phi = 1 · phi + 0 · e
  let a0 = 1;
  let b0 = 0;
  let r1 = e; //   e = 0 · phi + 1 · e
  let a1 = 0;
  let b1 = 1;
  const steps = [];

  while (r1 !== 0) {
    const quotient = Math.floor(r0 / r1);
    const remainder = r0 % r1;

    // remainder = r0 − quotient · r1, prandaj edhe koeficientët zbriten njësoj.
    const a2 = a0 - quotient * a1;
    const b2 = b0 - quotient * b1;
    steps.push({ dividend: r0, divisor: r1, quotient: quotient, remainder: remainder, a: a2, b: b2 });

    r0 = r1;
    a0 = a1;
    b0 = b1;
    r1 = remainder;
    a1 = a2;
    b1 = b2;
  }

  // Këtu r0 = PMP(e, phi). Nëse nuk është 1, inversi nuk ekziston.
  if (r0 !== 1) {
    return null;
  }

  // 1 = a0 · phi + b0 · e, pra b0 · e ≡ 1 (mod phi).
  // b0 mund të jetë negativ dhe % në JavaScript e ruan shenjën, prandaj shtojmë phi.
  const d = ((b0 % phi) + phi) % phi;
  return { d: d, a: a0, b: b0, steps: steps };
}

// Square & Multiply: base^exp mod n. Përdoret nga të katër veprimet.
function modPow(base, exp, n) {
  const binary = exp.toString(2);
  const rows = [];
  let R = 1;

  // Kalimi te biti tjetër dyfishon eksponentin (katrori). Biti 1 i shton 1 (shumëzimi).
  for (let i = 0; i < binary.length; i++) {
    const bit = binary[i];
    const before = R;
    const squared = (R * R) % n;

    R = squared;
    if (bit === "1") {
      R = (R * base) % n;
    }
    rows.push({ bit: bit, before: before, squared: squared, after: R });
  }

  return { result: R, binary: binary, rows: rows };
}

// Metoda e Fermatit: kërkojmë t që t² − n të jetë katror i plotë r².
// Atëherë n = t² − r² = (t − r)(t + r), pra p = t − r dhe q = t + r.
function fermatFactor(n) {
  const rows = [];
  // Për faktorë deri në 997, t = (p + q) / 2 nuk e kalon 997.
  for (let t = Math.ceil(Math.sqrt(n)); t <= 997; t++) {
    const difference = t * t - n;
    const r = Math.round(Math.sqrt(difference));
    const isSquare = r * r === difference;
    rows.push({ t: t, difference: difference, isSquare: isSquare });
    if (isSquare) {
      return { t: t, r: r, p: t - r, q: t + r, rows: rows };
    }
  }
  return null;
}

// ---------------------------------------------------------------
// 2. GJENDJA DHE FUSHAT
// ---------------------------------------------------------------

// Një shembull për çdo skedë. Këtu ka vetëm përshkrimin dhe hyrjet, jo përgjigjet.
// subject: si quhet mesazhi te përfundimi i raportit.
const examples = {
  full: {
    title: "Leximi i sensorit",
    intro: "Një sensor i dërgon Bobit një matje të shifruar. Bobi dëshiron të konfirmojë leximin me nënshkrimin e tij.",
    tasks: [
      "Gjej faktorët e modulit me metodën e Fermatit.",
      "Rikthe leximin e sensorit dhe kontrolloje duke e shifruar përsëri.",
      "Nënshkruaj leximin dhe kontrollo nëse firma vlen edhe kur matja ndryshon."
    ],
    values: { n: 779, e: 43, C: 362 },
    subject: { name: "matja", pronoun: "ajo" }
  },
  cipher: {
    title: "Numri i raftit",
    intro: "Alice i dërgon Bobit numrin e raftit ku ka lënë një libër.",
    tasks: [
      "Ndërto çelësat e Bobit.",
      "Shifro numrin e raftit me çelësin publik.",
      "Deshifroje me çelësin privat dhe krahasoje me numrin fillestar."
    ],
    values: { p: 17, q: 29, e: 53, m: 81 }
  },
  sign: {
    title: "Konfirmimi i porosisë",
    intro: "Bobi nënshkruan numrin e një porosie. Alice do të kontrollojë nëse ai numër ka ndryshuar.",
    tasks: [
      "Krijo nënshkrimin me çelësin privat të Bobit.",
      "Verifikoje me çelësin publik.",
      "Ndrysho vetëm numrin e porosisë dhe kontrollo të njëjtin nënshkrim."
    ],
    values: { p: 19, q: 31, e: 37, m: 86 },
    subject: { name: "numri i porosisë", pronoun: "ai" }
  }
};

// Udhëzimi neutral për vlerat e përdoruesit, sipas veprimit.
const guidance = {
  full: {
    intro: "Vendos çelësin publik të Bobit (n, e) dhe tekstin e shifruar C.",
    tasks: [
      "Gjej faktorët e n me metodën e Fermatit.",
      "Gjej tekstin e hapur m dhe kontrolloje duke e shifruar përsëri.",
      "Nënshkruaj m dhe kontrollo nëse nënshkrimi vlen edhe kur mesazhi ndryshon."
    ]
  },
  cipher: {
    intro: "Vendos p, q, e dhe tekstin e hapur m.",
    tasks: [
      "Ndërto çelësat e Bobit.",
      "Shifro m me çelësin publik.",
      "Deshifro C me çelësin privat dhe krahaso m′ me m."
    ]
  },
  decrypt: {
    intro: "Vendos p, q, e dhe tekstin e shifruar C. Teksti i hapur m nuk kërkohet.",
    tasks: [
      "Ndërto çelësat e Bobit.",
      "Gjej tekstin e hapur m me çelësin privat.",
      "Shifroje m përsëri dhe krahasoje me C e dhënë."
    ]
  },
  sign: {
    intro: "Vendos p, q, e dhe tekstin e hapur m që nënshkruan Bobi.",
    tasks: [
      "Krijo nënshkrimin S me çelësin privat.",
      "Verifikoje me çelësin publik.",
      "Kontrollo të njëjtin nënshkrim me një mesazh tjetër."
    ]
  },
  verify: {
    intro: "Vendos çelësin publik të Bobit (n, e), tekstin e hapur m dhe nënshkrimin S. Faktorët dhe d nuk kërkohen.",
    tasks: [
      "Llogarit m′ nga S me çelësin publik.",
      "Krahaso m′ me m."
    ]
  }
};

// Skeda e hapur: "full", "cipher" ose "sign".
let tab = "full";

// Veprimi i skedës. Zakonisht quhet si skeda. Me C ose S të dhënë bëhet "decrypt" ose "verify".
// full: n, e, C    cipher: p, q, e, m    decrypt: p, q, e, C    sign: p, q, e, m    verify: n, e, m, S
let exercise = "full";

// Rezultatet e llogaritura. null do të thotë: nuk është llogaritur ose nuk vlen më.
let currentKeys = null; //  { p, q, n, phi, e, d, divisor, inverse, fermat }, te "verify" vetëm { n, e }
let encryption = null; //   { m, C, power }
let decryption = null; //   { C, recovered, m, power, check }, m = null kur C është e dhënë
let signature = null; //    { m, S, power }, vetëm kur S u krijua këtu
let verification = null; // { m, S, recovered, power }, për mesazhin origjinal

// Prova krahasuese te raporti. Ka fushën e vet dhe nuk i prek hyrjet.
let trialOpen = false;
let trial = null; //        { m, S, recovered, power }, për mesazhin e ndryshuar

// Çfarë shihet nën formular.
// name: "none", "summary" (përfundimi) ose "steps" (hap pas hapi). open: "Shiko hapat".
let view = { name: "none", step: 0, open: false };

// Njoftim i shkurtër kur hiqet një rezultat i vjetër.
let notice = "";

// Puna e skedave që nuk janë në ekran. null: skeda nuk është hapur ende.
const savedWork = { full: null, cipher: null, sign: null };

// Sipas radhës në formular: fokusi shkon te gabimi i parë.
const inputIds = ["input-n", "input-p", "input-q", "input-e", "input-c", "input-m", "input-s"];

function byId(id) {
  return document.getElementById(id);
}

function setValue(id, value) {
  byId(id).value = value;
}

function isEmpty(id) {
  return byId(id).value.trim() === "";
}

// true kur fusha është n, jo p dhe q.
function usesModulus() {
  return exercise === "full" || exercise === "verify";
}

// Emri i vlerës që vjen pas çelësave: C kur është e dhënë, përndryshe m.
function blockName() {
  return exercise === "full" || exercise === "decrypt" ? "C" : "m";
}

// true kur hyrjet nuk janë më ato të shembullit të skedës.
function isCustom() {
  return exercise !== tab || Object.entries(examples[tab].values).some(
    ([name, value]) => byId("input-" + name.toLowerCase()).value.trim() !== String(value)
  );
}

// Shfaq gabimin nën fushë. Me tekst bosh e heq gabimin.
// dependsOnKeys: gabimi varet edhe nga p, q ose e, jo vetëm nga vlera e kësaj fushe.
function showError(inputId, message, dependsOnKeys = false) {
  const input = byId(inputId);
  const error = byId(inputId + "-error");
  if (message === "") {
    error.textContent = "";
    input.removeAttribute("aria-invalid");
  } else {
    error.textContent = "Gabim: " + message;
    input.setAttribute("aria-invalid", "true");
  }
  input.dataset.dependsOnKeys = dependsOnKeys;
}

// Fushat e fshehura nuk marrin fokus, prandaj kapërcehen.
function focusFirstError() {
  for (const id of inputIds) {
    const input = byId(id);
    if (input.getAttribute("aria-invalid") === "true" && input.offsetParent !== null) {
      input.focus();
      return;
    }
  }
}

// Kthen numrin e fushës, ose null kur ka gabim.
// Thirrësi krahason me null, sepse 0 është mesazh i lejuar.
function readInteger(inputId, name) {
  const text = byId(inputId).value.trim();
  showError(inputId, "");

  // Number("") jep 0, prandaj fusha bosh kontrollohet para kthimit në numër.
  if (text === "") {
    showError(inputId, "fusha " + name + " është bosh.");
    return null;
  }
  // Vetëm shifra, me minus të mundshëm përpara. Refuzon 1.5, 1,5, 1e3 dhe tekstin.
  if (!/^-?[0-9]+$/.test(text)) {
    showError(inputId, name + " duhet të jetë numër i plotë, i shkruar vetëm me shifra.");
    return null;
  }
  return Number(text);
}

// Lexon p ose q. Numri çift nuk kalon: nga 3 e lart çdo numër i thjeshtë është tek.
function readPrime(inputId, name) {
  const value = readInteger(inputId, name);
  if (value === null) {
    return null;
  }
  if (value < 3 || value > 997) {
    showError(inputId, name + " duhet të jetë nga 3 deri në 997.");
    return null;
  }
  if (!isPrime(value)) {
    showError(inputId, name + " = " + value + " nuk është numër i thjeshtë.");
    return null;
  }
  return value;
}

// Lexon p dhe q nga fushat e tyre.
function readPrimes() {
  const p = readPrime("input-p", "p");
  const q = readPrime("input-q", "q");
  if (p === null || q === null) {
    return null;
  }
  if (p === q) {
    showError("input-q", "p dhe q duhet të jenë të ndryshëm.", true);
    return null;
  }
  return { p: p, q: q, fermat: null };
}

// Kontrollet e n që nuk kërkojnë faktorët. Vlejnë të njëjtët kufij si për p dhe q.
function readN() {
  const n = readInteger("input-n", "n");
  if (n === null) {
    return null;
  }
  if (n < 15 || n > 991 * 997) {
    showError("input-n", "n duhet të jetë nga 15 = 3 · 5 deri në 988027 = 991 · 997.");
    return null;
  }
  if (n % 2 === 0) {
    showError("input-n", "n = " + n + " është çift, por p dhe q duhet të jenë tekë.");
    return null;
  }
  if (isPrime(n)) {
    showError("input-n", "n = " + n + " është numër i thjeshtë, prandaj nuk zbërthehet në p · q.");
    return null;
  }
  const root = Math.round(Math.sqrt(n));
  if (root * root === n) {
    showError("input-n", "n = " + root + " · " + root + ", por p dhe q duhet të jenë të ndryshëm.");
    return null;
  }
  return n;
}

// Lexon n dhe gjen p e q me metodën e Fermatit.
function readModulus() {
  const n = readN();
  if (n === null) {
    return null;
  }
  const fermat = fermatFactor(n);
  // Kur n = p · q me p dhe q të thjeshtë, ky është i vetmi zbërthim, prandaj mjafton një kontroll.
  if (fermat === null || !isPrime(fermat.p) || !isPrime(fermat.q) || fermat.q > 997) {
    showError("input-n", "n = " + n + " nuk është prodhim i dy numrave të thjeshtë tekë nga 3 deri në 997.");
    return null;
  }
  return { p: fermat.p, q: fermat.q, fermat: fermat };
}

// Lexon m, C ose S. Modulo n dallohen vetëm vlerat nga 0 deri në n − 1.
function readBlock(inputId, name) {
  const value = readInteger(inputId, name);
  if (value === null) {
    return null;
  }
  if (value < 0 || value >= currentKeys.n) {
    showError(inputId, "duhet 0 ≤ " + name + " < n, ku n = " + currentKeys.n + ".", true);
    return null;
  }
  return value;
}

// ---------------------------------------------------------------
// 3. VEPRIMET RShA
// Çdo veprim lexon fushat që i duhen, ruan rezultatin dhe kthen true.
// Kur një kontroll dështon, shfaq gabimin dhe kthen false.
// ---------------------------------------------------------------

function generateKeys() {
  const factors = exercise === "full" ? readModulus() : readPrimes();
  const e = readInteger("input-e", "e");
  if (factors === null || e === null) {
    return false;
  }
  const { p, q, fermat } = factors;
  const n = p * q;
  const phi = (p - 1) * (q - 1);

  if (e <= 1 || e >= phi) {
    showError("input-e", "duhet 1 < e < φ(n), ku φ(n) = " + phi + ".", true);
    return false;
  }
  const divisor = gcd(e, phi);
  if (divisor !== 1) {
    showError("input-e", "PMP(" + e + ", " + phi + ") = " + divisor + ", jo 1. Ky e nuk ka invers modulo φ(n).", true);
    return false;
  }
  const inverse = modInverse(e, phi);

  currentKeys = { p: p, q: q, n: n, phi: phi, e: e, d: inverse.d, divisor: divisor, inverse: inverse, fermat: fermat };
  return true;
}

// Vetëm verifikim: mjafton çelësi publik. Nuk kërkohen faktorët dhe nuk gjendet d.
function readPublicKey() {
  const n = readN();
  const e = readInteger("input-e", "e");
  if (n === null || e === null) {
    return false;
  }
  if (e <= 1 || e >= n) {
    showError("input-e", "duhet 1 < e < n, ku n = " + n + ".", true);
    return false;
  }
  // φ(n) = (p − 1)(q − 1) është gjithmonë çift, prandaj e çift nuk ka kurrë invers.
  if (e % 2 === 0) {
    showError("input-e", "e = " + e + " është çift, prandaj nuk ka invers modulo φ(n).");
    return false;
  }
  currentKeys = { n: n, e: e };
  return true;
}

// C = m^e mod n
function encrypt() {
  const m = readBlock("input-m", "m");
  if (m === null) {
    return false;
  }
  const power = modPow(m, currentKeys.e, currentKeys.n);
  encryption = { m: m, C: power.result, power: power };
  decryption = null;
  return true;
}

// C^d mod n. C vjen nga encrypt() ose nga fusha C, kur është e dhënë.
function decrypt() {
  let C;
  let m = null; // Kur C është e dhënë, teksti fillestar nuk dihet.
  if (exercise === "cipher") {
    C = encryption.C;
    m = encryption.m;
  } else {
    C = readBlock("input-c", "C");
    if (C === null) {
      return false;
    }
  }
  const power = modPow(C, currentKeys.d, currentKeys.n);
  // Kontrolli H3: teksti i gjetur, i shifruar përsëri, duhet të japë C.
  const check = modPow(power.result, currentKeys.e, currentKeys.n).result;
  decryption = { C: C, recovered: power.result, m: m, power: power, check: check };
  return true;
}

// S = m^d mod n. Te ushtrimi i plotë m vjen nga deshifrimi.
function signMessage() {
  const m = exercise === "full" ? decryption.recovered : readBlock("input-m", "m");
  if (m === null) {
    return false;
  }
  createSignature(m);
  return true;
}

function createSignature(m) {
  const power = modPow(m, currentKeys.d, currentKeys.n);
  signature = { m: m, S: power.result, power: power };
  verification = null;
  clearTrial();
}

// m′ = S^e mod n. Vetëm çelësi publik: verifikuesi nuk e njeh d.
function checkSignature(m, S) {
  const power = modPow(S, currentKeys.e, currentKeys.n);
  return { m: m, S: S, recovered: power.result, power: power };
}

// Verifikon S për mesazhin origjinal.
function verifySignature() {
  const m = signature === null ? readBlock("input-m", "m") : signature.m;
  const S = signature === null ? readBlock("input-s", "S") : signature.S;
  if (m === null || S === null) {
    return false;
  }
  verification = checkSignature(m, S);
  return true;
}

// ---------------------------------------------------------------
// 4. TEKSTI I HAPAVE DHE RAPORTI
// Këtu hyjnë vetëm numra të llogaritur ose të validuar, kurrë tekst i papërpunuar.
// ---------------------------------------------------------------

// Numrat negativë shkruhen në kllapa: (−17).
function formatSigned(x) {
  if (x < 0) {
    return "(−" + -x + ")";
  }
  return String(x);
}

// Pjesëtimet e Euklidit nga modInverse.
function euclidTable(steps) {
  let html = `<details>
    <summary>Shiko llogaritjet: Euklidi i zgjeruar</summary>
    <div class="table" tabindex="0" role="region" aria-label="Tabela e Euklidit">
    <table><tr><th>Pjesëtimi</th><th>Mbetja = a · φ(n) + b · e</th></tr>`;
  for (const step of steps) {
    html += `<tr>
      <td>${step.dividend} = ${step.quotient} · ${step.divisor} + ${step.remainder}</td>
      <td>${step.remainder} = ${formatSigned(step.a)} · ${currentKeys.phi} + ${formatSigned(step.b)} · ${currentKeys.e}</td>
    </tr>`;
  }
  return html + "</table></div></details>";
}

// Provat me t. Tabela e shkurtër shihet menjëherë, e gjata hapet me "Shiko llogaritjet".
function fermatTable(rows) {
  let html = `<div class="table" tabindex="0" role="region" aria-label="Provat me t">
    <table><tr><th>t</th><th>t<sup>2</sup> − n</th><th>Katror i plotë?</th></tr>`;
  for (const row of rows) {
    html += `<tr><td>${row.t}</td><td>${row.difference}</td><td>${row.isSquare ? "po" : "jo"}</td></tr>`;
  }
  html += "</table></div>";
  if (rows.length > 6) {
    return `<details><summary>Shiko llogaritjet: ${rows.length} prova me t</summary>${html}</details>`;
  }
  return html;
}

// Moduli, zëvendësimi, rezultati dhe tabela e një fuqizimi. "power" është ajo që ktheu modPow.
function powerResult(name, base, exp, n, power) {
  let html = `<p><strong>Moduli:</strong> n = ${n}</p>
    <p><strong>Zëvendësimi:</strong> ${name} = ${base}<sup>${exp}</sup> mod ${n}</p>
    <p><strong>Rezultati:</strong> ${name} = ${power.result}</p>
    <details>
      <summary>Shiko llogaritjet: Square &amp; Multiply</summary>
      <p>${exp} = (${power.binary})<sub>2</sub>. Nisim me R = 1 dhe lexojmë bitet nga e majta.
        Çdo herë R ngrihet në katror. Vetëm për bitin 1 shumëzohet edhe me ${base}.</p>
      <div class="table" tabindex="0" role="region" aria-label="Tabela Square &amp; Multiply">
      <table><tr><th>Biti</th><th>R para</th><th>R<sup>2</sup> mod n</th><th>R pas</th></tr>`;
  for (const row of power.rows) {
    html += `<tr><td>${row.bit}</td><td>${row.before}</td><td>${row.squared}</td><td>${row.after}</td></tr>`;
  }
  return html + "</table></div></details>";
}

function fermatHtml() {
  const { p, q, n, phi, fermat } = currentKeys;
  const { t, r, rows } = fermat;
  return `<p><strong>Qëllimi:</strong> zbërthejmë n në p · q dhe llogarisim φ(n).</p>
    <p><strong>Formula:</strong> t<sup>2</sup> − n = r<sup>2</sup>, p = t − r, q = t + r, φ(n) = (p − 1)(q − 1)</p>
    <p><strong>Moduli:</strong> n = ${n}</p>
    <p><strong>Provat:</strong> √${n} ≈ ${Math.sqrt(n).toFixed(2).replace(".", ",")}, prandaj nisim nga t = ⌈√n⌉ = ${rows[0].t} dhe e rrisim me 1 derisa t<sup>2</sup> − n të jetë katror i plotë.</p>
    ${fermatTable(rows)}
    <p><strong>Zëvendësimi:</strong> ${t}<sup>2</sup> − ${n} = ${r * r} = ${r}<sup>2</sup>, pra p = ${t} − ${r} = ${p} dhe q = ${t} + ${r} = ${q}</p>
    <p><strong>Kontrolli:</strong> p · q = ${p} · ${q} = ${p * q} = n</p>
    <p><strong>Rezultati:</strong> t = ${t}, p = ${p}, q = ${q} dhe φ(n) = ${p - 1} · ${q - 1} = ${phi}</p>`;
}

function modulusHtml() {
  const { p, q, n, phi } = currentKeys;
  return `<p><strong>Qëllimi:</strong> gjejmë modulin n dhe φ(n) nga p dhe q. Faktorët janë të dhënë, prandaj nuk duhet metoda e Fermatit.</p>
    <p><strong>Formula:</strong> n = p · q dhe φ(n) = (p − 1)(q − 1)</p>
    <p><strong>Moduli:</strong> n është moduli i fuqizimeve, φ(n) është moduli për gjetjen e d.</p>
    <p><strong>Zëvendësimi:</strong> n = ${p} · ${q} dhe φ(n) = (${p} − 1)(${q} − 1) = ${p - 1} · ${q - 1}</p>
    <p><strong>Rezultati:</strong> n = ${n} dhe φ(n) = ${phi}</p>`;
}

function privateExponentHtml() {
  const { n, phi, e, d, divisor, inverse } = currentKeys;
  const b = formatSigned(inverse.b);
  return `<p><strong>Qëllimi:</strong> gjejmë eksponentin privat d, inversin e e-së modulo φ(n). Ai ekziston vetëm kur PMP(e, φ(n)) = 1.</p>
    <p><strong>Formula:</strong> d = e<sup>−1</sup> mod φ(n). Nga 1 = a · φ(n) + b · e del d = b mod φ(n).</p>
    <p><strong>Moduli:</strong> φ(n) = ${phi}</p>
    <p><strong>Kushti:</strong> PMP(${e}, ${phi}) = ${divisor}, pra inversi ekziston.</p>
    ${euclidTable(inverse.steps)}
    <p><strong>Bézout:</strong> 1 = ${formatSigned(inverse.a)} · ${phi} + ${b} · ${e}</p>
    <p><strong>Zëvendësimi:</strong> d = ${b} mod ${phi}${inverse.b < 0 ? ` = ${b} + ${phi}` : ""}</p>
    <p><strong>Rezultati:</strong> d = ${d}</p>
    <p><strong>Kontrolli:</strong> e · d mod φ(n) = ${e} · ${d} mod ${phi} = ${e * d} mod ${phi} = ${(e * d) % phi}</p>
    <p><strong>Çelësi publik i Bobit:</strong> (n, e) = (${n}, ${e})<br>
      <strong>Çelësi privat i Bobit:</strong> (n, d) = (${n}, ${d})</p>`;
}

function encryptHtml() {
  return `<p><strong>Qëllimi:</strong> Alice e kthen tekstin e hapur m në C me çelësin publik të Bobit (n, e).</p>
    <p><strong>Formula:</strong> C = m<sup>e</sup> mod n</p>` +
    powerResult("C", encryption.m, currentKeys.e, currentKeys.n, encryption.power);
}

function decryptHtml() {
  const { C, recovered, m, power, check } = decryption;
  const { n, e, d } = currentKeys;
  if (m === null) {
    return `<p><strong>Qëllimi:</strong> gjejmë tekstin e hapur m nga C me çelësin privat (n, d).</p>
      <p>C është e dhënë, prandaj H3 nuk duhet për ta gjetur. Përdoret vetëm për kontrollin në fund.</p>
      <p><strong>Formula:</strong> m = C<sup>d</sup> mod n</p>` +
      powerResult("m", C, d, n, power) +
      `<p><strong>Kontrolli me H3:</strong> m<sup>e</sup> mod n = ${recovered}<sup>${e}</sup> mod ${n} = ${check} ${check === C ? "= C" : "≠ C"}</p>`;
  }
  return `<p><strong>Qëllimi:</strong> Bobi e rikthen tekstin nga C me çelësin e tij privat (n, d).</p>
    <p><strong>Formula:</strong> m′ = C<sup>d</sup> mod n</p>` +
    powerResult("m′", C, d, n, power) +
    `<p><strong>Krahasimi:</strong> ${compareNumbers(recovered, m)}</p>`;
}

function signHtml() {
  const recovered = exercise === "full" && signature.m === decryption.recovered;
  return `<p><strong>Qëllimi:</strong> Bobi nënshkruan tekstin m${recovered ? " që sapo u deshifrua" : ""} me çelësin e tij privat (n, d), që e ka vetëm ai.</p>
    <p><strong>Formula:</strong> S = m<sup>d</sup> mod n</p>` +
    powerResult("S", signature.m, currentKeys.d, currentKeys.n, signature.power) +
    `<p>Nënshkrimi S = ${signature.S} u krijua për m = ${signature.m}.</p>`;
}

function verifyHtml() {
  return `<p><strong>Qëllimi:</strong> me çelësin publik i Bobit (n, e) kontrollojmë nëse nënshkrimi S i përket tekstit m.</p>
    <p><strong>Formula:</strong> m′ = S<sup>e</sup> mod n. Nënshkrimi është i vlefshëm kur m′ = m.</p>` +
    powerResult("m′", verification.S, currentKeys.e, currentKeys.n, verification.power) +
    `<p><strong>Krahasimi:</strong> ${compareNumbers(verification.recovered, verification.m)}</p>
    ${verdictHtml()}`;
}

function compareNumbers(recovered, m) {
  if (recovered === m) {
    return `m′ = m, sepse ${recovered} = ${m}.`;
  }
  return `m′ ≠ m, sepse ${recovered} ≠ ${m}.`;
}

function verdictHtml() {
  if (verification.recovered === verification.m) {
    return `<p class="verdict valid">✓ I vlefshëm. Nënshkrimi S i përket tekstit m.</p>`;
  }
  return `<p class="verdict invalid">✗ I pavlefshëm. Nënshkrimi S nuk i përket tekstit m.</p>`;
}

// Rruga e numrit, p.sh. m → C → m′.
function flowHtml(parts) {
  const items = parts.map(([name, value]) => `<span>${name} <strong>${value}</strong></span>`);
  return `<p class="flow">${items.join(` <span aria-hidden="true">→</span> `)}</p>`;
}

// Vlerat kryesore të gjetura, të njëjta për të dy mënyrat e shfaqjes.
function summaryHtml() {
  const { p, q, n, phi, e, d, fermat } = currentKeys;
  let keys = `n = ${n}, φ(n) = ${phi}, d = ${d}. Çelësi publik i Bobit (${n}, ${e}), çelësi privat i Bobit (${n}, ${d}).`;
  let html;

  if (exercise === "full") {
    const { C, recovered, check } = decryption;
    html = `<ul>
      <li>Faktorët: <strong>p = ${p}, q = ${q}</strong>, me t = ${fermat.t} dhe ${fermat.r * fermat.r} = ${fermat.r}<sup>2</sup>.</li>
      <li>Teksti i hapur: <strong>m = ${recovered}</strong>. Rishifrimi jep ${check} ${check === C ? "= C" : "≠ C"}.</li>
      <li>Nënshkrimi: <strong>S = ${signature.S}</strong>, i krijuar për m = ${signature.m}. Verifikimi jep m′ = ${verification.recovered}.</li>
    </ul>`;
  } else if (exercise === "cipher") {
    html = `<p>Teksti i shifruar <strong>C = ${decryption.C}</strong>, teksti i rikthyer <strong>m′ = ${decryption.recovered}</strong>.</p>`;
  } else if (exercise === "decrypt") {
    html = `<p>Teksti i hapur <strong>m = ${decryption.recovered}</strong>.</p>`;
  } else {
    const origin = signature === null ? "" : `, i krijuar për m = ${signature.m}`;
    html = `<p>Nënshkrimi <strong>S = ${verification.S}</strong>${origin}. Verifikimi jep <strong>m′ = ${verification.recovered}</strong>.</p>
      ${verdictHtml()}`;
    if (exercise === "verify") {
      keys = `U përdor vetëm çelësi publik i Bobit (${n}, ${e}). Nuk u kërkuan faktorët dhe as d.`;
    }
  }
  return `<div class="summary">${html}<p class="hint">${keys}</p></div>`;
}

// Raporti i shifrimit: rruga e numrit dhe krahasimi i vërtetë.
function cipherReportHtml() {
  const { m, C, recovered, check } = decryption;
  const given = m === null;
  const same = given ? check === C : recovered === m;
  const flow = given
    ? [["Teksti i shifruar", C], ["Teksti i hapur", recovered], ["Rishifrimi", check]]
    : [["Teksti i hapur", m], ["Teksti i shifruar", C], ["Teksti i rikthyer", recovered]];
  const comparison = given ? `${check} ${same ? "=" : "≠"} ${C}` : `${recovered} ${same ? "=" : "≠"} ${m}`;
  const verdict = given
    ? `Rishifrimi ${same ? "përputhet" : "nuk përputhet"} me C e dhënë`
    : `Teksti ${same ? "u rikthye saktë" : "nuk u rikthye"}`;
  return flowHtml(flow) +
    `<p class="verdict ${same ? "valid" : "invalid"}">${same ? "✓" : "✗"} ${verdict}, sepse ${comparison}.</p>`;
}

// Tabela krahasuese. Çdo vendim vjen nga m′ dhe m e atij rreshti.
function trialTableHtml() {
  const row = (name, { m, S, recovered }) => `<tr><th scope="row">${name}</th><td>${m}</td><td>${S}</td><td>${recovered}</td>
    <td class="${recovered === m ? "valid" : "invalid"}">${recovered === m ? "I vlefshëm" : "I pavlefshëm"}</td></tr>`;
  let rows = row("Origjinal", verification);
  if (trial !== null) {
    rows += row("I ndryshuar", trial);
  } else if (trialOpen) {
    rows += `<tr><th scope="row">I ndryshuar</th><td>—</td><td>${verification.S}</td><td>—</td><td>Pa verifikuar</td></tr>`;
  }
  return `<p><strong>A vlen i njëjti nënshkrim nëse ndryshon mesazhi?</strong></p>
    <div class="table report-table" tabindex="0" role="region" aria-label="Krahasimi i nënshkrimit">
    <table><tr><th>Prova</th><th>m që po kontro&shy;llohet</th><th>S</th><th>m′ = S<sup>e</sup> mod n</th><th>Vendimi</th></tr>${rows}</table></div>`;
}

// Fjalitë e fundit, të ndërtuara nga rezultatet e tabelës.
function trialConclusion() {
  const { m, S, recovered } = verification;
  const valid = recovered === m;
  if (trial === null) {
    return `Me nënshkrimin ${S}, verifikimi jep ${recovered}. Nënshkrimi ${valid ? "vlen" : "nuk vlen"} për ${m}.`;
  }
  if (trial.m === m) {
    return `Mesazhi i provës është i njëjtë me origjinalin (${m}), prandaj vendimi nuk ndryshon.`;
  }
  const start = `Me nënshkrimin ${S}, verifikimi jep ${recovered} në të dyja provat.`;
  if (valid) {
    const subject = (!isCustom() && examples[tab].subject) || { name: "mesazhi", pronoun: "ai" };
    return `${start} Nënshkrimi vlen për ${m}. Kur ${subject.name} ndryshon në ${trial.m}, ${subject.pronoun} nuk përputhet më me vlerën e verifikuar.`;
  }
  if (trial.recovered === trial.m) {
    return `${start} Nënshkrimi nuk vlen për ${m}, por vlen për ${trial.m}.`;
  }
  return `${start} Nënshkrimi nuk vlen as për ${m}, as për ${trial.m}.`;
}

// ---------------------------------------------------------------
// 5. SHFAQJA
// "Zgjidh ushtrimin" dhe "Hap pas hapi" përdorin të njëjtën listë hapash:
// run() llogarit, isReady() tregon nëse rezultati ekziston, html() e shkruan.
// ---------------------------------------------------------------

const isKeyReady = () => currentKeys !== null;
const modulusStep = { label: "H1", title: "Gjej n dhe φ(n)", isReady: isKeyReady, run: generateKeys, html: modulusHtml };
const fermatStep = { label: "H1", title: "Gjej p, q dhe φ(n) me metodën e Fermatit", isReady: isKeyReady, run: generateKeys, html: fermatHtml };
const exponentStep = { label: "H2", title: "Gjej d", isReady: isKeyReady, run: generateKeys, html: privateExponentHtml };
const encryptStep = { label: "H3", title: "Shifro: gjej C", isReady: () => encryption !== null, run: encrypt, html: encryptHtml };
const decryptStep = { label: "H4", title: "Deshifro: gjej tekstin e hapur", isReady: () => decryption !== null, run: decrypt, html: decryptHtml };
const signStep = { label: "H1", title: "Nënshkruaj: gjej S", isReady: () => signature !== null, run: signMessage, html: signHtml };
const verifyStep = { label: "H2", title: "Verifiko nënshkrimin S", isReady: () => verification !== null, run: verifySignature, html: verifyHtml };

// Me C ose S të dhënë, hapi që do ta krijonte nuk ekziston fare.
const stepLists = {
  full: [fermatStep, exponentStep, decryptStep, signStep, verifyStep],
  cipher: [modulusStep, exponentStep, encryptStep, decryptStep],
  decrypt: [modulusStep, exponentStep, decryptStep],
  sign: [signStep, verifyStep],
  verify: [verifyStep]
};

// Llogarit hapat deri te "last". Ata që janë gati nuk përsëriten, prandaj
// një nënshkrim i ruajtur nuk krijohet kurrë përsëri pa dashje.
function runSteps(last) {
  if (currentKeys === null && !(exercise === "verify" ? readPublicKey() : generateKeys())) {
    return false;
  }
  const steps = stepLists[exercise];
  for (let i = 0; i <= last; i++) {
    if (!steps[i].isReady() && !steps[i].run()) {
      return false;
    }
  }
  return true;
}

// Hiq nga ekrani çdo gjë, rezultati i së cilës nuk vlen më.
function dropStaleView() {
  const steps = stepLists[exercise];
  const readyCount = steps.filter((step) => step.isReady()).length;
  const needed = view.name === "steps" ? view.step + 1 : steps.length;
  if (view.name === "none" || readyCount >= needed) {
    return;
  }
  notice = "Vlera ndryshoi, prandaj rezultati dhe raporti i vjetër u hoqën.";
  if (view.name === "steps" && readyCount > 0) {
    view.step = readyCount - 1; // Kthehu te hapi i fundit që vlen ende.
  } else {
    view.name = "none";
  }
}

function renderForm() {
  const custom = isCustom();
  const byModulus = usesModulus();
  const text = custom ? guidance[exercise] : examples[tab];

  for (const name of Object.keys(examples)) {
    byId("tab-" + name).setAttribute("aria-pressed", name === tab);
  }
  byId("task").textContent = custom ? "Vlerat e mia" : text.title;
  byId("intro").textContent = text.intro;
  byId("tasks").replaceChildren(...text.tasks.map(function (task) {
    const item = document.createElement("li");
    item.textContent = task;
    return item;
  }));

  byId("button-restore").hidden = !custom;
  byId("hint").hidden = !custom;
  byId("hint").textContent = (byModulus
    ? "n = p · q, me p dhe q të thjeshtë, tekë, të ndryshëm, nga 3 deri në 997."
    : "p dhe q: të thjeshtë, tekë, të ndryshëm, nga 3 deri në 997.") +
    " Për e duhet 1 < e < φ(n) dhe PMP(e, φ(n)) = 1. Vlerat m, C dhe S: nga 0 deri në n − 1.";

  byId("field-n").hidden = !byModulus;
  byId("field-p").hidden = byModulus;
  byId("field-q").hidden = byModulus;
  byId("field-c").hidden = blockName() !== "C";
  byId("field-m").hidden = blockName() !== "m";
  byId("field-s").hidden = exercise !== "verify";
  // Në telefon tri fushat qëndrojnë në një rresht.
  byId("fields").classList.toggle("three", exercise === "full");

  byId("given").hidden = tab === "full";
  byId("check-given").checked = exercise !== tab;
  byId("check-given-label").textContent = tab === "sign" ? "Kam një nënshkrim S" : "Kam një tekst të shifruar C";
}

// Te nënshkrimi çelësat përgatiten vetë. Kush do, e sheh si u gjetën.
function keysHtml() {
  return `<details class="keys"><summary>Si u gjetën çelësat?</summary>
    <div>${[modulusStep, exponentStep].map((step) => `<h3>${step.title}</h3>${step.html()}`).join("")}</div></details>`;
}

function renderResult() {
  byId("notice").textContent = notice;
  const visible = view.name !== "none";
  const steps = stepLists[exercise];
  const guided = view.name === "steps";
  const isLast = guided && view.step === steps.length - 1;
  const showSummary = visible && (!guided || isLast);

  byId("result").hidden = !visible;
  renderReport(showSummary);
  if (!visible) {
    byId("step-content").innerHTML = "";
    byId("summary").innerHTML = "";
    byId("all-steps").innerHTML = "";
    return;
  }

  const keys = exercise === "sign" ? keysHtml() : "";
  byId("step-nav").hidden = !guided;
  let content = "";
  if (guided) {
    const step = steps[view.step];
    byId("step-progress").textContent = `Hapi ${view.step + 1} nga ${steps.length}`;
    byId("step-bar").max = steps.length;
    byId("step-bar").value = view.step + 1;
    byId("button-back").disabled = view.step === 0;
    byId("button-next").hidden = isLast;
    byId("button-finish").hidden = isLast;
    byId("result-title").textContent = `${step.label}. ${step.title}`;
    content = step.html() + keys;

    const block = blockName();
    if (step.run === generateKeys && isEmpty("input-" + block.toLowerCase())) {
      content += `<p class="hint">Fusha ${block} është bosh. Çelësat shihen edhe pa të, por duhet plotësuar për hapat e tjerë.</p>`;
    }
  } else {
    byId("result-title").textContent = "Përfundimi";
  }
  byId("step-content").innerHTML = content;
  byId("summary").innerHTML = showSummary ? summaryHtml() + (guided ? "" : keys) : "";

  byId("result-actions").hidden = !showSummary;
  byId("button-all-steps").hidden = guided;
  byId("button-all-steps").textContent = view.open ? "Fshih hapat" : "Shiko hapat";
  byId("button-all-steps").setAttribute("aria-expanded", view.open);

  const listAll = !guided && view.open;
  byId("all-steps").hidden = !listAll;
  byId("all-steps").innerHTML = listAll
    ? steps.map((step) => `<h3>${step.label}. ${step.title}</h3>${step.html()}`).join("")
    : "";
}

// Raporti përdor vetëm rezultatet e skedës së hapur.
function renderReport(visible) {
  const compares = visible && verification !== null;
  byId("report").hidden = !visible;
  byId("report-content").innerHTML = !visible ? "" : compares ? trialTableHtml() : cipherReportHtml();
  byId("button-try").hidden = !compares || trialOpen;
  byId("trial").hidden = !compares || !trialOpen;
  byId("button-sign-again").hidden = signature === null; // Pa çelësin privat nuk krijohet nënshkrim.
  byId("report-conclusion").textContent = compares ? trialConclusion() : "";
}

function render() {
  renderForm();
  renderResult();
}

// ---------------------------------------------------------------
// 6. LIDHJA ME FAQEN
// ---------------------------------------------------------------

// Kur dështon një kontroll: vlerat mbeten, gabimi është nën fushë, fokusi shkon atje.
function stopAtError() {
  render();
  focusFirstError();
}

function showView(name, step) {
  view.name = name;
  view.step = step;
  view.open = false;
  notice = "";
  render();
}

// "Zgjidh ushtrimin" dhe "Shfaq përfundimin".
function solveExercise() {
  // Te ushtrimi i plotë nënshkruhet gjithmonë teksti i deshifruar, jo një m e provës së mëparshme.
  if (exercise === "full" && signature !== null && signature.m !== decryption.recovered) {
    signature = null;
    verification = null;
  }
  if (!runSteps(stepLists[exercise].length - 1)) {
    stopAtError();
    return;
  }
  showView("summary", 0);
  byId("result-title").focus({ preventScroll: true });
  byId("result").scrollIntoView({ block: "nearest" });
}

function startSteps() {
  // Për një veprim të vetëm shfaqet direkt shpjegimi, pa hapa bosh.
  if (stepLists[exercise].length === 1) {
    solveExercise();
    if (view.name === "summary") {
      view.open = true;
      renderResult();
      byId("result").scrollIntoView({ block: "start" });
    }
    return;
  }
  if (!runSteps(0)) {
    stopAtError();
    return;
  }
  // m ose C bosh lejohet këtu, që të shihen vetëm çelësat. Një vlerë e gabuar ndalet menjëherë.
  const block = blockName();
  const id = "input-" + block.toLowerCase();
  if (!isEmpty(id) && readBlock(id, block) === null) {
    stopAtError();
    return;
  }
  showView("steps", 0);
  byId("button-next").focus({ preventScroll: true });
  byId("result").scrollIntoView({ block: "start" });
}

function goToStep(step) {
  if (!runSteps(step)) {
    stopAtError();
    return;
  }
  const pressed = document.activeElement;
  showView("steps", step);
  // Butoni i shtypur mund të jetë fshehur ose çaktivizuar në hapin e parë ose të fundit.
  if (pressed.hidden || pressed.disabled) {
    byId("result-title").focus({ preventScroll: true });
  }
}

// Hap provën me mesazhin pasardhës: m + 1, ose 0 kur m = n − 1.
function tryOtherMessage() {
  trialOpen = true;
  setValue("input-trial", (verification.m + 1) % currentKeys.n);
  verifyTrial();
  byId("input-trial").select();
}

// Kontrollon mesazhin e provës me të njëjtën S, n dhe e. Nuk krijon nënshkrim.
function verifyTrial() {
  const m = readBlock("input-trial", "m");
  trial = m === null ? null : checkSignature(m, verification.S);
  renderReport(true);
  byId("input-trial").focus();
}

// Nënshkrim i ri për mesazhin e provës, vetëm me kërkesë të qartë.
function signAgain() {
  const m = readBlock("input-trial", "m");
  if (m === null) {
    byId("input-trial").focus();
    return;
  }
  if (exercise === "sign") {
    setValue("input-m", m);
  }
  createSignature(m);
  verifySignature();
  render();
  byId("button-try").focus();
}

function clearTrial() {
  trialOpen = false;
  trial = null;
  setValue("input-trial", "");
  showError("input-trial", "");
}

// Çdo skedë mban vlerat, rezultatet dhe hapin e vet.
function saveWork() {
  savedWork[tab] = {
    values: inputIds.map((id) => byId(id).value),
    trialValue: byId("input-trial").value,
    exercise, currentKeys, encryption, decryption, signature, verification, trialOpen, trial, view
  };
}

function chooseTab(name) {
  if (name === tab) {
    return;
  }
  saveWork();
  tab = name;
  const work = savedWork[name];
  if (work === null) {
    view = { name: "none", step: 0, open: false };
    loadExample();
    return;
  }
  ({ exercise, currentKeys, encryption, decryption, signature, verification, trialOpen, trial, view } = work);
  inputIds.forEach(function (id, i) {
    setValue(id, work.values[i]);
    showError(id, "");
  });
  setValue("input-trial", work.trialValue);
  showError("input-trial", "");
  notice = "";
  render();
}

// Kalimi te C ose S e dhënë, dhe anasjelltas. Vlerat mbeten, rezultatet hiqen.
function chooseGiven() {
  const given = byId("check-given").checked;
  clearKeys();
  exercise = given ? { cipher: "decrypt", sign: "verify" }[tab] : tab;
  view.name = "none";
  notice = "";
  const p = shortNumber("input-p");
  const q = shortNumber("input-q");
  if (exercise === "verify" && isEmpty("input-n") && p !== null && q !== null) {
    setValue("input-n", p * q);
  }
  render();
}

// Vlera e fushës për fjalinë e ushtrimit, ose null kur nuk duket si mesazh i mundshëm.
function shortNumber(id) {
  const text = byId(id).value.trim();
  return /^[0-9]{1,6}$/.test(text) ? text : null;
}

// Heq çdo rezultat që varet nga m, C ose S. Çelësat mbeten.
function clearResults() {
  encryption = null;
  decryption = null;
  signature = null;
  verification = null;
  clearTrial();
}

// Thirret kur ndryshon n, p, q ose e: asgjë e llogaritur me çelësat e vjetër nuk vlen më.
// Vlerat në fusha ruhen.
function clearKeys() {
  currentKeys = null;
  clearResults();
  for (const id of inputIds) {
    if (byId(id).dataset.dependsOnKeys === "true") {
      showError(id, "");
    }
  }
  dropStaleView();
}

function resetForm() {
  clearKeys();
  for (const id of inputIds) {
    setValue(id, "");
    showError(id, "");
  }
  notice = "";
}

// Vendos vetëm hyrjet e shembullit të skedës. Rezultatet llogariten kur kërkohen.
function loadExample() {
  resetForm();
  exercise = tab;
  view.name = "none";
  for (const [name, value] of Object.entries(examples[tab].values)) {
    setValue("input-" + name.toLowerCase(), value);
  }
  render();
}

// n, p, q ose e ndryshoi. n dhe (p, q) nuk shihen kurrë bashkë, prandaj
// vlera e fshehur që nuk përputhet më zbrazet.
function onKeyInput(event) {
  const id = event.target.id;
  showError(id, "");
  const outdated = { "input-n": ["input-p", "input-q"], "input-p": ["input-n"], "input-q": ["input-n"] }[id] ?? [];
  for (const other of outdated) {
    setValue(other, "");
    showError(other, "");
  }
  clearKeys();
  render();
}

// m, C ose S ndryshoi te hyrjet.
function onBlockInput(event) {
  showError(event.target.id, "");
  clearResults();
  dropStaleView();
  render();
}

// Mesazhi i provës ndryshoi: hiqet vetëm vendimi i rreshtit të dytë.
function onTrialInput() {
  showError("input-trial", "");
  trial = null;
  renderReport(true);
}

function firstInput() {
  return byId(usesModulus() ? "input-n" : "input-p");
}

function onClick(id, action) {
  byId(id).addEventListener("click", action);
}

for (const name of Object.keys(examples)) {
  onClick("tab-" + name, () => chooseTab(name));
}

// Edhe Enter në një fushë e zgjidh ushtrimin.
byId("exercise").addEventListener("submit", function (event) {
  event.preventDefault();
  solveExercise();
});
byId("trial").addEventListener("submit", function (event) {
  event.preventDefault();
  verifyTrial();
});

onClick("button-restore", function () {
  loadExample();
  firstInput().focus();
});
onClick("button-reset", function () {
  resetForm();
  render();
  firstInput().focus();
});
onClick("button-steps", startSteps);
onClick("button-back", () => goToStep(view.step - 1));
onClick("button-next", () => goToStep(view.step + 1));
onClick("button-finish", solveExercise);
onClick("button-all-steps", function () {
  view.open = !view.open;
  renderResult();
});
onClick("button-edit", function () {
  firstInput().focus();
  firstInput().select();
});
onClick("button-try", tryOtherMessage);
onClick("button-sign-again", signAgain);
byId("check-given").addEventListener("change", chooseGiven);

for (const id of ["input-n", "input-p", "input-q", "input-e"]) {
  byId(id).addEventListener("input", onKeyInput);
}
for (const id of ["input-m", "input-c", "input-s"]) {
  byId(id).addEventListener("input", onBlockInput);
}
byId("input-trial").addEventListener("input", onTrialInput);

// ---------------------------------------------------------------
// 7. DIALOGËT
// ---------------------------------------------------------------

// showModal() e bën pjesën tjetër të faqes joaktive dhe e mbyll dialogun me Escape.
// Ushtrimi nuk vizatohet përsëri, prandaj vlerat, hapi dhe tabelat mbeten siç ishin.
function connectDialog(buttonId, dialogId) {
  const button = byId(buttonId);
  const dialog = byId(dialogId);
  button.addEventListener("click", () => dialog.showModal());
  dialog.querySelector("button").addEventListener("click", () => dialog.close());
  // "close" vjen si nga "Mbyll", ashtu edhe nga Escape.
  dialog.addEventListener("close", () => button.focus());
}

connectDialog("button-help", "dialog-help");
connectDialog("button-about", "dialog-about");

loadExample();
