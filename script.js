// Laboratori RSA
// 1. Llogaritjet   2. Ndihmëset e faqes   3. Veprimet e butonave   4. Lidhja me faqen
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

// ---------------------------------------------------------------
// 2. NDIHMËSET E FAQES
// ---------------------------------------------------------------

// Çelësat aktivë { p, q, n, phi, e, d }, ose null kur duhen gjeneruar.
let currentKeys = null;

// true kur vlera te fusha C erdhi nga "Shifro", false kur u shkrua me dorë.
let cipherIsComputed = false;

const inputIds = ["input-p", "input-q", "input-e", "cipher-m", "cipher-c", "sign-m", "sign-s"];
const resultIds = ["result-n-phi", "result-d", "result-encrypt", "result-decrypt", "result-sign", "result-verify"];
const actionButtonIds = ["button-encrypt", "button-decrypt", "button-sign", "button-verify"];

function setValue(id, value) {
  document.getElementById(id).value = value;
}

// Këtu hyjnë vetëm numra të llogaritur ose të validuar, kurrë tekst i papërpunuar.
function setResult(id, html) {
  document.getElementById(id).innerHTML = html;
}

// Shfaq gabimin nën fushë. Me tekst bosh e heq gabimin.
function showError(inputId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(inputId + "-error");
  if (message === "") {
    error.textContent = "";
    input.removeAttribute("aria-invalid");
  } else {
    error.textContent = "Gabim: " + message;
    input.setAttribute("aria-invalid", "true");
  }
}

function setActionsEnabled(enabled) {
  for (const id of actionButtonIds) {
    document.getElementById(id).disabled = !enabled;
  }
}

