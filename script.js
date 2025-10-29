const map = L.map('map').setView([53.9, 27.5], 7);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

const locations = [
    {
        name: "Усадьба Прусы",
        coords: [54.2, 27.8],
        description: "Усадьба Прусы - единственная в Беларуси усадьба в стиле неоготики"
    },
    {
        name: "Свято-Успенский монастырь",
        coords: [53.5, 30.2],
        description: "Свято-Успенский монастырь в Баркалабово - действующий женский монастырь с чудотворной иконой"
    },
    {
        name: "Урочище «Борок»",
        coords: [51.8, 28.3],
        description: "Урочище «Борок» - искусственный остров в пойме реки Припять"
    },
    {
        name: "Курган Бессмертия",
        coords: [55.6, 27.0],
        description: "Курган Бессмертия - мемориал на берегу озера Дривяты в Браславском районе"
    }
];

locations.forEach(location => {
    const marker = L.marker(location.coords).addTo(map);
    marker.bindPopup(`
                <h3>${location.name}</h3>
                <p>${location.description}</p>
            `);
});

const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.style.display = 'block';
    } else {
        backToTopButton.style.display = 'none';
    }
});

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});