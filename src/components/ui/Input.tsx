import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({
  label,
  error,
  className = "",
  ...props
}: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-[#0D1821] mb-2">
          {label}
        </label>
      )}
      <input
        className={`
          w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4E6E5D] transition-colors
          ${error ? "border-[#A44A3F]" : "border-gray-300"}
          ${className}
        `}
        {...props}
      />
      {error && <p className="text-[#A44A3F] text-sm mt-1">{error}</p>}
    </div>
  );
}
