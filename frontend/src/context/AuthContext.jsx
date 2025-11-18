import { createContext, useEffect, useState } from "react"
import { meRequest } from "../api/auth.service"

export const AuthContext = createContext()

export function AuthProvider({ children }) {
    const [user, setUser] = useState(undefined)   // <<-- importante: undefined, no null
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

    if (loading) return null // o un spinner

    return (
    <AuthContext.Provider value={{ user, setUser }}>
        {children}
    </AuthContext.Provider>
    )
}
