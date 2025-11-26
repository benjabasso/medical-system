import * as yup from "yup"

export const patientSchema = yup.object({
    name: yup.string().required("El nombre es obligatorio"),
    birthDate: yup.date("Fecha de nacimiento inválida").required("La fecha de nacimiento es obligatoria"),
    dni: yup.string().
            matches(/^[0-9]+$/, "El DNI solo puede contener números").
            required("El dni es obligatorio"),
    social_security: yup.string().nullable(),
    email: yup.string().email("Email inválido").required("El email es obligatorio"),
    phone: yup.string()
            .matches(/^(?:(?:\+?54)?9?)?\s?\d{2}\s?\d{4}\s?\d{4}$/, "Número de teléfono inválido").
            required("El teléfono es obligatorio"),
    history: yup.string().nullable(),
})
