
// =====================================
// NAVEGACIÓN ENTRE SECCIONES
// =====================================

const pageSections = document.querySelectorAll(".page-section");
const navigationLinks = document.querySelectorAll("[data-section]");
const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");


function showSection(sectionId) {

    const target = document.getElementById(sectionId);

    if (!target || !target.classList.contains("page-section")) return;

    // Ocultar todas las secciones
    pageSections.forEach(section => {
        section.classList.remove("active");
    });

    // Mostrar la sección seleccionada
    target.classList.add("active");

    // Actualizar el enlace seleccionado
    document.querySelectorAll(".nav-links a").forEach(link => {

        link.classList.toggle(
            "selected",
            link.dataset.section === sectionId
        );

    });

    // Cerrar menú móvil
    if (navLinks) {
        navLinks.classList.remove("open");
    }

    if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", "false");
    }

    // Regresar al inicio de la página
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Actualizar dirección sin recargar
    if (window.location.hash !== "#" + sectionId) {
        history.replaceState(null, "", "#" + sectionId);
    }

}


// Activar navegación
navigationLinks.forEach(element => {

    element.addEventListener("click", event => {

        event.preventDefault();

        showSection(element.dataset.section);

    });

});


// =====================================
// MENÚ PARA CELULARES
// =====================================

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

}


// =====================================
// CARRUSEL DEL HOME
// =====================================

const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".dot");

const prevButton = document.getElementById("prevSlide");
const nextButton = document.getElementById("nextSlide");

let currentSlide = 0;
let slideInterval = null;


// =====================================
// MOSTRAR DIAPOSITIVA
// =====================================

function showSlide(index) {

    if (!slides.length || !dots.length) return;

    if (slides.length !== dots.length) {
        console.warn("El carrusel necesita la misma cantidad de imágenes e indicadores.");
        return;
    }

    // Normalizar índice
    currentSlide = (index + slides.length) % slides.length;

    // Actualizar todas las diapositivas
    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === currentSlide);
    });

    // Actualizar indicadores
    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSlide);
    });

}


// =====================================
// SIGUIENTE Y ANTERIOR
// =====================================

function nextSlide() {

    showSlide(currentSlide + 1);

}


function previousSlide() {

    showSlide(currentSlide - 1);

}


// =====================================
// TEMPORIZADOR DEL CARRUSEL
// =====================================

function startSlider() {

    clearInterval(slideInterval);

    if (slides.length > 1 && slides.length === dots.length) {

        slideInterval = setInterval(() => {

            nextSlide();

        }, 5000);

    }

}


// =====================================
// BOTÓN SIGUIENTE
// =====================================

if (nextButton) {

    nextButton.addEventListener("click", () => {

        nextSlide();
        startSlider();

    });

}


// =====================================
// BOTÓN ANTERIOR
// =====================================

if (prevButton) {

    prevButton.addEventListener("click", () => {

        previousSlide();
        startSlider();

    });

}


// =====================================
// INDICADORES DEL CARRUSEL
// =====================================

dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        showSlide(index);
        startSlider();

    });

});


// =====================================
// INICIAR CARRUSEL
// =====================================

if (slides.length && dots.length && slides.length === dots.length) {

    // Identificar la diapositiva activa inicial
    const activeIndex = Array.from(slides).findIndex(slide =>
        slide.classList.contains("active")
    );

    currentSlide = activeIndex >= 0 ? activeIndex : 0;

    showSlide(currentSlide);
    startSlider();

}


// =====================================
// ABRIR SECCIÓN SEGÚN EL ENLACE
// =====================================

const initialSection = window.location.hash.replace("#", "");
const initialTarget = document.getElementById(initialSection);

if (initialTarget && initialTarget.classList.contains("page-section")) {

    showSection(initialSection);

}


// =====================================
// MODAL DE EQUIPOS - FASHION TRENDS
// =====================================

const teamModal = document.getElementById("teamModal");

const teamModalImage = document.getElementById("teamModalImage");
const teamModalTitle = document.getElementById("teamModalTitle");
const teamModalMembers = document.getElementById("teamModalMembers");

// Elemento para mostrar la propuesta del equipo
const teamModalProject = document.getElementById("teamModalProject");

const closeTeamModalButton = document.getElementById("closeTeamModal");
const teamCards = document.querySelectorAll(".team-card-button");

let lastFocusedTeamCard = null;
let lastScrollPosition = 0;


// =====================================
// ABRIR MODAL DE UN EQUIPO
// =====================================

