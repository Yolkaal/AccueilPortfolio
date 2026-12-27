const root = document.documentElement;

function savedTheme() {
    try { return localStorage.getItem("theme"); } catch { return null; }
}

root.dataset.theme = savedTheme() === "light" ? "light" : "dark";

document.addEventListener("DOMContentLoaded", () => {
    const menu = document.getElementById("menu");
    if (!menu) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "theme-toggle";

    function updateLabel() {
        const isLight = root.dataset.theme === "light";
        button.textContent = isLight ? "☾" : "☀";
        button.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
    }

    button.addEventListener("click", () => {
        root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
        try { localStorage.setItem("theme", root.dataset.theme); } catch {}
        updateLabel();
    });

    updateLabel();
    menu.append(button);
});
