import { useState } from "react";

export const useMenuDrawer = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(true);

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
  };

  const openDrawer = () => {
    setIsDrawerOpen(true);
  };

  return {
    isDrawerOpen,
    toggleDrawer,
    closeDrawer,
    openDrawer,
  };
};
