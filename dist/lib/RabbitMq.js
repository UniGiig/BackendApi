"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rabbitMQ = exports.RabbitMQ = void 0;
const amqp = require("amqplib/callback_api");
const environment_1 = require("../config/environment");
let amqpConn = null;
let offlinePubQueue = [];
class RabbitMQ {
    constructor() {
    }
    // if the connection is closed or fails to be established at all, we will reconnect
    init() {
        try {
            amqp.connect(environment_1.SERVER.RABBIT_MQ, (error, connection) => {
                if (error) {
                    console.error("[AMQP]", error.message);
                    return setTimeout(async () => {
                        console.log("First Init");
                        new RabbitMQ().init();
                    }, 1000);
                }
                connection.on("error", function (err) {
                    if (err.message !== "Connection closing") {
                        console.error("[AMQP] conn error", err.message);
                    }
                });
                connection.on("close", function () {
                    console.error("[AMQP] reconnecting");
                    return setTimeout(async () => {
                        console.log("Second Init");
                        new RabbitMQ().init();
                    }, 1000);
                });
                console.log("[AMQP] connected");
                amqpConn = connection;
                // const queue = "reseller";
                // const msg = JSON.stringify({"event":"ordercreated","body":{"id":"62baf7db309dfebfccf3d15a","orderId":"RET398","type":"Retail"}});
                // this.startPublisher(queue, msg);
                this.startConsumer();
            });
        }
        catch (err) {
            console.log("Err", err);
        }
    }
    // Publisher
    startPublisher(queue, msg) {
        amqpConn.createChannel((error, channel) => {
            if (error) {
                console.error("[AMQP] error", error);
                offlinePubQueue.push([queue, msg]);
                amqpConn.close();
            }
            channel.on("error", function (error) {
                console.error("[AMQP] channel error", error.message);
            });
            channel.on("close", function () {
                console.log("[AMQP] channel closed");
            });
            while (true) {
                let m = offlinePubQueue.shift();
                if (!m)
                    break;
                this.startPublisher(queue, msg);
            }
            channel.assertQueue(queue, {
                durable: true,
            });
            channel.sendToQueue(queue, Buffer.from(msg));
            console.log(" [x] Sent %s", msg);
        });
    }
    // Consumer
    startConsumer() {
        amqpConn.createChannel(function (error, channel) {
            if (error) {
                console.error("[AMQP] error", error);
                amqpConn.close();
            }
            const queue = "reseller";
            channel.assertQueue(queue, {
                durable: true,
            });
            console.log(" [*] Waiting for messages in %s. To exit press CTRL+C", queue);
            channel.consume(queue, function (msg) {
                console.log(" [x] Received %s", msg.content.toString());
                //channel.ack(msg);
            }, {
                noAck: true,
            });
        });
    }
    sendNotiToOne(data) {
        // let msg = JSON.stringify(data);
        // _publish("", appConstants.QUEUES_NAME.SEND_NOTI_ONE, new Buffer(msg));
    }
}
exports.RabbitMQ = RabbitMQ;
exports.rabbitMQ = new RabbitMQ();
//# sourceMappingURL=RabbitMq.js.map