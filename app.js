let portfolio = {
  name: "",
  location: "",
  email: "",
  phone: "",
  github: "",
  linkedin:"",
  photo: "",
  bio: "",

  education: [],

  skills: [],

  projects: [],

  certificates: [],

  interests: [],

  template: "minimal"
};


/* =========================
   BASIC FUNCTIONS
========================= */

function $(id) {
  return document.getElementById(id);
}


function escapeHTML(value) {

  if (!value) return "";

  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}


/* =========================
   SAVE / LOAD
========================= */

function savePortfolio() {

  localStorage.setItem(
    "careerforgePortfolio",
    JSON.stringify(portfolio)
  );

  $("saveStatus").textContent = "Saved ✓";
}


function loadPortfolio() {

  const saved =
    localStorage.getItem("careerforgePortfolio");

  if (!saved) return;

  try {

    const data = JSON.parse(saved);

    portfolio = {
      ...portfolio,
      ...data
    };

  } catch (error) {

    console.log("Could not load saved portfolio.");

  }
}


/* =========================
   BASIC INPUTS
========================= */

const basicInputs = [
  "name",
  "location",
  "email",
  "phone",
  "github",
  "linkedin",
  "photo",
  "bio"
];


function connectInputs() {

  basicInputs.forEach(function(id) {

    const element = $(id);

    element.value = portfolio[id] || "";

    element.addEventListener("input", function() {

      portfolio[id] = element.value;

      savePortfolio();

      renderPreview();

      updateProgress();

    });

  });

}


/* =========================
   EDUCATION
========================= */

function addEducation(data = {}) {

  portfolio.education.push({

    institution: data.institution || "",

    degree: data.degree || "",

    field: data.field || "",

    start: data.start || "",

    end: data.end || ""

  });

  renderEducation();

  savePortfolio();

  renderPreview();

  updateProgress();
}


function renderEducation() {

  const container = $("educationList");

  container.innerHTML = "";

  portfolio.education.forEach(function(item, index) {

    const div = document.createElement("div");

    div.className = "education-item";

    div.innerHTML = `

      <div class="item-header">

        <strong>Education ${index + 1}</strong>

        <button
          class="remove"
          onclick="removeEducation(${index})">
          Remove
        </button>

      </div>

      <div class="item-grid">

        <label>
          Institution

          <input
            value="${escapeHTML(item.institution)}"
            oninput="updateEducation(${index}, 'institution', this.value)">
        </label>

        <label>
          Degree / Class

          <input
            value="${escapeHTML(item.degree)}"
            oninput="updateEducation(${index}, 'degree', this.value)">
        </label>

        <label>
          Field

          <input
            value="${escapeHTML(item.field)}"
            oninput="updateEducation(${index}, 'field', this.value)">
        </label>

        <label>
          Start Year

          <input
            value="${escapeHTML(item.start)}"
            oninput="updateEducation(${index}, 'start', this.value)">
        </label>

        <label>
          End Year

          <input
            value="${escapeHTML(item.end)}"
            oninput="updateEducation(${index}, 'end', this.value)">
        </label>

      </div>
    `;

    container.appendChild(div);

  });

}


function updateEducation(index, key, value) {

  portfolio.education[index][key] = value;

  savePortfolio();

  renderPreview();

  updateProgress();

}


function removeEducation(index) {

  portfolio.education.splice(index, 1);

  renderEducation();

  savePortfolio();

  renderPreview();

  updateProgress();

}


/* =========================
   SKILLS
========================= */

function addSkill() {

  const input = $("skillInput");

  const skill = input.value.trim();

  if (!skill) return;

  if (!portfolio.skills.includes(skill)) {

    portfolio.skills.push(skill);

  }

  input.value = "";

  renderSkills();

  savePortfolio();

  renderPreview();

  updateProgress();

}


function renderSkills() {

  const container = $("skillsContainer");

  container.innerHTML = "";

  portfolio.skills.forEach(function(skill, index) {

    const tag = document.createElement("span");

    tag.className = "tag";

    tag.innerHTML = `
      ${escapeHTML(skill)}
      <button onclick="removeSkill(${index})">×</button>
    `;

    container.appendChild(tag);

  });

}


