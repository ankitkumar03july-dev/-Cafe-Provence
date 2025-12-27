import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Gift, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const GiftCards = () => {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);

  const giftAmounts = [50, 75, 100, 150, 200, 250];

  return (
    <>
      <Helmet>
        <title>Gift Cards | Café Provence - French Restaurant Kansas City</title>
        <meta name="description" content="Purchase Café Provence gift cards for the perfect gift. Give the gift of authentic French dining in Prairie Village, Kansas City." />
      </Helmet>

      <Header />

      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 bg-primary">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-gold-light font-display italic text-lg mb-2">Cartes Cadeaux</p>
              <h1 className="font-display text-4xl md:text-6xl text-primary-foreground mb-4">
                Gift Cards
              </h1>
              <div className="w-16 h-0.5 bg-gold mx-auto mb-6" />
              <p className="text-primary-foreground/80 max-w-2xl mx-auto">
                Give the gift of an unforgettable French dining experience
              </p>
            </motion.div>
          </div>
        </section>

        {/* Gift Card Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-16">
                {/* Gift Card Visual */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="flex items-center justify-center"
                >
                  <div className="relative w-full max-w-md aspect-[1.6/1] bg-gradient-to-br from-primary via-burgundy-light to-primary rounded-2xl shadow-elevated p-8 flex flex-col justify-between">
                    {/* Decorative pattern */}
                    <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                      <svg viewBox="0 0 100 100" fill="currentColor" className="text-cream">
                        <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                        <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.5" />
                        <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="0.5" />
                      </svg>
                    </div>

                    <div>
                      <p className="text-gold-light font-display italic text-sm mb-1">Gift Card</p>
                      <h3 className="font-display text-3xl text-cream">Café Provence</h3>
                    </div>

                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-cream/60 text-xs uppercase tracking-wider mb-1">Value</p>
                        <p className="font-display text-4xl text-gold">
                          ${selectedAmount || "___"}
                        </p>
                      </div>
                      <Gift className="w-10 h-10 text-gold-light" />
                    </div>
                  </div>
                </motion.div>

                {/* Purchase Form */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <h2 className="font-display text-3xl text-foreground mb-6">
                    Select an Amount
                  </h2>

                  <div className="grid grid-cols-3 gap-4 mb-8">
                    {giftAmounts.map((amount) => (
                      <button
                        key={amount}
                        onClick={() => setSelectedAmount(amount)}
                        className={`py-4 rounded-lg font-display text-xl transition-all ${
                          selectedAmount === amount
                            ? "bg-primary text-primary-foreground shadow-elevated"
                            : "bg-card text-foreground hover:bg-muted border border-border"
                        }`}
                      >
                        ${amount}
                      </button>
                    ))}
                  </div>

                  <div className="p-6 bg-card rounded-lg mb-8">
                    <h3 className="font-display text-xl text-foreground mb-4">
                      How to Purchase
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      To purchase a gift card, please contact us directly. Gift cards can be 
                      picked up at the restaurant or mailed to your preferred address.
                    </p>

                    <div className="space-y-3">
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
                      <div className="flex items-start gap-3 text-muted-foreground">
                        <MapPin className="w-5 h-5 text-accent mt-0.5" />
                        <span>3936 W. 69th Terrace, Prairie Village, KS</span>
                      </div>
                    </div>
                  </div>

                  <Button variant="hero" size="xl" className="w-full" asChild>
                    <a href="tel:9133845998">
                      Call to Order Gift Card
                    </a>
                  </Button>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Gift Cards */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-accent font-display italic text-lg mb-2">The Perfect Gift</p>
                <h2 className="font-display text-3xl md:text-4xl text-foreground mb-8">
                  For Every Occasion
                </h2>
              </motion.div>

              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { title: "Anniversaries", description: "Celebrate your special day with an intimate French dinner" },
                  { title: "Birthdays", description: "Give the gift of an unforgettable culinary experience" },
                  { title: "Thank You", description: "Show appreciation with the elegance of French cuisine" },
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 * index }}
                    className="p-6 bg-background rounded-lg shadow-soft"
                  >
                    <h3 className="font-display text-xl text-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-primary">
          <div className="container mx-auto px-4 text-center">
            <h3 className="font-display text-2xl md:text-3xl text-primary-foreground mb-4">
              Questions About Gift Cards?
            </h3>
            <p className="text-primary-foreground/80 mb-6">
              Our team is happy to help with custom amounts or special requests
            </p>
            <a
              href="mailto:info@cafeprovencekc.com"
              className="inline-flex items-center justify-center h-12 px-8 bg-accent text-accent-foreground font-medium rounded-md hover:bg-gold-light transition-colors shadow-gold"
            >
              Contact Us
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default GiftCards;