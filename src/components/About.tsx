import { motion } from "framer-motion";
import { Award, Heart, Leaf } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Heart,
      title: "Family-Owned",
      description: "A labor of love, serving Kansas City since our founding",
    },
    {
      icon: Leaf,
      title: "Seasonal Ingredients",
      description: "Fresh, locally-sourced produce inspiring every dish",
    },
    {
      icon: Award,
      title: "Award-Winning",
      description: "Recognized among America's Top 100 Restaurants",
    },
  ];

  return (
    <section id="about" className="py-24 bg-background">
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
            <p className="text-accent font-display italic text-lg mb-2">Notre Histoire</p>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
              A Taste of Provence
            </h2>
            <div className="w-16 h-0.5 bg-accent mx-auto" />
          </motion.div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-foreground/80 text-lg leading-relaxed mb-6">
                Nestled in the charming Shops of Prairie Village, Café Provence brings 
                the warmth and elegance of a French countryside bistro to Kansas City. 
                Our family-owned restaurant is dedicated to crafting authentic French 
                cuisine that honors tradition while celebrating the best of local ingredients.
              </p>
              <p className="text-foreground/80 text-lg leading-relaxed mb-6">
                Every dish tells a story—from classic escargots de Bourgogne to our 
                signature Monday night soufflé—each recipe is prepared with the care 
                and attention that only a true passion for French culinary arts can inspire.
              </p>
              <p className="text-muted-foreground italic font-display text-xl">
                "Nous cuisinons avec le cœur"
                <span className="block text-sm mt-1 not-italic">— We cook with heart</span>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-1 gap-6"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                  className="flex items-start gap-4 p-6 bg-card rounded-lg shadow-soft hover:shadow-elevated transition-shadow duration-300"
                >
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;