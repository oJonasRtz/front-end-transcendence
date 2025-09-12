import { useNavigate } from "react-router-dom";
import { Box } from "../components/box";
import type { comumValues } from "../types";
import { Input } from "../components/input";
import React, { useEffect, useState } from "react";
import { useTheme } from "../context/theme";
import { ArrowRight, CheckCircle, CircleAlert } from "lucide-react";
import { FadeIn } from "../components/fadeIn";
import { Email } from "../components/signup/email";
import { Name } from "../components/signup/name";
import { GetPasswords } from "../components/signup/getPasswords";
import { TextButton } from "../components/textButton";
import { ArrowButton } from "../components/arrowButton";

export function SignUp() {
  const navigate = useNavigate();
  const [nextPage, setNextPage] = useState<boolean>(false);
  const [step, setStep] = useState<number>(0);
  //infos
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [password2, setPassword2] = useState<string>("");

  const [nameCheck, setNameCheck] = useState<boolean>(true);
  const [emailCheck, setEmailCheck] = useState<boolean>(true);
  const [passCheck, setPassCheck] = useState<boolean>(false);

  //Warnings
  const warningIcon: React.ReactNode = (
    <CircleAlert className="h-5 w-5 text-red-500" />
  );
  const warningText: string = "text-red-500 text-sm";
  const warnings: string[] = [
    "Passwords don't match",
    "Password is too weak",
    "Nickname already in use",
    "E-mail already in use",
  ];

  const theme: comumValues = useTheme();

  useEffect(() => {
    let valid: boolean = false;

    switch (step) {
      case 0:
        //check eh temporario enquanto nao ha backend
        const check: boolean = email.trim() !== "jonas";
        setEmailCheck(check);
        valid = email.trim() !== "" && check;
        break;
      case 1:
        //check2 eh temporario enquanto nao ha backend
        const check2: boolean = name.trim() !== "jonas";
        setNameCheck(check2);
        valid = name.trim() !== "" && check2;
        break;
      case 2:
        valid =
          password.trim() !== "" &&
          password2.trim() !== "" &&
          password === password2 &&
          passCheck;
        break;
    }
    if (emailCheck && nameCheck) setNextPage(valid);
  }, [email, name, password, password2, step, emailCheck, nameCheck]);

  function stepCheck() {
    switch (step) {
      case 0:
        email.trim() !== "" && emailCheck && setStep(1);
        break;
      case 1:
        name.trim() !== "" && nameCheck && setStep(2);
        break;
      case 2:
        password.trim() !== "" &&
          password2.trim() !== "" &&
          password === password2 &&
          passCheck &&
          navigate("/home");
        break;
    }
  }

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
              {step === 0 && (
                <Email
                  email={email}
                  setEmail={setEmail}
                  emailCheck={emailCheck}
                  warningIcon={warningIcon}
                  warningText={warningText}
                  warning={warnings[3]}
                />
              )}
              {step === 1 && (
                <Name
                  name={name}
                  setName={setName}
                  nameCheck={nameCheck}
                  warningIcon={warningIcon}
                  warningText={warningText}
                  warning={warnings[2]}
                />
              )}

              {step === 2 && (
                <GetPasswords
				  setPassCheck={setPassCheck}
                  password={password}
                  setPassword={setPassword}
                  password2={password2}
                  setPassword2={setPassword2}
                  warningIcon={warningIcon}
                  warningText={warningText}
                  warnings={warnings}
                />
              )}
            </form>
            {/* Navegacao */}
            <div className="flex flex-col p4 mt-7 gap-2">
              <ArrowButton
                className={`${theme.center}`}
                onClick={() => stepCheck()}
                nextPage={nextPage}
              />

              <TextButton
                onClick={() => navigate("/login")}
              >
                Already have an account?
              </TextButton>
              {step > 0 && (
                <TextButton
                  onClick={() => setStep(step - 1)}
                >
                  Go back
                </TextButton>
              )}
            </div>
          </Box>
        </div>
      </div>
    </FadeIn>
  );
}
