/* =====================================================================
   The Workout Station (Sewri, Mumbai) — Interactive Logic (Vanilla JS)
   UPI ID below is marked as placeholder until owner confirms exact handle.
   ===================================================================== */

const SITE_CONFIG = {
  brandName: "The Workout Station",
  brandTagline: "FITNESS CENTER · SEWRI",
  cityShort: "Sewri, Mumbai",
  address: "The Workout Station Gym, Ground Floor, West, Near Celestia Spaces, Below Abuzz Hostel, Jamnadas Prabhudas Chawl, Abhyudaya Nagar, Sewri, Mumbai, Maharashtra 400015",
  addressShort: "Near Celestia Spaces, Below Abuzz Hostel, Sewri, Mumbai 400015",
  phone: "09004013123 (+91 9004013123)",
  phoneDial: "+919004013123",
  whatsappNumber: "919004013123",
  instagram: "@tws_theworkoutstation",
  instagramUrl: "https://www.instagram.com/tws_theworkoutstation/",
  hoursFull: "Mon – Sat: 6:00 AM – 10:30 PM | Sun: 7:00 AM – 2:00 PM",
  hoursShort: "Mon–Sat: 6:00 AM – 10:30 PM",
  rating: "4.4",
  reviewCount: "84",
  upiId: "theworkoutstation@upi", // Placeholder until owner confirms exact UPI ID
  bankAccountName: "The Workout Station",
  bankAccountNo: "Confirm on 09004013123",
  bankIfsc: "Confirm at desk",
  bankBranch: "Sewri, Mumbai Branch",
};

const PLANS = {
  starter: {
    name: "Starter",
    prices: { monthly: 1499, quarterly: 3999, annual: 11999 },
    savings: {
      monthly: "Billed monthly · Cancel anytime",
      quarterly: "₹1,333/mo equiv. · Save ₹498",
      annual: "₹1,000/mo equiv. · Save ₹5,989",
    },
  },
  pro: {
    name: "Pro Performance",
    prices: { monthly: 2499, quarterly: 6499, annual: 18999 },
    savings: {
      monthly: "Billed monthly · Save up to ₹10,989/yr",
      quarterly: "₹2,166/mo equiv. · Save ₹998",
      annual: "₹1,583/mo equiv. · Save ₹10,989",
    },
  },
  elite: {
    name: "Elite Coaching",
    prices: { monthly: 4499, quarterly: 11999, annual: 36999 },
    savings: {
      monthly: "Billed monthly · Dedicated PT included",
      quarterly: "₹4,000/mo equiv. · Save ₹1,498",
      annual: "₹3,083/mo equiv. · Save ₹16,989",
    },
  },
};

const CYCLE_META = {
  monthly: { label: "Monthly", period: "/ month", short: "/mo", index: 0 },
  quarterly: { label: "Quarterly", period: "/ 3 months", short: "/qtr", index: 1 },
  annual: { label: "Annual", period: "/ year", short: "/yr", index: 2 },
};

