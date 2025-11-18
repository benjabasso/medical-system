import { useForm } from "react-hook-form"

export default function PatientForm({ defaultValues, onSubmit, serverError }) {

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({ defaultValues })

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 max-w-xl mx-auto">

            {/* Nombre */}
            <div>
                <input
                    {...register("name", { required: "El nombre es obligatorio" })}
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
                    {...register("birthDate", { required: "La fecha de nacimiento es obligatoria" })}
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
                    {...register("dni", { required: "El DNI es obligatorio" })}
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
                    {...register("email", {
                        required: "El email es obligatorio",
                        pattern: {
                            value: /\S+@\S+\.\S+/,
                            message: "Formato de email inválido"
                        }
                    })}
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
                    {...register("phone", { required: "El teléfono es obligatorio" })}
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
