import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface DashboardState {
  isSubmitting: boolean
  error: string | null
}

const initialState: DashboardState = {
  isSubmitting: false,
  error: null,
}

const slice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setSubmitting(state, action: PayloadAction<boolean>) {
      state.isSubmitting = action.payload
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload
    },
  },
})

export const { setSubmitting, setError } = slice.actions
export const { reducer } = slice
