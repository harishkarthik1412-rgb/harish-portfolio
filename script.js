function showSection(sectionId) {
    const sections = document.querySelectorAll('.content-section');

    sections.forEach(section => {
        section.style.display = 'none';
    });

    const activeSection = document.getElementById(sectionId);
    activeSection.style.display = 'block';

    // Restart animation on every click
    activeSection.style.animation = 'none';
    activeSection.offsetHeight; // force reflow
    activeSection.style.animation = null;
}

// Default section on load
showSection('profile');