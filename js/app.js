const el = id => document.getElementById(id);
const title = document.querySelector("h1");
const personal = text => text.replaceAll("{nama}", () => config.penerima);
const target = Date.parse(config.target);
const year = new Date(target + 7 * 3600000).getUTCFullYear();
let scene, line = 0, timer, deadline;

// Huruf pixel 5 x 7. Setiap angka menyimpan satu baris titik.
const glyph = {
  A:[14,17,17,31,17,17,17], B:[30,17,17,30,17,17,30],
  E:[31,16,16,30,16,16,31], F:[31,16,16,30,16,16,16],
  G:[15,16,16,23,17,17,15], H:[17,17,17,31,17,17,17],
  I:[31,4,4,4,4,4,31], L:[16,16,16,16,16,16,31],
  M:[17,27,21,21,17,17,17], N:[17,25,25,21,19,19,17],
  O:[14,17,17,17,17,17,14], R:[30,17,17,30,20,18,17],
  S:[15,16,16,14,1,1,30], T:[31,4,4,4,4,4,4],
  U:[17,17,17,17,17,17,14], V:[17,17,17,17,17,10,4],
  Y:[17,17,10,4,4,4,4], ".":[0,0,0,0,0,6,6]
};
function pixelHeading(rows) {
  const width = Math.max(...rows.map(row => row.length)) * 6 - 1;
  let path = "";
  rows.forEach((row, i) => {
    const offset = (width + 1 - row.length * 6) / 2;
    [...row.toUpperCase()].forEach((char, j) => {
      glyph[char]?.forEach((bits, y) => {
        for (let x = 0; x < 5; x++) {
          if (bits & (16 >> x)) path += `M${offset+j*6+x} ${i*10+y}h1v1h-1z`;
        }
      });
    });
  });
  title.setAttribute("aria-label", rows.join(" "));
  title.innerHTML = `<svg aria-hidden="true" viewBox="0 0 ${width} 17"><path fill="currentColor" d="${path}"/></svg>`;
}

// Hanya satu bagian terlihat setiap saat.
function show(id, heading) {
  clearInterval(timer);
  scene = id;
  document.querySelectorAll("section").forEach(part => part.hidden = part.id !== id);
  document.body.classList.toggle("long", ["letter","answer","ending"].includes(id));
  title.removeAttribute("aria-label");
  if (Array.isArray(heading)) pixelHeading(heading);
  else title.textContent = heading;
  window.scrollTo(0, 0);
  if (id !== "secret") title.focus({preventScroll:true});
}
show("secret", ["Every story", "has a beginning."]);
el("pin").oninput = () => {
  el("pin").value = el("pin").value.replace(/\D/g, "");
  el("pin").scrollLeft = 0;
  el("error").textContent = "";
};
el("unlock").onsubmit = event => {
  event.preventDefault();
  if (el("pin").value !== config.kode) {
    el("error").textContent = "Belum pas. Coba ingat tanggalnya lagi, ya!";
    el("pin").select();
    return;
  }
  show("welcome", ["A Little Message", "for You"]);
};
function speak() {
  el("speech").textContent = personal(config.dialog[line]);
}
el("start").onclick = () => {
  speak();
  show("talk", "Bunny delivery!");
};
el("next").onclick = () => {
  line++;
  if (line < config.dialog.length) return speak();
  deadline = config.simulasi ? Date.now() + config.detik * 1000 : target;
  if (deadline <= Date.now()) return greet();
  el("date").textContent = config.simulasi ? "Simulasi · WIB" :
    new Date(target).toLocaleString("id-ID", {
      timeZone:"Asia/Jakarta", dateStyle:"long", timeStyle:"short"
    }) + " WIB";
  el("note").textContent = personal(config.tunggu);
  show("wait", "Almost there!");
  timer = setInterval(tick, 250);
  tick();
};

// Hitung dari jam perangkat, termasuk setelah tab dibuka lagi.
function tick() {
  if (scene !== "wait") return;
  const seconds = Math.ceil((deadline - Date.now()) / 1000);
  if (seconds <= 0) return greet();
  const days = Math.floor(seconds / 86400);
  const time = [Math.floor(seconds/3600)%24, Math.floor(seconds/60)%60, seconds%60];
  el("clock").textContent = (days ? days + " hari " : "") +
    time.map(n => String(n).padStart(2,"0")).join(":");
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) tick(); });
window.addEventListener("pageshow", tick);
function greet() {
  el("wish").textContent = personal(config.harapan);
  show("greet", `Happy New Year ${year}, ${config.penerima}!`);
}
el("paper").textContent = config.surat.map(personal).join("\n\n") + "\n\n— " + config.pengirim;
el("open").onclick = el("back").onclick = () => show("letter", "Dear " + config.penerima + ",");
el("reply").onclick = el("edit").onclick = () => show("answer", "Your turn");

// Form tetap berada di halaman agar isinya tidak hilang saat diedit.
config.jawaban.forEach(([choice], i) => {
  const label = document.createElement("label");
  const radio = document.createElement("input");
  radio.type = "radio";
  radio.name = "pilihan";
  radio.value = i;
  radio.onchange = () => el("confirm").disabled = false;
  label.append(radio, choice);
  el("choices").append(label);
});
function validNumber(number) {
  return /^[1-9][0-9]{7,14}$/.test(number) && !/^620/.test(number);
}
el("response").onsubmit = event => {
  event.preventDefault();
  const selected = document.querySelector("input:checked");
  if (!selected) return;
  const [choice, closing] = config.jawaban[selected.value];
  const message = el("message").value;
  el("preview").value = choice + (message.trim() ? "\n\n" + message : "");
  el("thanks").textContent = personal(closing);
  el("status").textContent = "";
  el("wa").disabled = !validNumber(config.whatsapp);
  el("notice").textContent = el("wa").disabled ?
    "Nomor belum tersedia. Kamu bisa salin pesan dan tempel di chat sendiri." :
    "Buka WhatsApp meneruskan teks lewat URL. Periksa dulu di WhatsApp sebelum menekan Kirim.";
  show("ending", "Thank you!");
};
function whatsappUrl(number, message) {
  if (!validNumber(number)) return "";
  return "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
}
el("wa").onclick = () => {
  const url = whatsappUrl(config.whatsapp, el("preview").value);
  if (url) window.open(url, "_blank", "noopener,noreferrer");
};
el("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(el("preview").value);
    el("status").textContent = "Pesan disalin. Tempel di chat saat kamu siap.";
  } catch {
    el("preview").focus();
    el("preview").select();
    el("status").textContent = "Tekan Ctrl+C atau tekan lama teks, pilih Semua lalu Salin.";
  }
};
document.querySelectorAll("input[type=text],textarea").forEach(field => {
  field.onfocus = () => setTimeout(() => {
    if (document.activeElement === field) field.scrollIntoView({block:"center"});
  }, 350);
});
