import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchOrderByIdApi, fetchOrdersApi, saveOrderApi } from '../../services/ordersApi'

const initialState = {
  list: [],
  currentOrder: null,
  status: 'idle',
  saveStatus: 'idle',
  error: '',
}

export const fetchOrders = createAsyncThunk('orders/fetchOrders', async () => {
  return await fetchOrdersApi()
})

export const fetchOrderById = createAsyncThunk('orders/fetchOrderById', async (id) => {
  return await fetchOrderByIdApi(id)
})

export const saveOrder = createAsyncThunk('orders/saveOrder', async (payload) => {
  return await saveOrderApi(payload)
})

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    clearCurrentOrder(state) {
      state.currentOrder = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.list = action.payload
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message || 'Failed to load orders.'
      })
      .addCase(fetchOrderById.fulfilled, (state, action) => {
        state.currentOrder = action.payload
      })
      .addCase(saveOrder.pending, (state) => {
        state.saveStatus = 'loading'
        state.error = ''
      })
      .addCase(saveOrder.fulfilled, (state, action) => {
        state.saveStatus = 'succeeded'
        state.currentOrder = action.payload

        const index = state.list.findIndex((order) => order.id === action.payload.id)
        if (index === -1) {
          state.list.unshift(action.payload)
        } else {
          state.list[index] = action.payload
        }
      })
      .addCase(saveOrder.rejected, (state, action) => {
        state.saveStatus = 'failed'
        state.error = action.error.message || 'Save failed.'
      })
  },
})

export const { clearCurrentOrder } = ordersSlice.actions
export default ordersSlice.reducer
