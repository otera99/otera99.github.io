(() => {
    const root = document.documentElement;
    const storageKey = "color-theme";

    function restoreTheme() {
        try {
            root.dataset.theme = localStorage.getItem(storageKey) === "dark" ? "dark" : "light";
        } catch {
            // The page can still switch themes when storage is unavailable.
        }
    }

    restoreTheme();

    document.addEventListener("DOMContentLoaded", () => {
        const button = document.querySelector(".theme-toggle");

        function updateLabel() {
            const label = root.dataset.theme === "dark" ? button.dataset.lightLabel : button.dataset.darkLabel;
            button.setAttribute("aria-label", label);
            button.title = label;
        }

        updateLabel();
        button.hidden = false;

        button.addEventListener("click", () => {
            const theme = root.dataset.theme === "dark" ? "light" : "dark";
            root.dataset.theme = theme;
            updateLabel();
            try {
                localStorage.setItem(storageKey, theme);
            } catch {
                // The selected theme stays active on this page.
            }
        });

        window.addEventListener("pageshow", (event) => {
            if (event.persisted) {
                restoreTheme();
                updateLabel();
            }
        });
    }, { once: true });
})();
