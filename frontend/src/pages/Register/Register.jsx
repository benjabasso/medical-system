import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { registerSchema } from "./registerValidation"
import { registerRequest } from "../../api/auth.service"
import { toast } from "react-hot-toast"
import { Link } from "react-router-dom"
import { useState } from "react"
import eyeOpen from "../../assets/eye.png"
import eyeClosed from "../../assets/hidden.png"

export default function Register() {
    const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(registerSchema)
    })

    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const onSubmit = async data => {
        try {
            await registerRequest(data)
            toast.success("Cuenta creada")
            window.location.href = "/login"
        } catch {
            toast.error("El email ya está registrado")
    }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded shadow w-96 space-y-4">

        <h2 className="text-2xl font-bold text-center text-[#1823ab]">
        Crear una cuenta
        </h2>

        <div className="flex flex-col gap-1">
        <input
            {...register("email")}
            type="email"
            placeholder="Correo electrónico"
            className="w-full p-2 border rounded focus:ring-2 focus:ring-[#1823ab]"
        />
        {errors.email && <span className="text-red-500 text-xs">{errors.email.message}</span>}
        </div>

        <div className="relative flex flex-col gap-1">
        <input
            {...register("password")}
            type={showPassword ? "text" : "password"}
            placeholder="Contraseña"
            className="w-full p-2 pr-10 border rounded focus:ring-2 focus:ring-[#1823ab]"
        />
        <img
            src={showPassword ? eyeOpen : eyeClosed}
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-2 w-5 h-5 cursor-pointer opacity-70"
        />
        {errors.password && <span className="text-red-500 text-xs">{errors.password.message}</span>}
        </div>

        <div className="relative flex flex-col gap-1">
        <input
            {...register("confirmPassword")}
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirmar contraseña"
            className="w-full p-2 pr-10 border rounded focus:ring-2 focus:ring-[#1823ab]"
        />
        <img
            src={showConfirmPassword ? eyeOpen : eyeClosed}
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-2 w-5 h-5 cursor-pointer opacity-70"
        />
        {errors.confirmPassword && (
            <span className="text-red-500 text-xs">{errors.confirmPassword.message}</span>
        )}
        </div>

        <button className="w-full p-2 bg-[#1823ab] text-white rounded hover:bg-blue-900 cursor-pointer transition">
        Registrarse
        </button>

        <p className="text-center text-sm text-gray-600">
        ¿Ya tenés una cuenta?
        <Link to="/login" className="text-[#1823ab] ml-1">Ingresá</Link>
        </p>

    </form>
    )
}
