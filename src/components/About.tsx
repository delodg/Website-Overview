import { CheckCircle2 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const features = [
  "Industry-leading expertise",
  "Proven track record of success",
  "Customized solutions for every client",
  "Dedicated support team",
  "Innovative approaches",
  "Results-driven methodology",
];

export function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1709715357520-5e1047a2b691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nfGVufDF8fHx8MTc2MzIzMzc4OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Business team"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-green-600 text-white p-6 rounded-xl shadow-xl hidden lg:block">
              <div className="text-3xl">15+</div>
              <div>Years of Excellence</div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-green-50 text-green-600 rounded-full">
              About Us
            </div>
            <h2 className="text-4xl lg:text-5xl">
              Leading the Way in Business Innovation
            </h2>
            <p className="text-xl text-gray-600">
              Since 2010, we've been helping businesses transform and grow through
              strategic solutions and innovative thinking. Our team of experts brings
              decades of combined experience to every project.
            </p>
            <p className="text-gray-600">
              We believe in building lasting partnerships with our clients, understanding
              their unique challenges, and delivering solutions that create real,
              measurable impact.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
