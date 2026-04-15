// src/app/[locale]/(auth)/components/AuthPasswordField.tsx
"use client";

import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";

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
      <label className="text-sm font-medium text-gray-700">{label}</label>

      <div className="group flex h-14 items-center gap-3 rounded-2xl border border-gray-200 bg-white px-4 shadow-sm transition focus-within:border-primary-400 focus-within:shadow-[0_0_0_4px_rgba(252,5,112,0.08)]">
        <LockKeyhole className="h-4 w-4 text-gray-400 transition group-focus-within:text-primary-500" />
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="h-full w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
        />
        <button
          type="button"
          onClick={() => setShow((prev) => !prev)}
          className={clsx(
            "grid h-9 w-9 place-items-center rounded-full transition",
            "text-gray-400 hover:bg-primary-50 hover:text-primary-600"
          )}
        >
          {show ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
    </div>
  );
};

export default AuthPasswordField;
