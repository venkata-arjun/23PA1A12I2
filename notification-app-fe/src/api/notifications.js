import axios from "axios";
import { Log } from "../../../logging-middleware/src/logger";

const ACCESS_TOKEN = import.meta.env.VITE_ACCESS_TOKEN;
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${ACCESS_TOKEN}`,
    "Content-Type": "application/json",
  },
});

// Returns { notifications, total } so the hook can drive pagination correctly
export async function fetchNotifications(
  page = 1,
  limit = 10,
  notificationType = "",
) {
  try {
    await Log(
      "frontend",
      "info",
      "api",
      "Fetching notifications",
      ACCESS_TOKEN,
    );

    const response = await api.get("/notifications", {
      params: {
        page,
        limit,
        notification_type: notificationType || undefined,
      },
    });

    await Log(
      "frontend",
      "info",
      "api",
      "Notifications fetched successfully",
      ACCESS_TOKEN,
    );

    const notifications = response.data?.notifications || [];
    const total =
      response.data?.total ?? response.data?.count ?? notifications.length;

    return { notifications, total };
  } catch (error) {
    await Log(
      "frontend",
      "error",
      "api",
      "Failed to fetch notifications",
      ACCESS_TOKEN,
    );
    throw error;
  }
}
