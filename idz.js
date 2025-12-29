(() => {
    const key = "__vr_lb_styled__";

    const mark = (cell) => {
        if (cell.dataset[key] === "1") {
            cell.style.background = cell.dataset.__oldBg || "";
            cell.style.color = cell.dataset.__oldColor || "";
            cell.style.border = cell.dataset.__oldBorder || "";
            cell.style.boxShadow = cell.dataset.__oldShadow || "";
            cell.style.fontWeight = cell.dataset.__oldWeight || "";
            cell.style.borderRadius = cell.dataset.__oldRadius || "";
            cell.style.padding = cell.dataset.__oldPad || "";

            delete cell.dataset[key];
            return false;
        }

        cell.dataset.__oldBg = cell.style.background || "";
        cell.dataset.__oldColor = cell.style.color || "";
        cell.dataset.__oldBorder = cell.style.border || "";
        cell.dataset.__oldShadow = cell.style.boxShadow || "";
        cell.dataset.__oldWeight = cell.style.fontWeight || "";
        cell.dataset.__oldRadius = cell.style.borderRadius || "";
        cell.dataset.__oldPad = cell.style.padding || "";

        cell.style.background = "#ffe08a";
        cell.style.color = "#1f2937";
        cell.style.border = "2px solid #b45309";
        cell.style.boxShadow = "0 0 0 2px rgba(180,83,9,.25) inset";
        cell.style.fontWeight = "700";
        cell.style.borderRadius = "10px";
        cell.style.padding = "6px 8px";

        cell.dataset[key] = "1";
        return true;
    };

    const q = [...document.querySelectorAll("td, th, div, span")];
    let changed = 0;

    for (const el of q) {
        const txt = (el.innerText || el.textContent || "").trim();
        if (!txt) continue;

        if (txt.includes("ВР Лб")) {
            const cell =
                el.closest("td, th") ||
                el.closest(".cell, .lesson, .event, .schedule-cell") ||
                el.parentElement;

            if (cell) {
                if (mark(cell)) changed++;
            }
        }
    }

    alert(
        `ВР Лб: змінено ${changed} комірок (повторний запуск — скидання)`
    );
})();
