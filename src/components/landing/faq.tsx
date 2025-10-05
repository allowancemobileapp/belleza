import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: "What makes Belleza's approach to beauty unique?",
    answer:
      'Belleza integrates personalized science with holistic wellness, creating bespoke solutions and experiences that celebrate individual beauty and promote overall well-being.',
  },
  {
    question: 'Can Belleza products be customized for specific needs?',
    answer:
      'Yes, customization is at the heart of Belleza. Many of our offerings, from skincare to wellness plans, are tailored to your unique profile and goals through expert consultations.',
  },
  {
    question:
      "What are Belleza's core values regarding ingredients and sourcing?",
    answer:
      'We are committed to ethical sourcing, sustainability, and using high-quality, often rare, ingredients. Our formulations prioritize efficacy and purity, free from harsh chemicals, reflecting our dedication to your health and the environment.',
  },
  {
    question: 'How can I start my Belleza journey?',
    answer:
      'We recommend beginning with a personalized consultation. This allows us to understand your unique aspirations and guide you towards the Belleza offerings that will best serve your journey.',
  },
  {
    question: 'Does Belleza offer virtual consultations or services?',
    answer:
      'Yes, Belleza provides virtual consultations and selected digital wellness programs, ensuring our unique expertise is accessible to you wherever you are.',
  },
];

export default function Faq() {
  return (
    <section id="faq" className="w-full bg-secondary py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm">
            FAQ
          </div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Find answers to common questions about our brand, products, and
            services.
          </p>
        </div>
        <div className="mx-auto max-w-3xl py-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index + 1}`}>
                <AccordionTrigger className="text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
