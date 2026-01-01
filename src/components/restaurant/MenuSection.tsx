import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Star } from "lucide-react";
import steakImage from "@/assets/dish-steak.jpg";
import salmonImage from "@/assets/dish-salmon.jpg";
import pastaImage from "@/assets/dish-pasta.jpg";
import dessertImage from "@/assets/dish-dessert.jpg";
import appetizerImage from "@/assets/dish-appetizer.jpg";

const menuCategories = ["All", "Appetizers", "Main Course", "Desserts"];

const menuItems = [
  {
    id: 1,
    name: "Burrata Caprese",
    description: "Fresh burrata with heirloom tomatoes, basil & aged balsamic",
    price: "$24",
    category: "Appetizers",
    image: appetizerImage,
    isChefSpecial: true,
  },
  {
    id: 2,
    name: "Wagyu Beef Tenderloin",
    description: "Prime wagyu with truffle jus, roasted garlic & seasonal vegetables",
    price: "$68",
    category: "Main Course",
    image: steakImage,
    isChefSpecial: true,
  },
  {
    id: 3,
    name: "Atlantic Salmon",
    description: "Wild-caught salmon with lemon butter, asparagus & herb risotto",
    price: "$42",
    category: "Main Course",
    image: salmonImage,
    isChefSpecial: false,
  },
  {
    id: 4,
    name: "Truffle Pasta",
    description: "Handmade tagliatelle with black truffle cream & parmesan",
    price: "$38",
    category: "Main Course",
    image: pastaImage,
    isChefSpecial: false,
  },
  {
    id: 5,
    name: "Chocolate Fondant",
    description: "Rich dark chocolate with gold leaf, raspberry coulis & vanilla gelato",
    price: "$18",
    category: "Desserts",
    image: dessertImage,
    isChefSpecial: true,
  },
];

export function MenuSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      ref={ref}
      className="py-24 md:py-32 bg-gradient-dark relative"
    >
      {/* Decorative Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4a574' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-gold font-body text-sm uppercase tracking-[0.2em] mb-4">
            Culinary Excellence
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-cream mb-6">
            Our <span className="italic text-gold">Signature</span> Dishes
          </h2>
          <p className="font-body text-cream/70 text-lg max-w-2xl mx-auto">
            Each dish is a masterpiece, carefully crafted by our award-winning
            chefs using the finest ingredients from around the world.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {menuCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`font-body text-sm uppercase tracking-widest px-6 py-3 rounded-full transition-all duration-300 ${
                activeCategory === category
                  ? "bg-gold text-espresso"
                  : "border border-gold/50 text-cream hover:border-gold hover:bg-gold/10"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="group relative bg-espresso-light/30 rounded-lg overflow-hidden backdrop-blur-sm border border-gold/10 hover:border-gold/30 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 to-transparent" />

                {/* Chef's Special Badge */}
                {item.isChefSpecial && (
                  <div className="absolute top-4 right-4 bg-gold text-espresso px-3 py-1 rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="font-body text-xs uppercase tracking-wide">
                      Chef's Special
                    </span>
                  </div>
                )}

                {/* Price */}
                <div className="absolute bottom-4 right-4">
                  <span className="font-display text-3xl text-gold">
                    {item.price}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-2xl text-cream mb-2 group-hover:text-gold transition-colors">
                  {item.name}
                </h3>
                <p className="font-body text-cream/60 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
