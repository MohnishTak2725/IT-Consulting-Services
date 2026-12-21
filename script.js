// Engagement Model Tab Switcher Data
const TAB_DATA = {
  "staff-aug": {
    tag: "MOST POPULAR",
    title: "On-Demand Salesforce Staff Augmentation",
    desc: "Scale your project capacity instantly without full-time payroll commitments. Receive 2–3 pre-screened, Trailhead-verified profiles within 24 hours of sharing your JD.",
    list: [
      "Onboard vetted consultants in 48–72 hours",
      "Simple monthly invoicing with zero HR overhead",
      "15-day free replacement guarantee for complete peace of mind"
    ],
    kpi1: "24 Hrs",
    kpi1Label: "First Profile Turnaround",
    kpi2: "48–72 Hrs",
    kpi2Label: "Project Onboarding",
    kpi3: "15 Days",
    kpi3Label: "Free Replacement Window"
  },
  "c2h": {
    tag: "FLEXIBLE HIRING",
    title: "Contract-to-Hire (C2H) Salesforce Talent",
    desc: "Evaluate a Salesforce developer or admin on your live project for 3–6 months before converting them into a full-time team member with transparent conversion terms.",
    list: [
      "Test real-world delivery & team fit before permanent hiring",
      "Zero upfront recruitment fee during the contract period",
      "Clear, pre-agreed conversion fee structure in MSA"
    ],
    kpi1: "3–6 Mos",
    kpi1Label: "Evaluation Window",
    kpi2: "0 Upfront",
    kpi2Label: "Placement Risk",
    kpi3: "100%",
    kpi3Label: "Credential Verified"
  },
  "dedicated-pod": {
    tag: "TEAM EXTENSION",
    title: "Dedicated Salesforce Delivery Pods",
    desc: "Deploy a ready-made pod (Admin + Apex/LWC Developer + QA) aligned to your sprint cadence and timezone overlap for faster multi-cloud rollouts.",
    list: [
      "Pre-aligned team with complementary cloud skillsets",
      "IST, US (EST/PST), UK (GMT), and EU timezone overlap",
      "Single consolidated monthly invoice"
    ],
    kpi1: "2–5 Devs",
    kpi1Label: "Pod Size Options",
    kpi2: "4+ Hrs",
    kpi2Label: "Daily US/UK Overlap",
    kpi3: "1 Invoice",
    kpi3Label: "Consolidated Billing"
  },
  "vendor-partner": {
    tag: "FOR CONSULTING FIRMS",
    title: "Sub-Vendor & Bench Partnering",
    desc: "Partner with Avikz Technologies as an empanelled boutique Salesforce vendor to fulfill overflow client requirements without carrying idle bench cost.",
    list: [
      "White-label friendly profiles formatted for your end-client",
      "Strict NDA & 12-month Non-Solicitation protection",
      "GST (India) & 0% Export LUT invoicing ready"
    ],
    kpi1: "12 Mos",
    kpi1Label: "Non-Solicitation Lock",
    kpi2: "0% GST",
    kpi2Label: "Export LUT Billing",
    kpi3: "48 Hrs",
    kpi3Label: "Rapid Empanelment"
  }
};

// Tab Switching
const tabButtons = document.querySelectorAll(".tab-btn");
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    const data = TAB_DATA[btn.dataset.tab];
    if (!data) return;

    document.getElementById("tabTag").textContent = data.tag;
    document.getElementById("tabTitle").textContent = data.title;
    document.getElementById("tabDesc").textContent = data.desc;
    document.getElementById("tabKpi1").textContent = data.kpi1;
    document.getElementById("tabKpi1Label").textContent = data.kpi1Label;
    document.getElementById("tabKpi2").textContent = data.kpi2;
    document.getElementById("tabKpi2Label").textContent = data.kpi2Label;
    document.getElementById("tabKpi3").textContent = data.kpi3;
    document.getElementById("tabKpi3Label").textContent = data.kpi3Label;

    const listEl = document.getElementById("tabList");
    listEl.innerHTML = data.list.map((item) => `<li>${item}</li>`).join("");
  });
});

// Mobile Menu Toggle
const mobileToggle = document.getElementById("mobileToggle");
const navLinks = document.getElementById("navLinks");
if (mobileToggle && navLinks) {
  mobileToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    mobileToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      mobileToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Contact Form Demo Handler
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");
if (contactForm && formFeedback) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("fullName").value.trim();
    const role = document.getElementById("roleType").value;
    formFeedback.textContent = `Thank you, ${name}! Your request for "${role}" has been recorded. Our team will reach out within 4 business hours.`;
    contactForm.reset();
  });
}
