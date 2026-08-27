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
        github: "https://github.com/Ugochukwu-Emmanuel/calculator",
        demo: "#",
        status: "in-progress"
    },

    {
        name: "Task Manager",
        description: "A simple application for creating and managing daily tasks.",
        technologies: ["HTML", "CSS", "JavaScript"],
        image: "images/task-manager.jpg",
        github: "https://github.com/Ugochukwu-Emmanuel/task-manager",
        demo: "#",
        status: "in-progress"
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

        });

    }

});






