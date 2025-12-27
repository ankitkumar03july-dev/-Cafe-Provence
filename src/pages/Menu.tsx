import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Menu = () => {
  const lunchMenu = {
    starters: [
      { name: "Soupe du Jour", description: "Chef's daily selection", price: "9" },
      { name: "Soupe à l'Oignon", description: "Classic onion soup with gruyère", price: "12" },
      { name: "La Salade Caesar", description: "Romaine, parmesan, croutons, caesar dressing", price: "12" },
      { name: "Salade de Chèvre Chaud", description: "Warm goat cheese, mixed greens, honey vinaigrette", price: "15" },
      { name: "Pâté de Campagne", description: "Country-style pâté with cornichons", price: "14" },
    ],
    mains: [
      { name: "Croque Monsieur", description: "Ham & gruyère on brioche, béchamel", price: "16" },
      { name: "Quiche Lorraine", description: "Bacon, gruyère, onion, served with salad", price: "15" },
      { name: "Salade Niçoise", description: "Tuna, haricots verts, olives, egg, potatoes", price: "18" },
      { name: "Poulet Rôti", description: "Roasted half chicken, herbs de Provence", price: "22" },
      { name: "Steak Frites", description: "Grilled hanger steak, pommes frites, herb butter", price: "26" },
    ],
  };

  const dinnerMenu = {
    aperitifs: [
      { name: "Marcona Almonds", price: "7" },
      { name: "Marinated Olives", price: "7" },
      { name: "Date, Blue Cheese, Bacon", price: "8" },
      { name: "All Three", price: "15" },
    ],
    starters: [
      { name: "Soupe à l'Oignon", description: "Classic French onion soup with gruyère", price: "12" },
      { name: "La Salade Caesar", description: "Romaine, parmesan, garlic croutons", price: "12" },
      { name: "Salade d'Endives au Bleu", description: "Belgian endive, blue cheese, walnuts", price: "12" },
      { name: "Salade de Chèvre Chaud", description: "Warm goat cheese on mixed greens", price: "15" },
      { name: "Salade de Betterave", description: "Roasted beets, goat cheese, arugula", price: "17" },
    ],
    classics: [
      { name: "Les Moules Marinières", description: "Mussels in white wine, shallots, herbs", price: "17" },
      { name: "Pâté de Campagne", description: "Country pâté with cornichons & mustard", price: "14" },
      { name: "Coquilles Saint-Jacques", description: "Pan-seared scallops, brown butter", price: "23" },
      { name: "Les Escargots de Bourgogne", description: "Burgundy snails in garlic-parsley butter", price: "14" },
      { name: "Galette de Crabe Bleu", description: "Blue crab cake, remoulade sauce", price: "23" },
    ],
    entrees: [
      { name: "Filet de Saumon", description: "Atlantic salmon, lemon beurre blanc, vegetables", price: "32" },
      { name: "Magret de Canard", description: "Duck breast, cherry gastrique, potato gratin", price: "36" },
      { name: "Coq au Vin", description: "Braised chicken, red wine, mushrooms, pearl onions", price: "28" },
      { name: "Boeuf Bourguignon", description: "Slow-braised beef in burgundy wine", price: "34" },
      { name: "Filet Mignon", description: "8oz filet, peppercorn sauce, pommes purée", price: "45" },
      { name: "Carré d'Agneau", description: "Rack of lamb, herb crust, ratatouille", price: "42" },
      { name: "Sole Meunière", description: "Dover sole, brown butter, capers, lemon", price: "48" },
    ],
    sides: [
      { name: "Pommes Frites", price: "8" },
      { name: "Haricots Verts", price: "8" },
      { name: "Pommes Purée", price: "8" },
      { name: "Gratin Dauphinois", price: "10" },
      { name: "Ratatouille", price: "9" },
    ],
  };

  const desserts = [
    { name: "Crème Brûlée", description: "Classic vanilla custard, caramelized sugar", price: "10" },
    { name: "Tarte Tatin", description: "Caramelized apple tart, crème fraîche", price: "11" },
    { name: "Mousse au Chocolat", description: "Dark chocolate mousse, whipped cream", price: "10" },
    { name: "Profiteroles", description: "Choux pastry, vanilla ice cream, chocolate sauce", price: "12" },
    { name: "Soufflé du Jour", description: "Ask about our featured soufflé (Monday special)", price: "14" },
    { name: "Fromage", description: "Selection of French cheeses, honey, nuts", price: "16" },
  ];

  const cafes = [
    { name: "Provence Café", description: "Baileys, Grand Marnier, Frangelico + coffee", price: "12" },
    { name: "Parisian Café", description: "Grand Marnier, Kahlua + coffee", price: "11" },
    { name: "Hot French Nut Café", description: "Baileys, Frangelico, Amaretto + coffee", price: "12" },
    { name: "Millionaire Café", description: "Kahlua, Baileys, Frangelico + coffee", price: "12" },
  ];

  const wines = [
    { category: "Champagne & Sparkling", items: [
      { name: "Veuve Clicquot Brut", region: "Champagne", price: "95" },
      { name: "Crémant de Loire", region: "Loire Valley", price: "48" },
    ]},
    { category: "White Wines", items: [
      { name: "Chablis, Domaine Laroche", region: "Burgundy", price: "58" },
      { name: "Sancerre, Pascal Jolivet", region: "Loire Valley", price: "52" },
      { name: "Pouilly-Fuissé", region: "Burgundy", price: "62" },
    ]},
    { category: "Red Wines", items: [
      { name: "Côtes du Rhône", region: "Rhône Valley", price: "42" },
      { name: "Châteauneuf-du-Pape", region: "Rhône Valley", price: "78" },
      { name: "Bordeaux, Saint-Émilion", region: "Bordeaux", price: "68" },
      { name: "Pinot Noir, Bourgogne", region: "Burgundy", price: "56" },
    ]},
  ];

  const MenuSection = ({ title, items, showDescription = true }: { title: string; items: any[]; showDescription?: boolean }) => (
    <div className="mb-10">
      <h3 className="font-display text-2xl text-primary mb-6 pb-2 border-b border-border">
        {title}
      </h3>
      <div className="space-y-4">
        {items.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.03 * index }}
            className="flex justify-between items-start gap-4"
          >
            <div className="flex-1">
              <span className="text-foreground font-medium">{item.name}</span>
              {showDescription && item.description && (
                <span className="text-muted-foreground text-sm block">{item.description}</span>
              )}
              {item.region && (
                <span className="text-accent text-sm">{item.region}</span>
              )}
            </div>
            <span className="text-accent font-display text-lg">${item.price}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <Helmet>
        <title>Menus | Café Provence - French Restaurant Kansas City</title>
        <meta name="description" content="Explore our seasonal French menus featuring lunch, dinner, desserts, and fine wines. Authentic Provençal cuisine in Prairie Village." />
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
              <p className="text-gold-light font-display italic text-lg mb-2">La Carte</p>
              <h1 className="font-display text-4xl md:text-6xl text-primary-foreground mb-4">
                Our Menus
              </h1>
              <div className="w-16 h-0.5 bg-gold mx-auto mb-6" />
              <p className="text-primary-foreground/80 max-w-2xl mx-auto">
                Seasonal menus crafted with the finest ingredients, honoring French culinary traditions
              </p>
            </motion.div>
          </div>
        </section>

        {/* Menu Navigation */}
        <section className="py-8 bg-card border-b border-border sticky top-20 z-40">
          <div className="container mx-auto px-4">
            <nav className="flex flex-wrap justify-center gap-4 md:gap-8">
              {["Lunch", "Dinner", "Desserts", "Wine"].map((section) => (
                <a
                  key={section}
                  href={`#${section.toLowerCase()}`}
                  className="text-foreground hover:text-primary font-medium transition-colors"
                >
                  {section}
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* Lunch Menu */}
        <section id="lunch" className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <p className="text-accent font-display italic text-lg mb-2">Le Déjeuner</p>
                <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">Lunch Menu</h2>
                <p className="text-muted-foreground">Monday – Saturday, 11:00 AM – 2:30 PM</p>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <MenuSection title="Soups & Salads" items={lunchMenu.starters} />
                </div>
                <div>
                  <MenuSection title="Main Courses" items={lunchMenu.mains} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dinner Menu */}
        <section id="dinner" className="py-20 bg-card">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <p className="text-accent font-display italic text-lg mb-2">Le Dîner</p>
                <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">Dinner Menu</h2>
                <p className="text-muted-foreground">Mon–Thu 5–9 PM | Fri–Sat 5–10 PM</p>
              </motion.div>

              <MenuSection title="Aperitifs & Snacks" items={dinnerMenu.aperitifs} showDescription={false} />

              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <MenuSection title="Soups & Salads" items={dinnerMenu.starters} />
                  <MenuSection title="French Classics" items={dinnerMenu.classics} />
                </div>
                <div>
                  <MenuSection title="Entrées" items={dinnerMenu.entrees} />
                  <MenuSection title="Sides" items={dinnerMenu.sides} showDescription={false} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Desserts & Cafés */}
        <section id="desserts" className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <p className="text-accent font-display italic text-lg mb-2">Les Desserts</p>
                <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">Desserts & Cafés</h2>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-12">
                <MenuSection title="Desserts" items={desserts} />
                <MenuSection title="Dessert Cafés" items={cafes} />
              </div>
            </div>
          </div>
        </section>

        {/* Wine List */}
        <section id="wine" className="py-20 bg-card">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <p className="text-accent font-display italic text-lg mb-2">La Carte des Vins</p>
                <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">Wine Selection</h2>
                <p className="text-muted-foreground">A curated selection of French wines by the bottle</p>
              </motion.div>

              <div className="space-y-10">
                {wines.map((category) => (
                  <div key={category.category}>
                    <h3 className="font-display text-2xl text-primary mb-6 pb-2 border-b border-border">
                      {category.category}
                    </h3>
                    <div className="space-y-4">
                      {category.items.map((wine, index) => (
                        <motion.div
                          key={wine.name}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: 0.03 * index }}
                          className="flex justify-between items-start gap-4"
                        >
                          <div>
                            <span className="text-foreground font-medium">{wine.name}</span>
                            <span className="text-accent text-sm block">{wine.region}</span>
                          </div>
                          <span className="text-accent font-display text-lg">${wine.price}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-primary">
          <div className="container mx-auto px-4 text-center">
            <h3 className="font-display text-2xl md:text-3xl text-primary-foreground mb-4">
              Ready to Experience Café Provence?
            </h3>
            <p className="text-primary-foreground/80 mb-6">
              Reservations recommended for the best experience
            </p>
            <a
              href="https://www.opentable.com/restref/client/?restref=1072&lang=en-US"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-12 px-8 bg-accent text-accent-foreground font-medium rounded-md hover:bg-gold-light transition-colors shadow-gold"
            >
              Make a Reservation
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Menu;