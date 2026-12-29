import { useEffect } from "react";
import { useStore, type SectionId } from "@/lib/store";

/** Follow the section just below the header, including short sections near the end. */
export function useScrollSpy(ids: SectionId[]) {
  const setActive = useStore((s) => s.setActiveSection);

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;

    const header = document.querySelector(".site-header");
    let frame = 0;
    function update() {
      frame = 0;
      const marker = (header?.getBoundingClientRect().bottom ?? 0) + window.innerHeight * .15;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      let current = sections[0];
      if (atEnd) {
        current = sections[sections.length - 1];
      } else {
        for (const section of sections) {
          if (section.getBoundingClientRect().top > marker) break;
          current = section;
        }
      }
      const id = current.id as SectionId;
      if (useStore.getState().activeSection !== id) setActive(id);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    sections.forEach(section => observer.observe(section));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [ids, setActive]);
}
