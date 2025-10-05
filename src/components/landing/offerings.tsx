import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Zap, HeartPulse, Sparkles, Package } from 'lucide-react';

const offerings = [
  {
    icon: <Zap className="h-8 w-8 text-primary" />,
    title: 'Bespoke Skincare Formulations',
    description:
      'Tailored skincare solutions created just for you after a thorough analysis of your unique skin profile.',
  },
  {
    icon: <HeartPulse className="h-8 w-8 text-primary" />,
    title: 'Holistic Wellness Consultations',
    description:
      'Comprehensive guidance on nutrition, mindfulness, and lifestyle to nurture your inner and outer radiance.',
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: 'Artisan Crafted Beauty Tools',
    description:
      'Exquisite, ethically-sourced tools designed to elevate your daily rituals and enhance product efficacy.',
  },
  {
    icon: <Package className="h-8 w-8 text-primary" />,
    title: 'Exclusive Experience Packages',
    description:
      'Immersive journeys combining our finest treatments and services for a transformative wellness escape.',
  },
];

export default function Offerings() {
  return (
    <section
      id="offerings"
      className="w-full bg-secondary py-12 md:py-24 lg:py-32"
    >
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm">
            Our Offerings
          </div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
            A Unique Approach to Beauty
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Discover our curated selection of services and products, designed to
            honor your individuality and enhance your natural elegance.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {offerings.map((offering) => (
            <Card key={offering.title} className="flex flex-col">
              <CardHeader className="items-start gap-4">
                {offering.icon}
                <CardTitle className="text-lg font-semibold">
                  {offering.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{offering.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
