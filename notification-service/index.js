const amqp = require("amqplib");

async function start() {
  try {
    let connection = await amqp.connect("amqp://rabbitmq");
    let channel = await connection.createChannel();
    await channel.assertQueue("task_created");
    console.log("Notification service is listening to messages");
    channel.consume("task_created", (msg) => {
      const taskData = JSON.parse(msg.content.toString());
      console.log("Notification: NEW TASK: ", taskData.title);
      console.log("Notification: NEW TASK: ", taskData);
      channel.ack(msg);
    });
  } catch (error) {
    console.error("RabbitMQ connection failed, retrying...", error.message);
  }
}

start();