/* ---------- Animated SVG Exercise Library (10 distinct movements) ---------- */
function getExerciseSVG(animKey) {
  const svgs = {
    pushup: `
      <svg viewBox="0 0 100 84" class="anim-pushup" aria-hidden="true">
        <line x1="8" y1="68" x2="92" y2="68" class="ex-floor" />
        <g class="mover">
          <circle cx="24" cy="40" r="6" class="ex-head" />
          <line x1="28" y1="45" x2="82" y2="64" class="ex-body" />
          <line x1="32" y1="47" x2="29" y2="66" class="ex-accent" />
        </g>
        <circle cx="82" cy="64" r="3" fill="#facc15" />
      </svg>`,
    squat: `
      <svg viewBox="0 0 100 84" class="anim-squat" aria-hidden="true">
        <line x1="12" y1="74" x2="88" y2="74" class="ex-floor" />
        <line x1="38" y1="72" x2="42" y2="54" class="ex-body" />
        <line x1="62" y1="72" x2="58" y2="54" class="ex-body" />
        <g class="bar">
          <line x1="20" y1="26" x2="80" y2="26" class="ex-accent" />
          <rect x="17" y="19" width="5" height="14" rx="1.5" class="ex-weight" />
          <rect x="78" y="19" width="5" height="14" rx="1.5" class="ex-weight" />
        </g>
        <g class="mover">
          <circle cx="50" cy="14" r="6" class="ex-head" />
          <line x1="50" y1="21" x2="50" y2="54" class="ex-body" />
          <line x1="42" y1="54" x2="58" y2="54" class="ex-body" />
        </g>
      </svg>`,
    lunge: `
      <svg viewBox="0 0 100 84" class="anim-lunge" aria-hidden="true">
        <line x1="10" y1="74" x2="90" y2="74" class="ex-floor" />
        <line x1="34" y1="72" x2="44" y2="52" class="ex-body" />
        <line x1="70" y1="72" x2="56" y2="54" class="ex-accent" />
        <g class="mover">
          <circle cx="50" cy="18" r="6" class="ex-head" />
          <line x1="50" y1="25" x2="50" y2="50" class="ex-body" />
          <line x1="50" y1="30" x2="39" y2="44" class="ex-body" />
          <line x1="50" y1="30" x2="61" y2="44" class="ex-body" />
          <rect x="35" y="43" width="6" height="8" rx="1.5" class="ex-weight" />
          <rect x="59" y="43" width="6" height="8" rx="1.5" class="ex-weight" />
        </g>
      </svg>`,
    curl: `
      <svg viewBox="0 0 100 84" class="anim-curl" aria-hidden="true">
        <line x1="18" y1="76" x2="82" y2="76" class="ex-floor" />
        <circle cx="46" cy="14" r="6" class="ex-head" />
        <line x1="46" y1="21" x2="46" y2="54" class="ex-body" />
        <line x1="46" y1="54" x2="39" y2="74" class="ex-body" />
        <line x1="46" y1="54" x2="53" y2="74" class="ex-body" />
        <line x1="46" y1="26" x2="46" y2="42" class="ex-body" />
        <g class="forearm">
          <line x1="46" y1="40" x2="64" y2="40" class="ex-accent" />
          <rect x="61" y="34" width="7" height="12" rx="2" class="ex-weight" />
        </g>
      </svg>`,
    crunch: `
      <svg viewBox="0 0 100 84" class="anim-crunch" aria-hidden="true">
        <line x1="10" y1="68" x2="90" y2="68" class="ex-floor" />
        <line x1="44" y1="64" x2="64" y2="46" class="ex-body" />
        <line x1="64" y1="46" x2="80" y2="66" class="ex-body" />
        <g class="torso">
          <line x1="42" y1="64" x2="18" y2="56" class="ex-accent" />
          <circle cx="15" cy="51" r="6" class="ex-head" />
          <line x1="25" y1="56" x2="18" y2="44" class="ex-body" />
        </g>
      </svg>`,
    press: `
      <svg viewBox="0 0 100 84" class="anim-press" aria-hidden="true">
        <line x1="18" y1="76" x2="82" y2="76" class="ex-floor" />
        <circle cx="50" cy="24" r="6" class="ex-head" />
        <line x1="50" y1="31" x2="50" y2="58" class="ex-body" />
        <line x1="50" y1="58" x2="41" y2="75" class="ex-body" />
        <line x1="50" y1="58" x2="59" y2="75" class="ex-body" />
        <g class="arms">
          <line x1="34" y1="38" x2="34" y2="28" class="ex-accent" />
          <line x1="66" y1="38" x2="66" y2="28" class="ex-accent" />
          <line x1="20" y1="28" x2="80" y2="28" class="ex-accent" />
          <rect x="16" y="21" width="6" height="14" rx="1.5" class="ex-weight" />
          <rect x="78" y="21" width="6" height="14" rx="1.5" class="ex-weight" />
        </g>
      </svg>`,
    pulldown: `
      <svg viewBox="0 0 100 84" class="anim-pulldown" aria-hidden="true">
        <line x1="22" y1="8" x2="78" y2="8" class="ex-floor" />
        <circle cx="50" cy="34" r="6" class="ex-head" />
        <line x1="50" y1="41" x2="50" y2="66" class="ex-body" />
        <line x1="40" y1="66" x2="60" y2="66" class="ex-body" />
        <line x1="32" y1="74" x2="68" y2="74" class="ex-floor" />
        <g class="bar">
          <line x1="50" y1="8" x2="50" y2="24" stroke="rgba(255,255,255,0.45)" stroke-width="1.5" stroke-dasharray="3 2" />
          <line x1="22" y1="24" x2="78" y2="24" class="ex-accent" />
          <line x1="32" y1="24" x2="40" y2="42" class="ex-body" />
          <line x1="68" y1="24" x2="60" y2="42" class="ex-body" />
        </g>
      </svg>`,
    tricep: `
      <svg viewBox="0 0 100 84" class="anim-tricep" aria-hidden="true">
        <line x1="18" y1="76" x2="82" y2="76" class="ex-floor" />
        <circle cx="48" cy="14" r="6" class="ex-head" />
        <line x1="48" y1="21" x2="48" y2="54" class="ex-body" />
        <line x1="48" y1="54" x2="41" y2="75" class="ex-body" />
        <line x1="48" y1="54" x2="55" y2="75" class="ex-body" />
        <line x1="48" y1="25" x2="48" y2="35" class="ex-body" />
        <g class="forearm">
          <line x1="48" y1="34" x2="66" y2="34" class="ex-accent" />
          <rect x="64" y="29" width="7" height="10" rx="2" class="ex-weight" />
        </g>
      </svg>`,
    deadlift: `
      <svg viewBox="0 0 100 84" class="anim-deadlift" aria-hidden="true">
        <line x1="12" y1="74" x2="88" y2="74" class="ex-floor" />
        <line x1="44" y1="73" x2="44" y2="52" class="ex-body" />
        <g class="hinge">
          <line x1="44" y1="52" x2="44" y2="26" class="ex-body" />
          <circle cx="44" cy="18" r="6" class="ex-head" />
          <line x1="44" y1="32" x2="54" y2="52" class="ex-accent" />
        </g>
        <g class="bar">
          <line x1="32" y1="52" x2="72" y2="52" class="ex-accent" />
          <circle cx="52" cy="52" r="8" fill="none" stroke="#facc15" stroke-width="3" />
        </g>
      </svg>`,
    calf: `
      <svg viewBox="0 0 100 84" class="anim-calf" aria-hidden="true">
        <rect x="28" y="68" width="44" height="7" rx="2" fill="rgba(255,255,255,0.16)" />
        <g class="mover">
          <circle cx="50" cy="15" r="6" class="ex-head" />
          <line x1="50" y1="22" x2="50" y2="48" class="ex-body" />
          <line x1="50" y1="48" x2="44" y2="66" class="ex-accent" />
          <line x1="50" y1="48" x2="56" y2="66" class="ex-accent" />
          <line x1="42" y1="31" x2="58" y2="31" class="ex-body" />
          <rect x="34" y="34" width="6" height="10" rx="1.5" class="ex-weight" />
          <rect x="60" y="34" width="6" height="10" rx="1.5" class="ex-weight" />
        </g>
      </svg>`,
  };
  return svgs[animKey] || svgs.squat;
}

