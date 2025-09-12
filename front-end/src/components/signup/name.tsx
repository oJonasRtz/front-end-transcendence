import { Input } from "../input";

export function Name({
  name,
  setName,
  nameCheck,
  warningIcon,
  warningText,
  warning,
}: {
  name: string;
  setName: (name: string) => void;
  nameCheck: boolean;
  warningIcon: React.ReactNode;
  warningText: string;
  warning: string;
}) {
  return (
    <>
      <Input
        className="bg-slate-100 p-2 w-full rounded-md"
        placeholder="Nickname"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {!nameCheck && (
        <div className="flex gap-2">
          {warningIcon}
          <p className={warningText}>{warning}</p>
        </div>
      )}
    </>
  );
}
