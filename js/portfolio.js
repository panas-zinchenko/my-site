const projectsGrid = document.getElementById('projects-grid');
let allProjects = [];
const categoryLabels = {
    html: 'HTML/CSS',
    javascript: 'JavaScript',
    git: 'Git'
};
async function loadProjects() {
    try {
        const response = await fetch('data/projects.json');

        if (!response.ok) {
            throw new Error('Файл не знайдено');
        }

        allProjects = await response.json();
        renderProjects(allProjects);
    } catch (error) {
        projectsGrid.textContent = 'Не вдалося завантажити проєкти.';
    }
}

function renderProjects(projects) {
    projectsGrid.innerHTML = '';
        if (projects.length === 0) {
            projectsGrid.textContent = 'У цій категорії поки немає проєктів.';
            return;
        }
    projects.forEach(function (project) {
        const card = document.createElement('article');
        card.className = 'project-card';

        const title = document.createElement('h2');
        title.textContent = project.title;

        const description = document.createElement('p');
        description.textContent = project.description;

        const tag = document.createElement('span');
        tag.className = 'project-tag';
        tag.textContent = categoryLabels[project.category] || project.category;

        card.append(title, tag, description);
        projectsGrid.append(card);
    });
}

loadProjects();

const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
        const category = button.dataset.category;

        filterButtons.forEach(function (btn) {
            btn.setAttribute('aria-pressed', 'false');
        });
        button.setAttribute('aria-pressed', 'true');

        if (category === 'all') {
            renderProjects(allProjects);
        } else {
            const filtered = allProjects.filter(function (project) {
                return project.category === category;
            });
            renderProjects(filtered);
        }
    });
});