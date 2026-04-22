import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchClientsApi, fetchItemsApi } from '../../services/masterApi'

const initialState = {
  clients: [],
  items: [],
  status: 'idle',
  error: '',
}

export const fetchMasterData = createAsyncThunk('master/fetchMasterData', async () => {
  const [clients, items] = await Promise.all([fetchClientsApi(), fetchItemsApi()])
  return { clients, items }
})

const masterSlice = createSlice({
  name: 'master',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMasterData.pending, (state) => {
        state.status = 'loading'
        state.error = ''
      })
      .addCase(fetchMasterData.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.clients = action.payload.clients
        state.items = action.payload.items
      })
      .addCase(fetchMasterData.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message || 'Failed to load master data.'
      })
  },
})

export default masterSlice.reducer
