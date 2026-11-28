/* =========================================
   BRANDON TRAN — PORTFOLIO INTERACTIONS
   ========================================= */

document.documentElement.classList.add("js");

/* FOOTER YEAR */

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

/* MOBILE NAVIGATION */

const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");

function closeMenu() {
  mobileMenu?.classList.remove("open");
  burger?.setAttribute("aria-expanded", "false");

  if (burger) {
    burger.textContent = "☰";
  }
}

burger?.addEventListener("click", () => {

  const isOpen = mobileMenu.classList.toggle("open");

  burger.setAttribute("aria-expanded", String(isOpen));
  burger.textContent = isOpen ? "✕" : "☰";

});

mobileMenu?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", closeMenu);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 1050) {
    closeMenu();
  }
});

/* LIGHT / DARK MODE */

const themeButton = document.getElementById("theme");

let savedTheme = "dark";

try {
  savedTheme = localStorage.getItem("portfolio-theme") || "dark";
} catch (error) {
  savedTheme = "dark";
}

function applyTheme(theme) {

  const selectedTheme = theme === "light" ? "light" : "dark";

  document.documentElement.setAttribute(
    "data-theme",
    selectedTheme
  );

  if (themeButton) {
    themeButton.textContent =
      selectedTheme === "dark" ? "☀" : "☾";

    themeButton.setAttribute(
      "aria-label",
      selectedTheme === "dark"
        ? "Switch to light mode"
        : "Switch to dark mode"
    );
  }

  try {
    localStorage.setItem(
      "portfolio-theme",
      selectedTheme
    );
  } catch (error) {
    // Theme still works without local storage.
  }

}

applyTheme(savedTheme);

themeButton?.addEventListener("click", () => {

  const currentTheme =
    document.documentElement.getAttribute("data-theme");

  applyTheme(
    currentTheme === "dark" ? "light" : "dark"
  );

});

/* SCROLL REVEAL */

const reveals = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("show");

          revealObserver.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.08
    }
  );

  reveals.forEach(element => {
    revealObserver.observe(element);
  });

} else {

  reveals.forEach(element => {
    element.classList.add("show");
  });

}

/* ANIMATED STATISTICS */

const counters = document.querySelectorAll("[data-count]");

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

function animateCounter(element) {

  const target = Number(element.dataset.count);
  const suffix = element.dataset.suffix || "";
  const duration = 1100;

  if (reducedMotion) {
    element.textContent = target + suffix;
    return;
  }

  const start = performance.now();

  function update(currentTime) {

    const progress = Math.min(
      (currentTime - start) / duration,
      1
    );

    const eased = 1 - Math.pow(1 - progress, 3);

    const value = Math.round(target * eased);

    element.textContent = value + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    }

  }

  requestAnimationFrame(update);

}

if ("IntersectionObserver" in window) {

  const counterObserver = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          animateCounter(entry.target);

          counterObserver.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.4
    }
  );

  counters.forEach(counter => {
    counterObserver.observe(counter);
  });

}

/* PROJECT FILTERING */

const filters = document.querySelectorAll(".filter");

const projects = document.querySelectorAll(
  ".project-card"
);

filters.forEach(button => {

  button.addEventListener("click", () => {

    const selected = button.dataset.filter;

    filters.forEach(filter => {

      filter.classList.remove("active");
      filter.setAttribute("aria-pressed", "false");

    });

    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    projects.forEach(project => {

      const category = project.dataset.category;

      const visible =
        selected === "all" ||
        selected === category;

      project.hidden = !visible;

      if (visible && !reducedMotion && project.animate) {

        project.animate(
          [
            {
              opacity: 0,
              transform: "translateY(8px)"
            },
            {
              opacity: 1,
              transform: "translateY(0)"
            }
          ],
          {
            duration: 250,
            easing: "ease-out"
          }
        );

      }

    });

  });

});

