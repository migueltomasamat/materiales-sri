(function () {
  const RA_INFO = {
    RA1: {
      peso: 15,
      titulo:
        "RA1. Administra servicios de resolución de nombres, analizándolos y garantizando la seguridad del servicio.",
    },
    RA2: {
      peso: 10,
      titulo:
        "RA2. Administra servicios de configuración automática, identificándolos y verificando la correcta asignación de los parámetros.",
    },
    RA3: {
      peso: 15,
      titulo:
        "RA3. Administra servidores Web aplicando criterios de configuración y asegurando el funcionamiento del servicio.",
    },
    RA4: {
      peso: 12,
      titulo:
        "RA4. Administra servicios de transferencia de archivos asegurando y limitando el acceso a la información.",
    },
    RA5: {
      peso: 16,
      titulo:
        "RA5. Administra servidores de correo electrónico, aplicando criterios de configuración y garantizando la seguridad del servicio.",
    },
    RA6: {
      peso: 12,
      titulo:
        "RA6. Administra servicios de mensajería instantánea, noticias y listas de distribución, verificando y asegurando el acceso de los usuarios.",
    },
    RA7: {
      peso: 10,
      titulo:
        "RA7. Administra servicios de audio identificando las necesidades de distribución y adaptando los formatos.",
    },
    RA8: {
      peso: 10,
      titulo:
        "RA8. Administra servicios de vídeo identificando las necesidades de distribución y adaptando los formatos.",
    },
  };

  function formatPercent(value) {
    return (
      value.toLocaleString("es-ES", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }) + " %"
    );
  }

  function initCriteriaFilter() {
    const widget = document.querySelector("[data-ce-filter-widget]");
    if (!widget || widget.dataset.initialized === "true") return;
    widget.dataset.initialized = "true";

    const pills = Array.from(widget.querySelectorAll(".ce-pill"));
    const searchInput = widget.querySelector(".ce-search-input");
    const rows = Array.from(widget.querySelectorAll("tbody tr[data-ra]"));
    const emptyRow = widget.querySelector(".ce-empty-row");
    const banner = widget.querySelector(".ce-ra-banner");
    const countEl = widget.querySelector("[data-ce-count]");
    const raSumEl = widget.querySelector("[data-ce-ra-sum]");
    const globalSumEl = widget.querySelector("[data-ce-global-sum]");
    const footRaSumEl = widget.querySelector("[data-ce-foot-ra]");
    const footGlobalSumEl = widget.querySelector("[data-ce-foot-global]");

    const raHrefMap = {};
    rows.forEach((row) => {
      const ra = row.dataset.ra;
      if (ra && !raHrefMap[ra]) {
        const tag = row.querySelector(".ce-ra-tag");
        if (tag && tag.getAttribute("href")) {
          raHrefMap[ra] = tag.getAttribute("href");
        }
      }
    });

    let activeRa = "ALL";
    let query = "";

    function applyFilter() {
      const normalized = query.trim().toLowerCase();
      let visibleCount = 0;
      let sumRa = 0;
      let sumGlobal = 0;

      rows.forEach((row) => {
        const ra = row.dataset.ra;
        const text = row.textContent.toLowerCase();
        const matchesRa = activeRa === "ALL" || ra === activeRa;
        const matchesQuery = !normalized || text.includes(normalized);
        const visible = matchesRa && matchesQuery;

        row.hidden = !visible;
        if (visible) {
          visibleCount += 1;
          sumRa += parseFloat(row.dataset.pesoRa || "0");
          sumGlobal += parseFloat(row.dataset.pesoGlobal || "0");
        }
      });

      if (emptyRow) {
        emptyRow.hidden = visibleCount > 0;
      }

      if (countEl) {
        countEl.textContent = String(visibleCount);
      }

      const raSumText = activeRa === "ALL" ? "—" : formatPercent(sumRa);
      const globalSumText = formatPercent(sumGlobal);

      if (raSumEl) raSumEl.textContent = raSumText;
      if (globalSumEl) globalSumEl.textContent = globalSumText;
      if (footRaSumEl) footRaSumEl.textContent = raSumText;
      if (footGlobalSumEl) footGlobalSumEl.textContent = globalSumText;

      if (banner) {
        if (activeRa !== "ALL" && RA_INFO[activeRa]) {
          const info = RA_INFO[activeRa];
          const href =
            raHrefMap[activeRa] ||
            "resultados-aprendizaje/" + activeRa.toLowerCase() + "/";
          banner.hidden = false;
          banner.innerHTML =
            "<strong>" +
            info.titulo +
            "</strong> · Peso en el módulo: <strong>" +
            info.peso +
            ' %</strong> · <a href="' +
            href +
            '">Abrir ficha del ' +
            activeRa +
            "</a>";
        } else {
          banner.hidden = true;
          banner.textContent = "";
        }
      }
    }

    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        activeRa = pill.dataset.ra || "ALL";
        pills.forEach((p) => {
          const isCurrent = p === pill;
          p.classList.toggle("is-active", isCurrent);
          p.setAttribute("aria-pressed", isCurrent ? "true" : "false");
        });
        applyFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        query = event.target.value || "";
        applyFilter();
      });
    }

    applyFilter();
  }

  if (typeof document$ !== "undefined" && document$.subscribe) {
    document$.subscribe(initCriteriaFilter);
  } else {
    document.addEventListener("DOMContentLoaded", initCriteriaFilter);
  }
})();
