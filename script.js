//-------------------languages

window.addEventListener("DOMContentLoaded", () => {
    const storedLang = localStorage.getItem("lang");
    const browserLang = navigator.language.slice(0, 2);
    const lang = storedLang || (["en", "fr", "ar"].includes(browserLang) ? browserLang : "en");
    setLang(lang);
});

function toggleLangMenu() {
    document.getElementById("lang-menu").classList.toggle("lang-hidden");
}

function updateCvDownloadLinks(lang) {
    const cvPath = lang === "fr" ? "docs/CV_DIALLO_Fr.pdf" : "docs/CV_DIALLO_Eng.pdf";
    document.querySelectorAll("[data-cv-download]").forEach(link => {
        link.href = cvPath;
    });
}

document.addEventListener("click", function (event) {
    const langMenu = document.getElementById("lang-menu");
    const menuButton = document.querySelector(".lang-btn");

    if (!langMenu.contains(event.target) && !menuButton.contains(event.target)) {
        langMenu.classList.add("lang-hidden");
    }
});


function setLang(lang) {
    console.log("Selected language:", lang);
    localStorage.setItem("lang", lang);
    updateCvDownloadLinks(lang);
    document.querySelector(".lang-btn span").innerText = lang.toUpperCase();
    document.getElementById("lang-menu").classList.add("lang-hidden");

    fetch(`./locales/${lang}.json`)
        .then(response => response.json())
        .then(translations => {
            const elements = document.querySelectorAll("[data-i18n]");
            elements.forEach(el => {
                const key = el.getAttribute("data-i18n");
                const value = translations[key];

                if (value) {
                    el.innerHTML = value;
                } else {
                    el.innerHTML = `[${key}]`;
                }
            });
            updateProjectModalContent();
        })
        .catch(error => console.error("Error loading translation:", error));
}


//--------------------------theme-----------------------------------//

let darkmode = localStorage.getItem('darkmode');
const themeToggle = document.getElementById('theme-toggle');

const enableDarkmode = () => {
    document.body.classList.add('darkmode');
    localStorage.setItem('darkmode', 'active');
}

const disableDarkmode = () => {
    document.body.classList.remove('darkmode');
    localStorage.setItem('darkmode', null);
}

themeToggle.addEventListener("click", function () {
    darkmode = localStorage.getItem('darkmode');
    if (darkmode === "active") {
        disableDarkmode();
    } else {
        enableDarkmode();
    }
});

window.addEventListener("DOMContentLoaded", () => {
    let darkmode = localStorage.getItem('darkmode');

    if (darkmode === "active") {
        enableDarkmode();
    } else if (darkmode === null) {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
            enableDarkmode();
        } else {
            disableDarkmode();
        }
    }
});


//---------skill-drop-------
document.querySelectorAll('.skill-section').forEach(section => {
    section.addEventListener('click', () => {
        const chevron = section.querySelector('.fa-chevron-down');
        const row = section.querySelector('.skill-row');

        row.classList.toggle('hidden');
        chevron.classList.toggle('rotate');
    });
});

//-------tabs (about section)
var tablinks = document.getElementsByClassName("tab-links");
var tabcontent = document.getElementsByClassName("tab-content");

function opentab(tabname) {
    for (tablink of tablinks) {
        tablink.classList.remove("active-link");
    }
    for (tabconten of tabcontent) {
        tabconten.classList.remove("active-tab");
    }

    event.currentTarget.classList.add("active-link");
    document.getElementById(tabname).classList.add("active-tab");
}

//-------side menu (mobile / tablet)
// State is driven by a single "menu-open" class on #side_menu instead of
// inline styles, so it always matches whatever width/position is defined
// in CSS for the current breakpoint (fixes the menu never fully closing).
var sidemenu = document.getElementById("side_menu");
var menuIcon = document.getElementById("menu-icon");

function open_menu() {
    sidemenu.classList.add("menu-open");
    menuIcon.classList.add("is-open");
    menuIcon.setAttribute("aria-expanded", "true");
    menuIcon.setAttribute("aria-label", "Close menu");
}

function close_menu() {
    sidemenu.classList.remove("menu-open");
    menuIcon.classList.remove("is-open");
    menuIcon.setAttribute("aria-expanded", "false");
    menuIcon.setAttribute("aria-label", "Open menu");
}

function toggle_menu() {
    if (isMenuOpen()) {
        close_menu();
    } else {
        open_menu();
    }
}

function isMenuOpen() {
    return sidemenu.classList.contains("menu-open");
}

document.querySelectorAll("#side_menu > li > a").forEach(link => {
    link.addEventListener("click", close_menu);
});

// Close the menu automatically if the viewport grows back into desktop size
window.addEventListener("resize", () => {
    if (window.innerWidth > 1200 && isMenuOpen()) {
        close_menu();
    }
});

//----------------------scroll behaviour------------------

let lastScrollTop = 0;
const SCROLL_THRESHOLD = 8;
let ignoreScrollUntil = 0;

document.addEventListener("focusin", (event) => {
    if (event.target.tagName === "INPUT" || event.target.tagName === "TEXTAREA") {
        ignoreScrollUntil = Date.now() + 400;
    }
});

window.addEventListener("scroll", function () {
    if (Date.now() < ignoreScrollUntil || isMenuOpen()) {
        return;
    }

    shadowAndHideNav();
});

