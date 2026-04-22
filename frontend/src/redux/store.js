import { configureStore } from '@reduxjs/toolkit'
import masterReducer from './slices/masterSlice'
import ordersReducer from './slices/ordersSlice'

export const store = configureStore({
  reducer: {
    master: masterReducer,
    orders: ordersReducer,
  },
})
