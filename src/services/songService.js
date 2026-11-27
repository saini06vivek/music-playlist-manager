import axios from "axios";

export const getSongs = async () => {
    const response = await axios.get("/songs.json")
    return response.data;
}