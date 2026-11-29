
/* ==========================================
   BRANDON TRAN — PORTFOLIO APPLICATION
   ========================================== */

"use strict";

const CONFIG = Object.freeze({
  email: "Brandonptran27@gmail.com",
  github: "https://github.com/brandonptran",
  linkedin: "https://www.linkedin.com/in/btran123/",
  website: "https://brandonptran.github.io/",
  resume: "resume.pdf",
  themeKey: "brandon-portfolio-theme"
});

const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  Array.from(parent.querySelectorAll(selector));

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/* ==========================================
   FOOTER
   ========================================== */

const year = $("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

/* ==========================================
   THEME MANAGEMENT
   ========================================== */

const themeButton = $("#themeButton");

function getSavedTheme() {
  try {
    return localStorage.getItem(CONFIG.themeKey) || "dark";
  } catch {
    return "dark";
  }
}

function applyTheme(theme) {

  const selected = theme === "light" ? "light" : "dark";

  document.documentElement.dataset.theme = selected;

  if (themeButton) {

    themeButton.textContent = selected === "dark" ? "☀" : "☾";

    themeButton.setAttribute(
      "aria-label",
      selected === "dark"
        ? "Switch to light mode"
        : "Switch to dark mode"
    );

    themeButton.title =
      selected === "dark"
        ? "Light mode"
        : "Dark mode";

  }

  const themeMeta = $('meta[name="theme-color"]');

  if (themeMeta) {
    themeMeta.content = selected === "dark"
      ? "#09090b"
      : "#f8f9fa";
  }

  try {
    localStorage.setItem(CONFIG.themeKey, selected);
  } catch {
    // Theme remains functional without local storage.
  }

}

function toggleTheme() {

  const current = document.documentElement.dataset.theme;

  applyTheme(current === "dark" ? "light" : "dark");

}

applyTheme(getSavedTheme());

themeButton?.addEventListener("click", toggleTheme);

/* ==========================================
   MOBILE NAVIGATION
   ========================================== */

const menuButton = $("#menuButton");
const mobileMenu = $("#mobileMenu");

function closeMenu() {

  if (!mobileMenu || !menuButton) return;

  mobileMenu.hidden = true;

  menuButton.textContent = "☰";

  menuButton.setAttribute("aria-expanded", "false");

  menuButton.setAttribute("aria-label", "Open menu");

}

menuButton?.addEventListener("click", () => {

  if (!mobileMenu) return;

  const opening = mobileMenu.hidden;

  mobileMenu.hidden = !opening;

  menuButton.textContent = opening ? "✕" : "☰";

  menuButton.setAttribute(
    "aria-expanded",
    String(opening)
  );

  menuButton.setAttribute(
    "aria-label",
    opening ? "Close menu" : "Open menu"
  );

});

$$("#mobileMenu a").forEach(link => {

  link.addEventListener("click", closeMenu);

});

window.addEventListener("resize", () => {

  if (window.innerWidth > 1080) {
    closeMenu();
  }

});

/* ==========================================
   SCROLL REVEAL
   ========================================== */

function initializeReveal() {

  const elements = $$(".reveal");

  if (
    reducedMotion ||
    !("IntersectionObserver" in window)
  ) {

    elements.forEach(element => {
      element.classList.add("visible");
    });

    return;

  }

  const observer = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  document.documentElement.classList.add("js");

  elements.forEach(element => {

    if (element.getBoundingClientRect().top < window.innerHeight) {

      element.classList.add("visible");

    } else {

      observer.observe(element);

    }

  });

}

initializeReveal();

/* ==========================================
   ANIMATED IMPACT METRICS
   ========================================== */

function animateCounter(element) {

  const target = Number(element.dataset.count);

  const suffix = element.dataset.suffix || "";

  if (!Number.isFinite(target)) return;

  if (reducedMotion) {

    element.textContent = target.toLocaleString() + suffix;

    return;

  }

  const duration = 1100;

  const startTime = performance.now();

  function update(now) {

    const progress = Math.min(
      (now - startTime) / duration,
      1
    );

    const eased = 1 - Math.pow(1 - progress, 3);

    const value = Math.round(target * eased);

    element.textContent = value.toLocaleString() + suffix;

    if (progress < 1) {

      requestAnimationFrame(update);

    }

  }

  requestAnimationFrame(update);

}

if ("IntersectionObserver" in window) {

  const metricObserver = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          animateCounter(entry.target);

          metricObserver.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.5
    }
  );

  $$("[data-count]").forEach(element => {

    metricObserver.observe(element);

  });

}

