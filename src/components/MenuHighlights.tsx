import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import frenchDish from "@/assets/french-dish.jpg";

const MenuHighlights = () => {
  const menuCategories = [
    {
      category: "Aperitifs & Snacks",
      items: [
        { name: "Marcona Almonds", price: "7" },
        { name: "Marinated Olives", price: "7" },
        { name: "Date, Blue Cheese, Bacon", price: "8" },
      ],
    },
    {
      category: "Soups & Salads",
      items: [
        { name: "Soupe à l'Oignon", description: "Classic with gruyère", price: "12" },
        { name: "La Salade Caesar", price: "12" },
        { name: "Salade de Chèvre Chaud", price: "15" },
      ],
    },
    {
      category: "French Classics",
      items: [
        { name: "Les Moules Marinières", price: "17" },
        { name: "Les Escargots de Bourgogne", price: "14" },
        { name: "Coquilles Saint-Jacques", price: "23" },
        { name: "Galette de Crabe Bleu", price: "23" },
      ],
    },
  ];

  return (
    <section id="menus" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-accent font-display italic text-lg mb-2">La Carte</p>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
              Our Menus
            </h2>
            <div className="w-16 h-0.5 bg-accent mx-auto mb-6" />
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Seasonal menus inspired by French traditions and crafted with the finest local ingredients
            </p>
          </motion.div>

          {/* Menu Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-start mb-12">
            {/* Menu Items */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-10"
            >
              {menuCategories.map((category, catIndex) => (
                <div key={category.category}>
                  <h3 className="font-display text-2xl text-primary mb-6 pb-2 border-b border-border">
                    {category.category}
                  </h3>
                  <div className="space-y-4">
                    {category.items.map((item, itemIndex) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: 0.05 * itemIndex }}
                        className="flex justify-between items-start gap-4"
                      >
                        <div>
                          <span className="text-foreground font-medium">{item.name}</span>
                          {"description" in item && (
                            <span className="text-muted-foreground text-sm block">
                              {item.description}
                            </span>
                          )}
                        </div>
                        <span className="text-accent font-display text-lg">${item.price}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Featured Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square rounded-lg overflow-hidden shadow-elevated">
                <img
                  src={frenchDish}
                  alt="Signature French dish with elegant plating"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-lg shadow-elevated">
                <p className="font-display italic text-lg">Seasonal Menu</p>
                <p className="text-sm opacity-90">Fresh ingredients daily</p>
              </div>
            </motion.div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Button variant="hero" size="lg" asChild>
              <a
                href="https://cafeprovencekc.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Full Menu
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MenuHighlights;