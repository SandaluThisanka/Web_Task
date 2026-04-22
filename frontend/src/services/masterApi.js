import apiClient from './apiClient'

export const fetchClientsApi = async () => {
  const response = await apiClient.get('/clients')
  return response.data
}

export const fetchItemsApi = async () => {
  const response = await apiClient.get('/items')
  return response.data
}
