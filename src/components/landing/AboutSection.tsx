import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { UserPlus, CalendarCheck, Stethoscope, Activity } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: UserPlus,
    title: "Register",
    description: "Students and staff easily register their health profiles with secure authentication.",
    color: "bg-primary",
  },
  {
    step: "02",
    icon: CalendarCheck,
    title: "Schedule",
    description: "Book appointments online, choose preferred time slots, and receive instant confirmations.",
    color: "bg-secondary",
  },
  {
    step: "03",
    icon: Stethoscope,
    title: "Get Treatment",
    description: "Visit the clinic for professional care with complete medical history at hand.",
    color: "bg-accent",
  },
  {
    step: "04",
    icon: Activity,
    title: "Track Health",
    description: "Monitor health progress, access records, and receive personalized health insights.",
    color: "bg-trust-green",
  },
];

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-gradient-to-b from-background to-muted/50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container-custom mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-poppins font-bold text-foreground mb-6">
            Simple Steps to
            <span className="gradient-text"> Better Healthcare</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Our streamlined process ensures quick access to quality healthcare services 
            for the entire ICCB community.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent transform -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {steps.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative"
              >
                {/* Step Card */}
                <div className="bg-card rounded-2xl p-6 shadow-medical hover:shadow-medical-lg transition-all duration-300 relative z-10 border border-border/50">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-6">
                    <span className={`${item.color} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                      Step {item.step}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl ${item.color}/10 flex items-center justify-center mb-4 mt-2`}>
                    <item.icon className={`w-8 h-8 ${item.color === "bg-primary" ? "text-primary" : item.color === "bg-secondary" ? "text-secondary" : item.color === "bg-accent" ? "text-accent" : "text-trust-green"}`} />
                  </div>

                  {/* Content */}
                  <h3 className="font-poppins font-semibold text-xl text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Connection Dot - Desktop */}
                <div className="hidden lg:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.2 + 0.3 }}
                    className={`w-4 h-4 rounded-full ${item.color} shadow-glow`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* About Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 max-w-4xl mx-auto text-center"
        >
          <div className="glass-card rounded-2xl p-8 md:p-12">
            <h3 className="font-poppins font-bold text-2xl text-foreground mb-4">
              About SSCMS
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              The Smart School Clinic Management System (SSCMS) is a comprehensive healthcare solution 
              developed specifically for Immaculate Conception College of Balayan, Inc. Our mission is 
              to provide efficient, accessible, and quality healthcare services to students, faculty, 
              and staff through innovative technology and AI-powered assistance.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              With features like Nurse Angge, our AI health assistant, and real-time analytics, 
              SSCMS transforms how school clinics operate—making healthcare more accessible, 
              efficient, and data-driven than ever before.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