function removeSkill(index) {

  portfolio.skills.splice(index, 1);

  renderSkills();

  savePortfolio();

  renderPreview();

  updateProgress();

}


/* =========================
   INTERESTS
========================= */

function addInterest() {

  const input = $("interestInput");

  const interest = input.value.trim();

  if (!interest) return;

  if (!portfolio.interests.includes(interest)) {

    portfolio.interests.push(interest);

  }

  input.value = "";

  renderInterests();

  savePortfolio();

  renderPreview();

}


function renderInterests() {

  const container = $("interestContainer");

  container.innerHTML = "";

  portfolio.interests.forEach(function(interest, index) {

    const tag = document.createElement("span");

    tag.className = "tag";

    tag.innerHTML = `
      ${escapeHTML(interest)}
      <button onclick="removeInterest(${index})">×</button>
    `;

    container.appendChild(tag);

  });

}


function removeInterest(index) {

  portfolio.interests.splice(index, 1);

  renderInterests();

  savePortfolio();

  renderPreview();

}


/* =========================
   PROJECTS
========================= */

function addProject(data = {}) {

  portfolio.projects.push({

    name: data.name || "",

    description: data.description || "",

    tech: data.tech || "",

    github: data.github || "",

    demo: data.demo || "",

    image: data.image || ""

  });

  renderProjects();

  savePortfolio();

  renderPreview();

  updateProgress();

}


function renderProjects() {

  const container = $("projectList");

  container.innerHTML = "";

  portfolio.projects.forEach(function(project, index) {

    const div = document.createElement("div");

    div.className = "project-item";

    div.innerHTML = `

      <div class="item-header">

        <strong>Project ${index + 1}</strong>

        <button
          class="remove"
          onclick="removeProject(${index})">
          Remove
        </button>

      </div>

      <div class="item-grid">

        <label class="full">
          Project Name

          <input
            value="${escapeHTML(project.name)}"
            oninput="updateProject(${index}, 'name', this.value)">
        </label>

        <label class="full">
          Description

          <textarea
            rows="3"
            oninput="updateProject(${index}, 'description', this.value)">${escapeHTML(project.description)}</textarea>
        </label>

        <label class="full">
          Technologies

          <input
            value="${escapeHTML(project.tech)}"
            placeholder="Java, HTML, CSS"
            oninput="updateProject(${index}, 'tech', this.value)">
        </label>

        <label>
          GitHub

          <input
            value="${escapeHTML(project.github)}"
            oninput="updateProject(${index}, 'github', this.value)">
        </label>

        <label>
          Live Demo

          <input
            value="${escapeHTML(project.demo)}"
            oninput="updateProject(${index}, 'demo', this.value)">
        </label>

      </div>
    `;

    container.appendChild(div);

  });

}


function updateProject(index, key, value) {

  portfolio.projects[index][key] = value;

  savePortfolio();

  renderPreview();

  updateProgress();

}


function removeProject(index) {

  portfolio.projects.splice(index, 1);

  renderProjects();

  savePortfolio();

  renderPreview();

  updateProgress();

}


/* =========================
   CERTIFICATES
========================= */
function addCertificate(data = {}) {

  portfolio.certificates.push({

    name: data.name || "",

    issuer: data.issuer || "",

    date: data.date || "",

    photo: data.photo || ""

  });

  renderCertificates();

  savePortfolio();

  renderPreview();

  updateProgress();

}


