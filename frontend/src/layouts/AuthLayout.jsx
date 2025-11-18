import { Outlet } from "react-router-dom"

export default function AuthLayout() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <Outlet />
        </div>
    )
}
