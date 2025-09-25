"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MenuItem as MenuItemType } from "../types/menu";
import { MenuIcon } from "./MenuIcons";
import { getMenuItemStyles } from "./MenuStyles";
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  CurrencyDollarIcon,
} from "@heroicons/react/24/outline";

interface MenuItemProps {
  item: MenuItemType;
  level: number;
  onSelect: (item: MenuItemType) => void;
}

export const MenuItem: React.FC<MenuItemProps> = ({
  item,
  level,
  onSelect,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  const toggleOpen = () => {
    if (hasChildren) {
      setIsOpen(!isOpen);
    } else {
      onSelect(item);
    }
  };

  const styles = getMenuItemStyles(level);

  return (
    <div className="w-full">
      <motion.div
        className={`
          flex items-center justify-between cursor-pointer transition-all duration-300
          ${styles.background} ${styles.padding} ${styles.margin} ${styles.roundness} ${styles.shadow}
          py-2 sm:py-3 px-2 sm:px-4 border backdrop-blur-sm hover:scale-[1.01] group
        `}
        onClick={toggleOpen}
        whileHover={{
          scale: 1.01,
          transition: { duration: 0.2 },
        }}
        whileTap={{ scale: 0.99 }}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: level * 0.05 }}
      >
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
          <motion.div
            className={`
              flex items-center justify-center ${styles.iconSize} ${styles.roundness} shadow-lg
              bg-gradient-to-r ${styles.gradient} text-white flex-shrink-0
              group-hover:shadow-xl transition-all duration-300
            `}
            whileHover={{ rotate: level === 0 ? 5 : 0, scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <MenuIcon
              slug={item.slug}
              level={level}
              className={
                level === 0 ? "w-4 h-4 sm:w-5 sm:h-5" : "w-3 h-3 sm:w-4 sm:h-4"
              }
            />
          </motion.div>

          <div className="flex flex-col gap-1 min-w-0 flex-1">
            <h3
              className={`
                font-bold text-slate-800 group-hover:text-slate-900 transition-colors leading-tight
                ${styles.textSize} truncate
              `}
            >
              {item.title}
            </h3>

            {item.unit_price > 0 && (
              <motion.div
                className="flex items-center gap-1 text-emerald-600 font-semibold"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <CurrencyDollarIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3 flex-shrink-0" />
                <span className="text-xs truncate">
                  {item.unit_price.toLocaleString()} تومان
                </span>
              </motion.div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {hasChildren && (
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className={`flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 ${styles.roundness} bg-white/60 backdrop-blur-sm group-hover:bg-white/80 transition-all`}
            >
              <ChevronDownIcon className="w-3 h-3 sm:w-4 sm:h-4 text-slate-600" />
            </motion.div>
          )}

          {!hasChildren && (
            <motion.div
              className={`flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 ${styles.roundness} bg-gradient-to-r ${styles.gradient} opacity-0 group-hover:opacity-100 transition-all duration-300`}
              whileHover={{ scale: 1.1 }}
            >
              <ChevronLeftIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" />
            </motion.div>
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {isOpen && hasChildren && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="relative">
              <div
                className={`absolute top-0 bottom-0 w-0.5 bg-gradient-to-b ${styles.gradient} opacity-40`}
                style={{ right: `${Math.min(level * 16 + 20, 80)}px` }}
              ></div>

              <div className="bg-gradient-to-r from-slate-50/30 to-transparent rounded-lg ml-1 sm:ml-2 mt-1">
                {item.children!.map((child, index) => (
                  <motion.div
                    key={child.id}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.3 }}
                  >
                    <MenuItem
                      item={child}
                      level={level + 1}
                      onSelect={onSelect}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
