//const heading = document.querySelector("h1");

//console.log(heading);
//heading.textContent = "Welcome to My Portfolio";

//const name = "Ugochukwu Emmanuel";
//const profession = "Web Developer";

//console.log(name);
//console.log(profession);


//const heading = document.querySelector("h1");

//heading.textContent = name;

//function changHeading() {
  // const heading = document.querySelector('h1');
   // heading.textContent = "I am learning Web Development";
//}
//changHeading();

//const welcomeButton = document.querySelector("#welcomeButton");

//welcomeButton.addEventListener("click", function () {
  //  console.log("The button was clicked!");
//});





// ========================================
// PROJECTS
// ========================================

const projects = [
    {
        name: "Personal Portfolio Website",
        description: "A responsive portfolio website showcasing my skills and projects.",
        technologies: ["HTML", "CSS", "JavaScript"],
        image: "images/portfolio.jpg",
        github: "https://github.com/Ugochukwu-Emmanuel/portfolio",
        demo: "#",
        status: "live"
    },

    {
        name: "Calculator App",
        description: "A simple calculator for performing basic mathematical operations.",
        technologies: ["HTML", "CSS", "JavaScript"],
        image: "images/calculator.jpg",
        github: "https://github.com/Ugochukwu-Emmanuel/calculator-app",
        demo: "https://ugochukwu-emmanuel.github.io/calculator-app/",
        status: "live"
    },

    {
        name: "Task Manager",
        description: "A full stack task management application for creating, tracking, and organizing daily tasks, with a React front end and a Node.js/Express REST API backed by MySQL.",
        technologies: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express", "MySQL"],
        image: "images/task-manager.jpg",
        github: "https://github.com/Ugochukwu-Emmanuel/task-manager",
        demo: "https://ugo-taskmanager.vercel.app",
        status: "live"
    }
];

const projectsContainer = document.querySelector("#projectsContainer");

for (const project of projects) {

    const article = document.createElement("article");

    const image = document.createElement("img");

    image.src = project.image;
    image.alt = `${project.name} project preview`;

    article.appendChild(image);

    const title = document.createElement("h3");
    title.textContent = project.name;

    const description = document.createElement("p");
    description.textContent = project.description;

    const technologyList = document.createElement("ul");

    for (const technology of project.technologies) {

        const technologyItem = document.createElement("li");
        technologyItem.textContent = technology;

        technologyList.appendChild(technologyItem);
    }

    article.appendChild(title);

    // Show a small badge for projects that aren't finished/deployed yet.
    if (project.status === "in-progress") {

        const badge = document.createElement("span");
        badge.textContent = "In Progress";
        badge.classList.add("status-badge");

        article.appendChild(badge);

    }

    article.appendChild(description);
    article.appendChild(technologyList);

    const projectLinks = document.createElement("div");

    projectLinks.classList.add("project-links");

    // Only show a "GitHub" link once the project's repo is real and public.
    // In-progress projects don't have a working repo to send people to yet.
    if (project.status === "live") {

        const githubLink = document.createElement("a");

        githubLink.href = project.github;
        githubLink.textContent = "GitHub";

        githubLink.target = "_blank";
        githubLink.rel = "noopener noreferrer";

        githubLink.classList.add("project-link");

        projectLinks.appendChild(githubLink);

    }

    // Only show a "Live Demo" link if a real URL has been provided.
    // This avoids dead "#" links for projects that aren't deployed yet.
    if (project.status === "live" && project.demo && project.demo !== "#") {

        const demoLink = document.createElement("a");

        demoLink.href = project.demo;
        demoLink.textContent = "Live Demo";

        demoLink.target = "_blank";
        demoLink.rel = "noopener noreferrer";

        demoLink.classList.add("project-link");

        projectLinks.appendChild(demoLink);

    }

    article.appendChild(projectLinks);

    projectsContainer.appendChild(article);
}


// ========================================
// SCROLL-AWARE HEADER
// Transparent glass header while the hero photo is showing at the
// top of the page; switches to a solid surface once the person
// scrolls past it.
// ========================================

const siteHeader = document.querySelector("header");
const SCROLL_HEADER_THRESHOLD = 40;

function updateHeaderOnScroll() {
    siteHeader.classList.toggle("scrolled", window.scrollY > SCROLL_HEADER_THRESHOLD);
}

