import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Bot, MessageCircle, Sparkles, ArrowRight, Heart, Brain, Stethoscope } from "lucide-react";

const features = [
  { icon: MessageCircle, label: "24/7 Health Consultation" },
  { icon: Brain, label: "AI-Powered Diagnosis" },
  { icon: Heart, label: "Personalized Care Tips" },
  { icon: Stethoscope, label: "Symptom Assessment" },
];

export const NurseAnggeSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleTryNow = () => {
    // Link to the AI Nurse Angge - replace with actual link
    window.open("https://your-nurse-angge-link.com", "_blank");
  };

  return (
    <section id="nurse-angge" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
      <div className="absolute inset-0 bg-medical-pattern opacity-20" />

      {/* Decorative Elements */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-20 right-10 w-20 h-20 rounded-full bg-primary/10 blur-xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute bottom-20 left-10 w-32 h-32 rounded-full bg-accent/10 blur-xl"
      />

      <div className="container-custom mx-auto relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content - AI Avatar */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6 }}
            className="relative flex justify-center"
          >
            <div className="relative">
              {/* Glowing Background */}
              <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-primary rounded-full blur-3xl"
              />
              
              {/* Main Avatar Container */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow relative overflow-hidden">
                  {/* Inner Circle */}
                  <div className="w-56 h-56 md:w-72 md:h-72 rounded-full bg-background/10 backdrop-blur-sm flex items-center justify-center">
                    <Bot className="w-24 h-24 md:w-32 md:h-32 text-white" />
                  </div>
                  
                  {/* Sparkle Effects */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0"
                  >
                    <Sparkles className="absolute top-8 right-12 w-6 h-6 text-white/60" />
                    <Sparkles className="absolute bottom-12 left-8 w-4 h-4 text-white/40" />
                    <Sparkles className="absolute top-1/2 right-4 w-5 h-5 text-white/50" />
                  </motion.div>
                </div>
              </motion.div>

              {/* Floating Chat Bubbles */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: 0.5 }}
                className="absolute -right-4 top-1/4 bg-white rounded-2xl rounded-br-none p-4 shadow-medical max-w-[180px]"
              >
                <p className="text-sm text-foreground">Kumusta! Paano kita matutulungan ngayon?</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: 0.7 }}
                className="absolute -left-4 bottom-1/4 bg-primary text-white rounded-2xl rounded-bl-none p-4 shadow-glow max-w-[160px]"
              >
                <p className="text-sm">May sakit po ang ulo ko...</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center lg:text-left"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              AI Health Assistant
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-poppins font-bold text-foreground mb-6">
              Meet
              <span className="gradient-text"> Nurse Angge</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Our intelligent AI-powered health assistant is here to help you 24/7. 
              Get instant health advice, symptom assessment, and personalized care recommendations 
              in both English and Filipino!
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{feature.label}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(15, 115, 186, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              onClick={handleTryNow}
              className="px-8 py-4 rounded-xl bg-gradient-primary text-white font-semibold flex items-center justify-center gap-3 shadow-glow hover:shadow-medical-lg transition-all mx-auto lg:mx-0 group"
            >
              <Bot className="w-5 h-5" />
              Try Nurse Angge Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <p className="text-muted-foreground text-sm mt-4">
              * Available in English and Filipino
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
