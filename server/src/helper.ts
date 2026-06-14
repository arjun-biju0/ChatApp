import prisma from "./config/db.config.js";
import { producer, consumer } from "./config/kafka.config.js";

export const produceMessage = async (topic: string, message: any) => {
  await producer.send({
    topic,
    messages: [{ value: JSON.stringify(message) }],
  });
};

export const consumeMessages = async (topic: string) => {
  await consumer.connect();
  console.log("Consumer connected");
  await consumer.subscribe({ topic: topic });
  console.log(`Subscribed to ${topic}`);

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
        console.log("Message received");

      const data = JSON.parse(message.value?.toString()||"{}");
      console.log({
        partition,
        offset: message.offset,
        value: data,
      });

      await prisma.chats.create({
        data: data,
      });

      // Process the message (e.g., save to DB, trigger some action, etc.)
    },
  });
};