/* ==========================================
   PROJECT FILTERING
   ========================================== */

const filterButtons = $$(".filter-button");

const workCards = $$(".work-card");

const projectCount = $("#projectCount");

function filterProjects(category) {

  let visibleCount = 0;

  filterButtons.forEach(button => {

    const active = button.dataset.filter === category;

    button.classList.toggle("active", active);

    button.setAttribute(
      "aria-pressed",
      String(active)
    );

  });

  workCards.forEach(card => {

    const visible =
      category === "all" ||
      card.dataset.category === category;

    card.hidden = !visible;

    if (visible) {

      visibleCount++;

      if (!reducedMotion && card.animate) {

        card.animate(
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
            duration: 220,
            easing: "ease-out"
          }
        );

      }

    }

  });

  if (projectCount) {

    projectCount.textContent =
      `${visibleCount} ${visibleCount === 1 ? "project" : "projects"}`;

  }

}

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    filterProjects(button.dataset.filter);

  });

});

/* ==========================================
   SEARCHABLE SKILLS
   ========================================== */

const skillSearch = $("#skillSearch");

const clearSkillSearch = $("#clearSkillSearch");

const resetSkills = $("#resetSkills");

const skillCount = $("#skillCount");

const noSkills = $("#noSkills");

const skillCategories = $$(".skill-category");

const allSkills = $$(".skill-item");

function searchSkills(query = "") {

  const search = query.trim().toLowerCase();

  let totalVisible = 0;

  skillCategories.forEach(category => {

    let categoryVisible = 0;

    $$(".skill-item", category).forEach(skill => {

      const searchableText = (
        skill.textContent +
        " " +
        $(".skill-category-header", category).textContent
      ).toLowerCase();

      const visible = searchableText.includes(search);

      skill.hidden = !visible;

      if (visible) {

        categoryVisible++;

        totalVisible++;

      }

    });

    category.hidden = categoryVisible === 0;

  });

  if (skillCount) {

    skillCount.textContent = search

      ? `${totalVisible} of ${allSkills.length} skills`

      : `${allSkills.length} skills`;

  }

  if (clearSkillSearch) {

    clearSkillSearch.hidden = search.length === 0;

  }

  if (noSkills) {

    noSkills.hidden = totalVisible !== 0;

  }

}

function clearSkills() {

  if (!skillSearch) return;

  skillSearch.value = "";

  searchSkills("");

  skillSearch.focus();

}

skillSearch?.addEventListener("input", event => {

  searchSkills(event.target.value);

});

clearSkillSearch?.addEventListener("click", clearSkills);

resetSkills?.addEventListener("click", clearSkills);

searchSkills();

/* ==========================================
   PROFESSIONAL CONTENT
   ========================================== */

function metrics(items) {

  return `
    <div class="dialog-metrics">
      ${items.map(item => `
        <div class="dialog-metric">
          <strong>${item.value}</strong>
          <span>${item.label}</span>
        </div>
      `).join("")}
    </div>
  `;

}

function note(text) {

  return `<div class="dialog-note">${text}</div>`;

}

