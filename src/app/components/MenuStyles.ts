export const getMenuItemStyles = (level: number) => {
  const styles = {
    0: {
      gradient: "from-blue-500 to-purple-600",
      background:
        "bg-gradient-to-r from-white to-blue-50 hover:from-blue-50 hover:to-purple-50 border-blue-200/40",
      padding: "pr-2 sm:pr-4",
      margin: "my-1 sm:my-2 mx-1",
      iconSize: "w-8 h-8 sm:w-11 sm:h-11",
      textSize: "text-sm sm:text-lg",
      roundness: "rounded-xl sm:rounded-2xl",
      shadow: "shadow-md hover:shadow-lg",
    },
    1: {
      gradient: "from-emerald-500 to-teal-600",
      background:
        "bg-gradient-to-r from-emerald-50/80 to-teal-50/80 hover:from-emerald-100 hover:to-teal-100 border-emerald-200/40",
      padding: "pr-4 sm:pr-8",
      margin: "my-1 sm:my-1.5 mx-1 sm:mx-2",
      iconSize: "w-7 h-7 sm:w-9 sm:h-9",
      textSize: "text-xs sm:text-base",
      roundness: "rounded-lg sm:rounded-xl",
      shadow: "shadow-sm hover:shadow-md",
    },
    2: {
      gradient: "from-orange-500 to-red-600",
      background:
        "bg-gradient-to-r from-orange-50/60 to-red-50/60 hover:from-orange-100/80 hover:to-red-100/80 border-orange-200/30",
      padding: "pr-6 sm:pr-12",
      margin: "my-1 mx-2 sm:mx-3",
      iconSize: "w-6 h-6 sm:w-8 sm:h-8",
      textSize: "text-xs sm:text-sm",
      roundness: "rounded-lg",
      shadow: "shadow-sm hover:shadow",
    },
    3: {
      gradient: "from-pink-500 to-rose-600",
      background:
        "bg-gradient-to-r from-pink-50/50 to-rose-50/50 hover:from-pink-100/70 hover:to-rose-100/70 border-pink-200/25",
      padding: "pr-8 sm:pr-16",
      margin: "my-1 mx-3 sm:mx-4",
      iconSize: "w-5 h-5 sm:w-7 sm:h-7",
      textSize: "text-xs",
      roundness: "rounded-lg",
      shadow: "shadow-sm",
    },
  };

  return styles[level as keyof typeof styles] || styles[3];
};
