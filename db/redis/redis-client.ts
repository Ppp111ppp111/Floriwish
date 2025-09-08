
import { createClient } from "redis";
export const redisClient = createClient({
  url: "redis://82.112.235.203:6379",
  password: "HvX832R6qsuQxQJv0Wszmb"
});
export const connectRedis = async (): Promise<void> => {
  try {
    await redisClient.get("test");
  } catch {
    try {
      await redisClient.connect();
    } catch (error: any) {
      console.error("Error", error);
    }
  }
};
