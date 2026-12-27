/* AgriConnect
   Sections: 1 Data | 2 Pure logic (calculators, advisor) | 3 Helpers | 4 UI | 5 Weather */

/* ---------- 1. DATA ---------- */
const crops = [
  { name: "Wheat", emoji: "🌾", season: "Rabi", soils: ["Loamy", "Clay", "Alluvial"], water: 2, type: "Cereal", ph: [6, 7.5], desc: "Major winter cereal; suitable conditions vary by variety and region." },
  { name: "Mustard", emoji: "🌼", season: "Rabi", soils: ["Loamy", "Sandy"], water: 1, type: "Oilseed", ph: [6, 8], desc: "Oilseed crop grown in cool weather with modest water needs." },
  { name: "Gram (Chickpea)", emoji: "🫘", season: "Rabi", soils: ["Loamy", "Clay", "Black"], water: 1, type: "Pulse", ph: [6, 8], desc: "Pulse crop suited to cool, relatively dry conditions." },
  { name: "Potato", emoji: "🥔", season: "Rabi", soils: ["Loamy", "Sandy", "Alluvial"], water: 2, type: "Vegetable", ph: [5, 6.5], desc: "Tuber crop that needs well-drained soil." },
  { name: "Rice", emoji: "🌾", season: "Kharif", soils: ["Clay", "Alluvial"], water: 3, type: "Cereal", ph: [5, 7], desc: "Needs dependable water and suitable temperature." },
  { name: "Maize", emoji: "🌽", season: "Kharif", soils: ["Loamy", "Alluvial"], water: 2, type: "Cereal", ph: [5.5, 7.5], desc: "Versatile cereal; avoid waterlogging." },
  { name: "Cotton", emoji: "☁️", season: "Kharif", soils: ["Black", "Loamy"], water: 2, type: "Fibre", ph: [6, 8], desc: "Warm-season fibre crop with a long growing period." },
  { name: "Soybean", emoji: "🫛", season: "Kharif", soils: ["Loamy", "Black"], water: 2, type: "Oilseed", ph: [6, 7], desc: "Oilseed and protein crop, sensitive to waterlogging." },
  { name: "Bajra", emoji: "🌾", season: "Kharif", soils: ["Sandy", "Loamy"], water: 1, type: "Cereal", ph: [6, 8], desc: "Pearl millet, relatively tolerant of dry conditions." },
  { name: "Moong", emoji: "🫘", season: "Zaid", soils: ["Loamy", "Sandy"], water: 1, type: "Pulse", ph: [6.2, 7.5], desc: "Short-duration pulse commonly grown in warmer months." },
  { name: "Watermelon", emoji: "🍉", season: "Zaid", soils: ["Sandy", "Loamy"], water: 2, type: "Fruit", ph: [6, 7], desc: "Warm-season fruit crop; good drainage matters." },
  { name: "Cucumber", emoji: "🥒", season: "Zaid", soils: ["Loamy", "Sandy"], water: 2, type: "Vegetable", ph: [6, 7.5], desc: "Warm-season vegetable with regular moisture needs." }
];

/* General guide for India; real timings vary by variety, region and weather. */
const CROP_INFO = {
  "Wheat": { sow: "Late Oct to Dec (best: November)", harvest: "March to April", days: "110 to 150 days", temp: "10 to 25 °C while growing; cool weather during grain fill", tips: ["Sow on time: late sowing exposes grain filling to heat.", "Irrigate at key stages: crown root, tillering, flowering and grain filling.", "Keep fields weed-free in the first 30 to 40 days."], issues: ["Rusts", "Aphids", "Weeds"] },
  "Mustard": { sow: "October to early November", harvest: "February to March", days: "110 to 140 days", temp: "10 to 25 °C", tips: ["Thin seedlings so plants have room.", "Avoid waterlogging; it needs only light irrigation.", "Harvest when most pods turn yellow-brown."], issues: ["Aphids", "White rust", "Alternaria blight"] },
  "Gram (Chickpea)": { sow: "October to November", harvest: "February to March", days: "100 to 130 days", temp: "15 to 25 °C", tips: ["Use treated seed and a well-prepared seedbed.", "Avoid too much irrigation; excess water causes lush growth and disease.", "Watch the crop closely at flowering and pod formation."], issues: ["Pod borer", "Wilt", "Frost at flowering"] },
  "Potato": { sow: "October to November (plains)", harvest: "January to March", days: "90 to 120 days", temp: "15 to 25 °C; tubers stop forming in high heat", tips: ["Plant healthy, certified seed tubers.", "Earth up (hill) the soil around plants to protect tubers.", "Keep soil evenly moist but well drained."], issues: ["Late blight", "Aphids", "Tuber rot in waterlogged soil"] },
  "Rice": { sow: "Nursery in May to June; transplant June to July", harvest: "October to November", days: "100 to 150 days (variety dependent)", temp: "20 to 35 °C", tips: ["Level the field so water spreads evenly.", "Keep the field moist, with standing water in early growth, as local advice suggests.", "Drain the field before harvest."], issues: ["Blast", "Stem borer", "Weeds"] },
  "Maize": { sow: "June to July (monsoon)", harvest: "September to October", days: "85 to 110 days", temp: "21 to 30 °C", tips: ["Make sure the field drains; maize hates waterlogging.", "Keep water available at tasselling and silking.", "Earth up plants to help support them."], issues: ["Fall armyworm", "Stem borer", "Waterlogging"] },
  "Cotton": { sow: "April to June", harvest: "October to January (several pickings)", days: "150 to 180 days", temp: "21 to 35 °C", tips: ["Choose varieties recommended for your area.", "Monitor regularly for pests; early action is easier.", "Pick bolls when fully open and dry."], issues: ["Bollworms", "Whitefly", "Sucking pests"] },
  "Soybean": { sow: "Mid June to July", harvest: "September to October", days: "90 to 110 days", temp: "20 to 30 °C", tips: ["Sow on well-drained land after the monsoon sets in.", "Use seed treatment and good quality seed.", "Avoid standing water in the field."], issues: ["Yellow mosaic virus", "Girdle beetle", "Waterlogging"] },
  "Bajra": { sow: "June to July", harvest: "September to October", days: "70 to 90 days", temp: "25 to 35 °C", tips: ["Suits dry, low-rainfall areas and light soils.", "Thin the crop to keep proper plant spacing.", "Use disease-resistant varieties where available."], issues: ["Downy mildew", "Ergot", "Birds at grain stage"] },
  "Moong": { sow: "March to April (summer)", harvest: "May to June", days: "60 to 70 days", temp: "25 to 35 °C", tips: ["A short-duration crop that fits between Rabi and Kharif.", "Give light irrigation at flowering and pod filling.", "Harvest when most pods turn dark."], issues: ["Yellow mosaic virus", "Whitefly", "Aphids"] },
  "Watermelon": { sow: "February to March", harvest: "May to June", days: "80 to 110 days", temp: "24 to 32 °C", tips: ["Plant in well-drained, sandy soil.", "Water regularly, and reduce water as fruits ripen.", "Place straw or mulch under fruits to keep them clean."], issues: ["Fruit fly", "Powdery mildew", "Wilt"] },
  "Cucumber": { sow: "February to March", harvest: "April to June (picking continues for weeks)", days: "50 to 70 days", temp: "20 to 30 °C", tips: ["Provide support (trellis) for cleaner, straighter fruit.", "Keep soil moisture steady; irregular watering makes fruit bitter.", "Pick fruits young and often to keep plants producing."], issues: ["Downy mildew", "Fruit fly", "Aphids"] }
};
const WATER_LABEL = { 1: "Low", 2: "Medium", 3: "High" };