/* =========================================
   EXPERIENCE AND CASE STUDY CONTENT
   ========================================= */

const modalContent = {

  /* KPMG */

  kpmg: {

    title: "KPMG | Incoming Compliance Advisory Intern - Global Mobility Service",

    body: `

      <p>
        <strong>Winter 2027 · Dallas, Texas</strong>
      </p>

      <p>
        I'm excited to be joining KPMG's Global Mobility
        Services Compliance Center in January 2027.
        This opportunity represents the next step in my
        professional journey, building on my previous
        experience in technology risk, business systems,
        and consulting.
      </p>

      <h3>Areas of interest</h3>

      <ul>
        <li>Global mobility compliance</li>
        <li>Regulatory requirements and documentation</li>
        <li>Business processes and operational efficiency</li>
        <li>Professional services and client support</li>
      </ul>

      <h3>Why KPMG?</h3>

      <p>
        I'm looking forward to learning from experienced
        professionals, gaining exposure to a different
        area of professional services, and continuing
        to develop my understanding of how organizations
        navigate complex business requirements.
      </p>

      <div class="modal-note">
        This is an upcoming internship. Responsibilities,
        projects, and accomplishments will be updated
        following the experience.
      </div>

    `

  },

  /* RSM */

  rsm: {

    title: "RSM US LLP | Technology Risk Consulting",

    body: `

      <p>
        <strong>June – August 2026 · Houston, Texas</strong>
      </p>

      <p>
        During my internship at RSM, I supported technology
        risk consulting engagements focused on IT general
        controls, SOX 404 compliance, and internal audit.
        The experience gave me a closer look at the
        enterprise systems businesses depend on and the
        controls that support reliable operations.
      </p>

      <div class="modal-metrics">

        <div class="modal-metric">
          <strong>30+</strong>
          <span>Engagement deliverables</span>
        </div>

        <div class="modal-metric">
          <strong>8</strong>
          <span>Weeks of consulting experience</span>
        </div>

        <div class="modal-metric">
          <strong>SOX</strong>
          <span>IT controls and compliance</span>
        </div>

      </div>

      <h3>My responsibilities</h3>

      <ul>
        <li>
          Supported IT general controls testing and
          documentation across enterprise applications.
        </li>

        <li>
          Evaluated user access reviews, privileged access
          reviews, and user provisioning processes.
        </li>

        <li>
          Supported change management, job monitoring,
          and other technology control workstreams.
        </li>

        <li>
          Reviewed supporting evidence and prepared
          engagement deliverables.
        </li>

        <li>
          Collaborated with engagement teams to address
          documentation requirements and review feedback.
        </li>
      </ul>

      <h3>What I learned</h3>

      <p>
        I developed a stronger understanding of enterprise
        technology environments, risk management, and
        the importance of communicating technical findings
        clearly. I also gained experience working
        independently while managing multiple deliverables.
      </p>

      <div class="modal-note">
        Client names, confidential documentation, and
        engagement-specific information have been
        intentionally excluded.
      </div>

    `

  },

  /* TRAN SYSTEMS ADVISORY */

  tsa: {

    title: "Tran Systems Advisory | Founder & Web Consultant",

    body: `

      <p>
        <strong>February 2026 – Present</strong>
      </p>

      <p>
        I started Tran Systems Advisory to combine my
        interest in technology, entrepreneurship, and
        working directly with people. The initiative
        focuses on creating practical websites that
        reflect each client's personal or professional brand.
      </p>

      <div class="modal-metrics">

        <div class="modal-metric">
          <strong>4+</strong>
          <span>Client websites</span>
        </div>

        <div class="modal-metric">
          <strong>7 days</strong>
          <span>Typical delivery target</span>
        </div>

        <div class="modal-metric">
          <strong>30%</strong>
          <span>Reduction in revision cycles</span>
        </div>

      </div>

      <h3>What I do</h3>

      <ul>
        <li>
          Work directly with clients to understand
          their goals and website requirements.
        </li>

        <li>
          Develop responsive websites using HTML,
          CSS, JavaScript, and GitHub Pages.
        </li>

        <li>
          Translate client feedback into practical
          design and functionality improvements.
        </li>

        <li>
          Manage project delivery, revisions,
          communication, and deployment.
        </li>
      </ul>

      <h3>Why I started it</h3>

      <p>
        I wanted to build something of my own while
        applying the technical and business skills
        I've developed through school and internships.
        It's also given me the opportunity to learn
        what it means to own a project from beginning
        to end.
      </p>

      <img
        src="katherine-client.jpeg"
        alt="Tran Systems Advisory client project"
        loading="lazy"
      >

    `

  },

  /* ENDRESS+HAUSER */

  eh: {

    title: "Endress+Hauser | Business Systems Analyst",

    body: `

      <p>
        <strong>Summer 2025 · Houston, Texas</strong>
      </p>

      <p>
        I worked within the Gas Measurement division,
        supporting enterprise systems and operational
        improvement initiatives. My work combined
        stakeholder coordination, data analytics,
        vendor communication, and process automation.
      </p>

      <div class="modal-metrics">

        <div class="modal-metric">
          <strong>75%</strong>
          <span>Less manual data entry</span>
        </div>

        <div class="modal-metric">
          <strong>40%</strong>
          <span>Faster fulfillment</span>
        </div>

        <div class="modal-metric">
          <strong>25%</strong>
          <span>Fewer urgent requests</span>
        </div>

      </div>

      <h3>Key initiatives</h3>

      <ul>
        <li>
          Supported barcode scanning integration
          within SAP-related fulfillment workflows.
        </li>

        <li>
          Coordinated working meetings with internal
          stakeholders and external software vendors.
        </li>

        <li>
          Analyzed expedited order trends and
          identified operational bottlenecks.
        </li>

        <li>
          Developed automated reporting using
          Excel VBA and Power BI.
        </li>

        <li>
          Supported enterprise systems roadmap
          and process improvement initiatives.
        </li>
      </ul>

      <img
        src="eh-team.jpg"
        alt="Endress+Hauser internship team"
        loading="lazy"
      >

      <div class="modal-note">
        Project descriptions are provided at a high level.
        Internal systems screenshots and confidential
        business information are not included.
      </div>

    `

  },

  /* SAP BARCODE PROJECT */

  barcode: {

    title: "SAP Barcode Integration & Process Automation",

    body: `

      <p>
        <strong>Endress+Hauser · Summer 2025</strong>
      </p>

      <h3>The challenge</h3>

      <p>
        Manual data entry within fulfillment workflows
        created unnecessary processing time and limited
        the scalability of day-to-day operations.
      </p>

      <h3>My approach</h3>

      <ul>
        <li>
          Coordinated between internal teams and
          external software vendors.
        </li>

        <li>
          Led working meetings to align project
          requirements and implementation decisions.
        </li>

        <li>
          Supported barcode scanning workflow
          improvements connected to SAP.
        </li>
      </ul>

      <div class="modal-metrics">

        <div class="modal-metric">
          <strong>75%</strong>
          <span>Reduction in manual entry</span>
        </div>

        <div class="modal-metric">
          <strong>40%</strong>
          <span>Faster fulfillment</span>
        </div>

        <div class="modal-metric">
          <strong>3</strong>
          <span>Process enhancements</span>
        </div>

      </div>

      <h3>Tools and skills</h3>

      <p>
        SAP S/4HANA, ERP workflows, process mapping,
        stakeholder management, vendor coordination,
        and business analysis.
      </p>

    `

  },

  /* EXPEDITED ORDER ANALYTICS */

  expedited: {

    title: "Expedited Order Analytics & Business Intelligence",

    body: `

      <p>
        <strong>Endress+Hauser · Summer 2025</strong>
      </p>

      <h3>The challenge</h3>

      <p>
        Expedited orders were creating additional pressure
        on production and fulfillment teams. The goal was
        to identify what was driving urgent requests and
        provide leadership with better operational visibility.
      </p>

      <h3>My approach</h3>

      <ul>
        <li>
          Analyzed more than 120,000 order records
          to identify trends and bottlenecks.
        </li>

        <li>
          Developed automated dashboards using
          Excel VBA and Power BI.
        </li>

        <li>
          Translated operational data into actionable
          reporting for business stakeholders.
        </li>
      </ul>

      <div class="modal-metrics">

        <div class="modal-metric">
          <strong>25%</strong>
          <span>Fewer urgent requests</span>
        </div>

        <div class="modal-metric">
          <strong>15%</strong>
          <span>Higher throughput</span>
        </div>

        <div class="modal-metric">
          <strong>40%</strong>
          <span>Less reporting time</span>
        </div>

      </div>

      <h3>Tools and skills</h3>

      <p>
        Power BI, Excel VBA, SAP data, business intelligence,
        data visualization, and operational analytics.
      </p>

    `

  },

  /* META CASE COMPETITION */

  meta: {

    title: "Meta AI Content Moderation | Business Planning Case",

    body: `

      <p>
        <strong>ABSA Meta Case Competition · Fall 2025</strong>
      </p>

      <h3>The challenge</h3>

      <p>
        Our team evaluated how an AI-enabled content
        moderation operating model could improve
        efficiency while maintaining quality,
        accountability, and human oversight.
      </p>

      <h3>Our proposed solution</h3>

      <ul>
        <li>
          Designed an AI-driven moderation workflow
          with human-in-the-loop checkpoints.
        </li>

        <li>
          Developed an operating model focused on
          scalability and clear ownership.
        </li>

        <li>
          Recommended a phased implementation
          approach from pilot to broader rollout.
        </li>
      </ul>

      <div class="modal-metrics">

        <div class="modal-metric">
          <strong>20%</strong>
          <span>Projected backlog reduction</span>
        </div>

        <div class="modal-metric">
          <strong>30%</strong>
          <span>Projected efficiency improvement</span>
        </div>

        <div class="modal-metric">
          <strong>12%</strong>
          <span>Projected review cost reduction</span>
        </div>

      </div>

      <h3>Skills applied</h3>

      <p>
        AI strategy, business planning, operating model
        design, process improvement, teamwork,
        and executive communication.
      </p>

      <div class="modal-note">
        This was a university case competition, not
        employment at Meta. All impact figures represent
        projected outcomes from the proposed solution.
      </div>

    `

  },

  /* CUBIO */

  cubio: {

    title: "CUBIO Innovation Hub | Business Strategy",

    body: `

      <p>
        <strong>September – November 2024</strong>
      </p>

      <p>
        I collaborated with an eight-person team on
        a business strategy engagement focused on
        identifying opportunities and developing
        actionable recommendations for leadership.
      </p>

      <div class="modal-metrics">

        <div class="modal-metric">
          <strong>8</strong>
          <span>Team members</span>
        </div>

        <div class="modal-metric">
          <strong>3</strong>
          <span>Strategic recommendations</span>
        </div>

        <div class="modal-metric">
          <strong>CEO</strong>
          <span>Executive presentation</span>
        </div>

      </div>

      <h3>My contributions</h3>

      <ul>
        <li>
          Conducted research to evaluate business
          opportunities and strategic priorities.
        </li>

        <li>
          Collaborated with team members to synthesize
          findings into practical recommendations.
        </li>

        <li>
          Supported project coordination and
          executive-facing presentation development.
        </li>

        <li>
          Presented recommendations to leadership.
        </li>
      </ul>

      <h3>Skills developed</h3>

      <p>
        Business strategy, market research, collaboration,
        stakeholder communication, and executive storytelling.
      </p>

    `

  }

};

