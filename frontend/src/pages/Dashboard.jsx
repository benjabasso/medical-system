import { useQuery } from "@tanstack/react-query"
import { getPatients } from "../api/patients.service"

export default function Dashboard() {
    const { data: patients = [], isLoading } = useQuery({
        queryKey: ["patients"],
        queryFn: getPatients
    })

    if (isLoading) return <p>Cargando...</p>

    const total = patients.length
    const last = patients[patients.length - 1]
    const withSocial = patients.filter(p => p.social_security && p.social_security !== "").length

    return (
        <>
            <h2 className="text-3xl font-bold text-gray-900 mb-6 tracking-tight">
            Panel de Control
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded shadow border">
                    <p className="text-sm text-gray-500">Total de Pacientes</p>
                    <p className="text-3xl font-bold mt-2">{total}</p>
                </div>

                <div className="bg-white p-6 rounded shadow border">
                    <p className="text-sm text-gray-500">Último Registrado</p>
                    <p className="text-xl font-semibold mt-2">
                        {last ? last.name : "Sin registros"}
                    </p>
                </div>

                <div className="bg-white p-6 rounded shadow border">
                    <p className="text-sm text-gray-500">Con Obra Social</p>
                    <p className="text-3xl font-bold mt-2">{withSocial}</p>
                </div>
            </div>
        </>
    )
}
