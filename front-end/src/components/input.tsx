import React, { useState } from "react";

export function Input({
  className,
  placeholder,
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
  const isActive: boolean = (value ?? "").length > 0 || isFocused;
	
  return (
    <div className={`relative w-full`}>
      <input
        id={placeholder}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder=" "
        className={className}
		onPaste={onPaste}
		onKeyDown={onKeyDown}
      />
      {placeholder && (
        <label
          htmlFor={placeholder}
          className={`absolute left-4 transition-all duration-200 pointer-events-none
    ${
      isActive ? "top-0 text-[10px] text-gray-600" : "top-3 text-base text-gray-400"
    }`}
        >
          {placeholder}
        </label>
      )}
    </div>
  );
}