/* ---------- 11 Muscle Groups Database ---------- */
const MUSCLE_WORKOUTS = {
  chest: {
    name: "Chest",
    side: "Anterior · Front",
    subtitle: "Build upper-body pressing power and balanced pectoral shape.",
    exercises: [
      { title: "Push-Ups", sets: "3 × 15–20", rest: 45, anim: "pushup", cue: "Brace your core, tuck elbows at ~45°, and drive the floor away smoothly." },
      { title: "Incline Dumbbell Press", sets: "4 × 8–10", rest: 75, anim: "press", cue: "Lower dumbbells with a 2-second tempo for full upper-chest stretch." },
      { title: "Plate-Loaded Chest Press", sets: "3 × 10–12", rest: 60, anim: "press", cue: "Pin shoulder blades back into the pad and exhale through lockout." },
    ],
  },
  shoulders: {
    name: "Shoulders",
    side: "Anterior · Front",
    subtitle: "Develop 3D deltoid caps and strong overhead stability.",
    exercises: [
      { title: "Overhead Barbell Press", sets: "4 × 6–8", rest: 90, anim: "press", cue: "Squeeze glutes, keep ribs down, and press vertically over mid-foot." },
      { title: "Arnold / Seated DB Press", sets: "3 × 10–12", rest: 60, anim: "press", cue: "Rotate palms cleanly without arching the lower back." },
      { title: "Incline Push-Up Hold", sets: "3 × 12–15", rest: 45, anim: "pushup", cue: "Control the scapulae on descent to fire front delts safely." },
    ],
  },
  biceps: {
    name: "Biceps",
    side: "Anterior · Front",
    subtitle: "Isolate elbow flexion for peak contraction and arm thickness.",
    exercises: [
      { title: "Standing Dumbbell Curl", sets: "3 × 10–12", rest: 60, anim: "curl", cue: "Keep elbows pinned to your ribs and avoid swinging hips." },
      { title: "Hammer Curl", sets: "3 × 12", rest: 45, anim: "curl", cue: "Neutral grip builds brachialis width and forearm grip." },
      { title: "Supinated Pulldown Hold", sets: "3 × 10", rest: 60, anim: "pulldown", cue: "Underhand grip heavily recruits the biceps alongside the lats." },
    ],
  },
  abs: {
    name: "Abs & Core",
    side: "Anterior · Front",
    subtitle: "Strengthen trunk stability for heavier lifts and posture.",
    exercises: [
      { title: "Controlled Crunches", sets: "3 × 15–20", rest: 45, anim: "crunch", cue: "Curl ribcage toward pelvis slowly; avoid pulling the neck." },
      { title: "Dead-Bug / Reverse Crunch", sets: "3 × 12–15", rest: 45, anim: "crunch", cue: "Press lower back flat into the mat on every single rep." },
      { title: "Weighted Standing Calf Brace", sets: "3 × 30s hold", rest: 45, anim: "calf", cue: "Hold dumbbells tall and brace your midline against swaying." },
    ],
  },
  quads: {
    name: "Quadriceps",
    side: "Anterior · Front",
    subtitle: "Forge strong knee extensors and lower-body work capacity.",
    exercises: [
      { title: "Barbell / Smith Squat", sets: "4 × 8–10", rest: 90, anim: "squat", cue: "Keep full foot planted, drive knees out, and hit parallel depth." },
      { title: "Walking / Reverse Lunges", sets: "3 × 10 / leg", rest: 60, anim: "lunge", cue: "Lower the back knee gently while keeping torso tall." },
      { title: "Tempo Goblet Squat", sets: "3 × 12", rest: 60, anim: "squat", cue: "Use a 3-second lowering phase and pause cleanly at the bottom." },
    ],
  },
  calves: {
    name: "Calves",
    side: "Anterior · Front",
    subtitle: "Build ankle resilience, sprint bounce, and lower-leg symmetry.",
    exercises: [
      { title: "Standing Calf Raises", sets: "4 × 15–20", rest: 45, anim: "calf", cue: "Pause 1 second in the deep stretch and 1 second at full peak." },
      { title: "Single-Leg Step Calf Raise", sets: "3 × 12 / leg", rest: 45, anim: "calf", cue: "Balance lightly on a rack and drive straight through the big toe." },
      { title: "Jump-Prep Pogo Lunges", sets: "3 × 10 / leg", rest: 60, anim: "lunge", cue: "Focus on crisp ankle stiffness and soft, controlled landings." },
    ],
  },
  traps: {
    name: "Upper Back & Traps",
    side: "Posterior · Back",
    subtitle: "Anchor your shoulder blades and improve upright posture.",
    exercises: [
      { title: "Wide-Grip Lat Pulldown", sets: "4 × 10–12", rest: 60, anim: "pulldown", cue: "Initiate every rep by pulling shoulders down away from your ears." },
      { title: "Romanian Deadlift Shrug", sets: "3 × 10", rest: 75, anim: "deadlift", cue: "Hinge back, stand tall, and finish with a controlled trap pause." },
      { title: "High Cable Pull", sets: "3 × 15", rest: 45, anim: "pulldown", cue: "Lead with elbows to activate upper traps and rear delts." },
    ],
  },
  lats: {
    name: "Lats",
    side: "Posterior · Back",
    subtitle: "Add V-taper width and strong vertical pulling capacity.",
    exercises: [
      { title: "Lat Pulldown (Full Stretch)", sets: "4 × 8–12", rest: 75, anim: "pulldown", cue: "Pull bar smoothly to upper chest, driving elbows toward hips." },
      { title: "Close-Grip Cable Pulldown", sets: "3 × 12", rest: 60, anim: "pulldown", cue: "Lean slightly back and squeeze lower lats for 1 second." },
      { title: "RDL Lat-Engagement Hinge", sets: "3 × 10", rest: 75, anim: "deadlift", cue: "Keep bar dragged close to thighs using tight lat tension." },
    ],
  },
  triceps: {
    name: "Triceps",
    side: "Posterior · Back",
    subtitle: "Lock out heavy presses and fill out the back of your arms.",
    exercises: [
      { title: "Cable Tricep Extension", sets: "3 × 12–15", rest: 45, anim: "tricep", cue: "Pin elbows still and snap forearms down to full extension." },
      { title: "Diamond / Narrow Push-Ups", sets: "3 × 12–15", rest: 60, anim: "pushup", cue: "Keep hands narrow under sternum to overload triceps cleanly." },
      { title: "Overhead Press Lockout", sets: "3 × 10", rest: 60, anim: "press", cue: "Stop short of hyperextension and emphasise controlled lowering." },
    ],
  },
  lowerback: {
    name: "Lower Back",
    side: "Posterior · Back",
    subtitle: "Reinforce spinal erectors for durable everyday lifting.",
    exercises: [
      { title: "Barbell / DB Deadlift", sets: "4 × 6", rest: 90, anim: "deadlift", cue: "Set a neutral spine, brace 360°, and push the floor away." },
      { title: "Romanian Deadlift (RDL)", sets: "3 × 10", rest: 75, anim: "deadlift", cue: "Push hips straight back while keeping ribs locked over pelvis." },
      { title: "Controlled Floor Crunch", sets: "3 × 15", rest: 45, anim: "crunch", cue: "Pairs anterior core work to protect lumbar spine under load." },
    ],
  },
  hamstrings: {
    name: "Glutes & Hamstrings",
    side: "Posterior · Back",
    subtitle: "Develop posterior-chain power, speed, and hip hinge mechanics.",
    exercises: [
      { title: "Romanian Deadlift (RDL)", sets: "4 × 8–10", rest: 90, anim: "deadlift", cue: "Stop when hips stop traveling back; squeeze glutes to stand." },
      { title: "Deep Split-Squat Lunge", sets: "3 × 10 / leg", rest: 60, anim: "lunge", cue: "Slightly longer stride shifts emphasis cleanly into glutes." },
      { title: "Glute-Drive Squat", sets: "3 × 12", rest: 75, anim: "squat", cue: "Drive through heels and mid-foot on the way back up." },
    ],
  },
};

