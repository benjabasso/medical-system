import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { loginSchema } from "./loginValidation"
import { loginRequest } from "../../api/auth.service"
import { useAuth } from "../../hooks/useAuth"
import { toast } from "react-hot-toast"
import { Link } from "react-router-dom"
import { useState } from "react"
import eyeOpen from "../../assets/eye.png"
import eyeClosed from "../../assets/hidden.png"

export default function Login() {
    const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(loginSchema)
    })

    const { setUser } = useAuth()
    const [showPassword, setShowPassword] = useState(false)

    const onSubmit = async data => {
        try {
            const res = await loginRequest(data)
            localStorage.setItem("token", res.data.token)
            setUser(res.data.user)
            toast.success("Bienvenido")
            window.location.href = "/dashboard"
        } catch {
            toast.error("Email o contraseña inválidos")
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded shadow w-96 space-y-4">

        <h2 className="text-2xl font-bold text-center text-[#1823ab]">
        Iniciar sesión
        </h2>

        <div className="flex flex-col gap-1">
        <input
            {...register("email")}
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

        <button className="w-full p-2 bg-[#1823ab] text-white rounded hover:bg-blue-900 transition cursor-pointer">
        Ingresar
        </button>

        <p className="text-center text-sm text-gray-600">
        ¿No tenés cuenta?
        <Link to="/register" className="text-[#1823ab] ml-1 ">Registrate</Link>
        </p>

    </form>
    )
}
