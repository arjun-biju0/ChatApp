import fs from "fs";
import { Kafka, logLevel } from "kafkajs";

export const kafka = new Kafka({
  clientId: "chat-app",
  brokers: [process.env.KAFKA_BROKER!],

   ssl: {
    ca: [fs.readFileSync("./certs/ca.pem", "utf8")],
  },

  sasl: {
    mechanism: "plain", // Aiven usually uses PLAIN auth
    username: process.env.KAFKA_USERNAME!,
    password: process.env.KAFKA_PASSWORD!,
  },

  logLevel: logLevel.ERROR,
});

export const producer = kafka.producer();
export const consumer = kafka.consumer({
  groupId: "chats",
});

export const connectKafkaProducer = async () => {
  await producer.connect();
  console.log("Kafka Producer connected...");
};

export const connectKafkaConsumer = async () => {
  await consumer.connect();
  console.log("Kafka Consumer connected...");
};