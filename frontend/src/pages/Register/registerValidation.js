import * as yup from "yup"

export const registerSchema = yup.object({
    email: yup.string().email().required("El email es obligatorio"),
    password: yup.string().min(6, "La contraseña debe tener mínimo 6 caracteres").required("La contraseña es obligatoria"),
    confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Las contraseñas no coinciden")
    .required("Confirmá la contraseña")
})
