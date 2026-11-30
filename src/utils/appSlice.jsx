import { createSlice } from "@reduxjs/toolkit"

const appSlice = createSlice({
    name: "app",
    initialState: {
        isMenuOpen: true,
        prevMenuOpen: true,
    },
    reducers: {
        toggleMenu: (state) => {
            state.isMenuOpen = !state.isMenuOpen;
        },
        closeMenu: (state) => {
            state.prevMenuOpen = state.isMenuOpen;
            state.isMenuOpen = false;
        },
        restoreMenu: (state) => {
            state.isMenuOpen = state.prevMenuOpen;
        }
    }
})

export const {toggleMenu, closeMenu, restoreMenu} = appSlice.actions

export default appSlice.reducer