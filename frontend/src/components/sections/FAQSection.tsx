'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { Accordion } from '@/components/ui/Accordion';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { FAQ_DATA } from '@/lib/constants';

export function FAQSection() {
  return (
    <section id="faq" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-r from-transparent via-zumma-purple/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about ZummaCoin and our ecosystem."
          gradient="main"
        />

        <ScrollReveal direction="up" delay={0.2}>
          <div className="bg-zumma-darker/50 rounded-3xl p-4 sm:p-8 border border-zumma-border/50 backdrop-blur-md">
            <Accordion items={FAQ_DATA} />
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.4}>
          <div className="mt-12 text-center">
            <p className="text-zumma-text-dim mb-4">
              Still have questions? We&apos;re here to help.
            </p>
            <a href="mailto:support@zummacoin.io" className="inline-flex items-center text-zumma-purple hover:text-zumma-purple-light font-medium transition-colors">
              Contact our support team &rarr;
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
