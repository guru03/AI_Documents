(function () {
    const storageKey = 'preferred-theme';
    const stylesheet = document.getElementById('theme-stylesheet');
    const toggleButton = document.querySelector('button');
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    if (!stylesheet || !toggleButton) {
        return;
    }

    function applyTheme(theme) {
        const isDark = theme === 'dark';
        stylesheet.setAttribute('href', isDark ? 'dark.css' : 'light.css');
        toggleButton.textContent = isDark ? 'Light Mode' : 'Dark Mode';
        if (themeMeta) {
            themeMeta.setAttribute('content', isDark ? '#0b1120' : '#f4f6f9');
        }
        localStorage.setItem(storageKey, theme);
    }

    const savedTheme = localStorage.getItem(storageKey);
    const systemPrefersDark =
        window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(savedTheme || (systemPrefersDark ? 'dark' : 'light'));

    toggleButton.addEventListener('click', function () {
        const current = localStorage.getItem(storageKey) === 'dark' ? 'dark' : 'light';
        applyTheme(current === 'dark' ? 'light' : 'dark');
    });
})();