function handleCertificatePhoto(index, file) {

  if (!file) return;

  const reader = new FileReader();

  reader.onload = function(event) {

    portfolio.certificates[index].photo =
      event.target.result;

    savePortfolio();

    renderCertificates();

    renderPreview();

    updateProgress();

  };

  reader.readAsDataURL(file);

}
function renderCertificates() {

  const container = $("certificateList");

  container.innerHTML = "";

  portfolio.certificates.forEach(function(cert, index) {

    const div = document.createElement("div");

    div.className = "certificate-item";

    div.innerHTML = `

      <div class="item-header">

        <strong>Certificate ${index + 1}</strong>

        <button
          class="remove"
          onclick="removeCertificate(${index})">
          Remove
        </button>

      </div>

      <div class="item-grid">

        <label class="full">
          Certificate / Degree Name

          <input
            value="${escapeHTML(cert.name)}"
            oninput="updateCertificate(${index}, 'name', this.value)">
        </label>

        <label>
          Issuing Organization

          <input
            value="${escapeHTML(cert.issuer)}"
            oninput="updateCertificate(${index}, 'issuer', this.value)">
        </label>

        <label>
          Date

          <input
            value="${escapeHTML(cert.date)}"
            oninput="updateCertificate(${index}, 'date', this.value)">
        </label>

        <label class="full">
          Photo of Degree / Certificate (Optional)

          <input
            type="file"
            accept="image/*"
            onchange="handleCertificatePhoto(${index}, this.files[0])">

        </label>

        ${
          cert.photo
          ?
          `<small>Certificate photo added ✓</small>`
          :
          ""
        }

      </div>
    `;

    container.appendChild(div);

  });

}


function updateCertificate(index, key, value) {

  portfolio.certificates[index][key] = value;

  savePortfolio();

  renderPreview();

  updateProgress();

}


function removeCertificate(index) {

  portfolio.certificates.splice(index, 1);

  renderCertificates();

  savePortfolio();

  renderPreview();

  updateProgress();

}


/* =========================
   TEMPLATE
========================= */

function changeTemplate(template, button) {

  portfolio.template = template;

  document
    .querySelectorAll(".template")
    .forEach(function(btn) {

      btn.classList.remove("active");

    });

  button.classList.add("active");

  savePortfolio();

  renderPreview();

}


/* =========================
   PREVIEW
========================= */

