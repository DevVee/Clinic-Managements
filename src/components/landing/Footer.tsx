import { motion } from "framer-motion";
import { 
  Stethoscope, 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  ArrowUp
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Features", href: "#features" },
  { name: "About", href: "#about" },
  { name: "Gallery", href: "#gallery" },
  { name: "Nurse Angge", href: "#nurse-angge" },
  { name: "Login", href: "#login" },
];

const services = [
  "Patient Management",
  "Appointment Scheduling",
  "Medicine Inventory",
  "Health Analytics",
  "SMS Notifications",
  "AI Health Assistant",
];

const thesisMembers = [
  "Prince Arvee F. Avena",
  "Member 2",
  "Member 3",
  "Member 4",
  "Member 5",
];

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-foreground text-white relative overflow-hidden">
      {/* Decorative Pattern */}
      <div className="absolute inset-0 bg-medical-pattern opacity-5" />

      {/* Main Footer */}
      <div className="container-custom mx-auto px-4 md:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                <Stethoscope className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-poppins font-bold text-xl">SSCMS</h3>
                <p className="text-white/60 text-xs">ICCBI Healthcare</p>
              </div>
            </div>
            <p className="text-white/70 leading-relaxed mb-6">
              Smart School Clinic Management System - Transforming healthcare 
              delivery at Immaculate Conception College of Balayan, Inc.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-poppins font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-white/70 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Thesis Members */}
          <div>
            <h4 className="font-poppins font-semibold text-lg mb-6">Group 6 BSCS Members</h4>
            <ul className="space-y-3">
              {thesisMembers.map((member, index) => (
                <li key={member}>
                  <span className="text-white/70">
                    {index + 1}. {member}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-poppins font-semibold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-white/70">
                  Immaculate Conception College of Balayan, Inc.
                  <br />
                  Balayan, Batangas, Philippines
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-white/70">+63 (043) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-white/70">clinic@iccbi.edu.ph</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-custom mx-auto px-4 md:px-8 py-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-sm text-center md:text-left">
              © 2025 ICCBI SSCMS. All rights reserved.
            </p>
            <p className="text-white/60 text-sm text-center md:text-right">
              A Thesis Project by{" "}
              <span className="text-primary font-medium">Bachelor of Science in Computer Science - Group 6</span>
            </p>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center shadow-glow hover:shadow-medical-lg transition-all z-50"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </motion.button>
    </footer>
  );
};