const details = {

  /* KPMG — UPCOMING INTERNSHIP */

  kpmg: {

    type: "UPCOMING PROFESSIONAL EXPERIENCE",

    title: "KPMG LLP",

    subtitle: "Incoming Compliance Advisory Intern - Global Mobility Service · January – March 2027",

    body: `

      <p>
        I'll be joining KPMG's Global Mobility Services
        Compliance Center in Dallas, Texas, in January 2027.
        This opportunity builds on my previous experience
        in technology risk, enterprise systems, and consulting.
      </p>

      <h3>Expected areas of focus</h3>

      <ul>

        <li>
          Assess global mobility compliance risks and analyze
          employee compensation data to support regulatory
          requirements.
        </li>

        <li>
          Collaborate with engagement teams to evaluate
          compliance procedures and potential operational risks.
        </li>

        <li>
          Support reporting accuracy, internal processes,
          and client compliance strategies.
        </li>

      </ul>

      <h3>What I'm looking forward to</h3>

      <p>
        I'm excited to gain exposure to another area of
        professional services and continue developing my
        analytical, regulatory, and client-service capabilities.
      </p>

      ${note(
        "This internship has not started. The responsibilities above are anticipated, not completed accomplishments."
      )}

    `

  },

  /* RSM — REAL PROFESSIONAL EXPERIENCE */

  rsm: {

    type: "PROFESSIONAL EXPERIENCE",

    title: "RSM US LLP",

    subtitle: "Technology Risk Consulting Intern · June – August 2026",

    body: `

      <p>
        During my internship at RSM, I supported technology
        risk consulting engagements involving IT general
        controls, SOX 404 compliance, enterprise applications,
        and internal audit.
      </p>

      ${metrics([
        { value: "28", label: "IT processes and controls evaluated" },
        { value: "9+", label: "Enterprise applications" },
        { value: "1,200", label: "Rows in automation demonstration" }
      ])}

      <h3>Responsibilities and contributions</h3>

      <ul>

        <li>
          Evaluated IT processes and controls by analyzing
          risks, documenting deficiencies, and identifying
          opportunities to strengthen internal controls.
        </li>

        <li>
          Collaborated with stakeholders to investigate
          access management and change control exceptions.
        </li>

        <li>
          Validated supporting documentation and assessed
          control effectiveness to support technology risk
          assessments and audit readiness.
        </li>

        <li>
          Supported workstreams involving user access reviews,
          privileged access, provisioning, change management,
          and job monitoring.
        </li>

        <li>
          Developed and presented AI-driven automation
          recommendations through a 1,200-row data
          transformation demonstration.
        </li>

      </ul>

      <h3>Skills developed</h3>

      <p>
        Technology risk assessment, ITGC testing, SOX 404,
        internal controls, evidence evaluation, enterprise
        systems, stakeholder communication, and AI automation.
      </p>

      <h3>Professional growth</h3>

      <p>
        This experience strengthened my ability to work
        independently, manage multiple deliverables, and
        understand how enterprise technology and internal
        controls support reliable business operations.
      </p>

      ${note(
        "Client names, confidential documentation, and engagement-specific information are intentionally excluded."
      )}

    `

  },

  /* ENDRESS+HAUSER — REAL PROFESSIONAL EXPERIENCE */

  eh: {

    type: "PROFESSIONAL EXPERIENCE",

    title: "Endress+Hauser",

    subtitle: "Business Systems Analyst Intern · May – August 2025",

    body: `

      <p>
        I worked within the Gas Measurement division,
        supporting enterprise systems and operational
        improvement initiatives through data analysis,
        reporting automation, and SAP-integrated workflows.
      </p>

      ${metrics([
        { value: "120K+", label: "SAP records analyzed" },
        { value: "75%", label: "Less manual processing time" },
        { value: "40%", label: "Reduction in reporting time" }
      ])}

      <h3>Responsibilities and contributions</h3>

      <ul>

        <li>
          Analyzed more than 120,000 SAP records to identify
          process bottlenecks and operational inefficiencies.
        </li>

        <li>
          Developed data-driven recommendations that
          contributed to a 25% reduction in expedited orders.
        </li>

        <li>
          Automated operational reporting through Power BI
          and Excel dashboards to improve KPI visibility
          and decision-making.
        </li>

        <li>
          Supported implementation of SAP-integrated barcode
          scanning workflows by evaluating existing processes
          and identifying automation opportunities.
        </li>

        <li>
          Coordinated with internal stakeholders and
          external software vendors to support workflow
          improvements.
        </li>

      </ul>

      <h3>Tools and capabilities</h3>

      <p>
        SAP ERP, Power BI, Excel VBA, data analysis,
        process automation, stakeholder management,
        operational reporting, and business systems analysis.
      </p>

      ${note(
        "Project information is presented at a high level. Internal company materials and confidential operational data are not displayed."
      )}

    `

  },

  /* CUBIO — REAL PROFESSIONAL EXPERIENCE */

  cubio: {

    type: "PROFESSIONAL EXPERIENCE",

    title: "CUBIO Innovation Hub",

    subtitle: "Business Strategy Analyst Intern · September – November 2024",

    body: `

      <p>
        I collaborated with a team on business strategy
        initiatives involving market research, operational
        analysis, and business planning.
      </p>

      ${metrics([
        { value: "30+", label: "Companies analyzed" },
        { value: "3", label: "Strategic recommendations" },
        { value: "3", label: "Business cases developed" }
      ])}

      <h3>Responsibilities and contributions</h3>

      <ul>

        <li>
          Analyzed market and operational data across
          more than 30 companies to identify growth
          opportunities and business challenges.
        </li>

        <li>
          Developed three business cases through market
          research, competitive analysis, and quantitative
          findings.
        </li>

        <li>
          Synthesized research into actionable strategic
          recommendations for stakeholders.
        </li>

        <li>
          Collaborated with team members to develop
          executive-facing presentations and recommendations.
        </li>

      </ul>

      <h3>Skills developed</h3>

      <p>
        Market research, competitive analysis, business
        strategy, quantitative analysis, collaboration,
        and executive communication.
      </p>

    `

  },

  /* SAP — PROFESSIONAL INITIATIVE */

  barcode: {

    type: "PROFESSIONAL PROJECT",

    title: "SAP Barcode Integration",

    subtitle: "Endress+Hauser · Enterprise Systems & Process Automation",

    body: `

      <h3>Business challenge</h3>

      <p>
        Manual processing within fulfillment workflows
        created additional administrative effort and
        opportunities for data entry errors.
      </p>

      <h3>My contribution</h3>

      <ul>

        <li>
          Evaluated existing workflows to identify
          opportunities for automation.
        </li>

        <li>
          Supported implementation of barcode scanning
          processes integrated with SAP.
        </li>

        <li>
          Coordinated communication between internal
          stakeholders and external software vendors.
        </li>

        <li>
          Supported working meetings to align requirements
          and workflow improvements.
        </li>

      </ul>

      ${metrics([
        { value: "75%", label: "Reduction in manual processing time" },
        { value: "SAP", label: "Enterprise systems integration" },
        { value: "ERP", label: "Fulfillment workflow improvement" }
      ])}

      <h3>Technical and business skills</h3>

      <p>
        SAP ERP, business process analysis, workflow
        automation, requirements evaluation, and
        stakeholder coordination.
      </p>

      ${note(
        "This was a real professional initiative completed during my Endress+Hauser internship."
      )}

    `

  },

  /* ANALYTICS — PROFESSIONAL INITIATIVE */

  analytics: {

    type: "PROFESSIONAL PROJECT",

    title: "Operational Analytics & Reporting",

    subtitle: "Endress+Hauser · Business Intelligence",

    body: `

      <h3>Business challenge</h3>

      <p>
        Operational reporting and expedited order
        management required better visibility into
        trends, bottlenecks, and performance indicators.
      </p>

      <h3>My contribution</h3>

      <ul>

        <li>
          Analyzed more than 120,000 SAP records to
          identify operational inefficiencies.
        </li>

        <li>
          Developed Power BI and Excel dashboards
          to automate reporting and improve KPI visibility.
        </li>

        <li>
          Translated analytical findings into practical
          recommendations for business stakeholders.
        </li>

      </ul>

      ${metrics([
        { value: "120K+", label: "SAP records analyzed" },
        { value: "25%", label: "Reduction in expedited orders" },
        { value: "40%", label: "Reduction in reporting time" }
      ])}

      <h3>Tools used</h3>

      <p>
        SAP data, Power BI, Microsoft Excel, VBA,
        data visualization, and operational analytics.
      </p>

      ${note(
        "The illustrations on this website are conceptual and do not reproduce internal company dashboards or data."
      )}

    `

  },

  /* RSM AUTOMATION — PROFESSIONAL INITIATIVE */

  automation: {

    type: "PROFESSIONAL PROJECT",

    title: "AI-Driven Data Transformation",

    subtitle: "RSM US LLP · Technology Risk Consulting",

    body: `

      <h3>Business challenge</h3>

      <p>
        Repetitive data preparation and transformation
        activities can create unnecessary manual effort
        within professional services workflows.
      </p>

      <h3>My contribution</h3>

      <ul>

        <li>
          Identified opportunities to improve operational
          efficiency through AI-driven automation.
        </li>

        <li>
          Developed and presented automation
          recommendations using a practical
          1,200-row data transformation demonstration.
        </li>

        <li>
          Demonstrated how the transformation could
          reduce processing time from hours to minutes.
        </li>

      </ul>

      ${metrics([
        { value: "1,200", label: "Rows in the demonstration" },
        { value: "Hours", label: "Previous processing time scale" },
        { value: "Minutes", label: "Demonstrated processing time scale" }
      ])}

      <h3>Capabilities demonstrated</h3>

      <p>
        AI automation, data transformation, process
        optimization, analytical problem solving,
        and presentation of technical recommendations.
      </p>

      ${note(
        "These results describe the automation demonstration, not a verified firm-wide production implementation. Confidential data and internal implementation details are excluded."
      )}

    `

  },

  /* TRAN SYSTEMS ADVISORY — INDEPENDENT BUSINESS */

  tsa: {

    type: "ENTREPRENEURSHIP & INDEPENDENT CONSULTING",

    title: "Tran Systems Advisory",

    subtitle: "Founder & Digital Portfolio Consultant · February – June 2026",

    body: `

      <p>
        I founded Tran Systems Advisory as an independent
        digital consulting business focused on helping
        clients establish a stronger professional presence
        through customized websites and portfolio solutions.
      </p>

      ${metrics([
        { value: "4+", label: "Customized client websites" },
        { value: "$500+", label: "Client engagements" },
        { value: "End-to-end", label: "Project ownership" }
      ])}

      <h3>Services and responsibilities</h3>

      <ul>

        <li>
          Worked directly with clients to understand
          their goals, requirements, and professional branding.
        </li>

        <li>
          Designed and developed responsive websites
          and personalized portfolio solutions.
        </li>

        <li>
          Managed client communication, project planning,
          revisions, deployment, and delivery.
        </li>

        <li>
          Applied digital strategy and technical
          development skills to real client engagements.
        </li>

      </ul>

      <h3>What I learned</h3>

      <p>
        Running an independent business gave me experience
        owning projects from beginning to end, translating
        client requirements into practical solutions,
        and balancing technical decisions with business goals.
      </p>

    `

  },

  /* META — ACADEMIC CASE STUDY */

  meta: {

    type: "ACADEMIC CASE STUDY",

    title: "Meta AI Strategy & Process Optimization",

    subtitle: "Risk & Process Improvement Analyst · October – November 2025",

    body: `

      <h3>Case objective</h3>

      <p>
        Our team evaluated opportunities to improve
        Meta's content moderation workflows through
        AI-enabled process optimization while maintaining
        human oversight and accountability.
      </p>

      <h3>Proposed approach</h3>

      <ul>

        <li>
          Conducted competitive and process analysis
          to identify operational bottlenecks.
        </li>

        <li>
          Developed three AI-driven recommendations
          targeting content moderation workflows.
        </li>

        <li>
          Evaluated a human-in-the-loop approach
          combining automation with human validation.
        </li>

      </ul>

      ${metrics([
        { value: "3", label: "AI-driven recommendations" },
        { value: "20%", label: "Projected backlog reduction" },
        { value: "AI", label: "Process optimization strategy" }
      ])}

      <h3>Skills applied</h3>

      <p>
        AI strategy, competitive analysis, risk assessment,
        process improvement, business planning,
        and collaborative problem solving.
      </p>

      ${note(
        "This was an academic case competition, not employment at Meta. The 20% backlog reduction is a projected outcome, not a measured implementation result."
      )}

    `

  },

  /* ABSA — LEADERSHIP EXPERIENCE */

  mentor: {

    type: "LEADERSHIP EXPERIENCE",

    title: "Asian Business Student Association",

    subtitle: "Professional Development Mentor · August 2026 – Present",

    body: `

      <p>
        As a professional development mentor, I support
        students as they navigate internship recruiting,
        résumé development, interview preparation,
        and professional growth.
      </p>

      ${metrics([
        { value: "18", label: "Students mentored" },
        { value: "10+", label: "Coaching sessions led" },
        { value: "20%", label: "Students securing internships" }
      ])}

      <h3>Mentorship responsibilities</h3>

      <ul>

        <li>
          Provide individualized résumé feedback
          and internship recruiting guidance.
        </li>

        <li>
          Lead coaching sessions focused on professional
          development and actionable recruiting strategies.
        </li>

        <li>
          Help students translate career interests
          into practical next steps.
        </li>

        <li>
          Share insights from my own internship and
          professional development experiences.
        </li>

      </ul>

      <h3>Why mentorship matters to me</h3>

      <p>
        I value being able to share what I've learned
        with other students and help them navigate
        opportunities that can shape their careers.
      </p>

    `

  }

};