updateHeaderOnScroll();
window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });


// ========================================
// MOBILE NAVIGATION
// ========================================

const menuButton = document.querySelector("#menuButton");
const mainMenu = document.querySelector("#mainMenu");

menuButton.addEventListener("click", function () {

    mainMenu.classList.toggle("active");

    const isOpen = mainMenu.classList.contains("active");

    menuButton.setAttribute("aria-expanded", isOpen);

});

const menuLinks = document.querySelectorAll("#mainMenu a");

for (const link of menuLinks) {

    link.addEventListener("click", function () {

        mainMenu.classList.remove("active");

        menuButton.setAttribute("aria-expanded", "false");

    });

}


// ========================================
// CONTACT FORM
// ========================================

const contactForm = document.querySelector("#contactForm");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

const formMessage = document.querySelector("#formMessage");
const submitButton = document.querySelector("#submitButton");

const formAction = contactForm.getAttribute("action");


contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get the values entered by the user
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // Email validation pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    // Remove previous error styles
    nameInput.classList.remove("input-error");
    emailInput.classList.remove("input-error");
    messageInput.classList.remove("input-error");


    // ========================================
    // FORM VALIDATION
    // ========================================

    if (name === "") {

        nameInput.classList.add("input-error");

        formMessage.textContent =
            "Please enter your name.";

    } else if (name.length < 3) {

        nameInput.classList.add("input-error");

        formMessage.textContent =
            "Name must be at least 3 characters long.";

    } else if (email === "") {

        emailInput.classList.add("input-error");

        formMessage.textContent =
            "Please enter your email address.";

    } else if (!emailPattern.test(email)) {

        emailInput.classList.add("input-error");

        formMessage.textContent =
            "Please enter a valid email address.";

    } else if (message === "") {

        messageInput.classList.add("input-error");

        formMessage.textContent =
            "Please enter a message.";

    } else {

        // ========================================
        // SEND FORM TO FORMSPREE
        // ========================================

        const formData = new FormData(contactForm);

        // Show a loading state so the user knows something is
        // happening, and can't accidentally submit the form twice
        // while the request is still in flight.
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        fetch(formAction, {
            method: "POST",
            body: formData,
            headers: {
                "Accept": "application/json"
            }
        })
        .then(function (response) {

            if (response.ok) {

                formMessage.textContent =
                    "Thank you! Your message has been sent.";

                contactForm.reset();

            } else {

                formMessage.textContent =
                    "There was a problem sending your message.";

            }

        })
        .catch(function () {

            formMessage.textContent =
                "Network error. Please try again.";

        })
        .finally(function () {

            // Always restore the button, whether the request
            // succeeded, failed, or hit a network error.
            submitButton.disabled = false;
            submitButton.textContent = "Send Message";

        });

    }

});


// ========================================
// REDUCED MOTION CHECK
// Shared by the typing effect and the
// scroll-reveal animations below.
// ========================================

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// ========================================
// HERO NAME TYPING EFFECT
// ========================================

const typedNameEl = document.querySelector("#typedName");

if (typedNameEl) {

    const fullName = "Ugochukwu Emmanuel";

    if (prefersReducedMotion) {

        // Skip the animation entirely; just show the full name.
        typedNameEl.textContent = fullName;

    } else {

        let charIndex = 0;

        // Clear the pre-filled name (shown by default for no-JS /
        // slow-JS users) before animating it back in.
        typedNameEl.textContent = "";

        function typeNextChar() {

            if (charIndex <= fullName.length) {

                typedNameEl.textContent = fullName.slice(0, charIndex);
                charIndex++;

                setTimeout(typeNextChar, 80);

            }

        }

        typeNextChar();

    }

}


// ========================================
// ACTIVE NAV LINK ON SCROLL
// ========================================

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("#mainMenu a");