/* ---------- State ---------- */
let currentCycle = "monthly";
let selectedBuyPlan = "pro";
let selectedPayMode = "upi";
let uploadedScreenshot = null; // { dataUrl, name, sizeLabel }
let currentRotationY = 0;
let activeSide = "front";
let timerDuration = 60;
let timerRemaining = 60;
let timerInterval = null;
let lastTrialContext = "General Free Trial";
let toastTimer = null;
let galleryIndex = 0;
let visibleGalleryItems = [];

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function formatINR(num) {
  return "₹" + Number(num).toLocaleString("en-IN");
}

function showToast(msg) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-show"), 2600);
}

function buildWhatsAppUrl(message) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function lockScroll(lock) {
  document.body.classList.toggle("no-scroll", lock);
}

/* ---------- 1. Hydrate SITE_CONFIG Placeholders ---------- */
function hydrateConfig() {
  $$("[data-config]").forEach((el) => {
    const key = el.dataset.config;
    if (SITE_CONFIG[key] !== undefined) el.textContent = SITE_CONFIG[key];
  });
  $$("[data-config-href='tel']").forEach((el) => {
    el.href = `tel:${SITE_CONFIG.phoneDial}`;
  });
  $$(".js-wa-link").forEach((el) => {
    el.href = buildWhatsAppUrl(`Hi ${SITE_CONFIG.brandName}, I'd like to know more about memberships and a free trial.`);
  });
  const yearEl = $("#currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Default start date input to today
  const startDate = $("#buyStartDate");
  if (startDate && !startDate.value) {
    startDate.value = new Date().toISOString().split("T")[0];
  }
}

/* ---------- 2. Scroll Progress, Header Blur & Hero Parallax ---------- */
function initScrollChoreography() {
  const progressBar = $("#scrollProgressBar");
  const header = $("#siteHeader");
  const heroBg = $("#heroBgImg");
  let ticking = false;

  const updateOnScroll = () => {
    const scrollTop = window.scrollY || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

    if (progressBar) progressBar.style.transform = `scaleX(${ratio})`;
    if (header) header.classList.toggle("is-scrolled", scrollTop > 28);
    if (heroBg && scrollTop < window.innerHeight * 1.2) {
      heroBg.style.translate = `0px ${scrollTop * 0.14}px`;
    }
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateOnScroll();

  // IntersectionObserver for fade + slide-up reveals
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  $$(".reveal").forEach((el) => revealObserver.observe(el));

  // Animated Number Count-Up
  const counters = $$(".counter");
  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.target || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const duration = 1250;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      // Ease-out expo curve
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const val = target * eased;
      el.textContent = val.toFixed(decimals);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(decimals);
    };
    requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  counters.forEach((c) => counterObserver.observe(c));
}

/* ---------- 3. Magnetic Primary CTA ---------- */
function initMagneticButtons() {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  $$(".js-magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
      btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}

/* ---------- 4. Mobile Navigation Drawer ---------- */
function initMobileNav() {
  const toggle = $("#navToggle");
  const closeBtn = $("#navClose");
  const drawer = $("#mobileDrawer");
  const backdrop = $("#mobileNavBackdrop");

  const open = () => {
    backdrop.hidden = false;
    drawer.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    requestAnimationFrame(() => {
      backdrop.classList.add("is-open");
      drawer.classList.add("is-open");
    });
    lockScroll(true);
  };
  const close = () => {
    backdrop.classList.remove("is-open");
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
    setTimeout(() => (backdrop.hidden = true), 340);
    lockScroll(false);
  };

  toggle?.addEventListener("click", open);
  closeBtn?.addEventListener("click", close);
  backdrop?.addEventListener("click", close);
  $$(".mobile-link").forEach((link) => link.addEventListener("click", close));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) close();
  });
}

/* ---------- 5. Interactive 360° Muscle Map ---------- */
function initMuscleMap() {
  const flipper = $("#muscleFlipper");
  const stage = $("#muscleStage");
  const btnFront = $("#btnFrontView");
  const btnBack = $("#btnBackView");
  const btnSpin = $("#btnSpin360");

  const applyRotation = () => {
    flipper.style.transform = `rotateY(${currentRotationY}deg)`;
    const normalized = ((currentRotationY % 360) + 360) % 360;
    const isBack = normalized >= 90 && normalized < 270;
    activeSide = isBack ? "back" : "front";
    btnFront.classList.toggle("is-active", !isBack);
    btnBack.classList.toggle("is-active", isBack);
    btnFront.setAttribute("aria-selected", String(!isBack));
    btnBack.setAttribute("aria-selected", String(isBack));
  };

  const setSide = (side) => {
    const baseFullTurns = Math.round(currentRotationY / 360) * 360;
    currentRotationY = side === "back" ? baseFullTurns + 180 : baseFullTurns;
    applyRotation();
  };

  btnFront?.addEventListener("click", () => setSide("front"));
  btnBack?.addEventListener("click", () => setSide("back"));
  btnSpin?.addEventListener("click", () => {
    btnSpin.classList.remove("is-spinning");
    void btnSpin.offsetWidth; // Reflow to retrigger icon spin
    btnSpin.classList.add("is-spinning");
    currentRotationY += 360;
    applyRotation();
  });

  // Gentle horizontal drag-to-flip gesture
  let dragStartX = null;
  stage?.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".hotspot") || e.target.closest(".svg-muscle")) return;
    dragStartX = e.clientX;
  });
  stage?.addEventListener("pointerup", (e) => {
    if (dragStartX === null) return;
    const delta = e.clientX - dragStartX;
    dragStartX = null;
    if (Math.abs(delta) > 48) {
      currentRotationY += delta > 0 ? 180 : -180;
      applyRotation();
    }
  });

  // Open drawer from hotspots, SVG zones, or quick chips
  const handleSelectMuscle = (muscleKey, preferredSide) => {
    if (preferredSide && preferredSide !== activeSide) {
      setSide(preferredSide);
    }
    $$(".muscle-chip").forEach((ch) => ch.classList.toggle("is-active", ch.dataset.muscle === muscleKey));
    $$(".svg-muscle").forEach((g) => g.classList.toggle("is-highlighted", g.dataset.muscle === muscleKey));
    openWorkoutDrawer(muscleKey);
  };

  $$(".hotspot, .svg-muscle").forEach((el) => {
    el.addEventListener("click", () => handleSelectMuscle(el.dataset.muscle));
  });
  $$(".muscle-chip").forEach((chip) => {
    chip.addEventListener("click", () => handleSelectMuscle(chip.dataset.muscle, chip.dataset.side));
  });
}

