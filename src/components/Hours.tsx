import { motion } from "framer-motion";
import { Clock, MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hours = () => {
  const hours = [
    { day: "Monday – Saturday", lunch: "11:00 AM – 2:30 PM" },
    { day: "Monday – Thursday", dinner: "5:00 PM – 9:00 PM" },
    { day: "Friday & Saturday", dinner: "5:00 PM – 10:00 PM" },
    { day: "Sunday", status: "Closed" },
  ];

  return (
    <section id="hours" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Hours */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <Clock className="w-6 h-6 text-accent" />
                <h2 className="font-display text-3xl text-foreground">Hours</h2>
              </div>

              <div className="space-y-4 mb-8">
                <div className="pb-4 border-b border-border">
                  <p className="text-accent font-display text-lg mb-3">Lunch</p>
                  <div className="flex justify-between">
                    <span className="text-foreground">Monday – Saturday</span>
                    <span className="text-muted-foreground">11:00 AM – 2:30 PM</span>
                  </div>
                </div>

                <div className="pb-4 border-b border-border">
                  <p className="text-accent font-display text-lg mb-3">Dinner</p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-foreground">Monday – Thursday</span>
                      <span className="text-muted-foreground">5:00 PM – 9:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-foreground">Friday & Saturday</span>
                      <span className="text-muted-foreground">5:00 PM – 10:00 PM</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between text-muted-foreground">
                  <span>Sunday</span>
                  <span className="italic">Closed</span>
                </div>
              </div>

              <div className="p-6 bg-accent/10 rounded-lg">
                <p className="text-foreground font-medium mb-2">
                  Reservations Recommended
                </p>
                <p className="text-muted-foreground text-sm">
                  Book via OpenTable or call us directly. Email reservations are not accepted.
                </p>
              </div>
            </motion.div>

            {/* Contact & Location */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              id="contact"
            >
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="w-6 h-6 text-accent" />
                <h2 className="font-display text-3xl text-foreground">Visit Us</h2>
              </div>

              <div className="space-y-6 mb-8">
                <div>
                  <p className="text-foreground font-medium mb-1">Address</p>
                  <p className="text-muted-foreground">
                    3936 W. 69th Terrace<br />
                    Prairie Village, KS 66208
                  </p>
                  <p className="text-accent text-sm mt-1">
                    In the Shops of Prairie Village
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <a
                    href="tel:9133845998"
                    className="flex items-center gap-3 text-foreground hover:text-primary transition-colors"
                  >
                    <Phone className="w-5 h-5 text-accent" />
                    <span>(913) 384-5998</span>
                  </a>
                  <a
                    href="mailto:info@cafeprovencekc.com"
                    className="flex items-center gap-3 text-foreground hover:text-primary transition-colors"
                  >
                    <Mail className="w-5 h-5 text-accent" />
                    <span>info@cafeprovencekc.com</span>
                  </a>
                </div>
              </div>

              {/* Map Embed Placeholder */}
              <div className="aspect-video rounded-lg overflow-hidden bg-muted relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3101.5!2d-94.628!3d38.995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87c0eb0000000001%3A0x1!2sCaf%C3%A9%20Provence!5e0!3m2!1sen!2sus!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Café Provence Location Map"
                  className="absolute inset-0"
                />
              </div>
            </motion.div>
          </div>

          {/* Reservation CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 text-center p-12 bg-primary rounded-xl"
          >
            <h3 className="font-display text-3xl md:text-4xl text-primary-foreground mb-4">
              Join Us for an Unforgettable Meal
            </h3>
            <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Experience the warmth and elegance of French dining at Café Provence. 
              Reserve your table today.
            </p>
            <Button
              variant="gold"
              size="xl"
              asChild
            >
              <a
                href="https://www.opentable.com/restref/client/?restref=1072&lang=en-US"
                target="_blank"
                rel="noopener noreferrer"
              >
                Make a Reservation
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hours;