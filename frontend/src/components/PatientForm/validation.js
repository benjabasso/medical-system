import * as yup from "yup"

export const patientSchema = yup.object({
    name: yup.string().required(),
    birthDate: yup.string().required(),
    dni: yup.string().required(),
    social_security: yup.string().nullable(),
    email: yup.string().email().required(),
    phone: yup.string().required(),
    history: yup.string().nullable(),
    doctorId: yup.number().required(),
})
