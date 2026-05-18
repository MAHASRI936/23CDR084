import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const BASE_URL =
  "http://4.224.186.213/evaluation-service";

const TOKEN = process.env.TOKEN;

export const getDepots = async () => {

  const response = await axios.get(
    `${BASE_URL}/depots`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`
      }
    }
  );

  return response.data.depots;
};

export const getVehicles = async () => {

  const response = await axios.get(
    `${BASE_URL}/vehicles`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`
      }
    }
  );

  return response.data.vehicles;
};