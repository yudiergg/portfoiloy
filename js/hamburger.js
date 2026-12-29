document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".gnb_toggle");
    const menu = document.querySelector(".gnb_menu");

    if (!toggle || !menu) {
        return;
    }

    const closeMenu = () => {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "프로젝트 메뉴 열기");
        menu.classList.remove("is_open");
        document.body.classList.remove("menu_open");
    };

    toggle.addEventListener("click", () => {
        const isOpen = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!isOpen));
        toggle.setAttribute("aria-label", isOpen ? "프로젝트 메뉴 열기" : "프로젝트 메뉴 닫기");
        menu.classList.toggle("is_open", !isOpen);
        document.body.classList.toggle("menu_open", !isOpen);
    });

    menu.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
            closeMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });
});
