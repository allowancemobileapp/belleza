import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function About() {
  const aboutImage = PlaceHolderImages.find((p) => p.id === 'about-image');

  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
              Our Mission
            </div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Personalized Beauty, Holistic Wellness
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Belleza is born from a desire to move beyond one-size-fits-all
              beauty. We are dedicated to a world where beauty is a personal
              journey of discovery and well-being. Our mission is to blend
              cutting-edge innovation with time-honored holistic practices to
              create solutions that are as unique as you are.
            </p>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We believe in the power of individual elegance and the importance
              of nurturing both body and soul. At Belleza, every product,
              treatment, and consultation is a step towards realizing your most
              radiant, authentic self.
            </p>
          </div>
          <div className="flex justify-center">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                data-ai-hint={aboutImage.imageHint}
                width={450}
                height={675}
                className="aspect-[2/3] rounded-xl object-cover shadow-2xl"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
