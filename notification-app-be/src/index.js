import dotenv from "dotenv";
dotenv.config();

import axios from "axios";
import { getPriorityNotifications } from "./priority.js";

const ACCESS_TOKEN = process.env.ACCESS_TOKEN;

async function main() {
  try {
    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
      },
    );

    const notifications = response.data.notifications;

    const priorityNotifications = getPriorityNotifications(notifications);

    console.table(priorityNotifications);
  } catch (error) {
    console.error(error.response?.data || error.message);
  }
}

main();
