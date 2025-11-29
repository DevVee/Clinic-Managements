import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { X, ZoomIn } from "lucide-react";

import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const galleryImages = [
  {
    id: 1,
    category: "Dashboard",
    title: "Admin Dashboard",
    description: "Comprehensive overview of clinic operations and analytics",
    image: gallery1,
  },
  {
    id: 2,
    category: "Patient Management",
    title: "Patient Records",
    description: "Complete student health profiles and medical history",
    image: gallery2,
  },
  {
    id: 3,
    category: "Appointments",
    title: "Scheduling System",
    description: "Easy appointment booking and management interface",
    image: gallery3,
  },
  {
    id: 4,
    category: "Inventory",
    title: "Medicine Inventory",
    description: "Real-time tracking of medical supplies and medicines",
    image: gallery4,
  },
  {
    id: 5,
    category: "Reports",
    title: "Analytics & Reports",
    description: "Data-driven insights and health trend analysis",
    image: gallery5,
  },
  {
    id: 6,
    category: "AI Assistant",
    title: "Nurse Angge AI",
    description: "Intelligent health assistant for quick consultations",
    image: gallery6,
  },
];

export const GallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);

  return (
    <section id="gallery" className="section-padding bg-muted/30 relative overflow-hidden">
      <div className="container-custom mx-auto" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Gallery
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-poppins font-bold text-foreground mb-6">
            A Glimpse of
            <span className="gradient-text"> Our System</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Explore the features and interfaces of the SSCMS designed to provide the best healthcare management 
            for the ICCBI community.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedImage(image)}
              className="group cursor-pointer"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-medical hover:shadow-medical-lg transition-all duration-300">
                {/* Actual Image */}
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={image.image} 
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-white/70 text-xs uppercase tracking-wider mb-1">
                    {image.category}
                  </span>
                  <h3 className="text-white font-semibold text-lg mb-1">{image.title}</h3>
                  <p className="text-white/80 text-sm">{image.description}</p>
                </div>

                {/* Zoom Icon */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ZoomIn className="w-5 h-5 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-video rounded-2xl overflow-hidden">
              <img 
                src={selectedImage.image} 
                alt={selectedImage.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-4 text-center">
              <h3 className="text-white text-xl font-semibold mb-1">{selectedImage.title}</h3>
              <p className="text-white/70">{selectedImage.description}</p>
              <span className="text-white/60 text-sm">{selectedImage.category}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};
