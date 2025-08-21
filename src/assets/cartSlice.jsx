import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        isShow:true
    },
    reducers:{
        hide : (state , action) => {
            state.isShow = !state.isShow
        },
        hideSidebar : (state , action) =>{
            state.isShow = false;
        }

    }
})

export const {hide , hideSidebar} = cartSlice.actions;
export default cartSlice.reducer