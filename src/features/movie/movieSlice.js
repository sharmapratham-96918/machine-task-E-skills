import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { movieService } from "./movieService";

const movieSlice = createSlice({
    name : "movie",
    initialState : {
        allMovies : [],
        isLoading : false ,
        isSuccess : false ,
        isError : false ,
        message : "Movies Not Found ..."
    },
    reducers : {},
    extraReducers : (builder) => {
        builder 
        .addCase(getTheMovies.pending , (state,action) => {
            state.isLoading = true
            state.isSuccess = false
            state.isError = false
        })
        .addCase(getTheMovies.fulfilled , (state,action) => {
            state.isLoading = false
            state.isSuccess = true
            state.allMovies = action.payload
            state.isError = false
        })
        .addCase(getTheMovies.rejected, (state,action) => {
            state.isLoading = false
            state.isSuccess = false
            state.isError = true
            state.message = action.payload
        })
    }
})

export default movieSlice.reducer

export const getTheMovies = createAsyncThunk("GET/MOVIES" , async(_ , thunkAPI) =>{
    try {
        return await movieService.getAllMovies(_)
    } catch (error) {
        const message = await response.error.message
        return thunkAPI.rejectWithValue(message)
    }
})