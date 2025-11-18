import { Link } from "react-router-dom"
import DashboardLayout from "../layouts/DashboardLayout"
import { getPatients, deletePatient } from "../api/patients.service"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"

export default function Patients() {
    const queryClient = useQueryClient()

    const { data: patients = [], isLoading } = useQuery({
    queryKey: ["patients"],
    queryFn: getPatients
    })

    const deleteMutation = useMutation({
    mutationFn: deletePatient,
    onSuccess: () => queryClient.invalidateQueries(["patients"])
    })

    if (isLoading) return <DashboardLayout>Cargando...</DashboardLayout>

    return (
        <>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 tracking-tight">Pacientes</h2>
                <Link
                to="/patients/new"
                className="bg-[#1823ab] text-white px-4 py-2 rounded hover:bg-blue-900"
                >
                Nuevo
                </Link>
            </div>

            <div className="bg-white p-4 rounded shadow">
            {patients.map(p => (
            <div
                key={p.id}
                className="border-b py-3 flex justify-between items-center"
            >
            <div>
                <p className="font-semibold">{p.name}</p>
                <p className="text-xs text-gray-500">{p.email}</p>
            </div>

            <div className="flex gap-3">
                <Link
                to={`/patients/${p.id}`}
                className="text-green-600 font-semibold hover:text-green-900"
                >
                    Editar
                </Link>

                <button
                className="text-red-600 font-semibold hover:text-red-900 cursor-pointer"
                onClick={() => deleteMutation.mutate(p.id)}
                >
                    Eliminar
                </button>
            </div>
            </div>
        ))}

        {patients.length === 0 && (
            <p className="text-center text-gray-500">No hay pacientes</p>
        )}
        </div>
        </>
    )
}
