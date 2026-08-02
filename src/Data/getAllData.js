import axios from "axios";
export const getAllData = async () => {
  const data = await axios.get("/js/games.json").then((result) => {
    return result.data.map((game) => ({
      ...game,
      price: Math.round(((game.id % 6) * 10 + 9.99) * 100) / 100,
    }));
  });
  return data;
};
