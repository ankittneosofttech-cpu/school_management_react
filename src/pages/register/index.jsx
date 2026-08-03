
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";
import "./register.css";
import AuthLayout from "../../components/authLayout/AuthLayout";
import Input from "../../components/input/Input";
import Button from "../../components/button/Button";

import { RegisterValidation } from "../validations/authValidations";

function RegisterScreen() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(RegisterValidation),
    });

    const navigate = useNavigate();

    const onSubmit = (data) => {
        console.log(data)
        localStorage.setItem(
            "registerData",
            JSON.stringify(data)
        );
        navigate("/setPasswordScreen");
    };

    return (
        <AuthLayout
            title="Welcome, Log into your account"
            subtitle="It is our great pleasure to have you on board!"
        >
            <form onSubmit={handleSubmit(onSubmit)}>
                <Input
                    name="name"
                    placeholder="Enter your name"
                    register={register}
                    error={errors.name}
                />

                <Input
                    name="school_name"
                    placeholder="Enter the name of school"
                    register={register}
                    error={errors.school_name}
                />

                <Input
                    name="email"
                    placeholder="Enter the school email"
                    register={register}
                    error={errors.email}
                />

                <Button
                 type="submit"
                    title="Next"
                />

            </form>

            <p className="signup-text">
                Already have an account?
                <Link to="/"> Login</Link>
            </p>

        </AuthLayout>
    );
}

export default RegisterScreen;