const navObserver = new IntersectionObserver(function (entries) {

    for (const entry of entries) {

        if (entry.isIntersecting) {

            const id = entry.target.getAttribute("id");

            for (const link of navLinks) {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${id}`
                );

            }

        }

    }

}, {
    // Treat a section as "current" once it's near the top of the
    // viewport, just below the sticky header.
    rootMargin: "-40% 0px -55% 0px"
});

for (const section of sections) {
    navObserver.observe(section);
}


// ========================================
// SCROLL-REVEAL ANIMATIONS
// Three flavors, applied to different kinds
// of content so the page doesn't feel like
// one animation copy-pasted everywhere:
//   .reveal      -> fade + rise   (cards, form, footer)
//   .reveal-text -> blur + rise   (eyebrows, headings)
//   .reveal-pop  -> bouncy scale  (icons)
// ========================================

if (!prefersReducedMotion) {

    const fadeTargets = document.querySelectorAll(
        ".about-content, .about-stat, .check-list li, " +
        "#skills li, #services article, #projectsContainer article, " +
        "#contact form, .footer-content, .footer-divider, .footer-copyright"
    );

    const textTargets = document.querySelectorAll(
        ".section-eyebrow, main section > h2"
    );

    const popTargets = document.querySelectorAll(
        ".service-icon, .check-list svg"
    );

    // Stagger repeated groups (skills, services, projects, stats, the
    // "what I bring" checklist) so items animate in sequence rather
    // than all appearing at once. Custom properties inherit down to
    // child elements, so setting --reveal-index on each <li> here is
    // enough for its icon (.reveal-pop) to pick up the same delay.
    const staggeredGroups = document.querySelectorAll(
        "#skills ul, #services > div, #projectsContainer, .about-stats, .check-list"
    );

    for (const group of staggeredGroups) {

        const items = group.children;

        for (let i = 0; i < items.length; i++) {
            items[i].style.setProperty("--reveal-index", i);
        }

    }

    for (const target of fadeTargets) {
        target.classList.add("reveal");
    }

    for (const target of textTargets) {
        target.classList.add("reveal-text");
    }

    for (const target of popTargets) {
        target.classList.add("reveal-pop");
    }

    // Counts a stat number up from 0 once it scrolls into view, e.g.
    // "12+" or "5". Non-numeric stats (like "B.Sc.") are left alone —
    // they just fade/rise in with the rest of the card.
    function animateStatCount(statEl) {

        const numberEl = statEl.querySelector(".about-stat-number");

        if (!numberEl) return;

        const raw = numberEl.textContent.trim();
        const match = raw.match(/^(\d+)(.*)$/);

        if (!match) return;

        const target = parseInt(match[1], 10);
        const suffix = match[2];
        const duration = 1000;
        const startTime = performance.now();

        function tick(now) {

            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);

            numberEl.textContent = Math.round(eased * target) + suffix;

            if (progress < 1) {
                requestAnimationFrame(tick);
            } else {
                numberEl.textContent = raw;
            }

        }

        requestAnimationFrame(tick);

    }

    const allRevealTargets = [
        ...fadeTargets,
        ...textTargets,
        ...popTargets
    ];

    const revealObserver = new IntersectionObserver(function (entries, observer) {

        for (const entry of entries) {

            if (entry.isIntersecting) {

                entry.target.classList.add("reveal-visible");

                if (entry.target.classList.contains("about-stat")) {
                    animateStatCount(entry.target);
                }

                observer.unobserve(entry.target);

            }

        }

    }, {
        threshold: 0.15
    });

    for (const target of allRevealTargets) {
        revealObserver.observe(target);
    }

}


// ========================================
// HERO PHOTO PARALLAX
// A subtle drift as the page scrolls, just
// enough to feel alive without being gimmicky.
// ========================================

if (!prefersReducedMotion) {

    const heroPhoto = document.querySelector(".hero-portrait img");
    const heroSection = document.querySelector("#home");

    if (heroPhoto && heroSection) {

        let ticking = false;

        function updateHeroParallax() {

            const rect = heroSection.getBoundingClientRect();

            // rect.top is 0 at the very top of the page and goes
            // increasingly negative as the hero scrolls up and out of
            // view — a small fraction of that gives a bounded drift
            // (it naturally approaches its max right as the section
            // runs out of visible height, so the slight zoom below
            // never has to cover a large gap).
            if (rect.bottom > 0 && rect.top < window.innerHeight) {
                const offset = rect.top * 0.08;
                heroPhoto.style.transform = `translateY(${offset}px) scale(1.1)`;
            }

            ticking = false;

        }

        window.addEventListener("scroll", function () {

            if (!ticking) {
                requestAnimationFrame(updateHeroParallax);
                ticking = true;
            }

        }, { passive: true });

    }

}






