import axios from "axios";

const API = 'http://localhost:3001/agents'

export const Login = async (name: string, password: string) => {
    const response = await axios.get(
      `${API}?name=${name}&password=${password}`
    );
    const data = response.data;
    return data[0];
  };

export const updatedBalance = async (id: number, balance: number) => {
    try {
        await axios.patch(`${API}/${id}`, { balance })
    } catch (error) {
        console.error(error)
    }
}