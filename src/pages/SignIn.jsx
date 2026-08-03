import Footer from "../component/Footer";
import Header from "../component/Header";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "../firebase/Config";
import { useState } from "react";
import { useNavigate } from "react-router";
import "./SignIn.css";
import Model from "shared/Model";
export default function SignIn() {
  let navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorr, setErrorr] = useState(false);
  const [MessageErrorr, setMessageErrorr] = useState("");
  // reset password
  const [resetEmail, setResetEmail] = useState(false);
  const [showModel, setShowModel] = useState(false);
  const [resetPassword, setResetPassword] = useState("");
  const signInBTN = (eo) => {
    eo.preventDefault();
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        console.log(user);
        console.log("sign in");
        setErrorr(false);
        navigate("/");
      })
      .catch((error) => {
        const errorCode = error.code;
        setErrorr(true);
        switch (errorCode) {
          case "auth/invalid-email":
            setMessageErrorr("wrong email");
            break;
          case "auth/invalid-credential":
            setMessageErrorr("wrong password");
            break;
          case "auth/too-many-requests":
            setMessageErrorr("try later");
            break;
          case "auth/missing-password":
            setMessageErrorr("enter password");
            break;
          default:
            setMessageErrorr("error");
        }
      });
  };
  const closeModel = () => {
  setShowModel(false);
}
  const resetPassBTN = (eo) => {
    eo.preventDefault();
    sendPasswordResetEmail(auth, resetPassword)
      .then(() => {
        setResetEmail(true);
      })
      .catch((error)=>{
        console.log(error);
      });
  };
  return (
    <div>
      <Helmet>
        <title>Sign in page</title>
      </Helmet>
      <Header />
      <main>
        <form>
          <input
            onChange={(eo)=>{
              setEmail(eo.target.value);
            }}
            required
            placeholder="email"
            type="email"
          />
          <input
            onChange={(eo)=>{
              setPassword(eo.target.value);
            }}
            required
            placeholder="password"
            type="password"
          />
          <button onClick={signInBTN}>
            Sign in
          </button>
          <p className="account">
            <Link to="/Signup">
              Sign Up
            </Link>
          </p>
          {errorr && <p>{MessageErrorr}</p>}
          <p
            className="reset-pass"
            onClick={()=>{
              setShowModel(true);
              setResetEmail(false);
            }}
          >
            reset password
          </p>
        </form>
       {showModel &&   (
   <Model closeModel={closeModel}>
   <h1>hello</h1>
   <input
              onChange={(eo) => {
                setResetPassword(eo.target.value);
              }}
              required
              placeholder="email:"
              type="email"
            />
            <button
              onClick={(eo) => {
                resetPassBTN(eo);
              }}
            >
              Reset Password
            </button>
            {resetEmail && (
              <p className="reset-email">
                Please check your email to reset your password
              </p>
            )} 
    </Model>
      )  }
      </main>
      <Footer />
    </div>
  );
}
