// ///////NOTE == redis should be implemented later to store data locally
// import { CONSTANT } from '../config/constant';
// // import * as redisAdapter from 'socket.io-redis';
// import { Server } from "socket.io";
// import * as httpServer  from 'http';
// import { auth } from '../middleware/AuthToken';
// import { socketController } from './controller';
// import {  ISocketHeader, ISocketStartCall } from '../interface/socket';
// /**
//  * Main Socket class
//  */
// export class SocketMain {
//     io: any;
//     constructor(server: Server) {
//         //this.io = socketId(server, { transports: ['websocket', 'polling'] });
//         this.io = new Server(httpServer.createServer());
//         console.log("Socket Connected");
//         // this.socketServer.adapter(redisAdapter({ host: 'localhost', port: 6379 })); //////////FOR NOW
//         this.io.on(CONSTANT.SOCKET.ON_EVENTS.connection, async (socket) => {
//             let { authToken, type }: ISocketHeader = socket.handshake.query; //type :- user type
//             try {
//                 let data: any = await auth.socketVerify({ token: authToken }); //original auth function
//                 if (!data) {
//                     console.log("Unauthorized socket user: ", socket.id, "Disconnection from server");
//                     return socket.disconnect();
//                 }
//                 console.log(`New user ${ data.userData.name } with socket id ${socket.id}`);
//                 //on user connection
//                 await socketController.userConnected(data, socket);
//                 socket.on(CONSTANT.SOCKET.ON_EVENTS.startNewCall, (payload) => {
//                     //This function is used for start calling
//                     console.log(`< ...***********New Call *********** ...> `);
//                     console.log(payload);
//                     socketController.startVideoCall(payload, data, socket);
//                 });
//                 socket.on(CONSTANT.SOCKET.ON_EVENTS.callEnd, (payload: ISocketStartCall) => {
//                     //This function is used for start calling
//                     console.log(`***********End Call ***********`);
//                     console.log(payload);
//                     socketController.callDisconnect(payload, data, socket);
//                 });
//                 socket.on(CONSTANT.SOCKET.ON_EVENTS.receivedSessionId, (payload: ISocketStartCall) => {
//                     //This function is used for start calling
//                     console.log(`***********Session Id received ***********`);
//                     console.log(payload);
//                     socketController.clearIntervalEvent(payload, data);
//                 });
//                 /**
//                  * Reconnect
//                  */
//                 socket.on(CONSTANT.SOCKET.ON_EVENTS.reconnect, function () {
//                     //Avoid that buffered emits getting send again
//                     console.log('CLEAR SOCKET BUFFER', "", true)
//                     socket.sendBuffer = [];
//                 });
//                 /**
//                  * Listen for disconnect event
//                  */
//                 socket.on(CONSTANT.SOCKET.ON_EVENTS.disconnect, async (reason) => {
//                     // await socketController.userDisconnected(data, socket);
//                     console.log("Socket disconnection: reason", reason + "_" + socket.id, false);
//                     try {
//                         async function disconnect() {
//                             await socketController.userDisconnected(data, socket);
//                             return {}
//                         }
//                         let timer = setTimeout(() => disconnect(), 5000)
//                         socket.emit(CONSTANT.SOCKET.ON_EVENTS.ping, 'PING', function (ack) {
//                             console.log('PING Response', [socket.id, ack], true)
//                             if (ack) {
//                                 clearTimeout(timer);
//                                 return;
//                             } else {
//                                 console.log("Socket disconnection: Without ACK", socket.id, false);
//                                 return;
//                             }
//                         })
//                     } catch (error) {
//                         return Promise.reject(error)
//                     }
//                 });
//             } catch (err) {
//                 console.log("Error occured in socket: ", err);
//             }
//         });
//     }
// }
//# sourceMappingURL=main.js.map