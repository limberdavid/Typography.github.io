let fontScale = localStorage.getItem("fontScale") || 1;
document.documentElement.style.setProperty("--fs-base", fontScale);

if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
}

function toggleTheme() {
    document.body.classList.toggle("light");
    localStorage.setItem(
        "theme",
        document.body.classList.contains("light") ? "light" : "dark"
    );
}

function changeFontSize(value) {
    fontScale = Math.min(1.3, Math.max(0.8, Number(fontScale) + value * 0.05));
    document.documentElement.style.setProperty("--fs-base", fontScale);
    localStorage.setItem("fontScale", fontScale);
}
