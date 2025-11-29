import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Database, BarChart3, Bot, Shield, Zap } from "lucide-react";

const technologies = [
  {
    name: "PHP",
    description: "Server-side scripting for robust backend logic",
    icon: Code2,
    color: "bg-indigo-500/10 text-indigo-500 border-indigo-500/20",
  },
  {
    name: "MySQL",
    description: "Reliable relational database management",
    icon: Database,
    color: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  },
  {
    name: "Bootstrap",
    description: "Responsive and modern UI framework",
    icon: Zap,
    color: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  },
  {
    name: "Chart.js",
    description: "Interactive data visualization",
    icon: BarChart3,
    color: "bg-pink-500/10 text-pink-500 border-pink-500/20",
  },
  {
    name: "AI Integration",
    description: "Intelligent health assistant (Nurse Angge)",
    icon: Bot,
    color: "bg-green-500/10 text-green-500 border-green-500/20",
  },
  {
    name: "Security",
    description: "Enterprise-grade data protection",
    icon: Shield,
    color: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  },
];

export const TechStackSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-medical-pattern opacity-20" />

      <div className="container-custom mx-auto relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Technology Stack
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-poppins font-bold text-foreground mb-6">
            Built with
            <span className="gradient-text"> Modern Technologies</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            SSCMS leverages cutting-edge technologies to deliver a fast, secure, 
            and reliable healthcare management experience.
          </p>
        </motion.div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`p-6 rounded-2xl border ${tech.color} backdrop-blur-sm text-center group cursor-pointer transition-all duration-300`}
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-current/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <tech.icon className="w-7 h-7" />
              </div>
              <h3 className="font-poppins font-semibold text-foreground mb-1">
                {tech.name}
              </h3>
              <p className="text-muted-foreground text-xs leading-relaxed">
                {tech.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
