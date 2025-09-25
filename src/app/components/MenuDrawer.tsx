"use client";

import { motion } from "framer-motion";
import { MenuItem as MenuItemComponent } from "./MenuItem";
import { MenuItem as MenuItemType } from "../types/menu";
import { menuData } from "../data/menuData";
import { SparklesIcon, XMarkIcon } from "@heroicons/react/24/outline";

interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onItemSelect: (item: MenuItemType) => void;
}

export const MenuDrawer: React.FC<MenuDrawerProps> = ({
  isOpen,
  onClose,
  onItemSelect,
}) => {
  return (
    <motion.div
      initial={{ x: isOpen ? 0 : "100%" }}
      animate={{ x: isOpen ? 0 : "100%" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed right-0 top-0 w-full sm:w-96 md:w-80 lg:w-96 h-full backdrop-blur-xl bg-white/90 shadow-2xl border-l border-white/20 z-40"
    >
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white px-4 sm:px-6 py-4 sm:py-6 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-30 bg-repeat"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
              <SparklesIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <h2 className="text-sm sm:text-lg font-bold">دسته‌بندی‌ها</h2>
          </div>
          <motion.button
            onClick={onClose}
            className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm hover:bg-white/30 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <XMarkIcon className="w-4 h-4 sm:w-5 sm:h-5" />
          </motion.button>
        </div>
      </div>

      <div
        className="h-[calc(100%-72px)] sm:h-[calc(100%-88px)] overflow-y-auto p-2 sm:p-4"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "rgba(59, 130, 246, 0.5) transparent",
        }}
      >
        {menuData.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <MenuItemComponent item={item} level={0} onSelect={onItemSelect} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
