import { configureStore } from "@reduxjs/toolkit";
import todoReducers from '../features/todoSlice'

export const store = configureStore({
    reducer: todoReducers, // Calling the complete reducer from the todoSlice after passing the functionalities to the reducer
}) // Step 1 create Store