/* Demo values only: NOT live mandi prices. */
const markets = [["Wheat", "Rabi", 2450], ["Rice", "Kharif", 2200], ["Mustard", "Rabi", 5650], ["Maize", "Kharif", 2100], ["Cotton", "Kharif", 6800], ["Gram", "Rabi", 5400], ["Potato", "Rabi", 1200], ["Soybean", "Kharif", 4600], ["Bajra", "Kharif", 2350], ["Moong", "Zaid", 7200], ["Watermelon", "Zaid", 1600], ["Cucumber", "Zaid", 1800]];

const guides = [
  { emoji: "💧", title: "Water management", desc: "Use water thoughtfully and avoid over-irrigation.", label: "Irrigation", bullets: ["Check soil moisture before watering.", "Choose schedules suited to the crop and soil.", "Avoid standing water where the crop is sensitive."] },
  { emoji: "🧪", title: "Soil health and testing", desc: "Know your soil before deciding on fertilizer.", label: "Soil", bullets: ["Use a soil test to learn pH and nutrient levels.", "Apply nutrients based on test recommendations.", "Maintain organic matter where practical."] },
  { emoji: "🐛", title: "Integrated pest management", desc: "Combine preventive methods to manage pests.", label: "Crop protection", bullets: ["Scout fields regularly.", "Identify the pest before treating.", "Use approved products as the label directs."] },
  { emoji: "🌱", title: "Seed and sowing basics", desc: "Good seed and timely sowing help crops establish.", label: "Sowing", bullets: ["Use suitable, quality seed.", "Follow locally recommended sowing windows.", "Keep spacing and depth right for the crop."] },
  { emoji: "♻️", title: "Residue and compost", desc: "Manage crop residue and organic material responsibly.", label: "Sustainability", bullets: ["Avoid burning crop residue.", "Compost suitable organic waste.", "Use residue practices that fit your farm."] },
  { emoji: "🌤️", title: "Weather-aware planning", desc: "Weather affects sowing, irrigation and harvest.", label: "Planning", bullets: ["Check the local forecast before field work.", "Protect seedlings in extreme conditions.", "Follow local advisories."] }
];

/* ---------- 2. PURE LOGIC ---------- */
const M2_PER = { acre: 4046.8564224, ha: 10000 };
const toM2 = (area, unit) => area * M2_PER[unit];

/** Fertilizer needed = (area x nutrient rate) / (nutrient % / 100). Rate is kg nutrient per selected area unit. */
function calcFertilizer({ area, unit, rate, pct }) {
  if (![area, rate, pct].every(Number.isFinite)) return { error: "Enter numbers in all fields." };
  if (area <= 0) return { error: "Farm area must be greater than 0." };
  if (rate <= 0) return { error: "Nutrient rate must be greater than 0." };
  if (pct <= 0 || pct > 100) return { error: "Nutrient percentage must be above 0 and at most 100." };
  const nutrientKg = area * rate;
  const fertilizerKg = nutrientKg / (pct / 100);
  return { nutrientKg, fertilizerKg, bags50: Math.ceil(fertilizerKg / 50), perUnitKg: fertilizerKg / area };
}

/** 1 mm of water over 1 m2 = 1 litre. Gross water = net / (efficiency / 100). */
function calcIrrigation({ area, unit, depth, eff }) {
  if (![area, depth, eff].every(Number.isFinite)) return { error: "Enter numbers in all fields." };
  if (area <= 0) return { error: "Farm area must be greater than 0." };
  if (depth <= 0) return { error: "Water depth must be greater than 0 mm." };
  if (eff <= 0 || eff > 100) return { error: "Efficiency must be above 0 and at most 100." };
  const areaM2 = toM2(area, unit);
  const netL = areaM2 * depth;
  const grossL = netL / (eff / 100);
  return { areaM2, netL, grossL, grossM3: grossL / 1000 };
}

