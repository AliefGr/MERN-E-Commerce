import {createSlice}  from '@reduxjs/toolkit'
import { toast } from 'react-toastify'

const userFromStorage = localStorage.getItem("user");

let parsedUser = null;
if (userFromStorage) {
  try {
    parsedUser = JSON.parse(userFromStorage);
  } catch (error) {
    console.error("Invalid JSON in localStorage:", error);
    localStorage.removeItem("user"); // hapus kalau invalid
    parsedUser = null;
  }
}

const initialState = {
  user: parsedUser,
};

const userSlice = createSlice({
    name : 'user',
    initialState,
    reducers : {
        loginUser : (state, action) => {
            const user = action.payload.data
            // set nilai dari state
            state.user = user
            //set  Local storage
            localStorage.setItem('user', JSON.stringify(user))
        },
        logoutUser : (state, action) => {
            state.user = null;
            localStorage.removeItem("user")
            toast.success("Berhasil Logout!")
        },
        registerUser : (state, action) => {
            const user = action.payload
            state.user = user
            localStorage.setItem('user', JSON.stringify(user))
        }
    }
})

export const {loginUser, logoutUser, registerUser} = userSlice.actions
export default userSlice.reducer