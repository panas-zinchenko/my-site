const projectsGrid = document.getElementById('projects-grid');

async function loadProjects() {
    try {
        const response = await fetch('data/projects.json');

        if (!response.ok) {
            throw new Error('Файл не знайдено');
        }

        const projects = await response.json();
        renderProjects(projects);
    } catch (error) {
        projectsGrid.textContent = 'Не вдалося завантажити проєкти.';
    }
}

function renderProjects(projects) {
    projectsGrid.innerHTML = '';

    projects.forEach(function (project) {
        const card = document.createElement('article');
        card.className = 'project-card';

        const title = document.createElement('h2');
        title.textContent = project.title;

        const description = document.createElement('p');
        description.textContent = project.description;

        card.append(title, description);
        projectsGrid.append(card);
    });
}

loadProjects();