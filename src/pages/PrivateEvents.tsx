import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Users, Calendar, Utensils, Wine, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import privateDiningImg from "@/assets/private-dining.jpg";

const PrivateEvents = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventDate: "",
    guestCount: "",
    eventType: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: "Inquiry Received!",
      description: "We'll contact you within 24 hours to discuss your event.",
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      eventDate: "",
      guestCount: "",
      eventType: "",
      message: "",
    });
    setIsSubmitting(false);
  };

  const eventTypes = [
    "Wedding Rehearsal Dinner",
    "Anniversary Celebration",
    "Birthday Party",
    "Corporate Event",
    "Holiday Party",
    "Graduation Celebration",
    "Other",
  ];

  const features = [
    { icon: Users, title: "Intimate Settings", description: "Private dining for 10-40 guests" },
    { icon: Utensils, title: "Custom Menus", description: "Tailored French cuisine for your event" },
    { icon: Wine, title: "Wine Pairings", description: "Curated selections from our cellar" },
    { icon: Calendar, title: "Flexible Scheduling", description: "Lunch & dinner availability" },
  ];

  return (
    <>
      <Helmet>
        <title>Private Events & Catering | Café Provence - French Restaurant Kansas City</title>
        <meta name="description" content="Host your private event at Café Provence. Perfect for rehearsal dinners, corporate events, and celebrations. Custom French menus available." />
      </Helmet>

      <Header />

      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-32 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={privateDiningImg}
              alt="Private dining room at Café Provence"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/60 to-charcoal/40" />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <p className="text-gold-light font-display italic text-lg mb-2">Événements Privés</p>
              <h1 className="font-display text-4xl md:text-6xl text-cream mb-4">
                Private Events & Catering
              </h1>
              <div className="w-16 h-0.5 bg-gold mb-6" />
              <p className="text-cream/90 text-lg leading-relaxed">
                Create unforgettable memories with an intimate French dining experience. 
                Our elegant private dining room and custom menus make every occasion special.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 * index }}
                    className="text-center p-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="w-8 h-8 text-accent" />
                    </div>
                    <h3 className="font-display text-xl text-foreground mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Event Details & Form */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-16">
                {/* Event Information */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <p className="text-accent font-display italic text-lg mb-2">Your Event</p>
                  <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
                    The Perfect Venue
                  </h2>

                  <div className="space-y-6 mb-8">
                    <p className="text-foreground/80 leading-relaxed">
                      Our private dining room offers an intimate setting for your special occasion. 
                      With crystal chandeliers, exposed brick, and elegant table settings, every 
                      detail creates an atmosphere of refined French sophistication.
                    </p>

                    <div className="space-y-4">
                      <h3 className="font-display text-xl text-foreground">What We Offer</h3>
                      {[
                        "Private dining room seating 10-40 guests",
                        "Custom prix fixe menus tailored to your preferences",
                        "Sommelier-selected wine pairings",
                        "Dedicated service staff for your event",
                        "Flexible timing for lunch or dinner",
                        "Audio/visual equipment available",
                        "Complimentary menu tastings for larger events",
                      ].map((item, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 bg-primary rounded-lg">
                    <h3 className="font-display text-xl text-primary-foreground mb-3">
                      Pricing
                    </h3>
                    <p className="text-primary-foreground/80 text-sm mb-4">
                      Custom menus starting at $65 per person. Final pricing depends on 
                      menu selections, wine pairings, and guest count.
                    </p>
                    <p className="text-gold-light font-display italic">
                      Contact us for a personalized quote
                    </p>
                  </div>
                </motion.div>

                {/* Inquiry Form */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <div className="bg-background p-8 rounded-xl shadow-soft">
                    <h3 className="font-display text-2xl text-foreground mb-6">
                      Request Information
                    </h3>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                          Your Name *
                        </label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Full name"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                            Email *
                          </label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="you@email.com"
                          />
                        </div>
                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                            Phone *
                          </label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            placeholder="(555) 555-5555"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="eventDate" className="block text-sm font-medium text-foreground mb-2">
                            Preferred Date
                          </label>
                          <Input
                            id="eventDate"
                            name="eventDate"
                            type="date"
                            value={formData.eventDate}
                            onChange={handleChange}
                          />
                        </div>
                        <div>
                          <label htmlFor="guestCount" className="block text-sm font-medium text-foreground mb-2">
                            Number of Guests
                          </label>
                          <Input
                            id="guestCount"
                            name="guestCount"
                            type="number"
                            min="10"
                            max="40"
                            value={formData.guestCount}
                            onChange={handleChange}
                            placeholder="10-40"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="eventType" className="block text-sm font-medium text-foreground mb-2">
                          Type of Event
                        </label>
                        <select
                          id="eventType"
                          name="eventType"
                          value={formData.eventType}
                          onChange={handleChange}
                          className="w-full h-10 px-3 rounded-md border border-input bg-background text-foreground"
                        >
                          <option value="">Select event type</option>
                          {eventTypes.map((type) => (
                            <option key={type} value={type}>{type}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                          Additional Details
                        </label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us about your event, dietary requirements, or any special requests..."
                          rows={4}
                        />
                      </div>

                      <Button 
                        type="submit" 
                        variant="hero" 
                        size="lg" 
                        className="w-full"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Sending..." : "Submit Inquiry"}
                      </Button>

                      <p className="text-xs text-muted-foreground text-center">
                        We typically respond within 24 hours
                      </p>
                    </form>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-primary">
          <div className="container mx-auto px-4 text-center">
            <h3 className="font-display text-2xl md:text-3xl text-primary-foreground mb-4">
              Prefer to Speak Directly?
            </h3>
            <p className="text-primary-foreground/80 mb-6">
              Call us to discuss your event with our events coordinator
            </p>
            <a
              href="tel:9133845998"
              className="inline-flex items-center justify-center h-12 px-8 bg-accent text-accent-foreground font-medium rounded-md hover:bg-gold-light transition-colors shadow-gold"
            >
              (913) 384-5998
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default PrivateEvents;