/* ==========================================
   DIALOG MANAGEMENT
   ========================================== */

const detailDialog = $("#detailDialog");

const commandDialog = $("#commandDialog");

const imageDialog = $("#imageDialog");

const dialogs = $$(".dialog");

const dialogFocus = new WeakMap();

function openDialog(dialog) {

  if (!dialog || dialog.open) return;

  dialogs.forEach(other => {

    if (other !== dialog && other.open) {

      other.close();

    }

  });

  dialogFocus.set(dialog, document.activeElement);

  dialog.showModal();

  document.body.style.overflow = "hidden";

}

function closeDialog(dialog) {

  if (dialog?.open) {

    dialog.close();

  }

}

dialogs.forEach(dialog => {

  dialog.addEventListener("close", () => {

    const anotherOpen = dialogs.some(item => item.open);

    if (!anotherOpen) {

      document.body.style.overflow = "";

      const previous = dialogFocus.get(dialog);

      if (previous instanceof HTMLElement && previous.isConnected) {

        previous.focus({ preventScroll: true });

      }

    }

  });

  dialog.addEventListener("click", event => {

    if (event.target !== dialog) return;

    const rect = dialog.getBoundingClientRect();

    const outside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (outside) {

      closeDialog(dialog);

    }

  });

});

$$("[data-close]").forEach(button => {

  button.addEventListener("click", () => {

    closeDialog(
      document.getElementById(button.dataset.close)
    );

  });

});

