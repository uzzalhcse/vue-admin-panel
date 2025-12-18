import axios, { type AxiosInstance, type AxiosError, type InternalAxiosRequestConfig } from 'axios'

// Create axios instance with default config
const api: AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
    timeout: parseInt(import.meta.env.VITE_API_TIMEOUT || '30000'),
    headers: {
        'Content-Type': 'application/json',
    },
})

// Request interceptor
api.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        // Add auth token if available
        const token = localStorage.getItem('auth_token')
        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error: AxiosError) => {
        return Promise.reject(error)
    }
)

// Response interceptor
api.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
        // Handle common error cases
        if (error.response) {
            switch (error.response.status) {
                case 401:
                    // Handle unauthorized - clear token and redirect to login
                    localStorage.removeItem('auth_token')
                    // window.location.href = '/login'
                    break
                case 403:
                    console.error('Access forbidden')
                    break
                case 404:
                    console.error('Resource not found')
                    break
                case 500:
                    console.error('Server error')
                    break
            }
        } else if (error.request) {
            console.error('Network error - no response received')
        }
        return Promise.reject(error)
    }
)

export default api

// Helper methods for common operations
export const apiGet = <T>(url: string, params?: object) =>
    api.get<T>(url, { params }).then(res => res.data)

export const apiPost = <T>(url: string, data?: object) =>
    api.post<T>(url, data).then(res => res.data)

export const apiPut = <T>(url: string, data?: object) =>
    api.put<T>(url, data).then(res => res.data)

export const apiDelete = <T>(url: string) =>
    api.delete<T>(url).then(res => res.data)
