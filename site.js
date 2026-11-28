/* =========================================================
   PRACTICE SETTINGS — edit these and every page updates.
   ========================================================= */
const SITE = {
  name: "Timlin Lupus and Lupus Nephritis",
  doctor: "Homa Timlin, MD, MSc, MRCP, CCST",
  tagline: "Homa Timlin, MD, MSc, MRCP, CCST · Rheumatology",
  phone: "(410) 555-0123",                  // TODO: real office phone
  fax: "(410) 555-0124",                    // TODO: real fax
  email: "office@timlinlupus.com",          // TODO: real email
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

const LOGO = `<svg viewBox="0 0 48 56" aria-hidden="true">
  <path d="M30 4C16 2 4 14 6 30c2 15 14 24 26 22 9-2 12-10 7-16-4-5-10-4-11-9-1-6 9-8 9-15 0-4-3-7-7-8z" fill="#a3283a"/>
</svg>`;

const phoneLink = (cls = "") =>
  `<a class="${cls}" href="tel:${SITE.phone.replace(/\D/g, "")}">${SITE.phone}</a>`;

function renderChrome() {
  const here = location.pathname.split("/").pop() || "index.html";

  const top = document.createElement("div");
  top.className = "topstrip";
  top.innerHTML = `
    <span>Board-certified rheumatology · Lupus and lupus nephritis</span>
    <span class="actions">
      <a class="pill" href="research.html#mri"><span class="dot"></span>Recruiting for MRI study soon</a>
      <a class="pill donate" href="research.html#donate">Donate</a>
    </span>`;

  const header = document.createElement("header");
  header.className = "site";
  header.innerHTML = `
    <div class="head">
      <div class="head-contact">
        <div class="pf">P: ${phoneLink()}<br>F: ${SITE.fax}</div>
        <div>Timlin Lupus, Rosedale:<br><a href="${SITE.mapUrl}" target="_blank" rel="noopener">${SITE.street}, ${SITE.city}</a></div>
      </div>
      <a class="wordmark" href="index.html" aria-label="${SITE.name}, home">
        ${LOGO}
        <span><b>TIMLIN</b><small>LUPUS &amp; LUPUS NEPHRITIS</small></span>
      </a>
      <div class="head-btns">
        <a class="sq wine" href="contact.html">Schedule an appointment</a>
        <a class="sq ink" href="contact.html">Contact us</a>
      </div>
    </div>
    <nav class="tabs" aria-label="Main">
      <ul class="menu" id="menu">
        ${PAGES.map(([href, label]) =>
          `<li><a href="${href}" ${href === here ? 'aria-current="page"' : ""}>${label}</a></li>`).join("")}
        ${SITE.mychartUrl ? `<li><a href="${SITE.mychartUrl}" target="_blank" rel="noopener">MyChart Login</a></li>` : ""}
      </ul>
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
        <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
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

  document.body.prepend(header);
  document.body.prepend(top);
  document.body.append(footer);

  // Keep the current tab in view on narrow screens
  const current = header.querySelector('[aria-current="page"]');
  if (current) current.scrollIntoView({ block: "nearest", inline: "center" });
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

renderChrome();
fillSettings();
