// ==========================================================================
// Mobile Navigation Menu Toggle
// ==========================================================================
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = navToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });
}

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = navToggle.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });
});

// ==========================================================================
// Scroll Effects & Active Navigation Highlight
// ==========================================================================
const header = document.querySelector('.header');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    // Header scrolled background appearance
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Active link highlighting based on scroll position
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Set current year in footer
document.getElementById('current-year').textContent = new Date().getFullYear();

// ==========================================================================
// Subtitle Typewriter Effect
// ==========================================================================
const typedTextSpan = document.querySelector('.typed-text');
const textArray = ["Full-Stack Applications.", "Mobile Development.", "Problem Solving.", "AI Integrations."];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000;
let textArrayIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < textArray[textArrayIndex].length) {
        if(!typedTextSpan.classList.contains("typing")) typedTextSpan.classList.add("typing");
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
    } else {
        typedTextSpan.classList.remove("typing");
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    } else {
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 500);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    if(textArray.length) setTimeout(type, newTextDelay + 250);
});


// ==========================================================================
// Interactive Case Study Modal System
// ==========================================================================
const caseStudiesData = {
    "python-compiler": {
        title: "Pynapple — Online Python IDE",
        github: "https://github.com/adhithyan-pradeep/Python-Compiler",
        timeline: "Jun 2026 - Present",
        role: "Solo Developer",
        industry: "Education / Software Utilities",
        tech: "React.js, JavaScript, Compiler APIs",
        problem: "Computer science peers and Python beginners frequently struggle with setting up local dev environments, installing Python paths, and managing terminal executions. I wanted a zero-setup alternative.",
        solution: "I built a web editor interface in React that logs and validates code inputs on the frontend, routes compile requests securely to an online compiler backend engine, parses the returned STDOUT or compiler warnings, and presents it in a console wrapper on the page.",
        results: "Allows learners to run basic loops and scripts instantly with zero dependencies. Fast compilation turnaround in under 0.5s. <!-- FILL ME: [e.g. Scored 100+ views from fellow students] -->"
    },
    "html-tester": {
        title: "HTML Runner — Web Playground",
        github: "https://github.com/adhithyan-pradeep/HTML-tester",
        timeline: "Jun 2026",
        role: "Solo Developer",
        industry: "Development Utilities",
        tech: "HTML5, CSS3, JavaScript, IFrame Sandboxes",
        problem: "Manually opening a new text document, writing HTML/CSS markup, saving it locally, and refreshing the browser file system to verify simple layout tweaks is slow and tedious.",
        solution: "I created a split-pane, web-based playground. Text modifications inside input blocks are captured programmatically and dynamically injected into a sandboxed iframe window using inline blobs and document writers on keyup events.",
        results: "Instant interactive hot-reloading with zero compilation latency, making sandbox testing and element verification extremely fast and portable."
    },
    "restauranttest": {
        title: "restauranttest Case Study",
        github: "https://github.com/adhithyan-pradeep/restauranttest",
        timeline: "<!-- FILL ME: [e.g., 3 Weeks - Jan 2025] -->",
        role: "Frontend Developer (Practice)",
        industry: "E-Commerce / Food Service",
        tech: "React, JavaScript, CSS3, Vercel",
        problem: "Learning modern virtual DOM concepts, component architectures, and dynamic state bindings required building a complex interface with real-time UI components.",
        solution: "I built a restaurant menu catalog, tracking item clicks, updating shopping cart listings, and calculating bills. I also integrated mock tables and booking state arrays.",
        results: "Gained proficiency in React component organization, prop-drilling solutions, state hooks, and deployed the production build to Vercel. <!-- FILL ME: [e.g., Achieved high mobile Lighthouse performance score] -->"
    },
    "codelockquest": {
        title: "CodeLockQuest Case Study",
        github: "https://github.com/adhithyan-pradeep/CodeLockQuest",
        timeline: "BTech CSE College Project (Sem 3)",
        role: "Lead Mobile Developer",
        industry: "Mobile Gamification / Education",
        tech: "Android SDK, Java, XML, Gradle",
        problem: "Traditional MCQ exams and code assessments in college can feel dry and fail to motivate students to think logically or solve coding puzzles enthusiastically.",
        solution: "We designed an Android mobile quiz game centered on logic and coding challenges. Correctly solving structural coding riddles generates level keys, which unlock subsequently harder logical quests.",
        results: "Presented successfully as a BTech CS college project. Scored grading: <!-- FILL ME: [e.g. A+ / 10 out of 10] -->. Tested and run on multiple Android emulators and physical devices."
    },
    "finance-tracker": {
        title: "Personal Finance Tracker Case Study",
        github: "https://github.com/adhithyan-pradeep/Personal-Finance-Tracker",
        timeline: "Jun 2024",
        role: "Solo Developer",
        industry: "Personal Finance / Productivity",
        tech: "Python, CLI formatting, File I/O (CSV)",
        problem: "Modern finance applications require linking sensitive bank accounts or syncing personal transactions to cloud databases, compromising personal data privacy.",
        solution: "I developed a local terminal utility in Python. It accepts command line inputs, logs expenses or income, tags entries by category, checks budget limits locally, and reads/writes transactions to encrypted/CSV files.",
        results: "Keeps financial logs completely offline, private, and lightweight. Provides instant expense summaries via CLI visualizations. <!-- FILL ME: [e.g. Checked and managed personal daily expenses for 6 months] -->"
    }
};

const modal = document.getElementById('case-study-modal');
const modalBody = document.getElementById('modal-body-content');

function openCaseStudy(projectId) {
    const data = caseStudiesData[projectId];
    if (!data) return;

    modalBody.innerHTML = `
        <div class="cs-meta-grid">
            <div class="cs-meta-item">
                <h5>Timeline</h5>
                <p>${data.timeline}</p>
            </div>
            <div class="cs-meta-item">
                <h5>Role</h5>
                <p>${data.role}</p>
            </div>
            <div class="cs-meta-item">
                <h5>Industry</h5>
                <p>${data.industry}</p>
            </div>
            <div class="cs-meta-item">
                <h5>Technologies</h5>
                <p>${data.tech}</p>
            </div>
        </div>

        <div class="cs-section">
            <h4><i class="fa-solid fa-circle-question"></i> The Challenge</h4>
            <p>${data.problem}</p>
        </div>

        <div class="cs-section">
            <h4><i class="fa-solid fa-gears"></i> Technical Solution</h4>
            <p>${data.solution}</p>
        </div>

        <div class="cs-section">
            <h4><i class="fa-solid fa-circle-check"></i> Measurable Outcomes</h4>
            <p>${data.results}</p>
        </div>

        <div class="cs-section" style="margin-bottom: 0;">
            <a href="${data.github}" target="_blank" class="btn btn-primary" style="margin-top: 1rem;"><i class="fa-brands fa-github"></i> Inspect Codebase</a>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Disable background scrolling
}

function closeCaseStudy() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Enable background scrolling
}

// Close modal on Escape key press
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeCaseStudy();
    }
});
