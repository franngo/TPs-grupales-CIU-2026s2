import { AxiosError } from 'axios'
import { ConnectionError } from '../errores/error'
import axiosInstance from './axios'


export const getUser = async () => {
  try {
    // Hace la petición a la ruta que confirmaste
    const response = await axiosInstance.get('users')
    return response.data
  } catch (error) {
    if (error instanceof AxiosError) {
      if (['ERR_NETWORK', 'ERR_BAD_REQUEST'].includes(error.code ?? '')) {
        throw new ConnectionError()
      }
    }
    throw error
  }
}

export const getUserById = async (userId: string) => {
  try {
    const response = await axiosInstance.get(`users/${userId}`)
    return response.data
  } catch (error) {
    if (error instanceof AxiosError) {
      if (['ERR_NETWORK', 'ERR_BAD_REQUEST'].includes(error.code ?? '')) {
        throw new ConnectionError()
      }
    }

    throw error
  }
 
}

export const getUserProducts = async (
  userId: string,
  currentPage: number
) => {
  try {
    const response = await axiosInstance.get(
      `users/${userId}/products?page=${currentPage}`
    )

    return response.data
  } catch (error) {
    if (error instanceof AxiosError) {
      if (['ERR_NETWORK', 'ERR_BAD_REQUEST'].includes(error.code ?? '')) {
        throw new ConnectionError()
      }
    }

    throw error
  }
}