/* =========================================
   MODAL FUNCTIONALITY
   ========================================= */

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");

const closeModalButton =
  document.getElementById("closeModal");

const closeModalBottom =
  document.getElementById("closeModalBottom");

let lastFocusedElement = null;

function openModal(key) {

  const content = modalContent[key];

  if (!content || !modal) {
    return;
  }

  lastFocusedElement = document.activeElement;

  modalTitle.textContent = content.title;
  modalBody.innerHTML = content.body;

  if (!modal.open) {
    modal.showModal();
  }

  document.body.style.overflow = "hidden";

  modal.scrollTop = 0;

  closeModalButton?.focus();

}

function closeModal() {

  if (modal?.open) {
    modal.close();
  }

}

document.querySelectorAll("[data-modal]").forEach(button => {

  button.addEventListener("click", () => {

    openModal(button.dataset.modal);

  });

});

closeModalButton?.addEventListener(
  "click",
  closeModal
);

closeModalBottom?.addEventListener(
  "click",
  closeModal
);

modal?.addEventListener("click", event => {

  if (event.target !== modal) {
    return;
  }

  const rect = modal.getBoundingClientRect();

  const outside =
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom;

  if (outside) {
    closeModal();
  }

});

modal?.addEventListener("close", () => {

  document.body.style.overflow = "";

  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }

});

