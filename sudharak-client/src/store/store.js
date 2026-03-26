import { configureStore } from '@reduxjs/toolkit'
import listingReducer from './listingSlice'
import adminReducer from './adminSlice'

export const store = configureStore({
  reducer: {
    listing: listingReducer,
    admin: adminReducer
  }
})
