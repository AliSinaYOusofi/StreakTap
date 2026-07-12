"use client";

import { useState } from "react";
import { Heading, Text } from "@once-ui-system/core";
import { landing } from "@/resources";
import { ScrollReveal } from "./ScrollReveal";

export const FAQ = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="streaktap-faq">
      <ScrollReveal translateY={8} className="streaktap-faq-side">
        <div className="streaktap-faq-intro">
          <Text as="span" onBackground="neutral-weak" className="streaktap-eyebrow">
            FAQ
          </Text>
          <Heading as="h2" wrap="balance" className="streaktap-display-m">
            Questions, briefly answered.
          </Heading>
          <div className="streaktap-faq-dots" aria-hidden="true">
            {landing.faq.map((item, index) => (
              <button
                key={item.q}
                type="button"
                tabIndex={-1}
                className={`streaktap-faq-dot${open === index ? " is-active" : ""}`}
                onClick={() => setOpen(index)}
              />
            ))}
          </div>
          <Text
            variant="body-default-s"
            onBackground="neutral-weak"
            className="streaktap-body-copy"
          >
            {landing.faq.length} answers. No fine print.
          </Text>
        </div>
      </ScrollReveal>

      <div className="streaktap-faq-list">
        {landing.faq.map((item, index) => {
          const isOpen = open === index;
          return (
            <ScrollReveal
              key={item.q}
              translateY={8}
              delay={Math.min(index, 4) * 0.05}
            >
              <div className={`streaktap-faq-item${isOpen ? " is-open" : ""}`}>
                <button
                  type="button"
                  className="streaktap-faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`streaktap-faq-panel-${index}`}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span className="streaktap-faq-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="streaktap-faq-question">{item.q}</span>
                  <span className="streaktap-faq-marker" aria-hidden="true" />
                </button>
                <div
                  id={`streaktap-faq-panel-${index}`}
                  role="region"
                  className="streaktap-faq-panel"
                >
                  <div className="streaktap-faq-panel-inner">
                    <Text
                      as="p"
                      variant="body-default-m"
                      onBackground="neutral-weak"
                      className="streaktap-body-copy streaktap-faq-answer"
                    >
                      {item.a}
                    </Text>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </div>
  );
};
