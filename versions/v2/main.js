document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const bar = document.getElementById('progress-bar');
    const header = document.querySelector('header');
    if (!header || !bar) return;
    const updateScroll = () => {
        const range = root.scrollHeight - root.clientHeight;
        bar.style.width = `${range > 0 ? Math.min(100, Math.max(0, window.scrollY / range * 100)) : 0}%`;
        header.classList.toggle('scrolled', window.scrollY > 50);
    };
    const measureHeader = () => {
        root.style.setProperty('--header-height', `${header.offsetHeight}px`);
        updateScroll();
    };
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', measureHeader);
    document.querySelectorAll('.skill-level[data-level]').forEach(level => {
        const percent = Number.parseInt(level.dataset.level, 10);
        if (!Number.isFinite(percent)) return;
        level.style.width = `${Math.max(0, Math.min(100, percent))}%`;
        level.setAttribute('aria-hidden', 'true');
        const name = level.parentElement.querySelector('.skill-name');
        if (name) name.textContent += ` · ${percent}%`;
    });
    measureHeader();
});