/* ---------- 6. Slide-In Workout Drawer & Rest Timer ---------- */
const CIRCUMFERENCE = 2 * Math.PI * 37; // r=37

function updateTimerUI() {
  const display = $("#timerDisplay");
  const progress = $("#timerProgress");
  if (!display || !progress) return;
  const mins = String(Math.floor(timerRemaining / 60)).padStart(2, "0");
  const secs = String(timerRemaining % 60).padStart(2, "0");
  display.textContent = `${mins}:${secs}`;
  const fraction = timerDuration > 0 ? (timerDuration - timerRemaining) / timerDuration : 0;
  progress.style.strokeDashoffset = String(CIRCUMFERENCE * fraction);
}

function playSoftBeep() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.46);
  } catch {
    /* Silent fallback if autoplay blocked */
  }
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  const btn = $("#timerToggleBtn");
  if (btn) btn.textContent = "Start";
}

function setTimerPreset(seconds) {
  stopTimer();
  timerDuration = seconds;
  timerRemaining = seconds;
  $("#restTimer")?.classList.remove("is-complete");
  $("#timerStatus").textContent = "Ready";
  $$(".timer-chip").forEach((c) => c.classList.toggle("is-active", Number(c.dataset.seconds) === seconds));
  updateTimerUI();
}

function initRestTimer() {
  const timerBox = $("#restTimer");
  const toggleBtn = $("#timerToggleBtn");
  const resetBtn = $("#timerResetBtn");
  const statusEl = $("#timerStatus");

  $$(".timer-chip").forEach((chip) => {
    chip.addEventListener("click", () => setTimerPreset(Number(chip.dataset.seconds)));
  });

  toggleBtn?.addEventListener("click", () => {
    if (timerInterval) {
      stopTimer();
      statusEl.textContent = "Paused";
      return;
    }
    if (timerRemaining <= 0) timerRemaining = timerDuration;
    timerBox.classList.remove("is-complete");
    statusEl.textContent = "Resting...";
    toggleBtn.textContent = "Pause";

    timerInterval = setInterval(() => {
      timerRemaining -= 1;
      if (timerRemaining <= 0) {
        timerRemaining = 0;
        updateTimerUI();
        stopTimer();
        statusEl.textContent = "Done! Next set";
        timerBox.classList.add("is-complete");
        playSoftBeep();
        return;
      }
      updateTimerUI();
    }, 1000);
  });

  resetBtn?.addEventListener("click", () => setTimerPreset(timerDuration));
  updateTimerUI();
}

function openWorkoutDrawer(muscleKey) {
  const data = MUSCLE_WORKOUTS[muscleKey];
  if (!data) return;

  $("#drawerSideBadge").textContent = data.side;
  $("#drawerTitle").textContent = `${data.name} Workout`;
  $("#drawerSubtitle").textContent = data.subtitle;
  $("#drawerTrialBtn").dataset.context = `${data.name} Workout Trial`;

  const container = $("#workoutExercises");
  container.innerHTML = data.exercises
    .map(
      (ex, idx) => `
      <article class="exercise-card" style="--idx: ${idx};">
        <div class="exercise-anim">${getExerciseSVG(ex.anim)}</div>
        <div class="exercise-info">
          <h4>${ex.title}</h4>
          <div class="exercise-meta">
            <span>${ex.sets}</span>
            <span>·</span>
            <span>Rest ${ex.rest}s</span>
          </div>
          <p>${ex.cue}</p>
        </div>
      </article>`
    )
    .join("");

  // Sync rest timer to the first exercise's suggested rest
  setTimerPreset(data.exercises[0]?.rest || 60);

  const backdrop = $("#workoutBackdrop");
  const drawer = $("#workoutDrawer");
  backdrop.hidden = false;
  drawer.setAttribute("aria-hidden", "false");
  requestAnimationFrame(() => {
    backdrop.classList.add("is-open");
    drawer.classList.add("is-open");
  });
  lockScroll(true);
}

function closeWorkoutDrawer() {
  const backdrop = $("#workoutBackdrop");
  const drawer = $("#workoutDrawer");
  backdrop.classList.remove("is-open");
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  stopTimer();
  setTimeout(() => (backdrop.hidden = true), 420);
  lockScroll(false);
}

function initWorkoutDrawer() {
  $("#drawerClose")?.addEventListener("click", closeWorkoutDrawer);
  $("#workoutBackdrop")?.addEventListener("click", closeWorkoutDrawer);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && $("#workoutDrawer").classList.contains("is-open")) {
      closeWorkoutDrawer();
    }
  });
}

/* ---------- 7. Billing Toggle & Pricing Sync ---------- */
function renderPricing(cycle) {
  currentCycle = cycle;
  const meta = CYCLE_META[cycle];
  const thumb = $("#billingThumb");
  if (thumb) thumb.style.transform = `translateX(${meta.index * 100}%)`;

  $$(".billing-btn").forEach((btn) => {
    const active = btn.dataset.cycle === cycle;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-checked", String(active));
  });

  $$(".plan-card").forEach((card) => {
    const planId = card.dataset.planId;
    const plan = PLANS[planId];
    if (!plan) return;
    const priceEl = $("[data-price-el]", card);
    const periodEl = $("[data-period-el]", card);
    const savingsEl = $("[data-savings-el]", card);

    priceEl.classList.add("is-swapping");
    setTimeout(() => {
      priceEl.textContent = plan.prices[cycle].toLocaleString("en-IN");
      periodEl.textContent = meta.period;
      savingsEl.textContent = plan.savings[cycle];
      priceEl.classList.remove("is-swapping");
    }, 150);
  });

  $$("[data-tbl-price]").forEach((el) => {
    const p = PLANS[el.dataset.tblPrice];
    if (p) el.textContent = `${formatINR(p.prices[cycle])}${meta.short}`;
  });
}

function initPricing() {
  $$(".billing-btn").forEach((btn) => {
    btn.addEventListener("click", () => renderPricing(btn.dataset.cycle));
  });
}

