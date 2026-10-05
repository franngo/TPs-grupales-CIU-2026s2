import { AxiosError } from 'axios'
import { ConnectionError } from '../errores/error'
import axiosInstance from './axios'

export const getUser = async () => {
  try {
    const response = await axiosInstance.get('user')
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
    const response = await axiosInstance.get(`user/${userId}`)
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
      `user/${userId}/products?page=${currentPage}`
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