import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, ChefHat, Utensils } from "lucide-react";
import chefImage from "@/assets/chef.jpg";

const features = [
  {
    icon: ChefHat,
    title: "Master Chefs",
    description: "Award-winning culinary artists crafting exceptional dishes",
  },
  {
    icon: Utensils,
    title: "Fresh Ingredients",
    description: "Locally sourced, organic produce from trusted farms",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Michelin-starred dining experience since 2010",
  },
];

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 md:py-32 bg-cream relative overflow-hidden"
    >
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-cream-dark/50 to-transparent" />

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10">
              <img
                src={chefImage}
                alt="Our Executive Chef"
                className="w-full h-[500px] object-cover rounded-lg shadow-medium"
              />
              {/* Decorative Frame */}
              <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-gold rounded-lg -z-10" />
            </div>
            {/* Experience Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -bottom-4 -left-4 bg-espresso text-cream p-6 rounded-lg shadow-lg z-20"
            >
              <span className="block font-display text-4xl text-gold">15+</span>
              <span className="font-body text-sm uppercase tracking-wide">
                Years of Excellence
              </span>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block text-gold font-body text-sm uppercase tracking-[0.2em] mb-4">
              Our Story
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-espresso mb-6 leading-tight">
              A Legacy of <span className="italic text-gold">Culinary Art</span>
            </h2>
            <p className="font-body text-espresso-light text-lg leading-relaxed mb-6">
              Nestled in the heart of the city, La Maison d'Or has been a
              sanctuary for food enthusiasts since 2010. Our passion for
              exceptional cuisine and unwavering commitment to excellence has
              earned us recognition among the finest dining establishments.
            </p>
            <p className="font-body text-espresso-light text-lg leading-relaxed mb-10">
              Every dish tells a story—a harmonious blend of tradition and
              innovation, crafted with love and served with pride. We invite you
              to experience the magic that unfolds within our walls.
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-14 h-14 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-6 h-6 text-gold" />
                  </div>
                  <h3 className="font-display text-lg text-espresso mb-2">
                    {feature.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
