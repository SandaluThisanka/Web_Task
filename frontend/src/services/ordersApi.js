import apiClient from './apiClient'

export const fetchOrdersApi = async () => {
  const response = await apiClient.get('/orders')
  return response.data
}

export const fetchOrderByIdApi = async (id) => {
  const response = await apiClient.get(`/orders/${id}`)
  return response.data
}

export const saveOrderApi = async (order) => {
  const response = await apiClient.post('/orders', order)
  return response.data
}
