import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import "./loginScreen.css";

import AuthLayout from "../../components/authLayout/AuthLayout";
import Input from "../../components/input/Input";
import Button from "../../components/button/Button";
import { useNavigate } from "react-router-dom";

import { LoginValidation } from "../validations/authValidations";

function LoginScreen() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(LoginValidation),
  });

  

  const onSubmitLogin = (data) => {
    const storedData = JSON.parse(localStorage.getItem("registerData"));

    if (!storedData) {
      alert("No registered user found.");
      return;
    }

    if (
      storedData.email === data.email &&
      storedData.password === data.password
    ) {
      localStorage.setItem("isLoggedIn", "true");
      console.log("Go to Dashboard");
      navigate("/dashboard");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <AuthLayout
      title="Welcome, Log into your account"
      subtitle="It is our great pleasure to have you on board!"
    >
      <form onSubmit={handleSubmit(onSubmitLogin)}>

        <Input
          name="email"
          placeholder="Enter Email"
          register={register}
          error={errors.email}
        />

        <Input
          type="password"
          name="password"
          placeholder="Enter Password"
          register={register}
          error={errors.password}
        />

        <Button
          type="submit"
          title="Login"
        />

      </form>

      <p className="signup-text">
        Don't have an account?
        <Link to="/register"> Sign Up</Link>
      </p>

    </AuthLayout>
  );
}

export default LoginScreen;