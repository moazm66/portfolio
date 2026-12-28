// ==================== DOM Elements ====================

const navLinks = document.querySelectorAll("header nav a");
const sections = document.querySelectorAll("section");
const resumeBtns = document.querySelectorAll(".resume-btn");
const menuIcon = document.querySelector("#menu-icon");
const navBar = document.querySelector("header nav");

// ==================== Mobile Menu ====================

menuIcon.addEventListener("click", () => {
  menuIcon.classList.toggle("bx-x");
  navBar.classList.toggle("active");
});

// ==================== Page Navigation ====================

const activePage = () => {
  const header = document.querySelector("header");
  const barsBox = document.querySelector(".bars-box");

  header.classList.remove("active");

  menuIcon.classList.remove("bx-x");
  navBar.classList.remove("active");

  setTimeout(() => {
    header.classList.add("active");
  }, 1100);

  navLinks.forEach((link) => {
    link.classList.remove("active");
  });

  barsBox.classList.remove("active");

  setTimeout(() => {
    barsBox.classList.add("active");
  }, 1100);

  sections.forEach((section) => {
    section.classList.remove("active");
  });
};

// Navigation Links

navLinks.forEach((link, idx) => {
  link.addEventListener("click", () => {
    if (!link.classList.contains("active")) {
      activePage();

      link.classList.add("active");

      setTimeout(() => {
        if (sections[idx]) {
          sections[idx].classList.add("active");
        }
      }, 1100);
    }
  });
});

// Logo Navigation

const logo = document.querySelector("header .logo");

logo.addEventListener("click", () => {
  if (!navLinks[0].classList.contains("active")) {
    activePage();

    navLinks[0].classList.add("active");

    setTimeout(() => {
      sections[0].classList.add("active");
    }, 1100);
  }
});

// ==================== Resume Section ====================

resumeBtns.forEach((btn, idx) => {
  btn.addEventListener("click", () => {
    const resumeSections = document.querySelectorAll(".resume-details");

    resumeBtns.forEach((button) => {
      button.classList.remove("active");
    });

    btn.classList.add("active");

    resumeSections.forEach((section) => {
      section.classList.remove("active");
    });

    if (resumeSections[idx]) {
      resumeSections[idx].classList.add("active");
    }
  });
});

// ==================== Portfolio Slider ====================

const arrowright = document.querySelector(
  ".portofolio-box .navigation .arrow-right",
);

const arrowleft = document.querySelector(
  ".portofolio-box .navigation .arrow-left",
);

const imgSlide = document.querySelector(".img-slide");

const portfolioDetails = document.querySelectorAll(".portofolio-details");

const portfolioImages = document.querySelectorAll(".img-item");

let index = 0;

// Update Portfolio

const activePortfolio = () => {
  // Make sure elements exist
  if (
    !imgSlide ||
    portfolioImages.length === 0 ||
    portfolioDetails.length === 0
  ) {
    return;
  }

  // Move Images
  imgSlide.style.transform = `translateX(calc(${index * -100}% - ${index * 2}rem))`;

  // Update Project Details
  portfolioDetails.forEach((detail) => {
    detail.classList.remove("active");
  });

  if (portfolioDetails[index]) {
    portfolioDetails[index].classList.add("active");
  }

  // Update Navigation Arrows
  arrowleft.classList.toggle("disabled", index === 0);

  arrowright.classList.toggle("disabled", index === portfolioImages.length - 1);
};

// Next Project

arrowright.addEventListener("click", () => {
  if (index < portfolioImages.length - 1) {
    index++;
    activePortfolio();
  }
});

// Previous Project

arrowleft.addEventListener("click", () => {
  if (index > 0) {
    index--;
    activePortfolio();
  }
});

// Initialize Portfolio

activePortfolio();
