"use client";

import { useState } from "react";
import {
  FiChevronDown,
  FiLogOut,
  FiUser,
} from "react-icons/fi";

export default function UserMenu() {
  const [open, setOpen] = useState(false);

  const adminName = "مدیر سیستم";

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
      >
        <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
          <FiUser className="w-4 h-4 text-white" />
        </div>

        <span className="text-sm font-medium text-gray-700">
          {adminName}
        </span>

        <FiChevronDown
          className={`w-4 h-4 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-0 mt-2 w-48 bg-white rounded-lg border border-gray-200 shadow-lg py-2 z-50">
          <button className="w-full px-4 py-2 text-sm text-right hover:bg-gray-50 flex items-center gap-2">
            <FiUser />
            پروفایل
          </button>

          <button className="w-full px-4 py-2 text-sm text-right hover:bg-gray-50 flex items-center gap-2 text-error-500">
            <FiLogOut />
            خروج
          </button>
        </div>
      )}
    </div>
  );
}