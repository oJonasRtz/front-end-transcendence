import { useNavigate } from "react-router-dom";
import { Box } from "../components/box";
import type { comumValues } from "../types";
import { Input } from "../components/input";
import { useEffect, useState } from "react";
import { useTheme } from "../context/theme";
import { ArrowRight, CircleAlert } from "lucide-react";
import { FadeIn } from "../components/fadeIn";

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

export function SignUp() {
  const navigate = useNavigate();
  const [seePass, setSeePass] = useState<boolean>(false);
  const [passType, setPassType] = useState<string>("password");
  const [nextPage, setNextPage] = useState<boolean>(false);
  const [passMatch, setPassMatch] = useState<boolean>(false);
  //infos
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [password2, setPassword2] = useState<string>("");

  const theme: comumValues = useTheme();

  useEffect(() => {
    setPassType(seePass ? "text" : "password");
  }, [seePass]);
  useEffect(() => {
    setNextPage(
      [email, name, password, password2].every(
        (field: string) => field.trim() !== ""
      ) && passMatch
    );
  }, [email, name, password, password2, passMatch]);
  useEffect(() => {
    setPassMatch(
      [password, password2].every((s: string) => s.trim() !== "") &&
        password === password2
    );
  }, [password, password2]);

  return (
    <FadeIn>
      <div className="flex flex-col h-screen p-4">
        <title>{theme.signUpPageName}</title>
        <div className={`${theme.fontColour} ${theme.center} flex-1`}>
          <Box
            className={`absolute w-full max-w-sm min-h-[30rem] ${theme.center} flex-1`}
          >
            <h1 className={`${theme.center} text-white font-bold text-xl`}>
              Sign up
            </h1>
            {/* Ler dados*/}
            <form className="flex flex-col gap-4">
              <Input
                className="bg-slate-100 p-2 w-full rounded-md"
                placeholder="Nickname"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Input
                className="bg-slate-100 p-2 w-full rounded-md"
                placeholder="E-Mail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <div className="relative w-full">
                <Input
                  className="bg-slate-100 p-2 w-full rounded-md pr-10"
                  placeholder="Password"
                  type={passType}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-600 text-slate-400"
                  type="button"
                  onClick={() => {
                    setSeePass(!seePass);
                  }}
                >
                  {seePass ? (
                    <theme.canSeePassIcon />
                  ) : (
                    <theme.cantSeePassIcon />
                  )}
                </button>
              </div>
              <Input
                className="bg-slate-100 p-2 w-full rounded-md"
                placeholder="Confirm password"
                value={password2}
                type={passType}
                onChange={(e) => setPassword2(e.target.value)}
                onPaste={(e) => e.preventDefault()}
                onKeyDown={(e) => {
                  if (e.ctrlKey && e.key === "v") e.preventDefault();
                }}
              />
              {[password, password2].every((s: string) => s.trim() !== "") &&
              !passMatch ? (
                <div className="flex gap-2 text-red-500 text-sm">
                  <CircleAlert className="h-5 w-5" />
                  <h3 className={`${theme.center} `}>Passwords dont match</h3>
                </div>
              ) : null}
              {
                /*	Forca da senha */
                password !== "" ? (
                  <div
                    className={`${getColour(
                      calculatePasswordStrength(password)
                    )} h-5 w-full rounded-md border`}
                  />
                ) : null
              }
            </form>
            {/* Navegacao */}
            <div className="flex flex-col p4 mt-10 gap-2">
              <button
                className={`${theme.center}`}
                type="button"
                onClick={() => {
                  if (nextPage) navigate("/home");
                }}
              >
                <div
                  className={`w-10 h-10 ${
                    nextPage
                      ? "bg-red-500 text-white"
                      : "bg-white text-slate-200 border border-slate-200"
                  } rounded-xl flex justify-center items-center`}
                >
                  <ArrowRight />
                </div>
              </button>
              <button
                className={`text-white text-sm ${theme.center} h-full`}
                onClick={() => navigate("/login")}
              >
                Already have an account?
              </button>
            </div>
          </Box>
        </div>
      </div>
    </FadeIn>
  );
}