/** Transparent scoring, max 10: soil 3, water 3 (2 if crop needs less), pH 2, crop type 2. Season and water limit are hard filters. */
function recommendCrops({ season, soil, water, ph, type }) {
  return crops.filter(c => c.season === season && c.water <= water).map(c => {
    let score = 0; const why = [`Grown in the ${season} season.`];
    if (c.soils.includes(soil)) { score += 3; why.push(`Suits ${soil.toLowerCase()} soil.`); }
    else why.push(`${soil} soil is not its usual choice (prefers ${c.soils.join(", ").toLowerCase()}).`);
    if (c.water === water) { score += 3; why.push(`Water need (${WATER_LABEL[c.water].toLowerCase()}) matches your supply.`); }
    else { score += 2; why.push(`Needs ${WATER_LABEL[c.water].toLowerCase()} water, which your supply covers.`); }
    if (ph >= c.ph[0] && ph <= c.ph[1]) { score += 2; why.push(`Soil pH ${ph} is inside its range (${c.ph[0]} to ${c.ph[1]}).`); }
    else why.push(`Soil pH ${ph} is outside its usual range (${c.ph[0]} to ${c.ph[1]}).`);
    if (type !== "any") { if (c.type === type) { score += 2; why.push(`Matches the ${type.toLowerCase()} type you asked for.`); } else why.push(`Is a ${c.type.toLowerCase()}, not a ${type.toLowerCase()}.`); }
    else score += 2;
    return { crop: c, score, why };
  }).filter(r => r.score >= 6).sort((a, b) => b.score - a.score || a.crop.name.localeCompare(b.crop.name));
}

const WMO = { 0: ["Clear sky", "☀️"], 1: ["Mainly clear", "🌤️"], 2: ["Partly cloudy", "⛅"], 3: ["Overcast", "☁️"], 45: ["Fog", "🌫️"], 48: ["Rime fog", "🌫️"], 51: ["Light drizzle", "🌦️"], 53: ["Drizzle", "🌦️"], 55: ["Heavy drizzle", "🌧️"], 56: ["Freezing drizzle", "🌧️"], 57: ["Freezing drizzle", "🌧️"], 61: ["Light rain", "🌦️"], 63: ["Rain", "🌧️"], 65: ["Heavy rain", "🌧️"], 66: ["Freezing rain", "🌧️"], 67: ["Freezing rain", "🌧️"], 71: ["Light snow", "🌨️"], 73: ["Snow", "🌨️"], 75: ["Heavy snow", "❄️"], 77: ["Snow grains", "❄️"], 80: ["Rain showers", "🌦️"], 81: ["Rain showers", "🌧️"], 82: ["Violent showers", "⛈️"], 85: ["Snow showers", "🌨️"], 86: ["Snow showers", "🌨️"], 95: ["Thunderstorm", "⛈️"], 96: ["Thunderstorm, hail", "⛈️"], 99: ["Thunderstorm, hail", "⛈️"] };
const wmo = code => WMO[code] || ["Unknown", "❔"];

