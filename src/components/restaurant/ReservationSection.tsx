import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar, Clock, Users, User, Phone, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import interiorImage from "@/assets/interior-1.jpg";

export function ReservationSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Reservation Request Received!",
      description: "We'll confirm your booking via email shortly.",
    });
    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: "",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      id="reservation"
      ref={ref}
      className="py-24 md:py-32 relative overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={interiorImage}
          alt="Restaurant interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-espresso/90" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-gold font-body text-sm uppercase tracking-[0.2em] mb-4">
              Book Your Experience
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-cream mb-6 leading-tight">
              Reserve Your <span className="italic text-gold">Table</span>
            </h2>
            <p className="font-body text-cream/70 text-lg leading-relaxed mb-8">
              Join us for an unforgettable dining experience. Whether it's a
              romantic dinner, a business meeting, or a celebration with loved
              ones, we're here to make your evening exceptional.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 text-cream/80">
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <span className="font-body">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-4 text-cream/80">
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <span className="font-body">reservations@lamaisondor.com</span>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-cream/10 backdrop-blur-md rounded-xl p-8 border border-gold/20"
            >
              <div className="grid md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-cream font-body flex items-center gap-2">
                    <User className="w-4 h-4 text-gold" />
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="bg-espresso/50 border-gold/30 text-cream placeholder:text-cream/40 focus:border-gold"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-cream font-body flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gold" />
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="bg-espresso/50 border-gold/30 text-cream placeholder:text-cream/40 focus:border-gold"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-cream font-body flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gold" />
                    Phone
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+1 (555) 000-0000"
                    className="bg-espresso/50 border-gold/30 text-cream placeholder:text-cream/40 focus:border-gold"
                  />
                </div>

                {/* Guests */}
                <div className="space-y-2">
                  <Label htmlFor="guests" className="text-cream font-body flex items-center gap-2">
                    <Users className="w-4 h-4 text-gold" />
                    Number of Guests
                  </Label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    required
                    className="w-full h-10 px-3 rounded-md bg-espresso/50 border border-gold/30 text-cream focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
                  >
                    <option value="" className="bg-espresso">Select guests</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                      <option key={num} value={num} className="bg-espresso">
                        {num} {num === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                    <option value="9+" className="bg-espresso">9+ Guests</option>
                  </select>
                </div>

                {/* Date */}
                <div className="space-y-2">
                  <Label htmlFor="date" className="text-cream font-body flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gold" />
                    Date
                  </Label>
                  <Input
                    id="date"
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="bg-espresso/50 border-gold/30 text-cream focus:border-gold"
                  />
                </div>

                {/* Time */}
                <div className="space-y-2">
                  <Label htmlFor="time" className="text-cream font-body flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gold" />
                    Time
                  </Label>
                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full h-10 px-3 rounded-md bg-espresso/50 border border-gold/30 text-cream focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
                  >
                    <option value="" className="bg-espresso">Select time</option>
                    {["5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM"].map((time) => (
                      <option key={time} value={time} className="bg-espresso">
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <Button variant="gold" size="xl" className="w-full mt-8">
                Request Reservation
              </Button>

              <p className="text-center text-cream/50 text-sm mt-4 font-body">
                We'll confirm your reservation within 24 hours
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
