import express from "express";
import type { Application, Request, Response } from "express";
import "dotenv/config";
import cors from "cors";
import Routes from "./routes/index.js"
import {Server} from "socket.io"
import {createServer} from "http"
import { setupSocket } from "./socket.js";
import { connectKafkaProducer } from "./config/kafka.config.js";
import { consumeMessages, produceMessage } from "./helper.js";


const app: Application = express();
const PORT = process.env.PORT || 7000;

const server=createServer(app)
const io=new Server(server,{
  cors:{
    origin:"*"
  }
})
setupSocket(io);
export {io}
// * Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (req: Request, res: Response) => {
  return res.send("It's working 🙌");
});

app.get("/test-kafka", async (req, res) => {
  await produceMessage("chats", {
    text: "Hello Kafka",
    timestamp: new Date(),
  });

  res.json({ message: "Sent to Kafka" });
});

connectKafkaProducer().catch((err) => console.log("Kafka Consumer error", err));
consumeMessages(process.env.KAFKA_TOPIC!).catch((err) =>
  console.log("The Kafka Consume error", err)
);

app.use("/api",Routes)

server.listen(PORT, () => console.log(`Server is running on PORT ${PORT}`));
