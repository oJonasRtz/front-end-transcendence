import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react"; // ou use seus próprios ícones
import { useTheme } from "../context/theme";

export function Input({
  className = "",
  placeholder = "",
  type = "text",
  value,
  onChange,
  required,
  onPaste,
  onKeyDown,
}: {
  className?: string;
  placeholder?: string;
  type?: string;
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  required?: boolean;
  onPaste?: React.ClipboardEventHandler<HTMLInputElement>;
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
}) {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const isActive = isFocused || (value ?? "").length > 0;
  const theme = useTheme();

  // Detecta se é um campo de senha (por type ou placeholder)
  const isPasswordField =
    type === "password" ||
    placeholder?.toLowerCase().includes("password");

  const inputType = isPasswordField
    ? showPassword
      ? "text"
      : "password"
    : type;

  return (
    <div className="relative w-full field">
      <input
        name={placeholder?.toLowerCase()}
        id={placeholder}
        type={inputType}
        value={value}
        onChange={onChange}
        required={required}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder=" "
        autoCapitalize="off"
        data-testid={`input-${placeholder?.toLowerCase()}`}
        className={`
          peer w-full p-2 pt-5 pb-1 rounded-md bg-slate-100 pr-10
          text-black placeholder-transparent
          focus:outline-none focus:ring-2 focus:ring-blue-500
          ${className}
        `}
        onPaste={onPaste}
        onKeyDown={onKeyDown}
      />

      {/* Label flutuante */}
      {placeholder && (
        <label
          htmlFor={placeholder}
          className={`
            absolute left-2 px-1 text-gray-500 bg-slate-100 transition-all duration-200 
            pointer-events-none
            ${isActive ? "top-1 text-xs scale-90" : "top-3 text-base"}
          `}
        >
          {placeholder}
        </label>
      )}

      {/* Botão de mostrar/ocultar senha */}
      {isPasswordField && isFocused && (
        <button
          type="button"
          className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500"
          onClick={() => setShowPassword((prev) => !prev)}
          onMouseDown={(e) => e.preventDefault()} // impede o botão de tirar o foco
        >
          {showPassword ? <theme.canSeePassIcon size={20} /> : <theme.cantSeePassIcon size={20} />}
        </button>
      )}
    </div>
  );
}