function renderPreview() {

  const preview = $("portfolioPreview");

  preview.className =
    "portfolio-preview " + portfolio.template;


  /* PROFILE PHOTO */

  let photoHTML = "";

  if (portfolio.photo) {

    photoHTML = `
      <img
        class="profile-photo"
        src="${escapeHTML(portfolio.photo)}"
        alt="Profile photo">
    `;

  } else {

    const firstLetter =
      portfolio.name
        ? portfolio.name.charAt(0).toUpperCase()
        : "S";

    photoHTML = `
      <div class="profile-placeholder">
        ${firstLetter}
      </div>
    `;

  }


  /* LINKS */

  let linksHTML = "";

  if (portfolio.github) {

    linksHTML += `
      <a href="${safeURL(portfolio.github)}" target="_blank">
        GitHub
      </a>
    `;

  }


  /* EDUCATION */

  let educationHTML = "";

  if (portfolio.education.length > 0) {

    educationHTML = `
      <section class="portfolio-section">

        <h3>Education</h3>

        ${portfolio.education.map(function(e) {

          return `
            <div class="portfolio-entry">

              <strong>
                ${escapeHTML(e.degree)}
              </strong>

              <small>
                ${escapeHTML(e.institution)}
                ${e.field ? " • " + escapeHTML(e.field) : ""}
              </small>

              <small>
                ${escapeHTML(e.start)}
                ${e.end ? " - " + escapeHTML(e.end) : ""}
              </small>

            </div>
          `;

        }).join("")}

      </section>
    `;

  }


  /* SKILLS */

  let skillsHTML = "";

  if (portfolio.skills.length > 0) {

    skillsHTML = `
      <section class="portfolio-section">

        <h3>Skills</h3>

        <div class="portfolio-tags">

          ${portfolio.skills.map(function(skill) {

            return `
              <span class="portfolio-tag">
                ${escapeHTML(skill)}
              </span>
            `;

          }).join("")}

        </div>

      </section>
    `;

  }


  /* PROJECTS */

  let projectsHTML = "";

  if (portfolio.projects.length > 0) {

    projectsHTML = `
      <section class="portfolio-section">

        <h3>Projects</h3>

        ${portfolio.projects.map(function(project) {

          let projectLinks = "";

          if (project.github) {

            projectLinks += `
              <a
                href="${safeURL(project.github)}"
                target="_blank">
                GitHub
              </a>
            `;

          }

          if (project.demo) {

            projectLinks += `
              <a
                href="${safeURL(project.demo)}"
                target="_blank">
                Live Demo
              </a>
            `;

          }

          return `
            <div class="portfolio-entry">

              <strong>
                ${escapeHTML(project.name)}
              </strong>

              <small>
                ${escapeHTML(project.tech)}
              </small>

              <p>
                ${escapeHTML(project.description)}
              </p>

              <div class="portfolio-links">
                ${projectLinks}
              </div>

            </div>
          `;

        }).join("")}

      </section>
    `;

  }


  /* CERTIFICATES */

  let certificatesHTML = "";

  if (portfolio.certificates.length > 0) {

    certificatesHTML = `
      <section class="portfolio-section">

        <h3>Certificates</h3>

        ${portfolio.certificates.map(function(cert) {

          return `
            <div class="portfolio-entry">

              <strong>
                ${escapeHTML(cert.name)}
              </strong>

              <small>
                ${escapeHTML(cert.issuer)}
                ${cert.date ? " • " + escapeHTML(cert.date) : ""}
              </small>

              ${
                cert.photo
                ?
                `<div class="certificate-photo">
                  <img
                    src="${escapeHTML(cert.photo)}"
                    alt="Certificate">
                </div>`
                :
                ""
              }

            </div>
          `;

        }).join("")}

      </section>
    `;

  }


  /* INTERESTS */

  let interestsHTML = "";

  if (portfolio.interests.length > 0) {

    interestsHTML = `
      <section class="portfolio-section">

        <h3>Interests</h3>

        <div class="portfolio-tags">

          ${portfolio.interests.map(function(interest) {

            return `
              <span class="portfolio-tag">
                ${escapeHTML(interest)}
              </span>
            `;

          }).join("")}

        </div>

      </section>
    `;

  }


  /* FINAL PREVIEW */

  preview.innerHTML = `

    <div class="portfolio-head">

      ${photoHTML}

      <div>

        <h1 class="portfolio-name">
          ${escapeHTML(portfolio.name || "Your Name")}
        </h1>

        <div class="portfolio-location">
          ${escapeHTML(portfolio.location || "Your Location")}
        </div>

        <p class="portfolio-bio">
          ${escapeHTML(
            portfolio.bio ||
            "Your professional introduction will appear here."
          )}
        </p>

        <div class="portfolio-links">
          ${linksHTML}
        </div>

      </div>

    </div>

    ${educationHTML}

    ${skillsHTML}

    ${projectsHTML}

    ${certificatesHTML}

    ${interestsHTML}

  `;

}


/* =========================
   PROGRESS
========================= */

function updateProgress() {

  let completed = 0;

  let total = 6;


  if (portfolio.name.trim()) completed++;

  if (portfolio.bio.trim()) completed++;

  if (portfolio.education.length > 0) completed++;

  if (portfolio.skills.length > 0) completed++;

  if (portfolio.projects.length > 0) completed++;

  if (
  portfolio.email.trim() ||
  portfolio.github.trim()
) {

  completed++;

}
  const percentage =
    Math.round((completed / total) * 100);


  $("progressBar").style.width =
    percentage + "%";

  $("progressText").textContent =
    percentage + "%";

}


/* =========================
   RESET
========================= */

function resetPortfolio() {

  const confirmed =
    confirm(
      "Are you sure you want to delete your portfolio?"
    );

  if (!confirmed) return;


  portfolio = {

    name: "",
    location: "",
    email: "",
    phone: "",
    github: "",
    photo: "",
    bio: "",

    education: [],

    skills: [],

    projects: [],

    certificates: [],

    interests: [],

    template: "minimal"

  };


  localStorage.removeItem(
    "careerforgePortfolio"
  );


  basicInputs.forEach(function(id) {

    $(id).value = "";

  });


  renderEverything();

}