/* ==========================================
   EXPERIENCE AND PROJECT POPUPS
   ========================================== */

function openDetail(key) {

  const content = details[key];

  if (!content || !detailDialog) return;

  $("#detailType").textContent = content.type;

  $("#detailTitle").textContent = content.title;

  $("#detailSubtitle").textContent = content.subtitle;

  $("#detailBody").innerHTML = content.body;

  openDialog(detailDialog);

  detailDialog.scrollTop = 0;

  $("[data-close]", detailDialog)?.focus();

}

$$("[data-detail]").forEach(button => {

  button.addEventListener("click", () => {

    openDetail(button.dataset.detail);

  });

});

/* ==========================================
   PHOTO LIGHTBOX
   ========================================== */

$$("[data-image]").forEach(button => {

  button.addEventListener("click", () => {

    if (!imageDialog) return;

    const image = $("#largeImage");

    const caption = button.dataset.caption || "";

    image.src = button.dataset.image;

    image.alt = caption;

    $("#imageCaption").textContent = caption;

    openDialog(imageDialog);

  });

});

/* ==========================================
   TOAST NOTIFICATIONS
   ========================================== */

const toast = $("#toast");

let toastTimer;

function showToast(message) {

  if (!toast) return;

  clearTimeout(toastTimer);

  toast.textContent = message;

  toast.classList.add("show");

  toastTimer = setTimeout(() => {

    toast.classList.remove("show");

  }, 3000);

}

