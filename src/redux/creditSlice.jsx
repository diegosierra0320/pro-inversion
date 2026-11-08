import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    data: null,
};

const creditSlice = createSlice({
    name: "credit",
    initialState,
    reducers: {
        setCredit: (state, action) => {
            state.data = action.payload;
        }
    },
});


export const {setCredit} = creditSlice.actions;
export default creditSlice.reducer;