import "dotenv/config";
import { Log } from "./logger.js";

const ACCESS_TOKEN = process.env.ACCESS_TOKEN;

async function main() {
  try {
    const response = await Log(
      "frontend",
      "info",
      "component",
      "Logging middleware is working successfully",
      ACCESS_TOKEN,
    );

    console.log(response);
  } catch (err) {
    console.log("Error:", err.message);
  }
}

main();