/* ---------- 3. HELPERS ---------- */
const fmt = (n, d = 2) => n.toLocaleString("en-IN", { maximumFractionDigits: d });
const esc = s => String(s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
const $ = id => document.getElementById(id);
const num = id => { const v = $(id).value.trim(); return v === "" ? NaN : Number(v); };

/* ---------- 4. UI ---------- */
function initUI() {
  const VIEWS = { dashboard: "Overview", workspace: "My workspace", advisor: "Crop advisor", tools: "Farm tools", weather: "Weather", crops: "Crop library", markets: "Mandi prices", guides: "Farming guides", finance: "Farm finances", health: "Crop health centre", notifications: "Notifications", about: "Project creator" };

  function navTo(id, pushHash = true) {
    if (!VIEWS[id]) id = "dashboard";
    document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === id));
    document.querySelectorAll(".nav-item").forEach(n => { const on = n.dataset.view === id; n.classList.toggle("active", on); on ? n.setAttribute("aria-current", "page") : n.removeAttribute("aria-current"); });
    $("crumbName").textContent = VIEWS[id];
    closeMenu(); window.scrollTo(0, 0);
    if (pushHash && location.hash !== "#" + id) history.pushState({ view: id }, "", "#" + id);
    document.title = "AgriConnect" + (id === "dashboard" ? "" : " | " + VIEWS[id]);
  }
  const openMenu = () => { $("sidebar").classList.add("open"); $("scrim").classList.add("show"); $("menuBtn").setAttribute("aria-expanded", "true"); };
  function closeMenu() { $("sidebar").classList.remove("open"); $("scrim").classList.remove("show"); $("menuBtn").setAttribute("aria-expanded", "false"); }

  document.querySelectorAll(".nav-item").forEach(n => n.addEventListener("click", e => { e.preventDefault(); navTo(n.dataset.view); }));
  document.querySelectorAll(".crumb-link").forEach(a => a.addEventListener("click", e => { e.preventDefault(); navTo("workspace"); }));
  document.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => navTo(b.dataset.go)));
  $("menuBtn").addEventListener("click", () => $("sidebar").classList.contains("open") ? closeMenu() : openMenu());
  $("scrim").addEventListener("click", closeMenu);
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
  window.addEventListener("hashchange", () => navTo(location.hash.slice(1), false));
  window.addEventListener("popstate", () => navTo(location.hash.slice(1), false));
  $("today").textContent = new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(new Date());
  $("statCrops").textContent = crops.length + " crops";

  /* Crop library */
  function renderCrops() {
    const q = $("cropSearch").value.trim().toLowerCase(), s = $("seasonFilter").value;
    const list = crops.filter(c => (s === "all" || c.season === s) && [c.name, c.season, c.type, c.soils.join(" ")].join(" ").toLowerCase().includes(q));
    $("cropGrid").innerHTML = list.map(c => `<article class="crop-card" data-crop="${c.name}" tabindex="0" role="button" aria-label="View details for ${c.name}"><div class="crop-emoji">${c.emoji}</div><h3>${c.name}</h3><p><b>Season:</b> ${c.season}</p><p><b>Soil:</b> ${c.soils.join(", ")}</p><p><b>Water:</b> ${WATER_LABEL[c.water]}</p><p>${c.desc}</p><div class="tag-row"><span class="tag">${c.type}</span><span class="tag">${c.season}</span><span class="tag">${WATER_LABEL[c.water]} water</span></div><span class="feature-link card-link">View full details</span></article>`).join("") || '<div class="panel empty-state" style="grid-column:1/-1"><p>No crops match your search. Try a different word or season.</p></div>';
  }
  $("cropSearch").addEventListener("input", renderCrops); $("seasonFilter").addEventListener("change", renderCrops); renderCrops();

  /* Crop advisor */
  $("advisorForm").addEventListener("submit", e => {
    e.preventDefault();
    const input = { season: $("rSeason").value, soil: $("rSoil").value, water: Number($("rWater").value), ph: num("rPh"), type: $("rType").value };
    const out = $("recommendResults");
    out.className = "";
    if (!Number.isFinite(input.ph) || input.ph < 0 || input.ph > 14) { out.className = "empty-state"; out.innerHTML = "<p>Enter a valid soil pH between 0 and 14, preferably from a soil test.</p>"; return; }
    const res = recommendCrops(input);
    if (!res.length) { out.className = "empty-state"; out.innerHTML = "<p>No close matches for these conditions. Try a different crop type, or check whether more water is available.</p>"; return; }
    out.innerHTML = res.slice(0, 5).map(r => `<div class="result-card"><div class="result-top"><div class="emoji">${r.crop.emoji}</div><div><b>${r.crop.name}</b><div class="sub">${r.crop.type} · ${WATER_LABEL[r.crop.water]} water</div></div><span class="score ${r.score >= 8 ? "hi" : "mid"}">${r.score >= 8 ? "Higher rule score" : "Moderate rule score"} · ${r.score}/10</span></div><ul class="why">${r.why.map(w => `<li>${w}</li>`).join("")}</ul></div>`).join("") +
      '<p class="explain">Rule score (maximum 10): soil match 3, water match 3 (2 when the available supply exceeds the listed crop need), pH 2 and crop type 2. Season and water availability are filters. This is a simple comparison score, not a probability of yield or a guarantee of suitability.</p>';
  });

  /* Fertilizer calculator */
  $("fUnit").addEventListener("change", () => { $("fRateUnit").textContent = $("fUnit").value === "ha" ? "hectare" : "acre"; });
  $("fertForm").addEventListener("submit", e => {
    e.preventDefault();
    const unit = $("fUnit").value, name = unit === "ha" ? "hectare" : "acre", out = $("fertResult");
    const r = calcFertilizer({ area: num("fArea"), unit, rate: num("fRate"), pct: num("fPct") });
    if (r.error) { out.innerHTML = `<div class="error">${r.error}</div>`; return; }
    const a = num("fArea"), rate = num("fRate"), pct = num("fPct");
    out.innerHTML = `<div class="res-main"><div class="big">${fmt(r.fertilizerKg)} kg</div><small>of fertilizer required (about ${fmt(r.bags50, 0)} bags of 50 kg)</small></div>
      <div class="res-grid"><div><b>${fmt(r.nutrientKg)} kg</b><span>Nutrient needed</span></div><div><b>${fmt(r.perUnitKg)} kg</b><span>Fertilizer per ${name}</span></div></div>
      <div class="explain"><b>How it was calculated</b><br>Nutrient needed = area × rate = <code>${fmt(a)} × ${fmt(rate)} = ${fmt(r.nutrientKg)} kg</code><br>Fertilizer = nutrient ÷ (percentage ÷ 100) = <code>${fmt(r.nutrientKg)} ÷ ${fmt(pct / 100, 4)} = ${fmt(r.fertilizerKg)} kg</code></div>
      <div class="note">This is a mathematical estimate only. It does not determine the crop's nutrient requirement. The rate and fertilizer percentage must refer to the same nutrient; use a soil test and local agricultural guidance to choose the rate.</div>`;
  });

  /* Irrigation calculator */
  $("irrForm").addEventListener("submit", e => {
    e.preventDefault();
    const unit = $("iUnit").value, out = $("irrResult");
    const r = calcIrrigation({ area: num("iArea"), unit, depth: num("iDepth"), eff: num("iEff") });
    if (r.error) { out.innerHTML = `<div class="error">${r.error}</div>`; return; }
    const a = num("iArea"), d = num("iDepth"), eff = num("iEff");
    out.innerHTML = `<div class="res-main"><div class="big">${fmt(r.grossL, 0)} litres</div><small>${fmt(r.grossM3)} m³ of water to apply</small></div>
      <div class="res-grid"><div><b>${fmt(r.areaM2, 0)} m²</b><span>Area in square metres</span></div><div><b>${fmt(r.netL, 0)} L</b><span>Net water volume for this irrigation event</span></div></div>
      <div class="explain"><b>How it was calculated</b><br>Area = ${fmt(a)} ${unit === "ha" ? "ha" : "acre"} × ${fmt(M2_PER[unit], 2)} = <code>${fmt(r.areaM2, 0)} m²</code><br>Net water = area × depth (1 mm over 1 m² = 1 L) = <code>${fmt(r.areaM2, 0)} × ${fmt(d)} = ${fmt(r.netL, 0)} L</code><br>Gross water = net ÷ efficiency = <code>${fmt(r.netL, 0)} ÷ ${fmt(eff / 100, 2)} = ${fmt(r.grossL, 0)} L = ${fmt(r.grossM3)} m³</code></div>
      <div class="note">The result is the gross water volume to apply for this irrigation event, based on the entered net depth and efficiency. Actual irrigation need depends on crop stage, soil moisture, rainfall and local conditions.</div>`;
  });

  /* Mandi prices (demo) */
  function renderMarkets() {
    const q = $("marketSearch").value.trim().toLowerCase(), sort = $("marketSort").value;
    const rows = markets.filter(m => m[0].toLowerCase().includes(q) || m[1].toLowerCase().includes(q));
    rows.sort((a, b) => sort === "high" ? b[2] - a[2] : sort === "low" ? a[2] - b[2] : a[0].localeCompare(b[0]));
    $("marketBody").innerHTML = rows.map(m => `<tr><td><b>${m[0]}</b></td><td>${m[1]}</td><td class="price">₹${m[2].toLocaleString("en-IN")}</td><td>per quintal (demo)</td></tr>`).join("") || '<tr><td colspan="4" class="empty-state">No commodity found.</td></tr>';
  }
  $("marketSearch").addEventListener("input", renderMarkets); $("marketSort").addEventListener("change", renderMarkets); renderMarkets();

  /* Guides */
  $("guideGrid").innerHTML = guides.map(g => `<article class="guide-card"><div class="guide-emoji">${g.emoji}</div><h3>${g.title}</h3><p>${g.desc}</p><div class="guide-label">${g.label}</div><ul>${g.bullets.map(b => `<li>${b}</li>`).join("")}</ul></article>`).join("");

  /* Workspace (profile, crop plan, tasks) saved in localStorage */
  const WS_KEY = "agriconnect.workspace.v1";
  let ws = { profile: {}, plans: [], tasks: [] };
  try { const d = JSON.parse(localStorage.getItem(WS_KEY)); if (d) ws = { profile: d.profile || {}, plans: Array.isArray(d.plans) ? d.plans : [], tasks: Array.isArray(d.tasks) ? d.tasks : [] }; } catch (e) { /* storage unavailable or corrupt: start empty */ }
  function wsSave() { try { localStorage.setItem(WS_KEY, JSON.stringify(ws)); return true; } catch (e) { return false; } }
  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const fmtDate = iso => iso ? new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso + "T00:00:00")) : "";
  const todayISO = () => new Date().toLocaleDateString("en-CA");
  const STATUSES = ["Planned", "Sown", "Growing", "Harvested"];
  $("planCrop").innerHTML = crops.map(c => `<option>${c.name}</option>`).join("");

  function renderWorkspace() {
    const pr = ws.profile;
    const who = pr.owner || pr.farm || "", initial = who ? Array.from(who)[0].toUpperCase() : "N";
    $("avatarBtn").textContent = initial; $("pmAvatar").textContent = initial;
    $("pmName").textContent = pr.owner || "Farmer";
    $("pmSub").textContent = pr.farm ? pr.farm + (pr.loc ? " · " + pr.loc : "") : "No farm profile yet";
    $("wsFarm").textContent = pr.farm || "Not set";
    $("wsFarmSub").textContent = pr.farm ? [pr.loc, pr.area ? fmt(pr.area) + " " + (pr.unit === "ha" ? "ha" : "acre") : ""].filter(Boolean).join(" · ") || "Profile saved" : "Add your farm profile";
    $("wsCrops").textContent = ws.plans.filter(p => p.status !== "Harvested").length;
    $("wsTasks").textContent = ws.tasks.filter(t => !t.done).length;
    $("planList").innerHTML = ws.plans.map(p => `<li class="ws-item"><div><b>${esc(p.crop)}</b><span class="sub">${p.date ? "Sowing: " + fmtDate(p.date) : "No sowing date"}</span></div><select data-plan-status="${p.id}" aria-label="Status of ${esc(p.crop)}">${STATUSES.map(st => `<option${st === p.status ? " selected" : ""}>${st}</option>`).join("")}</select><button class="icon-btn" data-plan-del="${p.id}" aria-label="Remove ${esc(p.crop)}">✕</button></li>`).join("");
    const t0 = todayISO();
    $("taskList").innerHTML = ws.tasks.map(t => `<li class="ws-item${t.done ? " done" : ""}${!t.done && t.due && t.due < t0 ? " overdue" : ""}"><label class="chk"><input type="checkbox" data-task="${t.id}"${t.done ? " checked" : ""}><span>${esc(t.text)}${t.due ? `<small class="sub">${!t.done && t.due < t0 ? "Overdue · " : "Due "}${fmtDate(t.due)}</small>` : ""}</span></label><button class="icon-btn" data-task-del="${t.id}" aria-label="Delete task">✕</button></li>`).join("");
  }
  function fillProfile() { const p = ws.profile; $("pFarm").value = p.farm || ""; $("pOwner").value = p.owner || ""; $("pLoc").value = p.loc || ""; $("pArea").value = p.area || ""; $("pUnit").value = p.unit || "acre"; $("pSoil").value = p.soil || ""; }
  const profileMsg = (html) => { $("profileMsg").innerHTML = html; };

  $("profileForm").addEventListener("submit", e => {
    e.preventDefault();
    const farm = $("pFarm").value.trim(), area = $("pArea").value.trim() === "" ? 0 : num("pArea");
    if (!farm) { profileMsg('<div class="error">Enter a farm name.</div>'); return; }
    if (!Number.isFinite(area) || (area !== 0 && area <= 0)) { profileMsg('<div class="error">If you enter a farm area, it must be greater than 0.</div>'); return; }
    ws.profile = { farm, owner: $("pOwner").value.trim(), loc: $("pLoc").value.trim(), area, unit: $("pUnit").value, soil: $("pSoil").value };
    profileMsg(wsSave() ? '<div class="ok">Profile saved.</div>' : '<div class="error">Could not save in this browser (storage is blocked). Your changes will last until you close the page.</div>');
    renderWorkspace();
  });
  $("pUse").addEventListener("click", () => {
    const area = num("pArea");
    if (!Number.isFinite(area) || area <= 0) { profileMsg('<div class="error">Enter your farm area above first.</div>'); return; }
    const unit = $("pUnit").value;
    ["fUnit", "iUnit"].forEach(id => { $(id).value = unit; });
    $("fUnit").dispatchEvent(new Event("change"));
    $("fArea").value = area; $("iArea").value = area;
    navTo("tools");
  });
  $("planForm").addEventListener("submit", e => {
    e.preventDefault();
    ws.plans.push({ id: newId(), crop: $("planCrop").value, date: $("planDate").value, status: $("planStatus").value });
    wsSave(); $("planDate").value = ""; renderWorkspace();
  });
  $("planList").addEventListener("change", e => { const id = e.target.dataset.planStatus, p = ws.plans.find(x => x.id === id); if (p) { p.status = e.target.value; wsSave(); renderWorkspace(); } });
  $("planList").addEventListener("click", e => { const b = e.target.closest("[data-plan-del]"); if (b) { ws.plans = ws.plans.filter(x => x.id !== b.dataset.planDel); wsSave(); renderWorkspace(); } });
  $("taskForm").addEventListener("submit", e => {
    e.preventDefault();
    const text = $("taskText").value.trim();
    if (!text) { $("taskText").focus(); return; }
    ws.tasks.push({ id: newId(), text, due: $("taskDue").value, done: false });
    wsSave(); $("taskText").value = ""; $("taskDue").value = ""; renderWorkspace();
  });
  $("taskList").addEventListener("change", e => { const t = ws.tasks.find(x => x.id === e.target.dataset.task); if (t) { t.done = e.target.checked; wsSave(); renderWorkspace(); } });
  $("taskList").addEventListener("click", e => { const b = e.target.closest("[data-task-del]"); if (b) { ws.tasks = ws.tasks.filter(x => x.id !== b.dataset.taskDel); wsSave(); renderWorkspace(); } });
  $("wsClear").addEventListener("click", () => {
    if (!confirm("Delete your saved farm profile, crop plan and tasks from this browser?")) return;
    ws = { profile: {}, plans: [], tasks: [] };
    try { localStorage.removeItem(WS_KEY); } catch (e) { /* ignore */ }
    fillProfile(); profileMsg(""); renderWorkspace();
  });
  /* Crop detail popup */
  let lastCard = null;
  function openCrop(name) {
    const c = crops.find(x => x.name === name); if (!c) return;
    const i = CROP_INFO[c.name], m = markets.find(x => c.name.startsWith(x[0]));
    const fact = (k, v) => `<div><span>${k}</span><b>${v}</b></div>`;
    $("cmBody").innerHTML = `<div class="cm-head"><div class="cm-emoji">${c.emoji}</div><div><h2 id="cmTitle">${c.name}</h2><div class="tag-row"><span class="tag">${c.type}</span><span class="tag">${c.season} season</span><span class="tag">${WATER_LABEL[c.water]} water</span></div></div></div>
      <p class="cm-desc">${c.desc}</p>
      <div class="cm-facts">${fact("Sowing time", i.sow)}${fact("Harvest time", i.harvest)}${fact("Crop duration", i.days)}${fact("Temperature", i.temp)}${fact("Suitable soils", c.soils.join(", "))}${fact("Soil pH range", c.ph[0] + " to " + c.ph[1])}${fact("Water need", WATER_LABEL[c.water])}${m ? fact("Sample price (demo)", "₹" + m[2].toLocaleString("en-IN") + " per quintal") : ""}</div>
      <h4>Growing tips</h4><ul class="cm-list">${i.tips.map(t => `<li>${t}</li>`).join("")}</ul>
      <h4>Common problems to watch for</h4><div class="tag-row">${i.issues.map(t => `<span class="tag warn">${t}</span>`).join("")}</div>
      <div class="cm-actions"><button class="btn" type="button" id="cmPlan">Add to my crop plan</button><button class="btn light" type="button" id="cmAdvisor">Check in crop advisor</button></div>
      <div id="cmMsg" aria-live="polite"></div>
      <p class="disclaimer">General guide for India. Timings and needs vary by variety, region and weather, so follow local agriculture advice. Prices are demo values, not live rates.</p>`;
    $("cmPlan").addEventListener("click", () => { ws.plans.push({ id: newId(), crop: c.name, date: "", status: "Planned" }); wsSave(); renderWorkspace(); $("cmMsg").innerHTML = '<div class="ok">Added to your crop plan in My workspace.</div>'; });
    $("cmAdvisor").addEventListener("click", () => { closeCrop(); $("rSeason").value = c.season; navTo("advisor"); });
    $("cropModal").hidden = false; document.body.style.overflow = "hidden"; $("cmClose").focus();
  }
  function closeCrop() { $("cropModal").hidden = true; document.body.style.overflow = ""; if (lastCard) lastCard.focus(); }
  $("cropGrid").addEventListener("click", e => { const card = e.target.closest("[data-crop]"); if (card) { lastCard = card; openCrop(card.dataset.crop); } });
  $("cropGrid").addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-crop]")) { e.preventDefault(); lastCard = e.target; openCrop(e.target.dataset.crop); } });
  $("cmClose").addEventListener("click", closeCrop);
  $("cropModal").addEventListener("click", e => { if (e.target === $("cropModal")) closeCrop(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("cropModal").hidden) closeCrop(); });

  /* Profile menu (top-right avatar) */
  function closeProfile() { $("profileMenu").hidden = true; $("avatarBtn").setAttribute("aria-expanded", "false"); }
  $("avatarBtn").addEventListener("click", e => { e.stopPropagation(); const open = $("profileMenu").hidden; $("profileMenu").hidden = !open; $("avatarBtn").setAttribute("aria-expanded", String(open)); });
  document.addEventListener("click", e => { if (!e.target.closest(".profile-wrap")) closeProfile(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeProfile(); });
  $("pmEdit").addEventListener("click", () => { closeProfile(); navTo("workspace"); $("pFarm").focus(); });
  $("pmWork").addEventListener("click", () => { closeProfile(); navTo("workspace"); });
  $("pmTools").addEventListener("click", () => { closeProfile(); navTo("tools"); });
  /* AgriConnect: local finance tracker */
  const FIN_KEY = "agriconnect.finance.v1";
  let finance = [];
  try { const saved = JSON.parse(localStorage.getItem(FIN_KEY)); if (Array.isArray(saved)) finance = saved; } catch (e) { finance = []; }
  const money = n => "₹" + Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });
  function saveFinance() { try { localStorage.setItem(FIN_KEY, JSON.stringify(finance)); return true; } catch (e) { return false; } }
  function renderFinance() {
    const income = finance.filter(x => x.type === "income").reduce((a, x) => a + x.amount, 0);
    const expenses = finance.filter(x => x.type === "expense").reduce((a, x) => a + x.amount, 0);
    $("finIncome").textContent = money(income); $("finExpenses").textContent = money(expenses); $("finBalance").textContent = money(income - expenses);
    $("financeRows").innerHTML = finance.slice().sort((a,b) => b.date.localeCompare(a.date)).map(x => `<tr><td><b>${esc(x.description)}</b><small class="table-sub">${esc(x.category)}</small></td><td>${esc(x.date)}</td><td><span class="type-pill ${x.type}">${x.type === "income" ? "Income" : "Expense"}</span></td><td class="price">${money(x.amount)}</td><td><button class="icon-btn" data-fin-del="${x.id}" aria-label="Delete transaction">✕</button></td></tr>`).join("") || '<tr><td colspan="5" class="empty-state">No transactions yet. Add your first entry.</td></tr>';
  }
  const expenseCategories = ["Seeds", "Fertilizers", "Labour", "Irrigation", "Equipment", "Transport", "Other"];
  const incomeCategories = ["Crop sales", "Other"];
  function updateFinanceCategories() {
    const type = $("finType").value, select = $("finCategory"), previous = select.value;
    const options = type === "income" ? incomeCategories : expenseCategories;
    select.innerHTML = options.map(x => `<option>${x}</option>`).join("");
    if (options.includes(previous)) select.value = previous;
  }
  $("finType").addEventListener("change", updateFinanceCategories);
  updateFinanceCategories();
  $("finDate").value = new Date().toLocaleDateString("en-CA");
  $("financeForm").addEventListener("submit", e => {
    e.preventDefault();
    const amount = Number($("finAmount").value), description = $("finDescription").value.trim();
    if (!description || !Number.isFinite(amount) || amount <= 0) { $("financeMsg").textContent = "Enter a description and an amount greater than 0."; return; }
    const entry = { id: newId(), type: $("finType").value, description, amount, date: $("finDate").value || todayISO(), category: $("finCategory").value };
    finance.push(entry);
    if (!saveFinance()) { finance.pop(); $("financeMsg").textContent = "Could not save: browser storage may be blocked or full. Your entry was not added."; return; }
    $("financeMsg").textContent = "Transaction saved in this browser.";
    e.target.reset(); updateFinanceCategories(); $("finDate").value = todayISO(); renderFinance();
  });
  $("financeRows").addEventListener("click", e => {
    const b = e.target.closest("[data-fin-del]"); if (!b) return;
    const previous = finance; finance = finance.filter(x => x.id !== b.dataset.finDel);
    if (!saveFinance()) { finance = previous; $("financeMsg").textContent = "Could not save this change. The transaction was kept."; }
    else $("financeMsg").textContent = "Transaction deleted.";
    renderFinance();
  });
  const csvSafe = value => { const raw = String(value ?? ""); const safe = /^[\s]*[=+@-]/.test(raw) ? "'" + raw : raw; return '"' + safe.replace(/"/g, '""') + '"'; };
  $("finExport").addEventListener("click", () => {
    const rows = [["Type","Description","Category","Date","Amount"], ...finance.map(x => [x.type,x.description,x.category,x.date,x.amount])];
    const csv = rows.map(r => r.map(csvSafe).join(",")).join("\r\n");
    const a = document.createElement("a"), url = URL.createObjectURL(new Blob([csv], {type:"text/csv;charset=utf-8;"}));
    a.href = url; a.download = "agriconnect-farm-transactions.csv"; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  renderFinance();

  /* Crop health education catalogue; intentionally not an image classifier. */
  const healthItems = [
    {crop:"Wheat",problem:"Rust diseases",symptoms:"Orange, yellow or dark powdery pustules on leaves or stems.",care:"Use locally recommended resistant varieties and seek a local plant-health diagnosis before treatment."},
    {crop:"Rice",problem:"Blast",symptoms:"Spindle-shaped lesions may appear on leaves; neck infection can affect grain filling.",care:"Use locally recommended varieties and balanced crop nutrition; consult an agriculture extension officer."},
    {crop:"Maize",problem:"Fall armyworm",symptoms:"Leaf windowing and ragged feeding damage may be visible on young plants.",care:"Scout fields regularly and use integrated pest-management advice from local agricultural services."},
    {crop:"Potato",problem:"Late blight",symptoms:"Water-soaked-looking leaf patches can enlarge quickly in cool, humid conditions.",care:"Use healthy seed tubers, monitor local advisories and obtain expert confirmation before treatment."},
    {crop:"Mustard",problem:"Alternaria blight",symptoms:"Dark circular spots may develop on leaves, stems and pods.",care:"Use clean seed and suitable spacing; ask a local expert to confirm the cause."},
    {crop:"Cotton",problem:"Whitefly",symptoms:"Small white insects may be seen on leaf undersides, sometimes with sticky honeydew.",care:"Monitor regularly and follow integrated pest-management recommendations for your region."}
  ];
  function renderHealth() { const q = $("healthSearch").value.trim().toLowerCase(), crop = $("healthCrop").value; const rows = healthItems.filter(x => (crop === "all" || x.crop === crop) && [x.crop,x.problem,x.symptoms].join(" ").toLowerCase().includes(q)); $("healthResults").innerHTML = rows.map(x => `<article class="health-item"><div class="health-item-top"><span class="tag">${x.crop}</span><b>${x.problem}</b></div><p><strong>What to look for:</strong> ${x.symptoms}</p><p><strong>General next step:</strong> ${x.care}</p></article>`).join("") || '<p class="empty-state">No matching entries. Try another search.</p>'; }
  $("healthSearch").addEventListener("input", renderHealth); $("healthCrop").addEventListener("change", renderHealth); renderHealth();
  $("healthImage").addEventListener("change", e => { const file = e.target.files && e.target.files[0]; if (!file) return; if (!file.type.startsWith("image/")) { alert("Please choose an image file."); return; } const reader = new FileReader(); reader.onload = () => { $("healthPreview").src = reader.result; $("healthPreview").hidden = false; }; reader.readAsDataURL(file); });

  /* Task-based reminders */
  function renderNotifications() { const today = todayISO(); const items = ws.tasks.filter(t => !t.done && t.due).sort((a,b) => a.due.localeCompare(b.due)); $("notificationList").innerHTML = items.map(t => `<div class="notification-item"><span class="notification-symbol">${t.due < today ? "!" : "◷"}</span><div><b>${esc(t.text)}</b><p>${t.due < today ? "Overdue task" : "Upcoming task"} · ${fmtDate(t.due)}</p></div></div>`).join("") || '<div class="empty-state"><p>No pending dated tasks. Add a task in My workspace to see reminders here.</p></div>'; $("notificationDot").hidden = items.length === 0; }
  $("refreshNotifications").addEventListener("click", renderNotifications); $("notificationJump").addEventListener("click", () => navTo("notifications"));
  const oldRenderWorkspace = renderWorkspace;
  /* Keep the original workspace renderer and refresh reminder count after workspace updates. */
  const workspaceObserver = new MutationObserver(() => renderNotifications()); workspaceObserver.observe($("taskList"), { childList: true, subtree: true });
  renderNotifications();

  /* Theme preference */
  const THEME_KEY = "agriconnect.theme.v1";
  function applyTheme(theme) { document.documentElement.dataset.theme = theme; $("themeToggle").textContent = theme === "dark" ? "☼" : "◐"; $("themeToggle").setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme"); }
  let currentTheme = "dark"; try { currentTheme = localStorage.getItem(THEME_KEY) || "dark"; } catch (e) {}
  applyTheme(currentTheme);
  $("themeToggle").addEventListener("click", () => { currentTheme = currentTheme === "dark" ? "light" : "dark"; applyTheme(currentTheme); try { localStorage.setItem(THEME_KEY, currentTheme); } catch (e) {} });

  fillProfile(); renderWorkspace();

  /* Weather */
  $("weatherForm").addEventListener("submit", async e => { e.preventDefault(); await loadWeather($("cityInput").value.trim()); });

  navTo(location.hash.slice(1) || "dashboard", false);
}

/* ---------- 5. WEATHER (Open-Meteo, no API key) ---------- */
async function getJSON(url) {
  const ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), 10000);
  try { const r = await fetch(url, { signal: ctrl.signal }); if (!r.ok) throw new Error("HTTP " + r.status); return await r.json(); }
  finally { clearTimeout(t); }
}
async function loadWeather(city) {
  const out = $("weatherOut");
  out.className = "panel";
  if (!city) { out.innerHTML = '<div class="error">Enter a city name to search.</div>'; return; }
  out.innerHTML = '<div class="loading">Fetching weather…</div>';
  try {
    const geo = await getJSON(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
    if (!geo.results || !geo.results.length) { out.innerHTML = `<div class="error">No city found for "${esc(city)}". Check the spelling or try a nearby larger city.</div>`; return; }
    const p = geo.results[0];
    const w = await getJSON(`https://api.open-meteo.com/v1/forecast?latitude=${p.latitude}&longitude=${p.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto&forecast_days=4`);
    const c = w.current, d = w.daily, [desc, icon] = wmo(c.weather_code);
    const place = [p.name, p.admin1, p.country].filter(Boolean).map(esc).join(", ");
    const days = [1, 2, 3].map(i => { const [dd, di] = wmo(d.weather_code[i]); const label = new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short" }).format(new Date(d.time[i] + "T00:00:00"));
      return `<div class="w-day"><b>${label}</b><div class="ic">${di}</div><span>${dd}</span><b>${Math.round(d.temperature_2m_max[i])}° / ${Math.round(d.temperature_2m_min[i])}°C</b><span>Rain: ${fmt(d.precipitation_sum[i], 1)} mm</span></div>`; }).join("");
    out.innerHTML = `<div class="w-now"><div class="w-icon">${icon}</div><div><div class="w-place">${place}</div><div class="w-temp">${Math.round(c.temperature_2m)}°C</div><div class="muted">${desc} · feels like ${Math.round(c.apparent_temperature)}°C</div></div></div>
      <div class="res-grid" style="grid-template-columns:repeat(3,1fr)"><div><b>${c.relative_humidity_2m}%</b><span>Humidity</span></div><div><b>${fmt(c.wind_speed_10m, 1)} km/h</b><span>Wind</span></div><div><b>${fmt(c.precipitation, 1)} mm</b><span>Rain now</span></div></div>
      <h3 style="margin-top:20px">Next 3 days</h3><div class="w-days">${days}</div>
      <p class="disclaimer">Data from Open-Meteo, fetched just now for this search. Forecasts can change; check official local advisories before field work.</p>`;
  } catch (err) {
    out.innerHTML = `<div class="error">${err.name === "AbortError" ? "The weather service took too long to respond." : "Could not load weather. Check your internet connection and try again."}</div>`;
  }
}

/* ---------- START ---------- */
if (typeof document !== "undefined") document.addEventListener("DOMContentLoaded", initUI);
if (typeof module !== "undefined") module.exports = { calcFertilizer, calcIrrigation, recommendCrops, crops, wmo, CROP_INFO };
