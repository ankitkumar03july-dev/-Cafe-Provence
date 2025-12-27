import { motion } from "framer-motion";
import { Calendar, Sparkles } from "lucide-react";
import souffle from "@/assets/souffle.jpg";

const Specials = () => {
  const specials = [
    {
      day: "Monday",
      title: "Soufflé Night",
      description:
        "Indulge in our signature French dessert soufflé, crafted fresh each Monday evening. A delicate, airy delight that has become a beloved tradition at Café Provence.",
      icon: Sparkles,
      highlight: true,
    },
    {
      day: "Tuesday",
      title: "Prix Fixe Dinner",
      price: "$50/person",
      description:
        "A seasonally inspired four-course culinary journey featuring starter, soup or salad, entrée, and dessert—all thoughtfully designed fresh each week.",
      icon: Calendar,
      highlight: false,
    },
  ];

  return (
    <section id="specials" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-accent/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-accent font-display italic text-lg mb-2">Spécialités</p>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
              Weekly Specials
            </h2>
            <div className="w-16 h-0.5 bg-accent mx-auto" />
          </motion.div>

          {/* Specials Grid */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {specials.map((special, index) => (
              <motion.div
                key={special.day}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className={`relative p-8 rounded-xl ${
                  special.highlight
                    ? "bg-primary text-primary-foreground"
                    : "bg-card shadow-soft"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 ${
                      special.highlight ? "bg-cream/20" : "bg-accent/10"
                    }`}
                  >
                    <special.icon
                      className={`w-7 h-7 ${special.highlight ? "text-cream" : "text-accent"}`}
                    />
                  </div>
                  <div className="flex-1">
                    <p
                      className={`text-sm font-medium tracking-wider uppercase mb-1 ${
                        special.highlight ? "text-cream/80" : "text-accent"
                      }`}
                    >
                      Every {special.day}
                    </p>
                    <h3
                      className={`font-display text-2xl md:text-3xl mb-3 ${
                        special.highlight ? "text-cream" : "text-foreground"
                      }`}
                    >
                      {special.title}
                    </h3>
                    {"price" in special && (
                      <p
                        className={`text-lg font-display mb-3 ${
                          special.highlight ? "text-gold-light" : "text-accent"
                        }`}
                      >
                        {special.price}
                      </p>
                    )}
                    <p
                      className={`leading-relaxed ${
                        special.highlight ? "text-cream/90" : "text-muted-foreground"
                      }`}
                    >
                      {special.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Soufflé Image Feature */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative rounded-xl overflow-hidden"
          >
            <div className="aspect-[21/9] relative">
              <img
                src={souffle}
                alt="Signature chocolate soufflé dessert"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/40 to-transparent" />
              <div className="absolute inset-0 flex items-center p-8 md:p-12">
                <div className="max-w-lg">
                  <p className="text-gold-light font-display italic text-lg mb-2">
                    Signature Dessert
                  </p>
                  <h3 className="font-display text-3xl md:text-4xl text-cream mb-4">
                    The Famous Monday Soufflé
                  </h3>
                  <p className="text-cream/80 leading-relaxed">
                    Reserve your table for this unforgettable dessert experience. 
                    Our soufflé is prepared to order and rises to perfection—a true 
                    testament to French pastry artistry.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Specials;