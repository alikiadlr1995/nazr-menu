"use client";

import { motion } from "framer-motion";
import { SparklesIcon } from "@heroicons/react/24/outline";

export const EmptyState: React.FC = () => {
  return (
    <motion.div
      className="h-[100vh] flex items-center justify-center px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center p-6 sm:p-12 backdrop-blur-xl bg-white/70 rounded-2xl sm:rounded-3xl shadow-2xl border border-white/20 max-w-md">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
          className="w-16 h-16 sm:w-24 sm:h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-xl"
        >
          <SparklesIcon className="w-8 h-8 sm:w-12 sm:h-12 text-white" />
        </motion.div>
        <h3 className="text-lg sm:text-2xl font-bold text-slate-700 mb-3 sm:mb-4">
          یک دسته‌بندی انتخاب کنید
        </h3>
        <p className="text-slate-500 leading-relaxed text-sm sm:text-base">
          برای مشاهده جزئیات و اطلاعات بیشتر، لطفاً از منوی سمت راست یکی از
          دسته‌بندی‌های نذورات را انتخاب کنید.
        </p>
      </div>
    </motion.div>
  );
};
