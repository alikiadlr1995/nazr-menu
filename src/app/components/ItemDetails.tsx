"use client";

import { motion } from "framer-motion";
import { MenuItem as MenuItemType } from "../types/menu";
import { getHeaderIcon } from "./MenuIcons";

interface ItemDetailsProps {
  selectedItem: MenuItemType;
}

export const ItemDetails: React.FC<ItemDetailsProps> = ({ selectedItem }) => {
  return (
    <motion.div
      className="h-[calc(100vh-80px)] sm:h-[calc(100vh-120px)] backdrop-blur-xl bg-white/80 rounded-2xl sm:rounded-3xl shadow-2xl border border-white/30 overflow-hidden mt-[60px] sm:mt-[50px]"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white px-4 sm:px-8 py-4 sm:py-6 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-30 bg-repeat"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M20 20c0-11.046-8.954-20-20-20v20h20z'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
        <div className="relative flex items-center gap-3 sm:gap-4">
          <div className="w-8 h-8 sm:w-12 sm:h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
            {getHeaderIcon(selectedItem.slug)}
          </div>
          <h3 className="text-lg sm:text-2xl font-bold">جزئیات انتخاب شده</h3>
        </div>
      </div>

      <div className="p-4 sm:p-8 h-[calc(100%-80px)] sm:h-[calc(100%-100px)] overflow-y-auto space-y-4 sm:space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4 sm:space-y-6"
        >
          <div className="bg-gradient-to-r from-slate-50 to-blue-50 p-4 sm:p-6 rounded-2xl border border-slate-200/50">
            <label className="text-sm sm:text-base font-semibold text-slate-600 mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-blue-500 rounded-full"></div>
              عنوان
            </label>
            <div className="text-base sm:text-xl font-medium text-slate-800 leading-relaxed">
              {selectedItem.title}
            </div>
          </div>

          {selectedItem.description && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 sm:p-6 rounded-2xl border border-purple-200/50"
            >
              <label className="text-sm sm:text-base font-semibold text-slate-600 mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-purple-500 rounded-full"></div>
                توضیحات
              </label>
              <div className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {selectedItem.description}
              </div>
            </motion.div>
          )}

          {selectedItem.unit_price > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-r from-emerald-50 to-teal-50 p-4 sm:p-6 rounded-2xl border border-emerald-200/50"
            >
              <label className="text-sm sm:text-base font-semibold text-slate-600 mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-emerald-500 rounded-full"></div>
                مبلغ پیش‌فرض
              </label>
              <div className="text-xl sm:text-2xl font-bold text-emerald-700 flex items-center gap-2">
                {selectedItem.unit_price.toLocaleString()}
                <span className="text-sm sm:text-base font-medium text-emerald-600">
                  تومان
                </span>
              </div>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-r from-slate-50 to-gray-50 p-4 sm:p-6 rounded-2xl border border-slate-200/50"
          >
            <label className="text-sm sm:text-base font-semibold text-slate-600 mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-slate-500 rounded-full"></div>
              شناسه
            </label>
            <div className="text-xs sm:text-base font-mono text-slate-600 bg-white px-3 sm:px-4 py-2 sm:py-3 rounded-lg border break-all">
              {selectedItem.slug}
            </div>
          </motion.div>

          {selectedItem.fields && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 sm:p-6 rounded-2xl border border-amber-200/50"
            >
              <label className="text-sm sm:text-base font-semibold text-slate-600 mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-amber-500 rounded-full"></div>
                فیلدهای مورد نیاز
              </label>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {Object.entries(selectedItem.fields).map(
                  ([key, field]) =>
                    field.display && (
                      <div
                        key={key}
                        className="bg-white p-3 rounded-lg border border-amber-200/30"
                      >
                        <div className="text-sm font-medium text-slate-700">
                          {field.title}
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          {field.required ? "اجباری" : "اختیاری"} - {field.type}
                        </div>
                      </div>
                    )
                )}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};
