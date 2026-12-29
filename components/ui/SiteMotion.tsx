"use client";

import { useEffect } from "react";

/** Play a section's entrance once, without hiding content before hydration. */
export function SiteMotion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const hero = document.querySelector<HTMLElement>("#hero");
    const groups = [
      ".about-photo", ".about-text", ".works-header", ".project-grid > li",
      ".process-heading", ".process-steps > li", ".story", ".contact-intro", ".contact-form",
    ];
    const running = new Set<Animation>();
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (reduce.matches || boundingClientRect.top < 0 || target.matches(":focus-within")) continue;
        const card = target.matches("li");
        const photo = target.matches(".about-photo");
        const siblings = card ? Array.from(target.parentElement!.children) : [];
        const column = siblings.slice(0, siblings.indexOf(target))
          .filter(el => el instanceof HTMLElement && target instanceof HTMLElement && el.offsetTop === target.offsetTop).length;
        const start = photo
          ? { clipPath: "inset(0 0 70% 0 round 26px)", opacity: .4 }
          : { transform: card ? "translateY(50px) scale(.96)" : "translateY(32px)", opacity: 0 };
        const end = photo
          ? { clipPath: "inset(0 0 0 0 round 26px)", opacity: 1 }
          : { transform: "none", opacity: 1 };
        const animation = target.animate([start, end], {
          duration: photo ? 950 : 680,
          delay: column * 85 + (target.matches(".about-text, .contact-form") ? 100 : 0),
          easing: "cubic-bezier(.16, 1, .3, 1)", fill: "backwards",
        });
        running.add(animation);
        animation.onfinish = animation.oncancel = () => running.delete(animation);
      }
    }, { rootMargin: "0px 0px -4% 0px" });

    const observe = () => {
      if (reduce.matches) return;
      document.querySelectorAll(groups.join(",")).forEach(el => {
        if (el.getBoundingClientRect().top > window.innerHeight * .8) observer.observe(el);
      });
    };
    const grid = document.querySelector(".project-grid");
    const additions = new MutationObserver(records => {
      for (const record of records) record.addedNodes.forEach(node => {
        if (node instanceof HTMLElement && !reduce.matches) observer.observe(node);
      });
    });
    if (grid) additions.observe(grid, { childList: true });

    function move(event: PointerEvent) {
      if (!hero || !fine.matches || reduce.matches) return;
      const rect = hero.getBoundingClientRect();
      hero.style.setProperty("--light-x", (event.clientX - rect.left) + "px");
      hero.style.setProperty("--light-y", (event.clientY - rect.top) + "px");
    }
    function stop() {
      observer.disconnect();
      running.forEach(animation => animation.cancel());
      running.clear();
    }
    function refresh() {
      stop();
      observe();
    }
    function showFocused(event: FocusEvent) {
      if (!(event.target instanceof Element)) return;
      const group = event.target.closest(groups.join(","));
      if (!group) return;
      observer.unobserve(group);
      group.getAnimations().forEach(animation => {
        if (running.has(animation)) animation.cancel();
      });
    }
    observe();
    reduce.addEventListener("change", refresh);
    document.addEventListener("focusin", showFocused);
    hero?.addEventListener("pointermove", move, { passive: true });
    return () => {
      stop();
      additions.disconnect();
      reduce.removeEventListener("change", refresh);
      document.removeEventListener("focusin", showFocused);
      hero?.removeEventListener("pointermove", move);
    };
  }, []);
  return null;
}