// Kthen numrin e fushës, ose null kur ka gabim.
// Thirrësi krahason me null, sepse 0 është mesazh i lejuar.
function readInteger(inputId, name) {
  const text = document.getElementById(inputId).value.trim();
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

// Lexon M, C ose S. Modulo n dallohen vetëm vlerat nga 0 deri në n − 1.
function readBlock(inputId, name) {
  const value = readInteger(inputId, name);
  if (value === null) {
    return null;
  }
  if (value < 0 || value >= currentKeys.n) {
    showError(inputId, "duhet 0 ≤ " + name + " < n, ku n = " + currentKeys.n + ".");
    return null;
  }
  return value;
}

// Numrat negativë shkruhen në kllapa: (−17).
function formatSigned(x) {
  if (x < 0) {
    return "(−" + -x + ")";
  }
  return String(x);
}

// Pjesëtimet e Euklidit nga modInverse.
function euclidTable(steps) {
  let html = "<table><tr><th>Pjesëtimi</th><th>Mbetja = a · φ(n) + b · e</th></tr>";
  for (const step of steps) {
    html += `<tr>
      <td>${step.dividend} = ${step.quotient} · ${step.divisor} + ${step.remainder}</td>
      <td>${step.remainder} = ${formatSigned(step.a)} · ${currentKeys.phi} + ${formatSigned(step.b)} · ${currentKeys.e}</td>
    </tr>`;
  }
  return html + "</table>";
}

// Zëvendësimi, rezultati dhe tabela e një fuqizimi. "power" është ajo që ktheu modPow.
function powerResult(name, base, exp, n, power) {
  let html = `<p><strong>Zëvendësimi:</strong> ${name} = ${base}<sup>${exp}</sup> mod ${n}</p>
    <p><strong>Rezultati:</strong> ${name} = ${power.result} (mod ${n})</p>
    <details>
      <summary>Square &amp; Multiply: eksponenti ${exp} në binar</summary>
      <p>${exp} = (${power.binary})<sub>2</sub>. Nisim me R = 1 dhe lexojmë bitet nga e majta.
        Çdo herë R ngrihet në katror. Vetëm për bitin 1 shumëzohet edhe me ${base}.</p>
      <table><tr><th>Biti</th><th>R para</th><th>R<sup>2</sup> mod n</th><th>R pas</th></tr>`;
  for (const row of power.rows) {
    html += `<tr><td>${row.bit}</td><td>${row.before}</td><td>${row.squared}</td><td>${row.after}</td></tr>`;
  }
  return html + "</table></details>";
}

// Thirret kur ndryshon p, q ose e: asgjë e llogaritur me çelësat e vjetër nuk vlen më.
// M ruhet, sepse është hyrje e përdoruesit.
function clearKeys() {
  if (currentKeys !== null) {
    setValue("cipher-c", "");
    setValue("sign-s", "");
    cipherIsComputed = false;
  }
  currentKeys = null;
  setActionsEnabled(false);
  for (const id of resultIds) {
    setResult(id, "");
  }
  for (const id of inputIds) {
    showError(id, "");
  }
}

// ---------------------------------------------------------------
// 3. VEPRIMET E BUTONAVE
// ---------------------------------------------------------------

// Seksioni A, H1 dhe H2
function generateKeys() {
  const p = readPrime("input-p", "p");
  const q = readPrime("input-q", "q");
  const e = readInteger("input-e", "e");
  if (p === null || q === null || e === null) {
    return;
  }
  if (p === q) {
    showError("input-q", "p dhe q duhet të jenë të ndryshëm.");
    return;
  }

  // H1
  const n = p * q;
  const phi = (p - 1) * (q - 1);

  // H2
  if (e <= 1 || e >= phi) {
    showError("input-e", "duhet 1 < e < φ(n), ku φ(n) = " + phi + ".");
    return;
  }
  const divisor = gcd(e, phi);
  if (divisor !== 1) {
    showError("input-e", "PMP(" + e + ", " + phi + ") = " + divisor + ", jo 1. Ky e nuk ka invers modulo φ(n).");
    return;
  }
  const inverse = modInverse(e, phi);
  const d = inverse.d;

  currentKeys = { p: p, q: q, n: n, phi: phi, e: e, d: d };
  setActionsEnabled(true);

  setResult("result-n-phi", `
    <p><strong>Zëvendësimi:</strong> n = ${p} · ${q} dhe φ(n) = (${p} − 1)(${q} − 1) = ${p - 1} · ${q - 1}</p>
    <p><strong>Rezultati:</strong> n = ${n} dhe φ(n) = ${phi}</p>`);

  setResult("result-d", `
    <p><strong>Kushti:</strong> PMP(${e}, ${phi}) = ${divisor}, pra inversi ekziston.</p>
    ${euclidTable(inverse.steps)}
    <p><strong>Bézout:</strong> 1 = ${formatSigned(inverse.a)} · ${phi} + ${formatSigned(inverse.b)} · ${e}</p>
    <p><strong>Zëvendësimi:</strong> d = ${formatSigned(inverse.b)} mod ${phi} = (${formatSigned(inverse.b)} + ${phi}) mod ${phi}</p>
    <p><strong>Rezultati:</strong> d = ${d} (mod ${phi})</p>
    <p><strong>Kontrolli:</strong> e · d mod φ(n) = ${e} · ${d} mod ${phi} = ${e * d} mod ${phi} = ${(e * d) % phi}</p>
    <p><strong>Çelësi publik:</strong> (n, e) = (${n}, ${e})<br>
      <strong>Çelësi privat:</strong> (n, d) = (${n}, ${d})</p>`);
}

// Seksioni B, H3: C = M^e mod n
function encrypt() {
  const M = readBlock("cipher-m", "M");
  if (M === null) {
    return;
  }
  const n = currentKeys.n;
  const e = currentKeys.e;
  const power = modPow(M, e, n);

  setValue("cipher-c", power.result);
  cipherIsComputed = true;
  showError("cipher-c", "");
  setResult("result-encrypt", powerResult("C", M, e, n, power));
  setResult("result-decrypt", "");
}

// Seksioni B, H4: M′ = C^d mod n
function decrypt() {
  const C = readBlock("cipher-c", "C");
  if (C === null) {
    return;
  }
  const n = currentKeys.n;
  const d = currentKeys.d;
  const power = modPow(C, d, n);
  const recovered = power.result;

  // M lexohet vetëm për krahasim, pasi M′ është llogaritur nga C.
  let comparison = "Fusha M është bosh, prandaj nuk ka me çfarë të krahasohet.";
  if (document.getElementById("cipher-m").value.trim() !== "") {
    const M = readBlock("cipher-m", "M");
    if (M === null) {
      comparison = "Vlera te fusha M nuk është e vlefshme, prandaj nuk krahasohet.";
    } else if (recovered === M) {
      comparison = `M′ = M, sepse ${recovered} = ${M}. Mesazhi u rikthye.`;
    } else {
      comparison = `M′ ≠ M, sepse ${recovered} ≠ ${M}. Ky C nuk është shifrimi i M = ${M}.`;
    }
  }

  setResult("result-decrypt", powerResult("M′", C, d, n, power) +
    `<p><strong>Krahasimi:</strong> ${comparison}</p>`);
}

// Seksioni C, H1: S = M^d mod n
function signMessage() {
  const M = readBlock("sign-m", "M");
  if (M === null) {
    return;
  }
  const n = currentKeys.n;
  const d = currentKeys.d;
  const power = modPow(M, d, n);

  setValue("sign-s", power.result);
  showError("sign-s", "");
  setResult("result-sign", powerResult("S", M, d, n, power) +
    `<p>S = ${power.result} u krijua për mesazhin M = ${M}.</p>`);
  setResult("result-verify", "");
}

// Seksioni C, H2: M′ = S^e mod n, pastaj krahasohet me M
function verifySignature() {
  const M = readBlock("sign-m", "M");
  const S = readBlock("sign-s", "S");
  if (M === null || S === null) {
    return;
  }
  // Vetëm çelësi publik: verifikuesi nuk e njeh d.
  const n = currentKeys.n;
  const e = currentKeys.e;
  const power = modPow(S, e, n);
  const recovered = power.result;

  let verdict;
  if (recovered === M) {
    verdict = `<p><strong>Krahasimi:</strong> M′ = M, sepse ${recovered} = ${M}</p>
      <p class="verdict valid">✓ I vlefshëm</p>`;
  } else {
    verdict = `<p><strong>Krahasimi:</strong> M′ ≠ M, sepse ${recovered} ≠ ${M}</p>
      <p class="verdict invalid">✗ I pavlefshëm</p>`;
  }
  setResult("result-verify", powerResult("M′", S, e, n, power) + verdict);
}

function resetForm() {
  clearKeys();
  cipherIsComputed = false;
  for (const id of inputIds) {
    setValue(id, "");
  }
}

// Vendos vetëm hyrjet. Çdo rezultat llogaritet kur shtypet butoni i vet.
function loadExample() {
  resetForm();
  setValue("input-p", 29);
  setValue("input-q", 37);
  setValue("input-e", 853);
  setValue("cipher-m", 123);
  setValue("sign-m", 123);
}

// ---------------------------------------------------------------
// 4. LIDHJA ME FAQEN
// ---------------------------------------------------------------

document.getElementById("button-example").addEventListener("click", loadExample);
document.getElementById("button-keys").addEventListener("click", generateKeys);
document.getElementById("button-reset").addEventListener("click", resetForm);
document.getElementById("button-encrypt").addEventListener("click", encrypt);
document.getElementById("button-decrypt").addEventListener("click", decrypt);
document.getElementById("button-sign").addEventListener("click", signMessage);
document.getElementById("button-verify").addEventListener("click", verifySignature);

document.getElementById("input-p").addEventListener("input", clearKeys);
document.getElementById("input-q").addEventListener("input", clearKeys);
document.getElementById("input-e").addEventListener("input", clearKeys);

// Shifrimi: kur ndryshon M, hiqet edhe C që u llogarit nga M e vjetër.
// C e shkruar me dorë ruhet.
document.getElementById("cipher-m").addEventListener("input", function () {
  showError("cipher-m", "");
  setResult("result-encrypt", "");
  setResult("result-decrypt", "");
  if (cipherIsComputed) {
    setValue("cipher-c", "");
    cipherIsComputed = false;
  }
});

document.getElementById("cipher-c").addEventListener("input", function () {
  cipherIsComputed = false;
  showError("cipher-c", "");
  setResult("result-encrypt", "");
  setResult("result-decrypt", "");
});

// Nënshkrimi: kur ndryshon M, S ruhet dhe hiqet vetëm vendimi i vjetër.
// Kështu provohet nënshkrimi i vjetër me mesazhin e ri.
document.getElementById("sign-m").addEventListener("input", function () {
  showError("sign-m", "");
  setResult("result-verify", "");
});

// Kur ndryshon S, llogaritja e H1 nuk i përket më vlerës në fushë.
document.getElementById("sign-s").addEventListener("input", function () {
  showError("sign-s", "");
  setResult("result-sign", "");
  setResult("result-verify", "");
});