function openTeamModal(card) {

    if (
        !teamModal ||
        !teamModalImage ||
        !teamModalTitle ||
        !teamModalMembers
    ) {
        console.warn("No se encontraron todos los elementos necesarios del modal.");
        return;
    }

    // Guardar tarjeta seleccionada y posición de desplazamiento
    lastFocusedTeamCard = card;
    lastScrollPosition = window.scrollY;

    // Obtener información del equipo
    const teamName = card.dataset.team || "Equipo";
    const teamImage = card.dataset.image || "";
    const members = card.dataset.members || "";
    const project = card.dataset.project?.trim() || "";

    // Mostrar nombre del equipo
    teamModalTitle.textContent = teamName;

    // Mostrar fotografía grupal
    teamModalImage.src = teamImage;
    teamModalImage.alt = "Fotografía grupal de " + teamName;

    // Mostrar integrantes
    teamModalMembers.replaceChildren();

    members.split("|").forEach(name => {

        const memberName = name.trim();

        if (!memberName) return;

        const listItem = document.createElement("li");

        listItem.textContent = memberName;

        teamModalMembers.appendChild(listItem);

    });

    // Mostrar propuesta únicamente cuando exista información
    if (teamModalProject) {

        const projectContainer = teamModalProject.closest(".team-modal-project");

        if (project) {

            teamModalProject.textContent = project;

            if (projectContainer) {
                projectContainer.style.display = "block";
            }

        } else {

            teamModalProject.textContent = "";

            if (projectContainer) {
                projectContainer.style.display = "none";
            }

        }

    }

    // Mostrar ventana emergente
    teamModal.classList.add("open");
    teamModal.setAttribute("aria-hidden", "false");

    // Bloquear desplazamiento del fondo
    document.body.classList.add("modal-open");

    // Enfocar botón de cerrar sin mover la página
    if (closeTeamModalButton) {
        closeTeamModalButton.focus({ preventScroll: true });
    }

}


// =====================================
// CERRAR MODAL
// =====================================

function closeTeamModal() {

    if (!teamModal) return;

    teamModal.classList.remove("open");
    teamModal.setAttribute("aria-hidden", "true");

    // Restaurar desplazamiento del fondo
    document.body.classList.remove("modal-open");

    // Regresar a la posición donde se abrió el modal
    window.scrollTo({
        top: lastScrollPosition,
        behavior: "instant"
    });

    // Regresar el foco a la tarjeta seleccionada
    if (lastFocusedTeamCard) {
        lastFocusedTeamCard.focus({ preventScroll: true });
    }

}


// =====================================
// CLIC EN LAS TARJETAS DE EQUIPOS
// =====================================

teamCards.forEach(card => {

    card.addEventListener("click", () => {

        openTeamModal(card);

    });

});


// =====================================
// BOTÓN PARA CERRAR MODAL
// =====================================

if (closeTeamModalButton) {

    closeTeamModalButton.addEventListener("click", closeTeamModal);

}


// =====================================
// CERRAR AL PRESIONAR FUERA
// =====================================

if (teamModal) {

    const modalBackdrop = teamModal.querySelector("[data-close-modal]");

    if (modalBackdrop) {

        modalBackdrop.addEventListener("click", closeTeamModal);

    }

}


// =====================================
// CERRAR CON LA TECLA ESCAPE
// =====================================

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        teamModal &&
        teamModal.classList.contains("open")
    ) {

        closeTeamModal();

    }

});


// =====================================
// ACTUALIZAR SECCIÓN AL USAR ATRÁS/ADELANTE
// =====================================

window.addEventListener("hashchange", () => {

    const sectionId = window.location.hash.replace("#", "");
    const target = document.getElementById(sectionId);

    // Solo cambiar de sección cuando el destino sea una sección principal
    if (target && target.classList.contains("page-section")) {

        showSection(sectionId);

    }

});

// =====================================
// BOTÓN VER DISEÑOS - FASHION TRENDS
// =====================================

const designButtons = document.querySelectorAll(".team-designs-button");
const fashionGallery = document.getElementById("pasarela-bocetos");
const pageHeader = document.querySelector(".header");

designButtons.forEach(button => {

    button.addEventListener("click", event => {

        event.preventDefault();

        if (!fashionGallery) {
            console.warn("No se encontró la galería de Fashion Trends.");
            return;
        }

        const headerHeight = pageHeader
            ? pageHeader.getBoundingClientRect().height
            : 0;

        const galleryPosition =
            fashionGallery.getBoundingClientRect().top +
            window.scrollY -
            headerHeight -
            20;

        window.scrollTo({
            top: galleryPosition,
            behavior: "smooth"
        });

    });

});
