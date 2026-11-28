/* SanPrEng site script. Company details are set in build/data.py */
(function(){
const CONFIG = {"email": "sales@sanpreng.com", "phone": "+91 98855 71757", "whatsapp": "919885571757", "address": "Hyderabad, Telangana, India", "hours": "Mon\u2013Sat \u00b7 09:00\u201318:00 IST"};
const FAMS = {"hydraulic-manifolds": {"name": "Hydraulic Manifold Blocks & Valve Bodies", "types": ["Custom monoblock manifolds", "Cartridge-valve manifolds", "Modular / sandwich manifolds", "Multi-station subplates & bar manifolds", "Hydraulic valve bodies", "Pneumatic valve bodies & manifolds"]}, "precision-ground-shafts": {"name": "Precision Ground Shafts & Spindles", "types": ["Plain & linear-motion shafts", "Stepped shafts", "Splined shafts", "Keyed & cross-drilled shafts", "Hollow & gun-drilled shafts", "Pump & motor shafts"]}, "ground-gears": {"name": "Ground Gears & Transmission Parts", "types": ["Spur gears", "Helical gears", "Internal & ring gears", "Bevel gears", "Gear shafts & pinions", "Racks", "Planetary gear sets", "Worms & worm wheels"]}, "pump-impellers": {"name": "Pump & Compressor Impellers", "types": ["Closed (shrouded) impellers", "Semi-open impellers", "Open impellers", "Mixed-flow & multistage impellers", "Diffusers & stage casings", "Wear rings, sleeves & bushes", "Blower & compressor wheels"]}, "valve-trim": {"name": "Valve Trim & Flow-Control Components", "types": ["Floating & trunnion balls", "Seat rings", "Stems & shafts", "Gate wedges & discs", "Control valve plugs & cages", "Bonnets, glands & end connectors"]}, "ev-motor-shafts": {"name": "EV & E-Motor Shafts, Housings and Power Parts", "types": ["Rotor shafts", "E-axle input & output shafts", "Reduction-gear shafts", "Motor & gearbox housings", "Cooling plates", "Copper busbars"]}, "robotics-motion-parts": {"name": "Robotics & Motion-Control Components", "types": ["Robot joint housings", "Reducer components", "End-effector & tooling plates", "Ball-screw end machining"]}, "aerostructure-fittings": {"name": "Aerospace Fittings & Brackets", "types": ["Brackets & fittings", "Ribs, clips & cleats", "Bushings & spacers"]}, "actuator-engine-components": {"name": "Actuator & Engine Components", "types": ["Pistons & rods", "Rod ends & clevises", "Actuator housings"]}, "semiconductor-equipment-parts": {"name": "Semiconductor & Vacuum Equipment Parts", "types": ["UHV / CF & KF flanges", "Chamber components", "Wafer-handling parts"]}, "orthopaedic-implant-parts": {"name": "Orthopaedic Implant Components", "types": ["Bone & pedicle screws", "Plates & connectors"]}, "surgical-instrument-components": {"name": "Surgical Instrument Components", "types": ["Jaws & tips", "Shafts & cannulae"]}};
const SECTORS = ["Agricultural machinery", "Airframe structures", "Automation equipment", "Battery systems", "Chemical process", "Chemical process pumps", "Construction equipment", "E-mobility start-ups", "EV & hybrid drivetrains", "EV drivetrains", "Electric motors", "Engine accessories", "Flight-control actuation", "Gearboxes", "HVAC & blowers", "Hydraulic power units", "Industrial actuation", "Industrial gearboxes", "Industrial motors", "Industrial robots & cobots", "Interiors", "Landing gear", "Laparoscopy", "Linear motion", "MRO", "Marine", "Marine & seawater", "Material handling", "Mining & materials handling", "Mining slurry pumps", "Off-highway", "Off-highway & agriculture", "Oil & gas", "Ophthalmic", "Orthopaedics", "Packaging & printing machines", "Packaging machines", "Petrochemical & refining", "Power electronics", "Power generation", "Presses & machine tools", "Pumps", "Pumps & compressors", "Research vacuum systems", "Robotics & automation", "Semiconductor equipment", "Semiconductor handling", "Spine", "Surgical instruments", "Thin film & coating", "Trauma", "Two- and three-wheeler EVs", "Vehicle lifts", "Water & desalination", "Water & wastewater pumps"];
const $ = s => document.querySelector(s), $$ = s => Array.from(document.querySelectorAll(s));
const pre = document.body.dataset.pre || "";
const store = {get(k){try{return sessionStorage.getItem(k)}catch(e){return null}}, set(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}, del(k){try{sessionStorage.removeItem(k)}catch(e){}}};
const waLink = t => "https://wa.me/" + CONFIG.whatsapp + (t ? "?text=" + encodeURIComponent(t) : "");

/* contact details */
$$(".js-top").forEach(e => e.textContent = "RFQ: " + CONFIG.email + " · " + CONFIG.phone);
$$(".js-email").forEach(e => e.textContent = CONFIG.email);
$$(".js-yr").forEach(e => e.textContent = new Date().getFullYear());
$$(".js-footcontact").forEach(e => e.innerHTML = `<a href="mailto:${CONFIG.email}">${CONFIG.email}</a><a href="${waLink()}" target="_blank" rel="noopener">WhatsApp ${CONFIG.phone}</a><a href="${pre}rfq.html">Request a quote</a>`);
$$(".js-contactlist").forEach(e => e.innerHTML = [["Email for RFQs", `<a href="mailto:${CONFIG.email}">${CONFIG.email}</a>`], ["Phone / WhatsApp", CONFIG.phone], ["Office", CONFIG.address], ["Hours", CONFIG.hours], ["Files we accept", "PDF · STEP · IGES · Parasolid · DXF/DWG"]].map(r => `<div class="contact-line"><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join(""));
$$(".js-certs").forEach(e => e.innerHTML = `<span class="cert pending">Certificates shared on request</span>`);
const wa = $("#waFloat"); if (wa) wa.href = waLink("Hello, I'd like a quote for precision components.");

/* menu */
const mb = $("#menuBtn"); if (mb) mb.addEventListener("click", () => $("#mobileNav").classList.toggle("open"));
$$("#mobileNav a").forEach(a => a.addEventListener("click", () => $("#mobileNav").classList.remove("open")));

/* search forms -> catalogue */
$$(".js-search").forEach(f => f.addEventListener("submit", e => {
  e.preventDefault(); const q = f.q.value.trim(); store.set("spq", q);
  if ($("#fq")) { $("#fq").value = q; filter(); window.scrollTo({top: $("#fq").getBoundingClientRect().top + scrollY - 120, behavior: "smooth"}); }
  else location.href = pre + "catalogue.html";
}));

/* quote buttons -> prefill RFQ */
$$("[data-quote-family]").forEach(a => a.addEventListener("click", () => store.set("sprfq", JSON.stringify({family: a.dataset.quoteFamily, type: a.dataset.quoteType}))));

/* catalogue */
function filter(){
  if (!$("#items")) return;
  const q = ($("#fq").value || "").toLowerCase().trim().split(/\s+/).filter(Boolean);
  const ff = $("#ff").value, fi = $("#fi").value, fm = $("#fm").value, fp = $("#fp").value;
  let n = 0;
  $$("#items .item").forEach(it => {
    const d = it.dataset;
    const ok = (!ff || (ff === "core" ? d.core === "1" : d.family === ff)) && (!fi || d.ind.split(" ").includes(fi)) &&
               (!fm || d.mat.split(" ").includes(fm)) && (!fp || d.proc.split(" ").includes(fp)) && q.every(w => d.text.includes(w));
    it.hidden = !ok; if (ok) n++;
  });
  $("#fcount").textContent = n + " of " + $$("#items .item").length + " part types";
  $("#fempty").style.display = n ? "none" : "block";
}
if ($("#items")) {
  const params = new URLSearchParams(location.search);
  const q = params.get("q") || store.get("spq") || ""; store.del("spq"); $("#fq").value = q;
  const h = (location.hash || "").slice(1);
  if (h.startsWith("industry-")) { const v = h.slice(9); if ([...$("#fi").options].some(o => o.value === v)) $("#fi").value = v; }
  if (h.startsWith("family-")) { const v = h.slice(7); if ([...$("#ff").options].some(o => o.value === v)) $("#ff").value = v; }
  ["#fq", "#ff", "#fi", "#fm", "#fp"].forEach(s => $(s).addEventListener("input", filter));
  $("#fclear").addEventListener("click", () => { ["#fq", "#ff", "#fi", "#fm", "#fp"].forEach(s => $(s).value = ""); filter(); });
  filter();
}

/* materials */
if ($("#mtable")) {
  const mf = () => { const q = $("#mq").value.toLowerCase(), g = $("#mg").value;
    $$("#mtable tbody tr").forEach(r => r.hidden = !((!g || r.dataset.g === g) && r.textContent.toLowerCase().includes(q))); };
  $("#mq").addEventListener("input", mf); $("#mg").addEventListener("input", mf);
}

/* RFQ form */
const form = $("#rfqForm");
if (form) {
  const fam = $("#f-family"), typ = $("#f-type"), ind = $("#f-ind");
  fam.innerHTML = `<option value="">Select…</option>` + Object.values(FAMS).map(f => `<option>${f.name}</option>`).join("") + `<option>Other / build-to-print</option>`;
  ind.innerHTML = `<option value="">Select…</option>` + SECTORS.map(s => `<option>${s}</option>`).join("") + `<option>Other</option>`;
  const setTypes = () => { const f = Object.values(FAMS).find(x => x.name === fam.value);
    typ.innerHTML = `<option value="">Select…</option>` + (f ? f.types.map(t => `<option>${t}</option>`).join("") : "") + `<option>Other / not listed</option>`; };
  fam.addEventListener("input", setTypes); setTypes();
  try { const p = JSON.parse(store.get("sprfq") || "null"); if (p) { if (p.family) { fam.value = p.family; setTypes(); } if (p.type) typ.value = p.type; store.del("sprfq"); } } catch(e){}
  let last = "";
  form.addEventListener("submit", e => {
    e.preventDefault();
    for (const el of form.querySelectorAll("[required]")) { if (!el.value.trim() || (el.type === "email" && !/^\S+@\S+\.\S+$/.test(el.value))) { el.focus(); el.style.borderColor = "#e0561b"; return; } el.style.borderColor = ""; }
    const data = [...new FormData(form).entries()].filter(([, v]) => String(v).trim());
    last = "RFQ – SanPrEng (San Precision Engineering – a brand of Santo Righello Pvt Ltd)\n\n" + data.map(([k, v]) => `${k}: ${v}`).join("\n");
    const subj = `RFQ: ${typ.value || fam.value || "Precision components"} – ${form.Company.value}`;
    $("#mailBtn").href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(last + "\n\n[Please attach drawings]")}`;
    $("#waBtn").href = waLink(last);
    $("#result").classList.add("show");
  });
  $("#copyBtn").addEventListener("click", async () => { try { await navigator.clipboard.writeText(last); $("#copyBtn").textContent = "Copied ✓"; } catch(e) { $("#copyBtn").textContent = "Select & copy manually"; } });
}

/* ---- motion & polish ---- */
const hdr = document.querySelector("header"), bar = $("#progress");
const onScroll = () => { const y = scrollY; if (hdr) hdr.classList.toggle("scrolled", y > 10);
  if (bar) { const h = document.documentElement.scrollHeight - innerHeight; bar.style.width = (h > 0 ? y / h * 100 : 0) + "%"; } };
addEventListener("scroll", onScroll, {passive: true}); onScroll();
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const countUp = el => { const n = +el.dataset.count; if (reduce || !n) return; let t0 = null;
  const step = t => { t0 = t0 || t; const p = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
  el.textContent = "0"; requestAnimationFrame(step); };
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); if (e.target.dataset.count) countUp(e.target); io.unobserve(e.target); } }), {threshold: .12, rootMargin: "0px 0px -40px 0px"});
  $$(".rv,.rv-stagger,[data-count]").forEach(el => io.observe(el));
} else { $$(".rv,.rv-stagger").forEach(el => el.classList.add("in")); }
if (!reduce && matchMedia("(hover: hover)").matches) {
  $$(".famcard,.type").forEach(c => {
    c.addEventListener("mousemove", e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `translateY(-6px) perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`; });
    c.addEventListener("mouseleave", () => c.style.transform = "");
  });
}
})();