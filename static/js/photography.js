// Game photography viewer: big shot + filmstrip, arrows, keyboard.
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".photo-viewer").forEach(viewer => {
        const thumbs = [...viewer.querySelectorAll(".pv-thumb")];
        if (!thumbs.length) return;

        const main    = viewer.querySelector(".pv-main");
        const link    = viewer.querySelector(".pv-link");
        const caption = viewer.querySelector(".pv-caption");
        const counter = viewer.querySelector(".pv-index");
        const strip   = viewer.querySelector(".pv-strip");
        let index = Math.max(0, thumbs.findIndex(t => t.getAttribute("aria-current") === "true"));

        function show(i) {
            index = (i + thumbs.length) % thumbs.length;
            const t = thumbs[index];

            main.classList.add("is-loading");
            const img = new Image();
            img.onload = img.onerror = () => {
                main.src = t.dataset.full;
                main.alt = t.querySelector("img").alt;
                main.classList.remove("is-loading");
            };
            img.src = t.dataset.full;

            link.href = t.dataset.full;
            caption.textContent = t.dataset.caption;
            counter.textContent = String(index + 1).padStart(2, "0");

            thumbs.forEach(b => b.removeAttribute("aria-current"));
            t.setAttribute("aria-current", "true");

            // keep the active thumbnail in view, without scrolling the page
            strip.scrollTo({
                left: t.offsetLeft - strip.offsetLeft - (strip.clientWidth - t.offsetWidth) / 2,
                behavior: "smooth"
            });
        }

        thumbs.forEach((t, i) => t.addEventListener("click", () => show(i)));
        viewer.querySelector(".pv-prev").addEventListener("click", () => show(index - 1));
        viewer.querySelector(".pv-next").addEventListener("click", () => show(index + 1));

        viewer.tabIndex = 0;
        viewer.addEventListener("keydown", e => {
            if (e.key === "ArrowLeft")  { show(index - 1); e.preventDefault(); }
            if (e.key === "ArrowRight") { show(index + 1); e.preventDefault(); }
        });
    });
});
