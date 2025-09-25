"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MenuItem as MenuItemType } from "../types/menu";
import { useMenuDrawer } from "../hooks/useMenuDrawer";
import { MenuDrawer } from "./MenuDrawer";
import { MenuToggleButton } from "./MenuToggleButton";
import { ItemDetails } from "./ItemDetails";
import { EmptyState } from "./EmptyState";

export const Menu: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<MenuItemType | null>(null);
  const { isDrawerOpen, toggleDrawer, closeDrawer } = useMenuDrawer();

  const handleItemSelect = (item: MenuItemType) => {
    setSelectedItem(item);
    if (window.innerWidth < 768) {
      closeDrawer();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-transparent to-purple-100 opacity-60"></div>
      <div className="absolute top-10 left-10 w-32 h-32 sm:w-72 sm:h-72 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-48 h-48 sm:w-96 sm:h-96 bg-gradient-to-r from-pink-400 to-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>

      <div className="relative z-10 flex h-[calc(100vh-100px)] sm:h-[calc(100vh-200px)]">
        <MenuDrawer
          isOpen={isDrawerOpen}
          onClose={closeDrawer}
          onItemSelect={handleItemSelect}
        />

        <MenuToggleButton isOpen={isDrawerOpen} onClick={toggleDrawer} />

        <motion.div
          className="flex-1 p-2 sm:p-8 transition-all duration-500"
          style={{
            marginRight:
              isDrawerOpen && window.innerWidth >= 768 ? "384px" : "0px",
          }}
        >
          {selectedItem ? (
            <ItemDetails selectedItem={selectedItem} />
          ) : (
            <EmptyState />
          )}
        </motion.div>
      </div>
    </div>
  );
};
