const projects = new Map([
    ['ComparOperator', '../partials/projects/ComparOperator.html'],
    ['RoguelikeRPG', '../partials/projects/RoguelikeRPG.html'],
    ['Spooderfy', '../partials/projects/Spooderfy.html']
]);

export async function loadProject(projectName) {
    const partialPath = projects.get(projectName);

    if (!partialPath) {
        throw new Error('Projet introuvable');
    }

    const response = await fetch(new URL(partialPath, import.meta.url), { cache: 'no-store' });

    if (!response.ok) {
        throw new Error('Impossible de charger le projet');
    }

    return response.text();
}
