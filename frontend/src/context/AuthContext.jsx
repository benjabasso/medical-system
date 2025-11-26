import { createContext, useEffect, useState } from "react"
import { meRequest } from "../api/auth.service"

export const AuthContext = createContext()

export function AuthProvider({ children }) {
    const [user, setUser] = useState(undefined)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
        setUser(null)
        setLoading(false)
        return
    }

    meRequest()
        .then(res => {
        setUser(res.data.user)
        })
        .catch(() => {
        localStorage.removeItem("token")
        setUser(null)
        })
        .finally(() => setLoading(false))
    }, [])

    if (loading) return <div className="text-center mt-10">Cargando...</div>

    return (
    <AuthContext.Provider value={{ user, setUser }}>
        {children}
    </AuthContext.Provider>
    )
}
