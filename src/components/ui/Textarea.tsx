"use client";

import React from "react";

interface Props extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

const Textarea = ({ label, ...props }: Props) => {
  return (
    <div className="w-full space-y-1">
      {label && (
        <label className="text-sm text-gray-600 dark:text-gray-400">{label}</label>
      )}

      <textarea
        {...props}
        className="w-full ring ring-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary-500"
      />
    </div>
  );
};

export default Textarea;