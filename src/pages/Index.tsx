import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import MenuHighlights from "@/components/MenuHighlights";
import Specials from "@/components/Specials";
import Awards from "@/components/Awards";
import Hours from "@/components/Hours";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Café Provence | French Restaurant in Prairie Village, Kansas City</title>
        <meta
          name="description"
          content="Award-winning French bistro in Prairie Village, Kansas City. Authentic French cuisine, seasonal menus, Monday soufflé nights & Tuesday prix fixe dinners. Reservations recommended."
        />
        <meta
          name="keywords"
          content="French restaurant Kansas City, Café Provence, Prairie Village dining, French cuisine, romantic restaurant, fine dining KC"
        />
        <link rel="canonical" href="https://cafeprovencekc.com/" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Café Provence | French Restaurant in Prairie Village" />
        <meta
          property="og:description"
          content="Award-winning French bistro serving authentic Provençal cuisine in the heart of Prairie Village, Kansas City."
        />
        <meta property="og:type" content="restaurant" />
        <meta property="og:url" content="https://cafeprovencekc.com/" />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Restaurant",
            name: "Café Provence",
            image: [],
            "@id": "https://cafeprovencekc.com/",
            url: "https://cafeprovencekc.com/",
            telephone: "(913) 384-5998",
            address: {
              "@type": "PostalAddress",
              streetAddress: "3936 W. 69th Terrace",
              addressLocality: "Prairie Village",
              addressRegion: "KS",
              postalCode: "66208",
              addressCountry: "US",
            },
            servesCuisine: "French",
            priceRange: "$$$",
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                opens: "11:00",
                closes: "14:30",
              },
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
                opens: "17:00",
                closes: "21:00",
              },
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Friday", "Saturday"],
                opens: "17:00",
                closes: "22:00",
              },
            ],
          })}
        </script>
      </Helmet>

      <main className="min-h-screen">
        <Header />
        <Hero />
        <About />
        <MenuHighlights />
        <Specials />
        <Awards />
        <Hours />
        <Footer />
      </main>
    </>
  );
};

export default Index;