import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Users,
  Bot,
  Calendar,
  Pill,
  BarChart3,
  MessageSquare,
  UserCheck,
  Database,
  ClipboardList,
  Bell,
  FileText,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Patient Management",
    description: "Complete tracking of patient records, medical history, and health profiles for every student and staff member.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Bot,
    title: "AI Assistant (Nurse Angge)",
    description: "Intelligent virtual assistant providing instant health guidance, symptom assessment, and care recommendations.",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Calendar,
    title: "Appointment Scheduling",
    description: "Seamless booking system for clinic visits, follow-ups, and specialist consultations with automated reminders.",
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: Pill,
    title: "Medicine Inventory",
    description: "Real-time tracking of medical supplies, automated reorder alerts, and expiration date management.",
    color: "bg-warning/10 text-warning",
  },
  {
    icon: BarChart3,
    title: "Analytics & Reports",
    description: "Comprehensive dashboards with health trends, visit statistics, and actionable insights for administrators.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: MessageSquare,
    title: "SMS Notifications",
    description: "Instant alerts to guardians, advisers, and security personnel for health emergencies and updates.",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: UserCheck,
    title: "Specialist Booking",
    description: "Easy scheduling for visiting specialists including dentists, psychologists, and pediatricians.",
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: Database,
    title: "Secure Data Storage",
    description: "Enterprise-grade encryption ensuring complete privacy and protection of sensitive medical records.",
    color: "bg-trust-green/10 text-trust-green",
  },
  {
    icon: ClipboardList,
    title: "Health Records",
    description: "Digital health cards with immunization records, allergies, and ongoing treatment documentation.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Bell,
    title: "Emergency Alerts",
    description: "Rapid notification system for health emergencies with direct communication to relevant personnel.",
    color: "bg-destructive/10 text-destructive",
  },
  {
    icon: FileText,
    title: "Medical Certificates",
    description: "Automated generation of medical certificates, excuse slips, and health clearances.",
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: Shield,
    title: "Access Control",
    description: "Role-based permissions ensuring only authorized personnel can access sensitive information.",
    color: "bg-accent/10 text-accent",
  },
];

const FeatureCard = ({ feature, index }: { feature: typeof features[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="feature-card group"
    >
      <div className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
        <feature.icon className="w-7 h-7" />
      </div>
      <h3 className="font-poppins font-semibold text-lg text-foreground mb-2">
        {feature.title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {feature.description}
      </p>
    </motion.div>
  );
};

export const FeaturesSection = () => {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <section id="features" className="section-padding bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-medical-pattern opacity-30" />
      
      <div className="container-custom mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Powerful Features
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-poppins font-bold text-foreground mb-6">
            Everything You Need for
            <span className="gradient-text"> Modern Healthcare</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Comprehensive tools designed to streamline clinic operations, enhance patient care, 
            and provide actionable insights for better health outcomes.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
