import { BrowserRouter, Routes, Route } from "react-router-dom"
import AuthLayout from "../layouts/AuthLayout"
import DashboardLayout from "../layouts/DashboardLayout"

import Login from "../pages/Login/Login"
import Register from "../pages/Register/Register"

import Dashboard from "../pages/Dashboard"
import Patients from "../pages/Patients"
import PatientEdit from "../pages/PatientEdit"
import NotFound from "../pages/NotFound"
import ProtectedRoute from "./ProtectedRoute"

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>

                <Route element={<AuthLayout />}>
                    <Route path="/" element={<Login />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                </Route>

                <Route element={<ProtectedRoute />}>
                    <Route element={<DashboardLayout />}>

                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/patients" element={<Patients />} />
                        <Route path="/patients/new" element={<PatientEdit key="new"/>} />
                        <Route path="/patients/:id" element={<PatientEdit />} />

                    </Route>
                </Route>

                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    )
}
