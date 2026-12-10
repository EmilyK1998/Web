const themeToggle = document.getElementById("themeToggle");
if (localStorage.getItem("theme") === "dark") {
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

const pageProgress = document.getElementById("pageProgress");
if (pageProgress) {
    const updateProgress = () => {
        const scrollableHeight =
            document.documentElement.scrollHeight - window.innerHeight;
        pageProgress.value =
            scrollableHeight > 0
                ? Math.min(100, (window.scrollY / scrollableHeight) * 100)
                : 100;
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    window.addEventListener("load", updateProgress);
}

const modalImage = document.getElementById("modalImage");
document.querySelectorAll(".photo-thumbnail").forEach((button) => {
    button.addEventListener("click", () => {
        const photo = button.querySelector("img");
        if (!photo || !modalImage) {
            return;
        }

        modalImage.src = photo.currentSrc || photo.src;
        modalImage.alt = photo.alt;
    });
});
