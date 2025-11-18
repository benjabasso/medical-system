import { Link, Outlet } from "react-router-dom"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function DashboardLayout() {
    const [open, setOpen] = useState(false)

    return (
    <div className="flex h-screen bg-gray-100">

        {/* OVERLAY CUANDO SE ABRE EL MENÚ */}
        {open && (
            <div
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-20 md:hidden"
            onClick={() => setOpen(false)}
            />
        )}

        {/* SIDEBAR */}
        <aside
            className={`
            fixed md:static z-30 top-0 left-0 h-full w-64
            bg-white/60 backdrop-blur-xl shadow-xl border-r border-white/40
            p-6 transform transition-transform duration-300
            ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
            `}
        >
            <div className="flex items-center justify-between md:justify-center mb-6">
            <button
                className="md:hidden p-2 rounded-full hover:bg-black/5"
                onClick={() => setOpen(false)}
            >
                <X size={22} />
            </button>

            <Link to="/dashboard" onClick={() => setOpen(false)}>
                <img className="w-20 h-20 drop-shadow-md" src="../../public/logoicon.png" alt="Logo" />
            </Link>
            </div>

            <hr className="mb-6 border-t border-[#1823ab]/40" />

            <nav className="flex flex-col gap-4 text-gray-700 font-medium">
            <Link to="/dashboard" onClick={() => setOpen(false)} className="hover:text-[#1823ab]">
                Dashboard
            </Link>

            <details>
                <summary className="cursor-pointer hover:text-[#1823ab]">
                Pacientes
                </summary>
                <div className="ml-4 mt-2 flex flex-col gap-2">
                <Link to="/patients" onClick={() => setOpen(false)} className="hover:text-[#1823ab]">
                    Listado
                </Link>
                <Link to="/patients/new" onClick={() => setOpen(false)} className="hover:text-[#1823ab]">
                    Nuevo Paciente
                </Link>
                </div>
            </details>

            <button
                onClick={() => {
                localStorage.removeItem("token")
                window.location.href = "/login"
                }}
                className="mt-auto text-red-600 font-semibold hover:underline"
            >
                Cerrar sesión
            </button>
            </nav>
        </aside>

        {/* CONTENIDO PRINCIPAL */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">

        {/* TOPBAR */}
        <header className="w-full mb-6 flex items-center justify-between px-2 md:px-0">
        <div className="flex items-center gap-3">
            {/* Botón hamburguesa — solo mobile */}
            <button
            onClick={() => setOpen(true)}
            className="p-2 rounded-full bg-[#1823ab] text-white shadow-md hover:scale-105 transition md:hidden"
            >
            <Menu size={22} />
            </button>

            {/* Branding */}
            <Link to="/dashboard">
            <h1 className="w-55 h-7 font-bold text-[#1823ab] tracking-wide select-none ">
            <img src="/titleicon.png" alt="Titulo Medical Systems"/>
            </h1>
            </Link>

        </div>
        </header>
        <hr className="mb-6 border-t border-[#1823ab]/40" />
            <Outlet />
        </main>

        </div>
    )
    }
