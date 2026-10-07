import axios from 'axios'
import { TOKEN_KEY } from '../storage'

const axiosInstance = axios.create({ baseURL: 'http://localhost:3000/' })

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (token) {
      config.headers.Authorization = token
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

export default axiosInstance