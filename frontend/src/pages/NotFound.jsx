import { Link } from "react-router-dom"

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center">
            <h1 className="text-6xl font-bold text-[#1823ab] mb-4">404</h1>
            <p className="text-gray-600 text-xl mb-6">Página no encontrada</p>
            <Link
                to="/dashboard"
                className="bg-[#1823ab] text-white px-4 py-2 rounded hover:bg-[#1823ab]"
            >
                Volver al inicio
            </Link>
        </div>
    )
}
