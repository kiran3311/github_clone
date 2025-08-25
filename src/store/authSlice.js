import { createSlice } from "@reduxjs/toolkit";
import {readJWTPayload} from "../utility/readToken"


const token = localStorage.getItem("token")
const tokenData =  token ? readJWTPayload(token) : {}
console.log("tokenData---", tokenData)

const initialState = {
    id :tokenData?.id || null,
    user: tokenData?.username || null,
    role: tokenData?.role || null,
    fullName: tokenData?.fullname || null,
    empcode:tokenData?.empcode || null
}

const authSlice = createSlice({

    name: "auth",
    initialState,
    reducers: {
        setCredintials: (state, action) => {
            state.user = action.payload.user;
            state.role = action.payload.role;
            state.fullName = action.payload.fullName,
            state.token = action.payload.token;
            localStorage.setItem("token", action.payload.token);
        },
        logout: (state) => {
            state.user = null;
            state.role = null;
            state.token = null;
            localStorage.removeItem("token");
        }



    }
})



export const { setCredintials, logout } = authSlice.actions;
export default authSlice.reducer;