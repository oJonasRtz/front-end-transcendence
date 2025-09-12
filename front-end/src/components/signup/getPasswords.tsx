import { CheckCircle } from "lucide-react";
import { Input } from "../input";
import { useEffect, useState } from "react";

function calculatePasswordStrength(password: string): number {
  let strength: number = 0;

  strength += Number(password.length >= 8); //Mais de 8 caracteres
  strength += Number(/[A-Z]/.test(password)); //letras maiusculas
  strength += Number(/[0-9]/.test(password)); //Numeros
  strength += Number(/[a-z]/.test(password)); //letras minusculas
  strength += Number(/[^A-Za-z0-9]/.test(password)); //caracteres especiais

  return strength;
}

function getColour(n: number): string {
  return n < 2 ? "bg-red-500" : n < 4 ? "bg-yellow-500" : "bg-green-500";
}

type requirementsType = {
  label: string;
  isValid: boolean;
};

export function GetPasswords({
  password,
  setPassword,
  password2,
  setPassword2,
  warningIcon,
  warningText,
  warnings,
  setPassCheck,
}: {
  password: string;
  setPassword: (password: string) => void;
  password2: string;
  setPassword2: (password2: string) => void;
  warningIcon: React.ReactNode;
  warningText: string;
  warnings: string[];
  setPassCheck: (check: boolean) => void;
}) {
  const requirements: requirementsType[] = [
    {
      label: "8 characters",
      isValid: password.length >= 8,
    },
    {
      label: "Uppercase letters",
      isValid: /[A-Z]/.test(password),
    },
    {
      label: "Lowercase letters",
      isValid: /[a-z]/.test(password),
    },
    {
      label: "Numbers",
      isValid: /[0-9]/.test(password),
    },
    {
      label: "Special characters",
      isValid: /[^a-zA-Z0-9]/.test(password),
    },
  ];

  useEffect(() => {
	const strength: number = calculatePasswordStrength(password);
	setPassCheck(strength === 5);
  }, [password]);

  return (
    <>
      <Input
        className="bg-slate-100 p-2 w-full rounded-md pr-10"
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Input
        className="bg-slate-100 p-2 w-full rounded-md"
        placeholder="Confirm password"
        type="password"
        value={password2}
        onChange={(e) => setPassword2(e.target.value)}
        onPaste={(e) => e.preventDefault()}
        onKeyDown={(e) => {
          if (e.ctrlKey && e.key === "v") e.preventDefault();
        }}
      />
      {[password, password2].every((s) => s.trim() !== "") &&
        password !== password2 && (
          <div className="flex gap-2 text-red-500 text-sm">
            {warningIcon}
            <p className={`${warningText}`}>{warnings[0]}</p>
          </div>
        )}

      {password !== "" && (
        <div
          className={`${getColour(
            calculatePasswordStrength(password)
          )} h-5 w-full rounded-md border`}
        />
      )}
      <div className={`text-sm flex flex-col gap-2`}>
        {requirements.map((req, i) => (
          <div key={i} className="flex items-center gap-2">
            {!req.isValid ? (
              warningIcon
            ) : (
              <CheckCircle className="h-5 w-5 text-green-500" />
            )}
            <p className={`${req.isValid ? "text-green-500" : "text-white"}`}>
              {req.label}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
