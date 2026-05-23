"use client";

import React from "react";

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Input = ({ label, ...props }: Props) => {
  return (
    <div className="w-full space-y-1">
      {label && (
        <label className="text-sm text-gray-600 dark:text-gray-400">{label}</label>
      )}

      <input
        {...props}
        className="h-10 md:h-12 w-full ring ring-gray-300 rounded-md md:rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary-500"
      />
    </div>
  );
};

export default Input;