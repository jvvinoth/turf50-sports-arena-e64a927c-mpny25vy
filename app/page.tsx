"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteContent } from "@/lib/siteContent";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const sport = formData.get("sport");
    const message = formData.get("message");
    
    const mailtoLink = `mailto:info@turf50.com?subject=Inquiry from ${name}&body=Name: ${name}%0D%0AEmail: ${email}%0D%0APhone: ${phone}%0D%0ASport: ${sport}%0D%0AMessage: ${message}`;
    window.location.href = mailtoLink;
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="text-2xl font-bold text-slate-900">
                {siteContent.businessName}
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-slate-600 hover:text-slate-900 transition-colors">Services</a>
              <a href="#about" className="text-slate-600 hover:text-slate-900 transition-colors">About</a>
              <a href="#process" className="text-slate-600 hover:text-slate-900 transition-colors">How It Works</a>
              <a href="#testimonials" className="text-slate-600 hover:text-slate-900 transition-colors">Testimonials</a>
              <Button asChild>
                <a href="#contact">Book Now</a>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge className="bg-slate-900 text-white hover:bg-slate-800">
                {siteContent.tagline}
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
                {siteContent.hero.title}
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                {siteContent.hero.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="bg-slate-900 hover:bg-slate-800">
                  <a href="#contact">{siteContent.hero.ctaText}</a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="#services">{siteContent.hero.ctaSecondary}</a>
                </Button>
              </div>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={siteContent.hero.image}
                alt={siteContent.hero.imageAlt}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              {siteContent.services.title}
            </h2>
            <p className="text-xl text-slate-600">
              {siteContent.services.subtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteContent.services.items.map((service, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-slate-900">
                <CardHeader>
                  <div className="text-5xl mb-4">{service.icon}</div>
                  <CardTitle className="text-2xl text-slate-900">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-slate-600 leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-slate-50">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={siteContent.about.image}
                alt="Turf50 Sports Arena facilities"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-8">
              <div>
                <Badge className="bg-slate-900 text-white hover:bg-slate-800 mb-4">
                  {siteContent.about.subtitle}
                </Badge>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                  {siteContent.about.title}
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed mb-8">
                  {siteContent.about.description}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                {siteContent.about.stats.map((stat, index) => (
                  <div key={index} className="text-center p-6 bg-white rounded-xl shadow-md">
                    <div className="text-4xl font-bold text-slate-900 mb-2">{stat.value}</div>
                    <div className="text-sm text-slate-600">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                {siteContent.about.features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="text-green-600 mt-1">✓</div>
                    <p className="text-slate-700">{feature}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              {siteContent.process.title}
            </h2>
            <p className="text-xl text-slate-600">
              {siteContent.process.subtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {siteContent.process.steps.map((step, index) => (
              <div key={index} className="relative">
                <Card className="h-full border-2 hover:border-slate-900 transition-all">
                  <CardHeader>
                    <div className="text-6xl mb-4">{step.icon}</div>
                    <div className="text-5xl font-bold text-slate-200 mb-2">{step.number}</div>
                    <CardTitle className="text-2xl text-slate-900">{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base text-slate-600 leading-relaxed">
                      {step.description}
                    </CardDescription>
                  </CardContent>
                </Card>
                {index < siteContent.process.steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-slate-300 z-10"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-slate-900 text-white">
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              {siteContent.testimonials.title}
            </h2>
            <p className="text-xl text-slate-300">
              {siteContent.testimonials.subtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {siteContent.testimonials.items.map((testimonial, index) => (
              <Card key={index} className="bg-slate-800 border-slate-700 text-white">
                <CardHeader>
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.author}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-semibold text-lg">{testimonial.author}</div>
                      <div className="text-sm text-slate-400">{testimonial.role}</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 leading-relaxed italic">"{testimonial.quote}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto text-center max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {siteContent.cta.title}
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            {siteContent.cta.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <a href="#contact">{siteContent.cta.primaryButton}</a>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900" asChild>
              <a href="#services">{siteContent.cta.secondaryButton}</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              {siteContent.contact.title}
            </h2>
            <p className="text-xl text-slate-600">
              {siteContent.contact.subtitle}
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Visit Us</h3>
                <p className="text-lg text-slate-600 mb-2">{siteContent.businessName}</p>
                <p className="text-slate-600">{siteContent.contact.address}</p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Why Choose Turf50?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <span className="text-green-600 mt-1">✓</span>
                    <span className="text-slate-600">Premium facilities with international standards</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-green-600 mt-1">✓</span>
                    <span className="text-slate-600">Flexible booking options for all schedules</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-green-600 mt-1">✓</span>
                    <span className="text-slate-600">Expert coaching and training programs</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-green-600 mt-1">✓</span>
                    <span className="text-slate-600">Clean, safe, and well-maintained environment</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-slate-900 mb-3">Quick Contact</h3>
                <p className="text-slate-600 mb-4">
                  For immediate booking assistance or facility inquiries, feel free to reach out to us directly.
                </p>
                <Button size="lg" className="w-full bg-slate-900 hover:bg-slate-800">
                  Call Us Now
                </Button>
              </div>
            </div>

            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-2xl text-slate-900">Send Us a Message</CardTitle>
                <CardDescription>Fill out the form and we'll get back to you within 24 hours</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                      {siteContent.contact.formLabels.name}
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="John Doe"
                      className="w-full"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                      {siteContent.contact.formLabels.email}
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="john@example.com"
                      className="w-full"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
                      {siteContent.contact.formLabels.phone}
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      className="w-full"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="sport" className="block text-sm font-medium text-slate-700 mb-2">
                      {siteContent.contact.formLabels.sport}
                    </label>
                    <select
                      id="sport"
                      name="sport"
                      required
                      className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <option value="">Select a facility</option>
                      {siteContent.contact.sports.map((sport, index) => (
                        <option key={index} value={sport}>{sport}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                      {siteContent.contact.formLabels.message}
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      placeholder="Tell us about your requirements..."
                      rows={4}
                      className="w-full"
                    />
                  </div>
                  
                  <Button type="submit" size="lg" className="w-full bg-slate-900 hover:bg-slate-800">
                    {siteContent.contact.formLabels.submit}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold mb-4">{siteContent.businessName}</h3>
              <p className="text-slate-300 mb-4 max-w-md">
                {siteContent.footer.description}
              </p>
              <p className="text-slate-400">
                📍 {siteContent.location}
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {siteContent.footer.quickLinks.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="text-slate-300 hover:text-white transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Our Facilities</h4>
              <ul className="space-y-2">
                {siteContent.footer.facilities.map((facility, index) => (
                  <li key={index}>
                    <a href={facility.href} className="text-slate-300 hover:text-white transition-colors">
                      {facility.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <Separator className="bg-slate-700 mb-8" />
          
          <div className="text-center text-slate-400">
            <p>{siteContent.footer.copyright}</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
