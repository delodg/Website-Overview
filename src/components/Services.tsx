import { Briefcase, LineChart, Users, Zap, Shield, Lightbulb } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const services = [
  {
    icon: Briefcase,
    title: "Business Consulting",
    description: "Strategic guidance to help your business thrive in competitive markets.",
  },
  {
    icon: LineChart,
    title: "Growth Strategy",
    description: "Data-driven strategies to accelerate your business growth and revenue.",
  },
  {
    icon: Users,
    title: "Team Development",
    description: "Build and nurture high-performing teams that drive success.",
  },
  {
    icon: Zap,
    title: "Digital Transformation",
    description: "Modernize your operations with cutting-edge technology solutions.",
  },
  {
    icon: Shield,
    title: "Risk Management",
    description: "Protect your business with comprehensive risk assessment and mitigation.",
  },
  {
    icon: Lightbulb,
    title: "Innovation Lab",
    description: "Foster innovation and stay ahead of industry trends and disruption.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 bg-green-50 text-green-600 rounded-full mb-4">
            Our Services
          </div>
          <h2 className="text-4xl lg:text-5xl mb-4">
            Comprehensive Solutions for Your Business
          </h2>
          <p className="text-xl text-gray-600">
            We offer a full range of services designed to meet your unique business needs
            and drive sustainable growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow cursor-pointer"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-xl">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