function shadowAndHideNav() {
    const navBar = document.getElementById('navBar');
    let currentScroll = window.pageYOffset || document.documentElement.scrollTop;

    if (Math.abs(currentScroll - lastScrollTop) < SCROLL_THRESHOLD) {
        return;
    }

    if (currentScroll > 50) {
        navBar.style.boxShadow = "0px 2px 6px rgba(9, 244, 244, 1)";
        navBar.style.transition = "top 0.3s ease";

        if (currentScroll > lastScrollTop) {
            if (window.innerWidth <= 680) {
                navBar.style.top = "-37px";
            } else {
                navBar.style.top = "-62px";
            }
        } else {
            navBar.style.top = "5px";
        }

        if (window.innerWidth <= 850) {
            navBar.style.height = "35px";
        } else {
            navBar.style.height = "60px";
        }
    } else {
        navBar.style.boxShadow = "none";
        navBar.style.top = "6px";
        if (window.innerWidth <= 850) {
            navBar.style.height = "40px";
        } else {
            navBar.style.height = "80px";
        }
    }

    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
}


//---------------------forms content to google forms-----------//
const scriptURL = 'https://script.google.com/macros/s/AKfycbwaSF6JQkOsTXcyi_jX_ceiZDWqAV5XzLQ-ezOyP31bWA3YblPm2wnjvbhxOvyJbKWy/exec'
const form = document.forms['submit-to-google-sheet']
const msg = document.getElementById("msg")

form.addEventListener('submit', e => {
    e.preventDefault()
    fetch(scriptURL, { method: 'POST', body: new FormData(form) })
        .then(response => {
            msg.innerHTML = "Message sent successfully !"
            setTimeout(function () {
                msg.innerHTML = ""
            }, 5000)
            form.reset()
        })
        .catch(error => console.error('Error!', error.message))

})

//---------------------project and certification image viewer------------------//
const imageLightbox = document.getElementById('image-lightbox');
const imageLightboxImage = document.getElementById('image-lightbox-img');
const imageLightboxClose = document.querySelector('.image-lightbox-close');
const zoomableImages = document.querySelectorAll('.cert-logo img');
const projectDetailModal = document.getElementById('project-detail-modal');
const projectDetailDialog = projectDetailModal.querySelector('.project-detail-dialog');
const projectDetailTitle = document.getElementById('project-detail-title');
const projectDetailImage = document.getElementById('project-detail-image');
const projectDetailTags = document.getElementById('project-detail-tags');
const projectDetailText = document.getElementById('project-detail-text');
const projectDetailClose = projectDetailModal.querySelector('.project-detail-close');
let projectDetailTrigger = null;
let projectDetailReturnFocus = null;

function updateProjectModalContent() {
    if (!projectDetailModal.classList.contains('is-visible') || !projectDetailTrigger) return;

    const title = projectDetailTrigger.querySelector('.project-title');
    const detail = projectDetailTrigger.querySelector('.project-detail-source');
    if (title && detail) {
        projectDetailTitle.textContent = title.textContent;
        projectDetailText.innerHTML = detail.innerHTML;
    }
}

function openProjectDetails(card, returnFocusTo) {
    const image = card.querySelector('.project-thumb img');
    const title = card.querySelector('.project-title');
    const tags = card.querySelector('.project-tags');
    const detail = card.querySelector('.project-detail-source');

    if (!image || !title || !tags || !detail) return;

    projectDetailTrigger = card;
    projectDetailReturnFocus = returnFocusTo;
    projectDetailTitle.textContent = title.textContent;
    projectDetailImage.src = image.currentSrc || image.src;
    projectDetailImage.alt = image.alt;
    projectDetailTags.innerHTML = tags.innerHTML;
    projectDetailText.innerHTML = detail.innerHTML;
    projectDetailModal.classList.add('is-visible');
    projectDetailModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    projectDetailClose.focus();
}

function closeProjectDetails() {
    projectDetailModal.classList.remove('is-visible');
    projectDetailModal.setAttribute('aria-hidden', 'true');
    projectDetailImage.src = '';
    document.body.style.overflow = '';
    if (projectDetailReturnFocus) projectDetailReturnFocus.focus();
    projectDetailTrigger = null;
    projectDetailReturnFocus = null;
}

document.querySelectorAll('.project-card').forEach(card => {
    card.tabIndex = -1;
    const footer = card.querySelector('.project-footer');
    const detailsButton = document.createElement('button');
    detailsButton.type = 'button';
    detailsButton.className = 'project-details-button';
    detailsButton.setAttribute('data-i18n', 'projects.details_button');
    detailsButton.textContent = 'Details';
    if (footer) footer.insertBefore(detailsButton, footer.firstChild);

    detailsButton.addEventListener('click', event => {
        event.stopPropagation();
        openProjectDetails(card, detailsButton);
    });

    card.addEventListener('click', event => {
        if (event.target instanceof Element && event.target.closest('a, button')) return;
        openProjectDetails(card, card);
    });
});

function closeImageLightbox() {
    imageLightbox.classList.remove('is-visible');
    imageLightbox.setAttribute('aria-hidden', 'true');
    imageLightboxImage.src = '';
    document.body.style.overflow = '';
}

zoomableImages.forEach(image => {
    image.addEventListener('click', () => {
        imageLightboxImage.src = image.currentSrc || image.src;
        imageLightboxImage.alt = image.alt;
        imageLightbox.classList.add('is-visible');
        imageLightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    });
});

imageLightboxClose.addEventListener('click', closeImageLightbox);
imageLightbox.addEventListener('click', event => {
    if (event.target === imageLightbox) {
        closeImageLightbox();
    }
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        if (projectDetailModal.classList.contains('is-visible')) {
            closeProjectDetails();
        } else if (imageLightbox.classList.contains('is-visible')) {
            closeImageLightbox();
        }
    }
});

projectDetailClose.addEventListener('click', closeProjectDetails);
projectDetailModal.addEventListener('click', event => {
    if (event.target === projectDetailModal) closeProjectDetails();
});
projectDetailDialog.addEventListener('click', event => event.stopPropagation());