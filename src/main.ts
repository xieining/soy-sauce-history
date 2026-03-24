const historySection = document.getElementById('history-section');
const typesSection = document.getElementById('types-section');

if (historySection && typesSection) {
    historySection.addEventListener('click', () => {
        // Show the section (remove hidden class for display: block/grid)
        typesSection.classList.remove('hidden');
        
        // Trigger reveal animation in next frame
        requestAnimationFrame(() => {
            typesSection.classList.add('visible');
            
            // Scroll down to the gallery smoothly
            typesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });

        // Hide hint
        const hint = historySection.querySelector('.interaction-hint');
        if (hint) {
            (hint as HTMLElement).style.opacity = '0';
            (hint as HTMLElement).style.pointerEvents = 'none';
        }
    });
}
