import type { JSX } from "react";
import { Input } from "../input";

export function Email({
  email,
  setEmail,
  emailCheck,
  warningIcon,
  warningText,
  warning,
}: {
  email: string;
  setEmail: (email: string) => void;
  emailCheck: boolean;
  warningIcon: JSX.Element;
  warningText: string;
  warning: string;
}) {
  return (
    <>
      <Input
        className="bg-slate-100 p-2 w-full rounded-md"
        placeholder="E-Mail"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {!emailCheck && (
        <div className="flex gap-2">
          {warningIcon}
          <p className={warningText}>{warning}</p>
        </div>
      )}
    </>
  );
}