/* ESCAPE KEY */

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {

    closeMenu();

  }

});

/* =========================================
   SCROLL PROGRESS AND BACK TO TOP
   ========================================= */

const progressBar = document.getElementById("progress");
const backTop = document.getElementById("backTop");

function updateScroll() {

  const scrollTop = window.scrollY;

  const scrollHeight =
    document.documentElement.scrollHeight -
    window.innerHeight;

  const progress =
    scrollHeight > 0
      ? (scrollTop / scrollHeight) * 100
      : 0;

  if (progressBar) {

    progressBar.style.width =
      Math.min(100, Math.max(0, progress)) + "%";

  }

  if (backTop) {

    backTop.classList.toggle(
      "show",
      scrollTop > 450
    );

  }

}

window.addEventListener(
  "scroll",
  updateScroll,
  { passive: true }
);

window.addEventListener("resize", updateScroll);

updateScroll();

backTop?.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: reducedMotion ? "auto" : "smooth"
  });

});

/* ACTIVE NAVIGATION LINK */

const navLinks = document.querySelectorAll(".links a");

const sections = Array.from(navLinks)
  .map(link => {

    const id = link.getAttribute("href");

    return document.querySelector(id);

  })
  .filter(Boolean);

function updateActiveNavigation() {

  let currentSection = "";

  sections.forEach(section => {

    const top = section.getBoundingClientRect().top;

    if (top <= 160) {

      currentSection = section.id;

    }

  });

  navLinks.forEach(link => {

    const active =
      link.getAttribute("href") === "#" + currentSection;

    link.classList.toggle("active", active);

    if (active) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }

  });

}

window.addEventListener(
  "scroll",
  updateActiveNavigation,
  { passive: true }
);

updateActiveNavigation();

/* =========================================
   COPY EMAIL AND TOAST NOTIFICATIONS
   ========================================= */

const copyEmail = document.getElementById("copyEmail");
const toast = document.getElementById("toast");

const email = "BrandoonTran6006@gmail.com";

let toastTimer;

function showToast(message) {

  if (!toast) {
    return;
  }

  clearTimeout(toastTimer);

  toast.textContent = message;

  toast.classList.add("show");

  toastTimer = setTimeout(() => {

    toast.classList.remove("show");

  }, 2800);

}

copyEmail?.addEventListener("click", async () => {

  try {

    await navigator.clipboard.writeText(email);

    showToast("✓ Email copied to clipboard");

  } catch (error) {

    showToast("Email: " + email);

  }

});
