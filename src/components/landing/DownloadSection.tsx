import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Download, FileText, CheckCircle } from "lucide-react";

const downloadFeatures = [
  "Complete System Documentation",
  "User Manual & Guidelines",
  "Technical Specifications",
  "Installation Guide",
];

export const DownloadSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleDownload = () => {
    // Download file - place your file in public/downloads folder and update the path
    // Example: /downloads/SSCMS-Documentation.pdf
    const downloadLink = document.createElement("a");
    downloadLink.href = "/downloads/SSCMS-Documentation.pdf"; // Update this path to your actual file
    downloadLink.download = "SSCMS-Documentation.pdf";
    downloadLink.click();
  };

  return (
    <section id="download" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-medical-pattern opacity-20" />

      {/* Decorative Elements */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-20 left-10 w-20 h-20 rounded-full bg-white/10 blur-xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute bottom-20 right-10 w-32 h-32 rounded-full bg-white/10 blur-xl"
      />

      <div className="container-custom mx-auto relative z-10" ref={ref}>
        <div className="max-w-3xl mx-auto text-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white text-sm font-medium mb-4">
              Download
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-poppins font-bold text-white mb-6 text-shadow">
              Get the SSCMS
              <br />
              <span className="text-white/90">Documentation</span>
            </h2>
            <p className="text-white/80 text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
              Download the complete documentation package for the Smart School Clinic 
              Management System. Includes user manuals, technical guides, and more.
            </p>

            {/* Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 max-w-xl mx-auto">
              {downloadFeatures.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-3 text-white/90 text-left"
                >
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-sm font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* Download Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col items-center"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
                whileTap={{ scale: 0.95 }}
                onClick={handleDownload}
                className="px-10 py-5 rounded-2xl bg-white text-primary font-bold text-lg flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl transition-all group"
              >
                <Download className="w-6 h-6 group-hover:animate-bounce" />
                Download Now
              </motion.button>

              <div className="flex items-center gap-2 mt-4 text-white/60">
                <FileText className="w-4 h-4" />
                <span className="text-sm">PDF Format • Free Download</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
