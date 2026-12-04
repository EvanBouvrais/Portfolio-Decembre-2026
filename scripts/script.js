/////////////////////
// Tilt des cartes //
/////////////////////


const cards = document.querySelectorAll('.card-tilt');

const contentSection = document.querySelector('#about-me');

const projectSection = document.querySelector('#project-section');

const detectionRadius = 200;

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

cards.forEach(card => {

    card.addEventListener('click', () => {

        // Gestion de la sélection
        if (selectedCard === card) {
            selectedCard = null;
        } else {
            selectedCard = card;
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

            fetch(`../utils/load-section.php?section=${encodeURIComponent(sectionName)}`).then(response => {

                if (!response.ok) {
                    throw new Error('Impossible de charger la section');
                }

                return response.text();

            })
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

            fetch(`../utils/load-project.php?project=${encodeURIComponent(projectName)}`).then(response => {

                if (!response.ok) {
                    throw new Error('Impossible de charger le projet');
                }

                return response.text();

            })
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
