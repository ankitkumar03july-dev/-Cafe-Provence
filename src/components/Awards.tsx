import { motion } from "framer-motion";
import { Star } from "lucide-react";

const Awards = () => {
  const awards = [
    "Top 100 Restaurants in the U.S.",
    "100 Most Romantic Restaurants",
    "Top 10 French Restaurants",
    "Best French Restaurant — KC Star",
    "Best Chef — Johnson County Post",
    "Best Service — Zagat",
  ];

  return (
    <section className="py-16 bg-primary overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center"
        >
          <div className="flex items-center gap-2 mb-6">
            <Star className="w-5 h-5 text-gold fill-gold" />
            <p className="text-primary-foreground/80 font-display italic text-lg">
              Award-Winning Excellence
            </p>
            <Star className="w-5 h-5 text-gold fill-gold" />
          </div>

          {/* Scrolling awards */}
          <div className="relative w-full overflow-hidden">
            <motion.div
              animate={{ x: [0, -1200] }}
              transition={{ 
                duration: 25, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="flex gap-8 whitespace-nowrap"
            >
              {[...awards, ...awards].map((award, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 text-primary-foreground/90"
                >
                  <span className="font-display text-lg md:text-xl">{award}</span>
                  <span className="text-gold">✦</span>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Awards;