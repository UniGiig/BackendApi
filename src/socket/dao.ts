// import { redisService } from '../utils/redis.util';
// import { BaseDao } from '../modules/v1/base/BaseDao';
// import { CONSTANT } from '../config/constant';
// import { Types } from 'mongoose';
// import { joinRoom, leaveRoom, sendMsgToSocket , closeOldConnects, sendMsgToRoom , getClients } from '../utils/socket.util';

// import {  ISocketVerifiedData, ISocketStartCall } from '../interface/socket';

// class SocketDao extends BaseDao {
//     constructor() {
//         super();
//     }

//     /**
//      * @method userConnected
//      * @description Used to manage all the operations when a valid user joins the socket connection
//      * @param data 
//      * @param socket
//      */
//     async userConnected(data: ISocketVerifiedData, socket: any) {
//         try {
//             // First delete array data if key exists
//             await redisService.deleteFullArray(data._id);

//             let socketId = socket.id;
//             let p1 = redisService.insertDataIntoArray(socketId, [data._id, data.type]); //socket id to user info
//             let p2 = redisService.insertDataIntoArray(data._id, [socketId]); //user info to socket id
//             let p3 = joinRoom(socketId, data._id); //adding user's socket id into to its own id's room
           
//             await Promise.all([p1, p2, p3 ]);

//             sendMsgToSocket(socketId, CONSTANT.SOCKET.EMIT_TYPE.connection);
//         } catch (err) {
//             console.log("error in userConnected: ", err);
//         }
//     }

//     /**
//      * @method userDisconnected
//      * @description Used to manage all the operations when a valid user disconnects from the socket
//      * @param data 
//      * @param socket
//      */
//     async userDisconnected(data: ISocketVerifiedData, socket: any) {
//         try {
           
//             let socketId = socket.id;
//             let p1 = redisService.deleteDataFromArray(socketId, data._id);
//             let p2 = redisService.deleteDataFromArray(socketId, data.type + "");
//             let p3 = redisService.deleteDataFromArray(data._id, socketId);
//             let p4 = leaveRoom(socketId, data._id); //removing user's to socket id from its own id's room
//             await Promise.all([p1, p2, p3, p4]);

//             //remove user from all chat rooms (socket) in which it is joined
//             // await closeOldConnects(data._id);
//         } catch (err) {
//             console.log("error in userDisconnected: ", err);
//         }
//     }

//     /**
//      * Used to get socket ids for a user
//      * @param userId 
//      */
//     async getUserSocketIds(userId: string) {
//         try {
//             return await redisService.getArrayData(userId);
//         } catch (err) {
//             console.log("error in getUserSocketIds: ", err);
//             return [];
//         }
//     }

//     async getClAndUpdateStatus(data , socketId) {
//         let sessions: any;
//         // if (data.userData.userType && (data.userData.userType == CONSTANT.USER_TYPES.child || data.userData.userType == CONSTANT.USER_TYPES.parent)) {
//         //     sessions = await this.findOne(CONSTANT.DB_MODEL_REF.CALL, {userId: new Types.ObjectId(data._id), status: CONSTANT.CALLING.STATUS.ongoing }, {} , {$sort: { createdAt: -1 }});
//         // } else {
//         //     sessions = await this.findOne(CONSTANT.DB_MODEL_REF.CALL, {teacherId: new Types.ObjectId(data._id), status: CONSTANT.CALLING.STATUS.ongoing }, {} , {$sort: { createdAt: -1 }});
//         // }
//         console.log("pending sessions", sessions);
//         if (sessions) {
//             await joinRoom(socketId, sessions.sessionId);
            
//             await sendMsgToSocket(socketId, CONSTANT.SOCKET.ON_EVENTS.channelId, {channelId: sessions.sessionId, callDetailId: sessions.sessionId });
//         } 
//     }
// }

// export const socketDao = new SocketDao();