/* ==========================================
   COPY EMAIL
   ========================================== */

async function copyEmail() {

  try {

    await navigator.clipboard.writeText(CONFIG.email);

    showToast("✓ Email copied to clipboard");

  } catch {

    showToast(CONFIG.email);

  }

}

$("#copyEmail")?.addEventListener("click", copyEmail);

/* ==========================================
   QUICK COMMAND PALETTE
   ========================================== */

const commandButton = $("#commandButton");

const commandSearch = $("#commandSearch");

const commandResults = $("#commandResults");

const noCommands = $("#noCommands");

const commandItems = $$("[data-command]");

let selectedCommand = 0;

function visibleCommands() {

  return commandItems.filter(item => !item.hidden);

}

function highlightCommand(index, scroll = false) {

  const items = visibleCommands();

  if (!items.length) {

    selectedCommand = 0;

    return;

  }

  selectedCommand = (
    index + items.length
  ) % items.length;

  commandItems.forEach(item => {

    item.classList.remove("selected");

  });

  const selected = items[selectedCommand];

  selected.classList.add("selected");

  if (scroll) {

    selected.scrollIntoView({
      block: "nearest"
    });

  }

}

function searchCommands(query = "") {

  const search = query.trim().toLowerCase();

  commandItems.forEach(item => {

    item.hidden = !item.textContent
      .toLowerCase()
      .includes(search);

  });

  if (noCommands) {

    noCommands.hidden = visibleCommands().length > 0;

  }

  highlightCommand(0);

}

