import { useNavigate } from "react-router-dom";
import { Box } from "../components/box";
import { Input } from "../components/input";
import type { comumValues } from "../types";
import { useEffect, useState } from "react";
import { useTheme } from "../context/theme";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "../components/fadeIn";

export function Login() {
  const navigate = useNavigate();
  const [check, setCheck] = useState<boolean>(false);
  const [seePass, setSeePass] = useState<boolean>(false);
  const [passType, setPassType] = useState<string>("password");

  //infos
  const [password, setPassword] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [nextPage, setNextPage] = useState<boolean>(false);

  const theme: comumValues = useTheme();

  useEffect(() => {
    setNextPage(password !== "" && email !== "");
  }, [password, email]);
  useEffect(() => {
    setPassType(seePass ? "text" : "password");
  }, [seePass]);

  return (
	<FadeIn>
    <div className="flex flex-col h-screen p-4">
      <div className={`${theme.fontColour} ${theme.center} flex-1`}>
        <Box className={`absolute w-full max-w-sm min-h-[30rem] ${theme.center} flex-1`}>
          <h1 className={`${theme.center} font-bold text-xl text-white`}>
            Sign in
          </h1>
		  {/*le os inputs do usuario*/}
          <div className="flex flex-col gap-6">
            <Input
              className="bg-slate-100 p-2 w-full rounded-md"
              placeholder="E-Mail"
			  type="email"
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              value={email}
            />
            <div className="relative w-full">
              <Input
                className="bg-slate-100 p-2 w-full rounded-md pr-10"
                placeholder="Password"
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                type={passType}
                value={password}
              />
              <button
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-600 text-slate-400"
                type="button"
                onClick={() => {
                  setSeePass(!seePass);
                }}
              >
                {seePass ? <theme.canSeePassIcon /> : <theme.cantSeePassIcon />}
              </button>
            </div>
            <button
              className="flex gap-2 text-white"
              type="button"
              onClick={() => {
                setCheck(check === true ? false : true);
              }}
            >
              <div
                className={`${
                  check ? "bg-red-500" : "bg-slate-200"
                } w-5 h-5 rounded-md`}
              >
                {check ? (
                  <theme.checkIcon
                    className={`${theme.center} w-5 h-5 text-white`}
                  />
                ) : null}
              </div>
              Remember me
            </button>
          </div>
		  {/*Passa para a proxima pagina*/}
		  <div className="flex flex-col gap-4 mt-20">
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
            type="button"
            className="text-slate-200"
            onClick={() => navigate("/sign-Up")}
          >
            Create account
          </button>
		  </div>
        </Box>
      </div>
    </div>
	</FadeIn>
  );
}
