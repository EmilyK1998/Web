const themeToggle = document.getElementById("themeToggle");
if (localStorage.getItem("theme") === "dark"); {
    document.body.classList.add("dark-mode");
}
if (themeToggle) {
    const updateButton = () => {
        const isDark = document.body.classList.contains("dark-mode");
        themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
        themeToggle.setAttribute("aria-pressed", String(isDark));
    };
    updateButton();
    themeToggle.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark-mode");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        updateButton();
    });
}