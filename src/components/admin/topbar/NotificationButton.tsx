import React from "react";
import { FiBell } from "react-icons/fi";

export default function NotificationButton() {
  return (
    <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
      <FiBell className="w-5 h-5 text-gray-600" />

      <span className="absolute top-1 right-1 w-2 h-2 bg-error-500 rounded-full" />
    </button>
  );
}