import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface CommonServicesState {
  confirmModalAction: Record<string, unknown>
  toastAction: Record<string, unknown>
}

const initialState: CommonServicesState = {
  confirmModalAction: {},
  toastAction: {},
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
    setToastAction(state, action: PayloadAction<Record<string, unknown>>) {
      state.toastAction = action.payload
    },
  },
})

export const { setConfirmModalAction, setToastAction } = slice.actions
export const { reducer } = slice
