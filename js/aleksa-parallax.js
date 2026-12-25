(() => {
  const normalizePosition = (value, axis) => {
    if (!value) {
      return axis === "x" ? "50%" : "50%";
    }

    const trimmed = String(value).trim().toLowerCase();
    const keywordMap = axis === "x"
      ? { left: "0%", center: "50%", right: "100%" }
      : { top: "0%", center: "50%", bottom: "100%" };

    if (keywordMap[trimmed]) {
      return keywordMap[trimmed];
    }

    if (/^-?\d+(\.\d+)?$/.test(trimmed)) {
      return `${trimmed}px`;
    }

    return trimmed;
  };

  const getBackgroundPosition = (element, axis) => {
    const style = window.getComputedStyle(element);
    const value = axis === "x" ? style.backgroundPositionX : style.backgroundPositionY;
    return normalizePosition(value, axis);
  };

  const getResponsiveSpeed = (element) => {
    const desktopSpeed = Number.parseFloat(element.dataset.speedDesktop || "");
    const tabletSpeed = Number.parseFloat(element.dataset.speedTablet || "");
    const defaultSpeed = Number.parseFloat(element.dataset.speed || "0.14");

    if (window.innerWidth >= 1200 && Number.isFinite(desktopSpeed)) {
      return desktopSpeed;
    }

    if (window.innerWidth >= 768 && window.innerWidth < 1200 && Number.isFinite(tabletSpeed)) {
      return tabletSpeed;
    }

    return Number.isFinite(defaultSpeed) ? defaultSpeed : 0.14;
  };

  const elements = Array.from(document.querySelectorAll('[data-parallax="scroll"]'))
    .map((element) => {
      const imageSrc = element.dataset.imageSrc;
      if (imageSrc) {
        element.style.backgroundImage = `url("${imageSrc}")`;
      }

      const baseX = normalizePosition(element.dataset.positionX || getBackgroundPosition(element, "x"), "x");
      const baseY = normalizePosition(element.dataset.positionY || getBackgroundPosition(element, "y"), "y");

      element.style.backgroundRepeat = "no-repeat";
      element.style.backgroundSize = "cover";
      element.style.backgroundPosition = `${baseX} ${baseY}`;
      element.dataset.positionX = baseX;
      element.dataset.positionY = baseY;

      return {
        element,
        baseX,
        baseY
      };
    });

  if (!elements.length) {
    return;
  }

  let ticking = false;

  const update = () => {
    const viewportCenter = window.innerHeight / 2;

    for (const item of elements) {
      const rect = item.element.getBoundingClientRect();
      const distanceFromCenter = viewportCenter - (rect.top + rect.height / 2);
      const speed = getResponsiveSpeed(item.element);
      const maxShift = Math.max(36, rect.height * (window.innerWidth >= 1200 ? 0.32 : 0.24));
      const offset = Math.max(-maxShift, Math.min(maxShift, distanceFromCenter * speed));

      item.element.style.backgroundPosition = `${item.baseX} calc(${item.baseY} + ${offset.toFixed(1)}px)`;
    }

    ticking = false;
  };

  const requestUpdate = () => {
    if (ticking) {
      return;
    }

    ticking = true;
    window.requestAnimationFrame(update);
  };

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });
  window.addEventListener("load", requestUpdate);
  document.addEventListener("visibilitychange", requestUpdate);

  requestUpdate();
})();
