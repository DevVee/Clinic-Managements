import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Anonymous Student",
    role: "Grade 12 Student",
    avatar: "S",
    rating: 5,
    content: "Ang ganda ng SSCMS! Super easy lang mag-book ng appointment online. Hindi na kailangan pumila nang matagal sa clinic. Plus, alam na agad ni Nurse yung medical history ko pag dating ko. Very convenient talaga!",
  },
  {
    id: 2,
    name: "Anonymous Faculty",
    role: "Faculty Member",
    avatar: "F",
    rating: 5,
    content: "As a faculty member, I really appreciate kung gaano ka-efficient na ng clinic ngayon. Yung SMS notifications sobrang helpful para ma-monitor yung health concerns ng students. Digital records made everything seamless.",
  },
  {
    id: 3,
    name: "Anonymous Parent",
    role: "Parent",
    avatar: "P",
    rating: 5,
    content: "Bilang isang magulang, napakalaking peace of mind yung malaman na ganito ka-advanced ang clinic management system ng school. Nare-receive ko agad ang notifications kapag may clinic visit ang anak ko.",
  },
  {
    id: 4,
    name: "Anonymous Staff",
    role: "Clinic Staff",
    avatar: "C",
    rating: 5,
    content: "Grabe ang improvement ng workflow namin dahil sa SSCMS! Yung inventory management lang, sobrang daming oras na nasave. Tsaka yung AI assistant, ang laking tulong for initial assessments.",
  },
];

export const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="section-padding bg-gradient-to-b from-muted/30 to-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container-custom mx-auto relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-poppins font-bold text-foreground mb-6">
            What Our Community
            <span className="gradient-text"> Says About Us</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Hear from students, faculty, and parents who have experienced the benefits 
            of our Smart School Clinic Management System.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Main Testimonial Card */}
            <div className="glass-card rounded-3xl p-8 md:p-12 text-center relative">
              {/* Quote Icon */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-glow">
                  <Quote className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Rating */}
              <div className="flex justify-center gap-1 mb-6 mt-4">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-warning text-warning" />
                ))}
              </div>

              {/* Content */}
              <motion.p
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="text-lg md:text-xl text-foreground leading-relaxed mb-8 italic"
              >
                "{testimonials[currentIndex].content}"
              </motion.p>

              {/* Avatar and Info */}
              <motion.div
                key={`info-${currentIndex}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold text-lg mb-3">
                  {testimonials[currentIndex].avatar}
                </div>
                <h4 className="font-poppins font-semibold text-foreground">
                  {testimonials[currentIndex].name}
                </h4>
                <p className="text-muted-foreground text-sm">
                  {testimonials[currentIndex].role}
                </p>
              </motion.div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-center gap-4 mt-8">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-colors shadow-sm"
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>
              
              {/* Dots Indicator */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? "bg-primary w-8"
                        : "bg-border hover:bg-primary/50"
                    }`}
                  />
                ))}
              </div>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-colors shadow-sm"
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
