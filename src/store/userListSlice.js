import { createSlice } from "@reduxjs/toolkit";
import {readJWTPayload} from "../utility/readToken"


const token = localStorage.getItem("token")
const tokenData =  token ? readJWTPayload(token) : {}
console.log("tokenData---", tokenData)

const initialState = {
   userList : [],
   loading: false,
}

const userListSlice = createSlice({

    name: "userList",
    initialState,
    reducers: {
        setUserList: (state, action) => {
            state.userList = action.payload.user;
            
        },
        setLoading: (state, action) => {
            state.loading = action.payload.loading;
        }


    }
})



export const { setUserList, setLoading } = userListSlice.actions;
export default userListSlice.reducer;