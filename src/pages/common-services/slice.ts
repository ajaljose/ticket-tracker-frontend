import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type ToastVariant = 'success' | 'error' | 'warning' | 'info'

export interface ToastActionPayload {
  open?: boolean
  variant?: ToastVariant
  message?: string
}

export interface CommonServicesState {
  confirmModalAction: Record<string, unknown>
  toastAction: ToastActionPayload
}

const initialState: CommonServicesState = {
  confirmModalAction: {},
  toastAction: {
    open: false,
    variant: 'info',
    message: '',
  },
}

const slice = createSlice({
  name: 'common-services',
  initialState,
  reducers: {
    setConfirmModalAction(
      state,
      action: PayloadAction<Record<string, unknown>>
    ) {
      state.confirmModalAction = action.payload
    },
    setToastAction(state, action: PayloadAction<ToastActionPayload>) {
      state.toastAction = action.payload
    },
    clearToastAction(state) {
      state.toastAction = {
        ...state.toastAction,
        open: false,
      }
    },
  },
})

export const { setConfirmModalAction, setToastAction, clearToastAction } =
  slice.actions
export const { reducer } = slice
