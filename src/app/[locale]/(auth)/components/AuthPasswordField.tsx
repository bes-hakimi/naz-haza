"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

interface AuthPasswordFieldProps {
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
}

const AuthPasswordField = ({
  label,
  value,
  placeholder,
  onChange,
}: AuthPasswordFieldProps) => {
  const [show, setShow] = useState(false);

  return (
    <div className="space-y-2">
      <label className="text-sm text-gray-600">{label}</label>

      <div className="flex items-center rounded-md md:rounded-lg bg-white dark:bg-gray-800 overflow-hidden ring-1 ring-gray-300 dark:ring-gray-600 transition focus-within:ring-2 focus-within:ring-primary-500">
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="h-10 md:h-12 w-full bg-transparent px-3 text-sm text-gray-800 outline-none placeholder:text-gray-400"
        />
        <button
          type="button"
          onClick={() => setShow((prev) => !prev)}
          className="mx-2 grid h-9 w-9 place-items-center rounded-full text-gray-400 transition hover:bg-primary-50 dark:hover:bg-gray-700 hover:text-primary-600"
        >
          {show ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
    </div>
  );
};

export default AuthPasswordField;
