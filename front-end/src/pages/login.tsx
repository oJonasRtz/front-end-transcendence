import { useNavigate } from "react-router-dom";
import { Box } from "../components/box";
import { Input } from "../components/input";
import type { comumValues } from "../types";
import { useState } from "react";
import { Button } from "../components/button";
import { useTheme } from "../context/theme";
import { ArrowRight } from "lucide-react";

export function Login() {
  const navigate = useNavigate();
  const [check, setCheck] = useState<boolean>(false);
  const [seePass, setSeePass] = useState<boolean>(false);
  const [passFocus, setPassFocus] = useState<boolean>(false);

  //infos
  const [password, setPassword] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  const theme: comumValues = useTheme();

  return (
    <div className="flex flex-col p-4 gap-2">
      <form className={`${theme.center} min-h-screen`}>
        <Box className="absolute w-full max-w-sm min-h-[30rem]">
          <h1 className={`${theme.center} font-bold text-xl`}>Sign in</h1>
          <Input
            className="bg-slate-100 p-2 w-full rounded-sm"
            placeholder="EMAIL"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
			value={email}
          />
          <Input
            className="bg-slate-100 p-2 w-full rounded-sm"
            placeholder="PASSWORD"
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            type="password"
			value={password}
			onFocus={() => setPassFocus(true)}
			onBlur={() => setPassFocus(false)}
          />
			<button>
				{passFocus === true ? seePass ? <theme.canSeePassIcon/> : <theme.cantSeePassIcon/> : null}
			</button>

          <button
            className="flex gap-2"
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
            Stay signed in
          </button>
          <button
            className={`${theme.center}`}
            onClick={() => navigate("/home")}
          >
            <div
              className={`w-10 h-10 ${
                password !== "" && email !== ""
                  ? "bg-red-500 text-white"
                  : "bg-white text-slate-200 border border-slate-200"
              } rounded-xl flex justify-center items-center`}
            >
              <ArrowRight />
            </div>
          </button>
          <button
            className="text-slate-400"
            onClick={() => navigate("/sign-Up")}
          >
            Create account
          </button>
        </Box>
      </form>
    </div>
  );
}