function openCommands() {

  if (!commandDialog || !commandSearch) return;

  closeMenu();

  commandSearch.value = "";

  searchCommands("");

  openDialog(commandDialog);

  if (commandResults) {

    commandResults.scrollTop = 0;

  }

  commandSearch.focus();

}

function executeCommand(command) {

  closeDialog(commandDialog);

  switch (command) {

    case "resume":

      window.open(
        CONFIG.resume,
        "_blank",
        "noopener,noreferrer"
      );

      break;

    case "linkedin":

      window.open(
        CONFIG.linkedin,
        "_blank",
        "noopener,noreferrer"
      );

      break;

    case "github":

      window.open(
        CONFIG.github,
        "_blank",
        "noopener,noreferrer"
      );

      break;

    case "email":

      copyEmail();

      break;

    case "theme":

      toggleTheme();

      showToast("Color theme updated");

      break;

    default: {

      const section = document.getElementById(command);

      if (section) {

        requestAnimationFrame(() => {

          section.scrollIntoView({
            behavior: reducedMotion ? "instant" : "smooth",
            block: "start"
          });

          history.replaceState(
            null,
            "",
            "#" + command
          );

        });

      }

    }

  }

}

commandButton?.addEventListener("click", openCommands);

commandSearch?.addEventListener("input", event => {

  searchCommands(event.target.value);

});

