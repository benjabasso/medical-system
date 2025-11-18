import { useState } from "react"
import { Link } from "react-router-dom"

export default function Sidebar() {
    const [isOpen, setIsOpen] = useState(false)
    const [openMenu, setOpenMenu] = useState(false)

    return (
    <>
        <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden fixed top-4 left-4 z-50 bg-indigo-600 text-white p-2 rounded"
        >
        ☰
        </button>

        {isOpen && (
        <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 md:hidden z-40"
        />
        )}

        <aside
            className={`fixed top-0 left-0 h-full bg-white shadow w-64 p-4 z-50 transform transition-transform duration-300
            ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
        >
        <h2 className="text-2xl font-bold text-indigo-600 mb-6">Panel</h2>

        <ul className="space-y-2">
            <li>
                <Link to="/dashboard" className="block p-2 rounded hover:bg-indigo-100">
                Dashboard
                </Link>
            </li>

            <li>
            <button
                onClick={() => setOpenMenu(!openMenu)}
                className="w-full flex justify-between items-center p-2 rounded hover:bg-indigo-100"
            >
                <span>Pacientes</span>
                <span>{openMenu ? "▲" : "▼"}</span>
            </button>

            <div
                className={`overflow-hidden transition-all duration-300 ${
                openMenu ? "max-h-40" : "max-h-0"
                }`}
            >
                <ul className="ml-4 mt-1 border-l pl-3 space-y-1">
                <li>
                    <Link to="/patients" className="block p-2 hover:bg-indigo-100">
                    Listado
                    </Link>
                </li>
                <li>
                    <Link to="/patients/new" className="block p-2 hover:bg-indigo-100">
                    Nuevo Paciente
                    </Link>
                </li>
                </ul>
            </div>
            </li>
        </ul>
        </aside>
    </>
    )
}
