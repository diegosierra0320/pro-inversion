import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    data: null,
};

const savingSlice = createSlice({
    name: "saving",
    initialState,
    reducers: {
        setSaving: (state, action) => {
            state.data = action.payload;
        },
        clearSaving: (state) => {
            state.data = null;
        }
    },
});


export const { setSaving, clearSaving } = savingSlice.actions;
export default savingSlice.reducer;



