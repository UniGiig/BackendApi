// import * as util from 'util';
// import { consolelog } from '../utils/console.log';
// import { redisService } from '../utils/redis.util';
// /**
//  * @author Rajiv Pandey
//  * used to join a room over the socket adapter
//  * @param socketId 
//  * @param roomId 
//  */
// export const joinRoom = async (socketId: any, roomId: string) => {
//     try {
//         console.log('join room initiated');
//         if (roomId.toString()) roomId = roomId.toString();
//         // let promise = util.promisify(io.of('/').adapter.remoteJoin);
//         // await promise(socketId, roomId);
//         console.log(roomId, 'this is the room id')
//         if (global.io.sockets.connected[socketId]) global.io.sockets.connected[socketId].join(roomId);
//         return;
//     } catch (err) {
//         console.log("joinRoom error", err)
//         return;
//     }
// }
// export let closeOldConnects = async function (userId) {
//     let socketIds = await getSocketId(userId)
//     const rooms = await getRooms(userId);
//     console.log("socket Id", socketIds , rooms)
//     if (socketIds[0] != undefined) {
//         console.log("Socket connection for userId " + userId + " forcefully disconnected via APP with socket Id " + socketIds[0])
//         await remoteDisconnect(socketIds[0])
//     }
//     return
// }
// export let getSocketId = async function (userId) {
//     let appSocket = await redisService.getArrayData(userId);
//     console.log("This user has " + userId + " these socket ids " + appSocket);
//     return appSocket
// }
// let remoteDisconnect = async (socketId) => {
//     return new Promise<void>((resolve, reject) => {
//         try {
//             //console.log(global.io.of('/').adapter.room);
//             if (global.io.sockets.connected[socketId]) global.io.sockets.connected[socketId].leave();
//            // global.io.of('/').adapter.remoteDisconnect(socketId, true)
//             resolve()
//         } catch (error) {
//             console.log("remoteDisconnect error", error)
//             resolve()
//         }
//     })
// }
// export let getRooms = async (userId) => {
//     let socketIdArray = await getSocketId(userId)
//     if (socketIdArray[0] != "" && socketIdArray[0] != null) {
//         let roomsPromise = util.promisify(global.io.of('/').adapter.clientRooms).bind(global.io.of('/').adapter)
//         let roomApp = await roomsPromise(socketIdArray[0])
//         console.log(socketIdArray[0] + " is present in rooms via app " + roomApp);
//     }
//     if (socketIdArray[1] != "" && socketIdArray[1] != null) {
//         let roomsPromise = util.promisify(global.io.of('/').adapter.clientRooms).bind(global.io.of('/').adapter)
//         let roomWeb = await roomsPromise(socketIdArray[1])
//         console.log(socketIdArray[1] + " is present in rooms via web " + roomWeb);
//     }
//     return
// }
// /**
//  * @author Rajiv Pandey
//  * used to leave a room from the socket adapter
//  * @param socketId 
//  * @param roomId 
//  */
// export const leaveRoom = async (socketId: any, roomId: string) => {
//     try {
//         if (roomId.toString()) roomId = roomId.toString();
//         // let promise = util.promisify(io.of('/').adapter.remoteLeave);
//         // console.log( "this is promise")
//         // await promise(socketId, roomId);
//         if (global.io.sockets.connected[socketId]) global.io.sockets.connected[socketId].leave(roomId);
//         return;
//     } catch (err) {
//         console.log("leaveRoom error", err)
//         return;
//     }
// }
// /**
//  * @author Rajiv Pandey
//  * used to disconnect a connection from the socket adapter
//  * @param socketId 
//  */
// export const disconnectSocket = async (socketId: string) => {
//     try {
//         let promise = util.promisify(global.io.of('/').adapter.remoteDisconnect);
//         await promise(socketId, true);
//         return;
//     } catch (err) {
//         console.log("disconnectSocket error", err)
//         return;
//     }
// }
// /**
//  * @author Rajiv Pandey
//  * used to send message to the entire users of a room over the socket adapter
//  * @param roomId 
//  * @param subject 
//  * @param data 
//  */
// export const sendMsgToRoom = async (roomId: string, subject: string, data) => {
//     try {
//         // io.in(roomId).emit(subject, data || {});
//         console.log(roomId, subject, data, "this is the data to be sent in room");
//         global.io.to(roomId).emit(subject, data || {});
//         return;
//     } catch (err) {
//         console.log("sendMsgToRoom error", err)
//         return;
//     }
// }
// /**
//  * @author Rajiv Pandey
//  * used to send message to the a particular socket over the socket adapter
//  * @param socketId 
//  * @param subject 
//  * @param data 
//  */
// export const sendMsgToSocket = async (socketId: any, subject: string, data: any = null) => {
//     try {
//         consolelog("Send message to Socket IDs: ", socketId + "_" + subject, false);
//         if (global.io.sockets.connected[socketId]) global.io.sockets.connected[socketId].emit(subject, data || {});
//         return;
//     } catch (err) {
//         console.log("sendMsgToSocket error", err)
//         return;
//     }
// }
// /**
//  * @description get active clients in socket room
//  */
// export let getClients = async (room) => {
//     let clientsPromise = util.promisify(global.io.of('/').adapter.clients).bind(global.io.of('/').adapter)
//     let clients = await clientsPromise([room])
//     //console.log(global.io.sockets);
//     console.log(room + " has these clients" + clients);
//     return clients
// }
//# sourceMappingURL=socket.util.js.map