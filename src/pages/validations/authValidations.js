import * as yup from "yup";

export const validationFields = {
    name: yup
        .string()
        .required("Name is required")
        .min(3, "Name must be at least 3 characters")
        .max(50, "Name cannot exceed 50 characters"),

    school_name: yup
        .string()
        .required("School name is required")
        .min(3, "School name must be at least 3 characters")
        .max(50, "School name cannot exceed 50 characters"),

    email: yup
        .string()
        .required("Email is required")
        .email("Please enter a valid email"),

    password: yup
        .string()
        .required("Password is required")
        .min(6, "Password must be at least 6 characters"),

    confirmPassword: yup
        .string()
        .required("Confirm Password is required")
        .oneOf([yup.ref("password")], "Passwords do not match"),
};

// Login schema
export const LoginValidation = yup.object({
    email: validationFields.email,
    password: validationFields.password,
});

// Register schema
export const RegisterValidation = yup.object({
    name: validationFields.name,
    school_name: validationFields.school_name,
    email: validationFields.email,
});

// Set Password schema
export const SetPasswordValidation = yup.object({
    password: validationFields.password,
    confirmPassword: validationFields.confirmPassword,
});