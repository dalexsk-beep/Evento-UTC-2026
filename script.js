{\rtf1\ansi\ansicpg1252\cocoartf2908
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 // =====================================\
// NAVEGACI\'d3N ENTRE SECCIONES\
// =====================================\
\
const pageSections = document.querySelectorAll(".page-section");\
const navigationLinks = document.querySelectorAll("[data-section]");\
const navLinks = document.getElementById("navLinks");\
const menuToggle = document.getElementById("menuToggle");\
\
\
function showSection(sectionId) \{\
\
    const target = document.getElementById(sectionId);\
\
    if (!target) return;\
\
    // Ocultar todas las secciones\
    pageSections.forEach(section => \{\
        section.classList.remove("active");\
    \});\
\
    // Mostrar la secci\'f3n seleccionada\
    target.classList.add("active");\
\
    // Actualizar el enlace seleccionado\
    document.querySelectorAll(".nav-links a").forEach(link => \{\
\
        link.classList.toggle(\
            "selected",\
            link.dataset.section === sectionId\
        );\
\
    \});\
\
    // Cerrar men\'fa m\'f3vil\
    if (navLinks) \{\
        navLinks.classList.remove("open");\
    \}\
\
    if (menuToggle) \{\
        menuToggle.setAttribute("aria-expanded", "false");\
    \}\
\
    // Regresar al inicio de la p\'e1gina\
    window.scrollTo(\{\
        top: 0,\
        behavior: "smooth"\
    \});\
\
    // Actualizar direcci\'f3n sin recargar\
    if (window.location.hash !== "#" + sectionId) \{\
        history.replaceState(null, "", "#" + sectionId);\
    \}\
\
\}\
\
\
// Activar navegaci\'f3n\
navigationLinks.forEach(element => \{\
\
    element.addEventListener("click", event => \{\
\
        event.preventDefault();\
\
        showSection(element.dataset.section);\
\
    \});\
\
\});\
\
\
// =====================================\
// MEN\'da PARA CELULARES\
// =====================================\
\
if (menuToggle && navLinks) \{\
\
    menuToggle.addEventListener("click", () => \{\
\
        const isOpen = navLinks.classList.toggle("open");\
\
        menuToggle.setAttribute("aria-expanded", String(isOpen));\
\
    \});\
\
\}\
\
\
// =====================================\
// CARRUSEL DEL HOME\
// =====================================\
\
const slides = document.querySelectorAll(".hero-slide");\
const dots = document.querySelectorAll(".dot");\
\
const prevButton = document.getElementById("prevSlide");\
const nextButton = document.getElementById("nextSlide");\
\
let currentSlide = 0;\
let slideInterval = null;\
\
\
// =====================================\
// MOSTRAR DIAPOSITIVA\
// =====================================\
\
function showSlide(index) \{\
\
    if (!slides.length || !dots.length) return;\
\
    if (slides.length !== dots.length) \{\
        console.warn("El carrusel necesita la misma cantidad de im\'e1genes e indicadores.");\
        return;\
    \}\
\
    // Normalizar \'edndice\
    currentSlide = (index + slides.length) % slides.length;\
\
    // Actualizar todas las diapositivas\
    slides.forEach((slide, i) => \{\
        slide.classList.toggle("active", i === currentSlide);\
    \});\
\
    // Actualizar indicadores\
    dots.forEach((dot, i) => \{\
        dot.classList.toggle("active", i === currentSlide);\
    \});\
\
\}\
\
\
// =====================================\
// SIGUIENTE Y ANTERIOR\
// =====================================\
\
function nextSlide() \{\
\
    showSlide(currentSlide + 1);\
\
\}\
\
\
function previousSlide() \{\
\
    showSlide(currentSlide - 1);\
\
\}\
\
\
// =====================================\
// TEMPORIZADOR DEL CARRUSEL\
// =====================================\
\
function startSlider() \{\
\
    clearInterval(slideInterval);\
\
    if (slides.length > 1 && slides.length === dots.length) \{\
\
        slideInterval = setInterval(() => \{\
\
            nextSlide();\
\
        \}, 5000);\
\
    \}\
\
\}\
\
\
// =====================================\
// BOT\'d3N SIGUIENTE\
// =====================================\
\
if (nextButton) \{\
\
    nextButton.addEventListener("click", () => \{\
\
        nextSlide();\
        startSlider();\
\
    \});\
\
\}\
\
\
// =====================================\
// BOT\'d3N ANTERIOR\
// =====================================\
\
if (prevButton) \{\
\
    prevButton.addEventListener("click", () => \{\
\
        previousSlide();\
        startSlider();\
\
    \});\
\
\}\
\
\
// =====================================\
// INDICADORES DEL CARRUSEL\
// =====================================\
\
dots.forEach((dot, index) => \{\
\
    dot.addEventListener("click", () => \{\
\
        showSlide(index);\
        startSlider();\
\
    \});\
\
\});\
\
\
// =====================================\
// INICIAR CARRUSEL\
// =====================================\
\
if (slides.length && dots.length && slides.length === dots.length) \{\
\
    // Identificar la diapositiva activa inicial\
    const activeIndex = Array.from(slides).findIndex(slide =>\
        slide.classList.contains("active")\
    );\
\
    currentSlide = activeIndex >= 0 ? activeIndex : 0;\
\
    showSlide(currentSlide);\
    startSlider();\
\
\}\
\
\
// =====================================\
// ABRIR SECCI\'d3N SEG\'daN EL ENLACE\
// =====================================\
\
const initialSection = window.location.hash.replace("#", "");\
\
if (initialSection && document.getElementById(initialSection)) \{\
\
    showSection(initialSection);\
\
\}\
\
\
// =====================================\
// MODAL DE EQUIPOS - FASHION TRENDS\
// =====================================\
\
const teamModal = document.getElementById("teamModal");\
\
const teamModalImage = document.getElementById("teamModalImage");\
const teamModalTitle = document.getElementById("teamModalTitle");\
const teamModalMembers = document.getElementById("teamModalMembers");\
\
// NUEVO: elemento para mostrar la propuesta del equipo\
const teamModalProject = document.getElementById("teamModalProject");\
\
const closeTeamModalButton = document.getElementById("closeTeamModal");\
const teamCards = document.querySelectorAll(".team-card-button");\
\
let lastFocusedTeamCard = null;\
\
\
// =====================================\
// ABRIR MODAL DE UN EQUIPO\
// =====================================\
\
function openTeamModal(card) \{\
\
    if (\
        !teamModal ||\
        !teamModalImage ||\
        !teamModalTitle ||\
        !teamModalMembers\
    ) \{\
        console.warn("No se encontraron todos los elementos necesarios del modal.");\
        return;\
    \}\
\
    // Guardar la tarjeta seleccionada\
    lastFocusedTeamCard = card;\
\
    // Obtener informaci\'f3n del equipo\
    const teamName = card.dataset.team || "Equipo";\
    const teamImage = card.dataset.image || "";\
    const members = card.dataset.members || "";\
    const project = card.dataset.project || "Propuesta pendiente de confirmar.";\
\
    // Mostrar nombre del equipo\
    teamModalTitle.textContent = teamName;\
\
    // Mostrar fotograf\'eda grupal\
    teamModalImage.src = teamImage;\
    teamModalImage.alt = "Fotograf\'eda grupal de " + teamName;\
\
    // Mostrar integrantes\
    teamModalMembers.replaceChildren();\
\
    members.split("|").forEach(name => \{\
\
        const memberName = name.trim();\
\
        if (!memberName) return;\
\
        const listItem = document.createElement("li");\
\
        listItem.textContent = memberName;\
\
        teamModalMembers.appendChild(listItem);\
\
    \});\
\
    // NUEVO: mostrar propuesta del equipo\
    if (teamModalProject) \{\
\
        teamModalProject.textContent = project;\
\
    \}\
\
    // Mostrar ventana emergente\
    teamModal.classList.add("open");\
    teamModal.setAttribute("aria-hidden", "false");\
\
    // Bloquear desplazamiento del fondo\
    document.body.classList.add("modal-open");\
\
    // Enfocar bot\'f3n de cerrar\
    if (closeTeamModalButton) \{\
        closeTeamModalButton.focus();\
    \}\
\
\}\
\
\
// =====================================\
// CERRAR MODAL\
// =====================================\
\
function closeTeamModal() \{\
\
    if (!teamModal) return;\
\
    teamModal.classList.remove("open");\
    teamModal.setAttribute("aria-hidden", "true");\
\
    // Restaurar desplazamiento\
    document.body.classList.remove("modal-open");\
\
    // Regresar el foco a la tarjeta seleccionada\
    if (lastFocusedTeamCard) \{\
        lastFocusedTeamCard.focus();\
    \}\
\
\}\
\
\
// =====================================\
// CLIC EN LAS TARJETAS DE EQUIPOS\
// =====================================\
\
teamCards.forEach(card => \{\
\
    card.addEventListener("click", () => \{\
\
        openTeamModal(card);\
\
    \});\
\
\});\
\
\
// =====================================\
// BOT\'d3N PARA CERRAR MODAL\
// =====================================\
\
if (closeTeamModalButton) \{\
\
    closeTeamModalButton.addEventListener("click", closeTeamModal);\
\
\}\
\
\
// =====================================\
// CERRAR AL PRESIONAR FUERA\
// =====================================\
\
if (teamModal) \{\
\
    const modalBackdrop = teamModal.querySelector("[data-close-modal]");\
\
    if (modalBackdrop) \{\
\
        modalBackdrop.addEventListener("click", closeTeamModal);\
\
    \}\
\
\}\
\
\
// =====================================\
// CERRAR CON LA TECLA ESCAPE\
// =====================================\
\
document.addEventListener("keydown", event => \{\
\
    if (\
        event.key === "Escape" &&\
        teamModal &&\
        teamModal.classList.contains("open")\
    ) \{\
\
        closeTeamModal();\
\
    \}\
\
\});\
\
\
// =====================================\
// ACTUALIZAR SECCI\'d3N AL USAR ATR\'c1S/ADELANTE\
// =====================================\
\
window.addEventListener("hashchange", () => \{\
\
    const sectionId = window.location.hash.replace("#", "");\
\
    if (sectionId && document.getElementById(sectionId)) \{\
\
        showSection(sectionId);\
\
    \}\
\
\});}