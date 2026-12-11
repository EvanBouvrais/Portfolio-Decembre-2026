import { loadSection } from '../utils/load-section.js';
import { loadProject } from '../utils/load-project.js';

/////////////////////////////
// Intéractions des cartes //
/////////////////////////////


const cards = document.querySelectorAll('.card-tilt');

const contentSection = document.querySelector('#about-me');

const projectSection = document.querySelector('#project-section');

const detectionRadius = 200;

const rabbit = document.querySelector('#rabbit');

const rabbitCard = document.querySelector('[data-section="ComparOperator"]');

const projectImageDialog = document.querySelector('#project-image-dialog');
const projectImagePreview = document.querySelector('#project-image-preview');

let selectedCard = null;

// Applique simultanément le tilt et l'agrandissement
function updateTransform(card, rotateX, rotateY) {

    const scale = selectedCard === card ? 1.2 : 1;

    card.style.transform = `
        perspective(1000px)
        scale(${scale})
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
    `;
    
}

// Détection de la souris autour des cartes
document.addEventListener('mousemove', (event) => {

    cards.forEach(card => {

        const rect = card.getBoundingClientRect();

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const distanceX = event.clientX - centerX;
        const distanceY = event.clientY - centerY;

        const distance = Math.sqrt(
            distanceX ** 2 + distanceY ** 2
        );

        if (distance < detectionRadius) {

            const rotateX = (distanceY / detectionRadius) * -15;
            const rotateY = (distanceX / detectionRadius) * 15;

            updateTransform(card, rotateX, rotateY);

        } else {

            updateTransform(card, 0, 0);

        }

    });

});

// Position initiale du lapin au-dessus de la carte
function positionRabbit() {

    const rect = rabbitCard.getBoundingClientRect();

    rabbit.style.left = `${rect.left + window.scrollX + rect.width / 2}px`;
    rabbit.style.top = `${rect.top + window.scrollY - rabbit.offsetHeight - 8}px`;
}

if (rabbit.complete) {
    positionRabbit();
} else {
    rabbit.addEventListener('load', positionRabbit, { once: true });
}

let rabbitAnimationInProgress = false;
let rabbitAnimationPlayed = false;
let rabbitViewportWidth = window.innerWidth;

projectSection.addEventListener('click', (event) => {
    if (!(event.target instanceof HTMLImageElement)) return;

    projectImagePreview.src = event.target.currentSrc || event.target.src;
    projectImagePreview.alt = event.target.alt;
    projectImageDialog.showModal();
});

projectImageDialog.addEventListener('click', (event) => {
    if (event.target === projectImageDialog) {
        projectImageDialog.close();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && projectImageDialog.open) {
        projectImageDialog.close();
    }
});

projectImageDialog.addEventListener('close', () => {
    projectImagePreview.removeAttribute('src');
    projectImagePreview.alt = '';
});

window.addEventListener('resize', () => {
    if (window.innerWidth === rabbitViewportWidth) return;

    rabbitViewportWidth = window.innerWidth;

    if (!rabbitAnimationInProgress && rabbit.style.display !== 'none') {
        positionRabbit();
    }
});

// Animation complète du lapin
async function animateRabbit() {

    if (rabbitAnimationPlayed) return;

    rabbitAnimationPlayed = true;
    rabbitAnimationInProgress = true;
    rabbit.style.display = 'block';
    positionRabbit();

    // Position de départ
    const startTop = parseFloat(rabbit.style.top);
    const startLeft = parseFloat(rabbit.style.left);

    rabbit.src = './assets/sprites/Rabbit_Scared.webp';

    await rabbit.decode();

    // 1. Le lapin sursaute puis retombe jusqu'aux 70 % de l'écran
    const scaredBounceEndTop = Math.max(
        startTop + 15,
        window.scrollY + window.innerHeight * 0.7
    );

    await rabbit.animate(
        [
            { top: `${startTop}px` },
            { top: `${startTop - 35}px` }
        ],
        {
            duration: 300,
            easing: 'ease-out',
            fill: 'forwards'
        }
    ).finished;

    await rabbit.animate(
        [
            { top: `${startTop - 35}px` },
            { top: `${scaredBounceEndTop}px` }
        ],
        {
            duration: 1400,
            easing: 'ease-in',
            fill: 'forwards'
        }
    ).finished;

    rabbit.style.top = `${scaredBounceEndTop}px`;

    // 2. Le lapin commence à courir
    rabbit.src = './assets/sprites/Rabbit_Running.gif';

    await rabbit.decode();

    // Il court horizontalement jusqu'au centre
    await rabbit.animate(
        [
            { left: `${startLeft}px` },
            { left: `${window.scrollX + window.innerWidth / 2}px` }
        ],
        {
            duration: 1200,
            easing: 'linear',
            fill: 'forwards'
        }
    ).finished;

    rabbit.style.left = `${window.scrollX + window.innerWidth / 2}px`;

    // 3. Le lapin descend jusqu'en bas de l'écran
    const endTop = window.scrollY + window.innerHeight + rabbit.offsetHeight;

    await rabbit.animate(
        [
            { top: `${scaredBounceEndTop}px` },
            { top: `${endTop}px` }
        ],
        {
            duration: 1200,
            easing: 'ease-in',
            fill: 'forwards'
        }
    ).finished;

    rabbit.style.top = `${endTop}px`;
    rabbit.style.display = 'none';
    rabbit.src = './assets/sprites/Rabbit_Looking.webp';
    rabbitAnimationInProgress = false;
}

cards.forEach(card => {

    card.addEventListener('click', () => {

        // Gestion de la sélection
        if (selectedCard === card) {
            selectedCard = null;
        } else {
            selectedCard = card;
        }

        // Animation du lapin si ComparOperator est sélectionné
        if (selectedCard === rabbitCard) {
            animateRabbit();
        }

        // Réactualise toutes les cartes
        cards.forEach(otherCard => {
            updateTransform(otherCard, 0, 0);
        });

        // Gestion du contenu
        if (selectedCard === null) {

            // Aucune carte sélectionnée : vider la section
            contentSection.innerHTML = '';

        } else {

            // Une carte est sélectionnée : charger son contenu
            const sectionName = selectedCard.dataset.section;

            loadSection(sectionName)
            .then(html => {
                contentSection.innerHTML = html;
            })
            .catch(error => {
                console.error(error);
            });

        }

        // Gestion de la section projet
        const projectCards = [
            'ComparOperator',
            'RoguelikeRPG',
            'Spooderfy'
        ];

        if (selectedCard !== null && projectCards.includes(selectedCard.dataset.section)) {

            const projectName = selectedCard.dataset.section;

            loadProject(projectName)
            .then(html => {

                projectSection.innerHTML = html;
                projectSection.classList.remove('hidden');

            })
            .catch(error => {
                console.error(error);
            });

        } else {

            // Aucun projet sélectionné : masquer et vider la section
            projectSection.classList.add('hidden');
            projectSection.innerHTML = '';

        }
    });

});