/* =========================
   DEMO
========================= */

function loadDemo() {

  portfolio = {

    name: "Shravan Jalwadi",

    location: "India",

    email: "student@example.com",

    phone: "",

    github: "https://github.com/",

    photo: "",

    bio:
      "Student interested in technology, engineering and building useful projects.",

    education: [

      {

        institution: "Your School / College",

        degree: "Class 12",

        field: "Science",

        start: "2025",

        end: "2027"

      }

    ],

    skills: [

      "Java",

      "Problem Solving",

      "HTML",

      "CSS"

    ],

    projects: [

      {

        name: "Password Strength Checker",

        description:
          "A simple application that evaluates password strength using multiple conditions.",

        tech: "Java",

        github: "",

        demo: "",

        image: ""

      }

    ],

    certificates: [

      {

        name: "Example Certificate",

        issuer: "Online Platform",

        date: "2026",

        link: ""

      }

    ],

    interests: [

      "Technology",

      "Robotics",

      "Programming"

    ],

    template: "tech"

  };


  renderEverything();

  scrollToBuilder();

}


/* =========================
   PRINT
========================= */

function printPortfolio() {

  window.print();

}


/* =========================
   SCROLL
========================= */

function scrollToBuilder() {

  document
    .getElementById("builder")
    .scrollIntoView({
      behavior: "smooth"
    });

}


/* =========================
   URL SAFETY
========================= */

function safeURL(url) {

  if (!url) return "#";

  if (
    url.startsWith("http://") ||
    url.startsWith("https://")
  ) {

    return url;

  }

  return "#";

}


/* =========================
   RENDER EVERYTHING
========================= */

function renderEverything() {

  connectInputs();

  renderEducation();

  renderSkills();

  renderProjects();

  renderCertificates();

  renderInterests();

  renderPreview();

  updateProgress();


  document
    .querySelectorAll(".template")
    .forEach(function(button) {

      button.classList.toggle(
        "active",
        button.textContent.toLowerCase()
          === portfolio.template
      );

    });

}
 /* =========================
   PORTFOLIO PURPOSE
========================= */
let portfolioPurpose = "";
let degreeType = "";


function selectPurpose(purpose) {

  portfolioPurpose = purpose;

  const degreeOptions = $("degreeOptions");
  const educationSection = $("educationSection");
  const linkedinField = $("linkedinField");

  if (purpose === "degree") {

    // Show Bachelor's / Master's choices
    degreeOptions.style.display = "block";

    // LinkedIn is not needed for degree portfolios
    linkedinField.style.display = "none";

    // Education depends on Bachelor's / Master's selection
    if (degreeType === "masters") {

      educationSection.style.display = "block";

    } else {

      educationSection.style.display = "none";

    }

  }

  else if (purpose === "job") {

    // Hide degree choices
    degreeOptions.style.display = "none";

    // Job portfolio uses both LinkedIn and Education
    linkedinField.style.display = "block";
    educationSection.style.display = "block";

    degreeType = "";

  }

  renderPreview();
  updateProgress();

}


function selectDegree(degree) {

  degreeType = degree;

  const educationSection = $("educationSection");
  const linkedinField = $("linkedinField");

  // LinkedIn is hidden for both Bachelor's and Master's
  linkedinField.style.display = "none";


  if (degree === "bachelors") {

    educationSection.style.display = "none";

  }

  else if (degree === "masters") {

    educationSection.style.display = "block";

  }


  // Highlight selected degree
  document
    .querySelectorAll("#degreeOptions .btn")
    .forEach(function(button) {

      button.classList.remove("selected");

    });


  const selectedButton =
    document.querySelector(
      `#degreeOptions .btn[onclick="selectDegree('${degree}');"]`
    );


  if (selectedButton) {

    selectedButton.classList.add("selected");

  }


  renderPreview();
  updateProgress();

}

/* =========================
   START APP
========================= */

document.addEventListener(
  "DOMContentLoaded",
  function() {

    loadPortfolio();

    renderEverything();

  }
);