/* ---------- 8. Split-Screen Package Buy Modal ---------- */
function syncCheckoutSummary() {
  const plan = PLANS[selectedBuyPlan];
  const amount = plan.prices[currentCycle];
  const formatted = formatINR(amount);

  $("#buyPlanSelect").value = selectedBuyPlan;
  $("#buyCycleSelect").value = currentCycle;
  $("#buyPricePill").textContent = formatted;
  $("#upiAmountDisplay").textContent = formatted;
  $("#deskPlanName").textContent = plan.name;
  $$(".js-amount-inline").forEach((el) => (el.textContent = formatted));
}

function setPaymentMode(mode) {
  selectedPayMode = mode;
  $$(".pay-mode-btn").forEach((btn) => {
    const active = btn.dataset.payMode === mode;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  $$(".pay-panel").forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.payPanel === mode);
  });
  const reqTag = $("#screenshotReqTag");
  if (reqTag) {
    reqTag.textContent =
      mode === "desk"
        ? "(Optional for Card / Cash at Desk)"
        : "(Required for UPI / Bank verification)";
  }
  $("#errScreenshot").textContent = "";
}

function clearScreenshot() {
  uploadedScreenshot = null;
  const input = $("#paymentScreenshot");
  if (input) {
    input.value = "";
    input.classList.remove("is-disabled");
  }
  $("#uploadPreview").hidden = true;
  $("#uploadPrompt").hidden = false;
  $("#errScreenshot").textContent = "";
}

function handleScreenshotFile(file) {
  const errEl = $("#errScreenshot");
  errEl.textContent = "";
  if (!file) return;

  const allowedTypes = ["image/png", "image/jpeg", "image/webp"];
  if (!allowedTypes.includes(file.type)) {
    errEl.textContent = "Please upload a PNG, JPG, or WEBP image file.";
    return;
  }
  const maxBytes = 5 * 1024 * 1024;
  if (file.size > maxBytes) {
    errEl.textContent = "File is larger than 5 MB. Please upload a smaller screenshot.";
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    const sizeKB = file.size < 1024 * 1024 ? `${Math.round(file.size / 1024)} KB` : `${(file.size / (1024 * 1024)).toFixed(2)} MB`;
    uploadedScreenshot = { dataUrl: e.target.result, name: file.name, sizeLabel: sizeKB };
    $("#previewImg").src = e.target.result;
    $("#previewName").textContent = file.name;
    $("#previewSize").textContent = `${sizeKB} · Ready for verification`;
    $("#uploadPrompt").hidden = true;
    $("#uploadPreview").hidden = false;
    $("#paymentScreenshot").classList.add("is-disabled");
  };
  reader.readAsDataURL(file);
}

function openBuyModal(planId) {
  selectedBuyPlan = PLANS[planId] ? planId : "pro";
  $("#buyForm").hidden = false;
  $("#buyConfirmView").hidden = true;
  syncCheckoutSummary();
  setPaymentMode(selectedPayMode || "upi");

  const backdrop = $("#buyModalBackdrop");
  backdrop.hidden = false;
  requestAnimationFrame(() => backdrop.classList.add("is-open"));
  lockScroll(true);
}

function closeBuyModal() {
  const backdrop = $("#buyModalBackdrop");
  backdrop.classList.remove("is-open");
  setTimeout(() => (backdrop.hidden = true), 300);
  lockScroll(false);
}

