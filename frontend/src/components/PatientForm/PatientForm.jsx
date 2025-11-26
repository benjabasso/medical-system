import { useForm } from "react-hook-form"
import { patientSchema } from "./validation.js"
import { yupResolver } from "@hookform/resolvers/yup"

export default function PatientForm({ defaultValues, onSubmit, serverError }) {

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({ defaultValues,
        resolver: yupResolver(patientSchema)
        })

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 max-w-xl mx-auto">

            {/* Nombre */}
            <div>
                <input
                    {...register("name")}
                    placeholder="Nombre"
                    className="border p-2 rounded w-full"
                />
                {errors.name && (
                    <p className="text-[#d9534f] text-xs font-medium mt-1">
                        {errors.name.message}
                    </p>
                )}
            </div>

            {/* Fecha */}
            <div>
                <input
                    type="date"
                    {...register("birthDate")}
                    className="border p-2 rounded w-full"
                />
                {errors.birthDate && (
                    <p className="text-[#d9534f] text-xs font-medium mt-1">
                        {errors.birthDate.message}
                    </p>
                )}
            </div>

            {/* DNI */}
            <div>
                <input
                    {...register("dni")}
                    placeholder="DNI"
                    className="border p-2 rounded w-full"
                />
                {errors.dni && (
                    <p className="text-[#d9534f] text-xs font-medium mt-1">
                        {errors.dni.message}
                    </p>
                )}
            </div>

            {/* Obra social (opcional) */}
            <div>
                <input
                    {...register("social_security")}
                    placeholder="Obra Social"
                    className="border p-2 rounded w-full"
                />
            </div>

            {/* Email */}
            <div>
                <input
                    type="email"
                    {...register("email")}
                    placeholder="Email"
                    className="border p-2 rounded w-full"
                />
                {errors.email && (
                    <p className="text-[#d9534f] text-xs font-medium mt-1">
                        {errors.email.message}
                    </p>
                )}
            </div>

            {/* Teléfono */}
            <div>
                <input
                    {...register("phone")}
                    placeholder="Teléfono"
                    className="border p-2 rounded w-full"
                />
                {errors.phone && (
                    <p className="text-[#d9534f] text-xs font-medium mt-1">
                        {errors.phone.message}
                    </p>
                )}
            </div>

            {/* Historial */}
            <div>
                <textarea
                    {...register("history")}
                    placeholder="Historial"
                    className="border p-2 rounded w-full h-32"
                />
            </div>

            {/* Error del servidor */}
            {serverError && (
                <p className="text-center text-[#b30000] text-sm font-semibold mt-2">
                    {serverError}
                </p>
            )}

            <button
                type="submit"
                className="w-full bg-[#1823ab] text-white p-2 rounded cursor-pointer hover:bg-blue-900 transition"
            >
                Guardar Paciente
            </button>
        </form>
    )
}
