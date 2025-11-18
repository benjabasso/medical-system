import api from "./axios"

export const getPatients = async () => {
    const res = await api.get("/patients")
    return res.data.data ?? []
}

export const getPatient = async id => {
    const res = await api.get(`/patients/${id}`)
    return res.data.data 
}

export const createPatient = async data => {
    const res = await api.post("/patients", data)
    return res.data.data 
}

export const updatePatient = async (id, data) => {
    const res = await api.patch(`/patients/${id}`, data)
    return res.data.data
}

export const deletePatient = async id => {
    const res = await api.delete(`/patients/${id}`)
    return res.data.message  
}