function initBuyModal() {
  $$(".js-buy-plan").forEach((btn) => {
    btn.addEventListener("click", () => openBuyModal(btn.dataset.plan));
  });
  $$(".js-close-buy").forEach((btn) => btn.addEventListener("click", closeBuyModal));
  $("#buyModalBackdrop")?.addEventListener("click", (e) => {
    if (e.target.id === "buyModalBackdrop") closeBuyModal();
  });

  $("#buyPlanSelect")?.addEventListener("change", (e) => {
    selectedBuyPlan = e.target.value;
    syncCheckoutSummary();
  });
  $("#buyCycleSelect")?.addEventListener("change", (e) => {
    renderPricing(e.target.value);
    syncCheckoutSummary();
  });

  $$(".pay-mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => setPaymentMode(btn.dataset.payMode));
  });

  // Copy buttons
  $$(".btn-copy").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      if (!target) return;
      const text = target.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const tmp = document.createElement("textarea");
        tmp.value = text;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        tmp.remove();
      }
      btn.classList.add("is-copied");
      const orig = btn.textContent;
      btn.textContent = "Copied!";
      showToast(`Copied: ${text}`);
      setTimeout(() => {
        btn.classList.remove("is-copied");
        btn.textContent = orig;
      }, 1800);
    });
  });

  // Drag-and-drop & file input for payment screenshot
  const dropzone = $("#uploadDropzone");
  const fileInput = $("#paymentScreenshot");
  fileInput?.addEventListener("change", (e) => handleScreenshotFile(e.target.files[0]));
  $("#removeScreenshotBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    clearScreenshot();
  });
  ["dragenter", "dragover"].forEach((evt) =>
    dropzone?.addEventListener(evt, (e) => {
      e.preventDefault();
      dropzone.classList.add("is-dragover");
    })
  );
  ["dragleave", "drop"].forEach((evt) =>
    dropzone?.addEventListener(evt, (e) => {
      e.preventDefault();
      dropzone.classList.remove("is-dragover");
    })
  );
  dropzone?.addEventListener("drop", (e) => {
    const file = e.dataTransfer?.files?.[0];
    if (file) handleScreenshotFile(file);
  });

  // Form submit validation + confirmation popup inside modal
  $("#buyForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#buyName").value.trim();
    const phone = $("#buyPhone").value.trim();
    const email = $("#buyEmail").value.trim();
    const date = $("#buyStartDate").value.trim();
    const notes = $("#buyNotes").value.trim();

    let valid = true;
    const setErr = (id, msg) => {
      $(id).textContent = msg;
      if (msg) valid = false;
    };

    setErr("#errBuyName", name.length < 2 ? "Please enter your full name." : "");
    setErr("#errBuyPhone", phone.replace(/\D/g, "").length < 10 ? "Enter a valid phone / WhatsApp number." : "");
    setErr("#errBuyEmail", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Enter a valid email address." : "");
    setErr("#errBuyDate", !date ? "Select your preferred start date." : "");

    if (selectedPayMode !== "desk" && !uploadedScreenshot) {
      setErr(
        "#errScreenshot",
        "Please attach your payment confirmation screenshot, or choose Card / Cash at Desk."
      );
    } else {
      setErr("#errScreenshot", "");
    }

    if (!valid) return;

    const plan = PLANS[selectedBuyPlan];
    const amount = formatINR(plan.prices[currentCycle]);
    const cycleLabel = CYCLE_META[currentCycle].label;
    const modeLabel =
      selectedPayMode === "upi"
        ? "UPI / QR"
        : selectedPayMode === "bank"
          ? "Bank Transfer (NEFT/IMPS)"
          : "Card / Cash at Desk";
    const refId = `TWS-${Math.floor(100000 + Math.random() * 900000)}`;

    $("#confirmName").textContent = name;
    $("#confirmRef").textContent = refId;
    $("#confirmPlan").textContent = `${plan.name} (${cycleLabel})`;
    $("#confirmAmount").textContent = amount;
    $("#confirmMode").textContent = modeLabel;
    $("#confirmDate").textContent = date;
    $("#confirmScreenshot").textContent = uploadedScreenshot
      ? `Attached (${uploadedScreenshot.name})`
      : "Not attached (Desk Pay)";

    const waSummary = [
      `Hi ${SITE_CONFIG.brandName}, I just submitted a membership purchase request.`,
      `Ref: ${refId}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Plan: ${plan.name} (${cycleLabel}) — ${amount}`,
      `Payment Mode: ${modeLabel}`,
      `Start Date: ${date}`,
      uploadedScreenshot ? `Screenshot: Attached on form (${uploadedScreenshot.name})` : "Screenshot: Will pay at desk",
      notes ? `Notes: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    $("#confirmWhatsAppBtn").href = buildWhatsAppUrl(waSummary);

    // Transition to confirmation view inside modal
    $("#buyForm").hidden = true;
    $("#buyConfirmView").hidden = false;
    showToast("Purchase request submitted!");
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("#buyModalBackdrop").hidden) closeBuyModal();
  });
}

/* ---------- 9. Book Free Trial Modal ---------- */
function openTrialModal(contextLabel) {
  lastTrialContext = contextLabel || "1-day floor pass + coach walkthrough";
  $("#trialContextBadge").textContent = lastTrialContext;
  $("#trialForm").hidden = false;
  $("#trialConfirmView").hidden = true;
  if ($("#workoutDrawer").classList.contains("is-open")) closeWorkoutDrawer();

  const backdrop = $("#trialModalBackdrop");
  backdrop.hidden = false;
  requestAnimationFrame(() => backdrop.classList.add("is-open"));
  lockScroll(true);
}

function closeTrialModal() {
  const backdrop = $("#trialModalBackdrop");
  backdrop.classList.remove("is-open");
  setTimeout(() => (backdrop.hidden = true), 300);
  lockScroll(false);
}

function initTrialModal() {
  $$(".js-open-trial").forEach((btn) => {
    btn.addEventListener("click", () => openTrialModal(btn.dataset.context));
  });
  $$(".js-close-trial").forEach((btn) => btn.addEventListener("click", closeTrialModal));
  $("#trialModalBackdrop")?.addEventListener("click", (e) => {
    if (e.target.id === "trialModalBackdrop") closeTrialModal();
  });

  $("#trialForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#trialName").value.trim();
    const phone = $("#trialPhone").value.trim();
    const slot = $("#trialSlot").value;
    const goal = $("#trialGoal").value;

    const badName = name.length < 2;
    const badPhone = phone.replace(/\D/g, "").length < 10;
    $("#errTrialName").textContent = badName ? "Please enter your name." : "";
    $("#errTrialPhone").textContent = badPhone ? "Enter a valid phone number." : "";
    if (badName || badPhone) return;

    $("#trialConfirmText").textContent = `Thanks, ${name}! Our team will call or WhatsApp ${phone} to confirm your ${slot} trial session.`;
    $("#trialWhatsAppBtn").href = buildWhatsAppUrl(
      `Hi ${SITE_CONFIG.brandName}, I'd like to confirm my Free Trial.\nName: ${name}\nPhone: ${phone}\nSlot: ${slot}\nGoal: ${goal}\nSource: ${lastTrialContext}`
    );

    $("#trialForm").hidden = true;
    $("#trialConfirmView").hidden = false;
    showToast("Free trial booked!");
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("#trialModalBackdrop").hidden) closeTrialModal();
  });
}

/* ---------- 9b. Inline 30-Second Free Trial Form ---------- */
function initInlineTrialForm() {
  const form = $("#inlineTrialForm");
  const confirmBox = $("#inlineTrialConfirm");
  const resetBtn = $("#inlineTrialResetBtn");
  if (!form || !confirmBox) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#inlineTrialName").value.trim();
    const phone = $("#inlineTrialPhone").value.trim();
    const goal = $("#inlineTrialGoal").value;
    const slot = $("#inlineTrialSlot").value;

    const badName = name.length < 2;
    const badPhone = phone.replace(/\D/g, "").length < 10;
    $("#errInlineName").textContent = badName ? "Please enter your full name." : "";
    $("#errInlinePhone").textContent = badPhone ? "Enter a valid 10-digit mobile / WhatsApp number." : "";
    if (badName || badPhone) return;

    $("#inlineTrialConfirmText").textContent = `Thanks, ${name}! Our Sewri desk will call or WhatsApp ${phone} to confirm your ${slot} free trial pass.`;
    $("#inlineTrialWaBtn").href = buildWhatsAppUrl(
      `Hi ${SITE_CONFIG.brandName}, I'd like to claim my Free Trial Pass.\nName: ${name}\nPhone: ${phone}\nPrimary Goal: ${goal}\nPreferred Slot: ${slot}`
    );

    form.hidden = true;
    confirmBox.hidden = false;
    showToast("Free trial pass reserved!");
  });

  resetBtn?.addEventListener("click", () => {
    form.reset();
    confirmBox.hidden = true;
    form.hidden = false;
  });
}

