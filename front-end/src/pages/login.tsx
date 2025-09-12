import { useNavigate } from "react-router-dom";
import { Box } from "../components/box";
import { Input } from "../components/input";
import type { comumValues } from "../types";
import { useEffect, useState } from "react";
import { useTheme } from "../context/theme";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "../components/fadeIn";
import { TextButton } from "../components/textButton";
import { ArrowButton } from "../components/arrowButton";

export function Login() {
  const navigate = useNavigate();
  const [check, setCheck] = useState<boolean>(false);

  //infos
  const [password, setPassword] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [nextPage, setNextPage] = useState<boolean>(false);

  const theme: comumValues = useTheme();

  //Checar o backend aqui no futuro
  useEffect(() => {
    setNextPage(password !== "" && email !== "");
  }, [password, email]);

  return (
    <FadeIn>
      <div className="flex flex-col h-screen p-4">
        <div className={`${theme.fontColour} ${theme.center} flex-1`}>
          <Box
            className={`absolute w-full max-w-sm min-h-[30rem] ${theme.center} flex-1`}
          >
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
              <Input
                className="bg-slate-100 p-2 w-full rounded-md pr-10"
                placeholder="Password"
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                type="password"
                value={password}
              />
              <TextButton
			  	className="flex justify-left gap-2"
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
              </TextButton>
            </div>
            {/*Passa para a proxima pagina*/}
            <div className="flex flex-col gap-4 mt-10">
              <ArrowButton
                className={`${theme.center}`}
                onClick={() => {
                  if (nextPage) navigate("/home");
                }}
                nextPage={nextPage}
              />
              <TextButton
                onClick={() => navigate("/sign-Up")}
              >
                Create account
              </TextButton>
            </div>
          </Box>
        </div>
      </div>
    </FadeIn>
  );
}
