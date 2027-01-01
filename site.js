/* =========================================================
   PRACTICE SETTINGS — edit these and every page updates.
   ========================================================= */
const SITE = {
  name: "Timlin Lupus and Lupus Nephritis",
  doctor: "Homa Timlin, MD, MSc, MRCP, CCST",
  tagline: "Homa Timlin, MD, MSc, MRCP, CCST · Rheumatology",
  phone: "Coming soon",                    // replace with the real number, e.g. "(410) 555-0123"
  fax: "Coming soon",
  email: "Coming soon",
  street: "6830 Hospital Drive, Unit 104",
  city: "Rosedale, MD 21237",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=6830+Hospital+Drive+Unit+104+Rosedale+MD+21237",
  hours: [
    ["Mon – Thu", "9:00 am – 5:00 pm"],     // TODO: confirm hours
    ["Friday", "By appointment"],
    ["Sat – Sun", "Closed"],
  ],
  // Link to the donation page (e.g. a research fund or Lupus Foundation chapter page).
  donateUrl: "",
  // Insurance plans accepted (shown on Care & Services and Contact Us)
  insurance: [
    "Aetna", "CareFirst", "Cigna", "First Health", "Geisinger Health Plan", "HealthSmart/Accel",
    "Johns Hopkins Health Plans", "MultiPlan", "Pennsylvania's Preferred Health Networks (PPHN)",
    "Point Comfort Underwriters", "Private Healthcare Systems (PHCS)",
    "Veterans Affairs Community Care Network (Optum-VACCN)",
  ],
  // Epic MyChart login link for the practice. When filled in, a "MyChart Login" tab appears.
  mychartUrl: "",
  // HIPAA-compliant form service URL (e.g. Jotform HIPAA, Formstack). Empty = forms show print/fax option.
  formEndpoint: "",
};

/* ---------- Shared pieces ---------- */
const PAGES = [
  ["index.html", "Home"],
  ["lupus.html", "What is Lupus?"],
  ["care.html", "Care & Services"],
  ["about.html", "About Us"],
  ["research.html", "Research"],
  ["contact.html", "Contact Us"],
];

const LOGO = `<svg viewBox="0 0 64 56" aria-hidden="true">
  <defs>
    <linearGradient id="bf-up" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9b6fd0"/><stop offset="1" stop-color="#4a2a82"/></linearGradient>
  </defs>
  <g id="bf-wing">
    <path d="M31 25C26 12 15 4 8 7 2 10 4 22 13 26c6 3 13 2 18-1z" fill="url(#bf-up)"/>
    <path d="M31 27c-5 1-14 5-17 12-2 6 3 10 9 7 5-3 7-11 8-19z" fill="#b99ae0"/>
  </g>
  <use href="#bf-wing" transform="matrix(-1 0 0 1 64 0)"/>
  <rect x="30.6" y="17" width="2.8" height="28" rx="1.4" fill="#2f1b57"/>
  <path d="M32 18c-1-5-4-9-7-11M32 18c1-5 4-9 7-11" stroke="#2f1b57" stroke-width="1.4" fill="none" stroke-linecap="round"/>
</svg>`;

// Show the phone as a tap-to-call link once it's a real number; otherwise plain text
const phoneLink = (cls = "") =>
  /\d/.test(SITE.phone)
    ? `<a class="${cls}" href="tel:${SITE.phone.replace(/\D/g, "")}">${SITE.phone}</a>`
    : `<span class="${cls}">${SITE.phone}</span>`;

// Same idea for email
const emailLink = () =>
  SITE.email.includes("@") ? `<a href="mailto:${SITE.email}">${SITE.email}</a>` : SITE.email;

function renderChrome() {
  const here = location.pathname.split("/").pop() || "index.html";

  const top = document.createElement("div");
  top.className = "topstrip";
  top.innerHTML = `
    <span class="contact-line">
      Phone: ${phoneLink()} <span class="sep">·</span> Fax: ${SITE.fax} <span class="sep">·</span>
      <a href="${SITE.mapUrl}" target="_blank" rel="noopener">${SITE.street}, ${SITE.city}</a>
    </span>
    <span class="actions">
      <a class="pill" href="research.html#mri"><span class="dot"></span>Recruiting for MRI study soon</a>
      <a class="pill donate" href="research.html#donate">Donate</a>
    </span>`;

  const header = document.createElement("header");
  header.className = "site";
  header.innerHTML = `
    <nav class="bar" aria-label="Main">
      <a class="wordmark" href="index.html" aria-label="${SITE.name}, home">
        ${LOGO}
        <span><b>Timlin</b><small>Lupus &amp; Lupus Nephritis</small></span>
      </a>
      <ul class="menu" id="menu">
        ${PAGES.map(([href, label]) =>
          `<li><a href="${href}" ${href === here ? 'aria-current="page"' : ""}>${label}</a></li>`).join("")}
        ${SITE.mychartUrl ? `<li><a href="${SITE.mychartUrl}" target="_blank" rel="noopener">MyChart Login</a></li>` : ""}
      </ul>
      <a class="btn cta" href="contact.html">Request an appointment</a>
    </nav>`;

  const footer = document.createElement("footer");
  footer.className = "site";
  footer.innerHTML = `
    <div class="cols">
      <div>
        <a class="brand" href="index.html" style="color:#fff"><span><b>${SITE.name}</b><small style="color:#cfc8e6">${SITE.doctor}</small></span></a>
        <p style="margin-top:14px">Specialist care for lupus and lupus nephritis.</p>
      </div>
      <div><h4>Contact</h4><ul>
        <li>Phone: ${phoneLink()}</li>
        <li>Fax: ${SITE.fax}</li>
        <li>Email: ${emailLink()}</li>
      </ul></div>
      <div><h4>Location</h4><ul>
        <li>${SITE.street}</li><li>${SITE.city}</li>
        <li><a href="${SITE.mapUrl}" target="_blank" rel="noopener">Get directions →</a></li>
      </ul></div>
      <div><h4>Hours</h4><div class="hours">
        ${SITE.hours.map(([d, h]) => `<span>${d}</span><span>${h}</span>`).join("")}
      </div></div>
    </div>
    <div class="fine">
      <span>If you are having a medical emergency, call 911 or go to the nearest emergency room.</span>
      <span>© ${new Date().getFullYear()} ${SITE.name}</span>
    </div>`;

  // site.js loads at the very top of <body>, so the header is in place
  // before the page draws (no jump). The footer waits for the rest of the page.
  const here_ = document.currentScript;
  if (here_) here_.before(top, header);
  else { document.body.prepend(header); document.body.prepend(top); }
  whenReady(() => document.body.append(footer));

}

/* Fill any element marked data-site="phone" etc. with the setting */
function fillSettings() {
  document.querySelectorAll("[data-site]").forEach(el => {
    const key = el.dataset.site;
    if (key === "phone") el.outerHTML = phoneLink(el.className);
    else if (key === "address") el.textContent = `${SITE.street}, ${SITE.city}`;
    else if (SITE[key]) el.textContent = SITE[key];
  });
  document.querySelectorAll("[data-map]").forEach(a => (a.href = SITE.mapUrl));
  document.querySelectorAll("[data-insurance]").forEach(ul =>
    (ul.innerHTML = SITE.insurance.map(name => `<li>${name}</li>`).join("")));
}

function whenReady(fn) {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
  else fn();
}

renderChrome();
whenReady(fillSettings);