/* ---------- 10. Facility Gallery Filter & Lightbox ---------- */
function initGallery() {
  const items = $$(".gallery-item");
  const filterBtns = $$(".filter-pill");
  const lightbox = $("#lightbox");
  const lbImg = $("#lightboxImg");
  const lbCaption = $("#lightboxCaption");
  const lbCounter = $("#lightboxCounter");

  const getVisibleItems = () => items.filter((i) => !i.hidden);

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      items.forEach((item) => {
        const show = cat === "all" || item.dataset.category === cat;
        if (show) {
          item.hidden = false;
          requestAnimationFrame(() => item.classList.remove("is-filtering-out"));
        } else {
          item.classList.add("is-filtering-out");
          setTimeout(() => {
            if (item.classList.contains("is-filtering-out")) item.hidden = true;
          }, 260);
        }
      });
    });
  });

  const showLightboxSlide = (index, customList = null) => {
    visibleGalleryItems = customList || getVisibleItems();
    if (!visibleGalleryItems.length) return;
    galleryIndex = (index + visibleGalleryItems.length) % visibleGalleryItems.length;
    const item = visibleGalleryItems[galleryIndex];
    const img = $("img", item);
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCaption.textContent = item.dataset.caption || img.alt;
    lbCounter.textContent = `${galleryIndex + 1} / ${visibleGalleryItems.length}`;
  };

  items.forEach((item) => {
    item.addEventListener("click", () => {
      const list = getVisibleItems();
      showLightboxSlide(Math.max(0, list.indexOf(item)), list);
      lightbox.hidden = false;
      requestAnimationFrame(() => lightbox.classList.add("is-open"));
      lockScroll(true);
    });
  });

  // Instagram 4-photo floor strip lightbox support
  const igItems = $$(".js-lightbox-trigger");
  igItems.forEach((item, idx) => {
    item.addEventListener("click", () => {
      showLightboxSlide(idx, igItems);
      lightbox.hidden = false;
      requestAnimationFrame(() => lightbox.classList.add("is-open"));
      lockScroll(true);
    });
  });

  const closeLb = () => {
    lightbox.classList.remove("is-open");
    setTimeout(() => (lightbox.hidden = true), 260);
    lockScroll(false);
  };

  $("#lightboxClose")?.addEventListener("click", closeLb);
  $("#lightboxPrev")?.addEventListener("click", () => showLightboxSlide(galleryIndex - 1, visibleGalleryItems));
  $("#lightboxNext")?.addEventListener("click", () => showLightboxSlide(galleryIndex + 1, visibleGalleryItems));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLb();
  });
  window.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") showLightboxSlide(galleryIndex - 1, visibleGalleryItems);
    if (e.key === "ArrowRight") showLightboxSlide(galleryIndex + 1, visibleGalleryItems);
  });
}

/* ---------- 11. Floating AI & WhatsApp Chat Widget ---------- */
function initChatWidget() {
  const fab = $("#chatFab");
  const win = $("#chatWindow");
  const closeBtn = $("#chatClose");
  const msgs = $("#chatMessages");
  const form = $("#chatForm");
  const input = $("#chatInput");

  // Spring bounce-in entrance after short delay
  setTimeout(() => fab?.classList.add("is-mounted"), 1050);

  const appendMsg = (text, sender = "bot") => {
    const div = document.createElement("div");
    div.className = `chat-msg chat-msg--${sender}`;
    div.textContent = text;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
    return div;
  };

  const botReply = (replyText) => {
    const typing = document.createElement("div");
    typing.className = "chat-msg chat-msg--bot";
    typing.innerHTML = `<span class="typing-dots"><span></span><span></span><span></span></span>`;
    msgs.appendChild(typing);
    msgs.scrollTop = msgs.scrollHeight;

    setTimeout(() => {
      typing.remove();
      appendMsg(replyText, "bot");
    }, 680);
  };

  const answerQuery = (raw) => {
    const q = raw.toLowerCase();
    if (q.includes("plan") || q.includes("price") || q.includes("fee") || q.includes("cost") || q.includes("inr")) {
      return `Our INR plans: Starter ₹1,499/mo, Pro Performance ₹2,499/mo (Most Popular), and Elite Coaching ₹4,499/mo. Quarterly and Annual billing save up to 33%! Click "Buy" on any card to submit a purchase request.`;
    }
    if (q.includes("trial") || q.includes("free") || q.includes("visit")) {
      return `Yes! Every membership starts with an optional 1-day Free Trial plus a coach floor tour. Fill the 30-second form at the bottom, click "Book Free Trial", or message us on WhatsApp at 09004013123.`;
    }
    if (q.includes("time") || q.includes("hour") || q.includes("open") || q.includes("where") || q.includes("location") || q.includes("address")) {
      return `We're open ${SITE_CONFIG.hoursFull}. Location: ${SITE_CONFIG.address}. Call/WhatsApp: 09004013123.`;
    }
    if (q.includes("upi") || q.includes("pay") || q.includes("buy") || q.includes("qr") || q.includes("bank")) {
      return `To buy a plan: click "Buy" on your package, pay via UPI (${SITE_CONFIG.upiId} — please confirm with front desk before transferring), Bank Transfer, or Card/Cash at Desk, upload your screenshot, and submit. Our team confirms by call or WhatsApp.`;
    }
    if (q.includes("muscle") || q.includes("workout") || q.includes("timer")) {
      return `Scroll to the 360° Muscle Map! Flip Front/Back or spin 360°, tap any glowing hotspot, and you'll get animated exercise cues plus a circular SVG rest timer.`;
    }
    return `Happy to help! Ask about plans, free trials, timings, Sewri directions, UPI payments, or tap "Continue on WhatsApp" (09004013123) below.`;
  };

  const toggleChat = (open) => {
    win.classList.toggle("is-open", open);
    win.setAttribute("aria-hidden", String(!open));
    fab.setAttribute("aria-expanded", String(open));
    if (open && msgs.children.length === 0) {
      botReply(`Hey! Welcome to ${SITE_CONFIG.brandName}. Pick a quick question below or ask me anything.`);
    }
  };

  fab?.addEventListener("click", () => toggleChat(!win.classList.contains("is-open")));
  closeBtn?.addEventListener("click", () => toggleChat(false));

  $$(".quick-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const label = chip.textContent;
      appendMsg(label, "user");
      botReply(answerQuery(chip.dataset.q || label));
    });
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = input.value.trim();
    if (!val) return;
    input.value = "";
    appendMsg(val, "user");
    botReply(answerQuery(val));
  });
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  hydrateConfig();
  initScrollChoreography();
  initMagneticButtons();
  initMobileNav();
  initMuscleMap();
  initRestTimer();
  initWorkoutDrawer();
  initPricing();
  initBuyModal();
  initTrialModal();
  initInlineTrialForm();
  initGallery();
  initChatWidget();
});
