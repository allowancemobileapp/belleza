import { ContactForm } from './contact-form';

export default function Contact() {
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
            Contact Us
          </div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
            Connect with Belleza
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We'd love to hear from you. Reach out with any questions or to begin
            your Belleza journey.
          </p>
        </div>
        <div className="mx-auto max-w-2xl py-12">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
