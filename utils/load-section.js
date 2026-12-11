const sections = new Map([
    ['AboutMe', '../partials/AboutMe.html'],
    ['ComparOperator', '../partials/ComparOperator.html'],
    ['RoguelikeRPG', '../partials/RoguelikeRPG.html'],
    ['Spooderfy', '../partials/Spooderfy.html'],
    ['Socials', '../partials/Socials.html']
]);

export async function loadSection(sectionName) {
    const partialPath = sections.get(sectionName);

    if (!partialPath) {
        throw new Error('Section introuvable');
    }

    const response = await fetch(new URL(partialPath, import.meta.url), { cache: 'no-store' });

    if (!response.ok) {
        throw new Error('Impossible de charger la section');
    }

    return response.text();
}
