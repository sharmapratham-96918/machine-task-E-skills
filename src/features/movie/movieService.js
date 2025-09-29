import axios from "axios"

const getAllMovies = async() => {

    const response = await axios.get("https://api.imdbapi.dev/titles")
    console.log(response)
    return response.data.titles
}


export const movieService = {getAllMovies}