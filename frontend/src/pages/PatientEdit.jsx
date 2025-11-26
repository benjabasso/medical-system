import { useParams, useNavigate } from "react-router-dom"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { getPatient, createPatient, updatePatient } from "../api/patients.service"
import PatientForm from "../components/PatientForm/PatientForm"
import { useAuth } from "../hooks/useAuth"
import { useState } from "react"

export default function PatientEdit() {
    const { id } = useParams()
    const navigate = useNavigate()
    const queryClient = useQueryClient()
    const isNew = id === undefined
    const user = useAuth()
    const [serverError, setServerError] = useState(null)

    const { data: patient, isLoading } = useQuery({
        queryKey: ["patient", id],
        queryFn: () => getPatient(id),
        enabled: !isNew
    })

    const createMutation = useMutation({
        mutationFn: createPatient,
        onSuccess: () => {
            setServerError(null)
            queryClient.invalidateQueries(["patients"])
            navigate("/patients")
        },
        onError: (error) => {
            setServerError(error.response?.data?.message || "Error al crear el paciente")
        }
    })

    const updateMutation = useMutation({
        mutationFn: ({ id, data }) => updatePatient(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries(["patients"])
            queryClient.invalidateQueries(["patient", id])
            navigate("/patients")
        },
        onError: (error) => {
            setServerError(error.response?.data?.message || "Error al crear el paciente")
        }
    })

    if (!isNew && isLoading) return <>Cargando...</>    

    const defaultValues = isNew
        ? {
            name: "",
            birthDate: "",
            dni: "",
            social_security: "",
            email: "",
            phone: "",
            history: "",
            doctorId: user?.id
        }
        : patient

    const onSubmit = (values) => {
        if (isNew) createMutation.mutate(values)
        else updateMutation.mutate({ id, data: values })
    }

    return (
        <>
            <h2 className="text-3xl font-bold text-gray-900 mb-6 tracking-tight">
                {isNew ? "Nuevo Paciente" : "Editar Paciente"}
            </h2>

            <PatientForm defaultValues={defaultValues} onSubmit={onSubmit} serverError={serverError}/>
        </>
    )
}
