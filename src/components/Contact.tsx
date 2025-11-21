import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card, CardContent } from "./ui/card";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    detail: "+1 (555) 123-4567",
  },
  {
    icon: Mail,
    title: "Email",
    detail: "hello@olifu.com",
  },
  {
    icon: MapPin,
    title: "Office",
    detail: "123 Business St, New York, NY 10001",
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 bg-green-50 text-green-600 rounded-full mb-4">
            Get In Touch
          </div>
          <h2 className="text-4xl lg:text-5xl mb-4">
            Let's Start a Conversation
          </h2>
          <p className="text-xl text-gray-600">
            Ready to transform your business? Reach out to us and let's discuss how
            we can help you achieve your goals.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <Card key={index}>
                <CardContent className="p-6 text-center space-y-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <Icon className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-xl">{info.title}</h3>
                  <p className="text-gray-600">{info.detail}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-8">
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm">Name</label>
                  <Input id="name" placeholder="Your name" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm">Email</label>
                  <Input id="email" type="email" placeholder="your@email.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm">Subject</label>
                <Input id="subject" placeholder="How can we help?" />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm">Message</label>
                <Textarea
                  id="message"
                  placeholder="Tell us more about your project..."
                  rows={6}
                />
              </div>
              <Button type="submit" className="w-full" size="lg">
                Send Message
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
