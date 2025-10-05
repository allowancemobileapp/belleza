import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex h-[calc(100vh-3.5rem)] w-full items-center justify-center"
    >
      <div className="container px-4 text-center md:px-6">
        <div className="flex flex-col justify-center space-y-4">
          <div className="space-y-2">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              Experience Unique Beauty with Belleza
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              Crafting personalized elegance and holistic wellness, just for
              you. Discover a unique approach to beauty that celebrates your
              individuality.
            </p>
          </div>
          <div className="space-x-4">
            <Button asChild size="lg">
              <Link href="#offerings">Discover Your Journey</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