commandItems.forEach(button => {

  button.addEventListener("click", () => {

    executeCommand(button.dataset.command);

  });

  button.addEventListener("mouseenter", () => {

    const index = visibleCommands().indexOf(button);

    if (index >= 0) {

      highlightCommand(index);

    }

  });

});

commandDialog?.addEventListener("keydown", event => {

  const items = visibleCommands();

  if (!items.length) return;

  if (event.key === "ArrowDown") {

    event.preventDefault();

    highlightCommand(selectedCommand + 1, true);

  }

  if (event.key === "ArrowUp") {

    event.preventDefault();

    highlightCommand(selectedCommand - 1, true);

  }

  if (
    event.key === "Enter" &&
    event.target === commandSearch
  ) {

    event.preventDefault();

    executeCommand(
      items[selectedCommand].dataset.command
    );

  }

});

/* GLOBAL KEYBOARD SHORTCUTS */

document.addEventListener("keydown", event => {

  if (
    (event.metaKey || event.ctrlKey) &&
    event.key.toLowerCase() === "k"
  ) {

    event.preventDefault();

    if (commandDialog?.open) {

      closeDialog(commandDialog);

    } else {

      openCommands();

    }

  }

  if (event.key === "Escape") {

    closeMenu();

  }

});

/* ==========================================
   SCROLL PROGRESS & ACTIVE NAVIGATION
   ========================================== */

const scrollProgress = $("#scrollProgress");

const backTop = $("#backTop");

const navLinks = $$(".desktop-nav a");

const navSections = navLinks
  .map(link => {

    return document.getElementById(
      link.getAttribute("href").slice(1)
    );

  })
  .filter(Boolean);

let scrollScheduled = false;

function updateScroll() {

  const position = window.scrollY;

  const scrollable =
    document.documentElement.scrollHeight -
    window.innerHeight;

  const progress = scrollable > 0

    ? (position / scrollable) * 100

    : 0;

  if (scrollProgress) {

    scrollProgress.style.width =
      Math.min(100, Math.max(0, progress)) + "%";

  }

  if (backTop) {

    backTop.hidden = position < 600;

  }

  let currentSection = "";

  navSections.forEach(section => {

    if (section.getBoundingClientRect().top <= 170) {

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

  scrollScheduled = false;

}

function scheduleScrollUpdate() {

  if (!scrollScheduled) {

    scrollScheduled = true;

    requestAnimationFrame(updateScroll);

  }

}

window.addEventListener(
  "scroll",
  scheduleScrollUpdate,
  { passive: true }
);

window.addEventListener(
  "resize",
  scheduleScrollUpdate
);

backTop?.addEventListener("click", () => {

  window.scrollTo({

    top: 0,

    behavior: reducedMotion ? "instant" : "smooth"

  });

});

updateScroll();

/* ==========================================
   IMAGE ERROR HANDLING
   ========================================== */

$$("img").forEach(image => {

  if (image.id === "largeImage") return;

  function handleImageError() {

    const parent = image.parentElement;

    if (!parent) return;

    image.hidden = true;

    const placeholder = document.createElement("div");

    placeholder.textContent = image.alt || "Image unavailable";

    placeholder.style.cssText = `
      display: grid;
      place-items: center;
      min-height: 200px;
      padding: 25px;
      text-align: center;
      color: var(--muted);
      background: var(--surface-raised);
      font-size: 13px;
    `;

    if (!parent.querySelector(".image-placeholder")) {

      placeholder.className = "image-placeholder";

      parent.appendChild(placeholder);

    }

  }

  image.addEventListener("error", handleImageError);

  if (image.complete && image.naturalWidth === 0) {

    handleImageError();

  }

});

/* ==========================================
   APPLICATION READY
   ========================================== */

console.info(
  "%c Brandon Tran — Professional Portfolio ",
  "background:#111113;color:#6ee7b7;padding:8px 12px;border-radius:5px;font-weight:bold;"
);
