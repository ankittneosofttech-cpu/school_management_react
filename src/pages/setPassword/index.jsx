import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import AuthLayout from "../../components/authLayout/AuthLayout";
import Input from "../../components/input/Input";
import Button from "../../components/button/Button";

import { SetPasswordValidation } from "../validations/authValidations";

function SetPasswordScreen() {

    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(SetPasswordValidation),
    });

    const storedData = JSON.parse(localStorage.getItem("registerData"));

    const onSubmit = (data) => {
        const updatedData = {
            ...storedData,
            password: data.password,
        };
        localStorage.setItem(
            "registerData",
            JSON.stringify(updatedData)
        );
        navigate("/")
    };

    return (
        <AuthLayout
            title="Udemy school, Choose your password"
        >
            <form onSubmit={handleSubmit(onSubmit)}>
                <Input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    register={register}
                    error={errors.password}
                />
                <Input
                    type="password"
                    name="confirmPassword"
                    placeholder="Enter Password"
                    register={register}
                    error={errors.confirmPassword}
                />
                <Button
                    type="submit"
                    title="Next"
                />
            </form>

        </AuthLayout>
    );
}

export default SetPasswordScreen;