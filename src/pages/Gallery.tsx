import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

import heroBistro from "@/assets/hero-bistro.jpg";
import souffle from "@/assets/souffle.jpg";
import frenchDish from "@/assets/french-dish.jpg";
import escargots from "@/assets/escargots.jpg";
import cheeseBoard from "@/assets/cheese-board.jpg";
import privateDining from "@/assets/private-dining.jpg";
import patio from "@/assets/patio.jpg";
import onionSoup from "@/assets/onion-soup.jpg";
import cremeBrulee from "@/assets/creme-brulee.jpg";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const images = [
    { src: heroBistro, alt: "Elegant bistro interior with candlelit tables", category: "Interior" },
    { src: privateDining, alt: "Private dining room with crystal chandelier", category: "Interior" },
    { src: patio, alt: "Outdoor patio terrace with string lights", category: "Interior" },
    { src: frenchDish, alt: "Coq au vin with pearl onions", category: "Cuisine" },
    { src: escargots, alt: "Escargots de Bourgogne in garlic butter", category: "Cuisine" },
    { src: onionSoup, alt: "Classic French onion soup gratinée", category: "Cuisine" },
    { src: souffle, alt: "Signature chocolate soufflé", category: "Desserts" },
    { src: cremeBrulee, alt: "Crème brûlée with fresh berries", category: "Desserts" },
    { src: cheeseBoard, alt: "French cheese board selection", category: "Cuisine" },
  ];

  const categories = ["All", "Interior", "Cuisine", "Desserts"];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredImages = activeCategory === "All" 
    ? images 
    : images.filter(img => img.category === activeCategory);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = "auto";
  };

  const goToPrevious = () => {
    if (selectedImage === null) return;
    setSelectedImage(selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1);
  };

  const goToNext = () => {
    if (selectedImage === null) return;
    setSelectedImage(selectedImage === filteredImages.length - 1 ? 0 : selectedImage + 1);
  };

  return (
    <>
      <Helmet>
        <title>Photo Gallery | Café Provence - French Restaurant Kansas City</title>
        <meta name="description" content="View photos of Café Provence's elegant interior, exquisite French cuisine, and beautiful patio dining in Prairie Village, Kansas City." />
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
              <p className="text-gold-light font-display italic text-lg mb-2">La Galerie</p>
              <h1 className="font-display text-4xl md:text-6xl text-primary-foreground mb-4">
                Photo Gallery
              </h1>
              <div className="w-16 h-0.5 bg-gold mx-auto mb-6" />
              <p className="text-primary-foreground/80 max-w-2xl mx-auto">
                A glimpse into the warm ambiance and exquisite cuisine of Café Provence
              </p>
            </motion.div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 bg-card border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-all ${
                    activeCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-accent/20"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredImages.map((image, index) => (
                  <motion.div
                    key={image.src}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="group relative aspect-[4/3] rounded-lg overflow-hidden cursor-pointer shadow-soft hover:shadow-elevated transition-shadow"
                    onClick={() => openLightbox(index)}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-cream text-sm font-medium">{image.alt}</p>
                      <p className="text-gold-light text-xs">{image.category}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-charcoal/95 flex items-center justify-center"
              onClick={closeLightbox}
            >
              {/* Close button */}
              <button
                onClick={closeLightbox}
                className="absolute top-6 right-6 text-cream/80 hover:text-cream transition-colors z-10"
                aria-label="Close lightbox"
              >
                <X className="w-8 h-8" />
              </button>

              {/* Previous button */}
              <button
                onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
                className="absolute left-4 md:left-8 text-cream/80 hover:text-cream transition-colors z-10"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-10 h-10" />
              </button>

              {/* Image */}
              <motion.div
                key={selectedImage}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="max-w-5xl max-h-[80vh] mx-4"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={filteredImages[selectedImage].src}
                  alt={filteredImages[selectedImage].alt}
                  className="max-w-full max-h-[80vh] object-contain rounded-lg"
                />
                <p className="text-center text-cream mt-4 font-display">
                  {filteredImages[selectedImage].alt}
                </p>
              </motion.div>

              {/* Next button */}
              <button
                onClick={(e) => { e.stopPropagation(); goToNext(); }}
                className="absolute right-4 md:right-8 text-cream/80 hover:text-cream transition-colors z-10"
                aria-label="Next image"
              >
                <ChevronRight className="w-10 h-10" />
              </button>

              {/* Image counter */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-cream/60 text-sm">
                {selectedImage + 1} / {filteredImages.length}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </>
  );
};

export default Gallery;