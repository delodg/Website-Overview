import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 px-4">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-green-50 text-green-600 rounded-full">
              Your Business Partner
            </div>
            <h1 className="text-5xl lg:text-6xl">
              Transform Your Business With Innovation
            </h1>
            <p className="text-xl text-gray-600">
              We help businesses grow and succeed through strategic solutions,
              cutting-edge technology, and exceptional service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="gap-2">
                Get Started <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
            <div className="flex gap-8 pt-4">
              <div>
                <div className="text-3xl text-green-600">500+</div>
                <div className="text-gray-600">Clients</div>
              </div>
              <div>
                <div className="text-3xl text-green-600">98%</div>
                <div className="text-gray-600">Satisfaction</div>
              </div>
              <div>
                <div className="text-3xl text-green-600">15+</div>
                <div className="text-gray-600">Years</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1694702740570-0a31ee1525c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjMxNjY1Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Modern office"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl hidden lg:block">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white">
                  ✓
                </div>
                <div>
                  <div>Trusted by Industry Leaders</div>
                  <div className="text-gray-500">Since 2010</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
