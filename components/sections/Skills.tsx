"use client";

import { useDict } from "@/lib/i18n/useDict";
import { processSteps } from "@/content/skills";
import { digits } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";

export function Skills() {
  const { d, locale } = useDict();
  return (
    <section id="skills" className="section" aria-labelledby="process-title">
      <div className="wrap">
        <div className="process-heading">
          <div>
            <h2 id="process-title">{d.skills.title}</h2>
            <p className="lead">{d.skills.lead}</p>
          </div>
          <a className="btn btn-plain" href="#contact">{d.hero.ctaContact}<Icon name="arrow" size={18} /></a>
        </div>
        <ol className="process-steps">
          {processSteps.map((step, i) => (
            <li key={step.id}>
              <div className="process-art" aria-hidden="true">
                <span data-illustration={step.id} />
              </div>
              <div className="process-copy">
                <h3>
                  <span aria-hidden="true">{digits(String(i + 1).padStart(2, "0"), locale)}</span>
                  {step.label[locale]}
                </h3>
                <p>{step.body[locale]}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
