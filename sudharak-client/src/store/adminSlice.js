import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  currentAdmin: {
    username: "admin_001",
    user_id: "ADMIN_001",
    full_name: "John Administrator",
    email: "admin@civicportal.gov",
    department: "Infrastructure",
    role: "System Administrator",
    phone: "+91 9876543210",
    last_login: "2026-03-25T10:30:00Z"
  }
}

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    updateAdminDepartment: (state, action) => {
      state.currentAdmin.department = action.payload
    },
    updateAdmin: (state, action) => {
      state.currentAdmin = { ...state.currentAdmin, ...action.payload }
    }
  }
})

export const { updateAdminDepartment, updateAdmin } = adminSlice.actions
export default adminSlice.reducer
