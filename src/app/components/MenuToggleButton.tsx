"use client";

import { motion } from "framer-motion";
import { Bars3Icon } from "@heroicons/react/24/outline";

interface MenuToggleButtonProps {
  isOpen: boolean;
  onClick: () => void;
}

export const MenuToggleButton: React.FC<MenuToggleButtonProps> = ({
  isOpen,
  onClick,
}) => {
  return (
    <motion.button
      onClick={onClick}
      className="fixed top-4 sm:top-6 right-4 sm:right-6 z-50 w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-300"
      animate={{
        opacity: isOpen ? 0 : 1,
        scale: isOpen ? 0.8 : 1,
        pointerEvents: isOpen ? "none" : "auto",
      }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: isOpen ? 0.8 : 1.05 }}
      whileTap={{ scale: isOpen ? 0.8 : 0.95 }}
    >
      <Bars3Icon className="w-5 h-5 sm:w-6 sm:h-6" />
    </motion.button>
  );
};
