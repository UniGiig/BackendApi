// import { socketDao } from './dao';
// import { CONSTANT } from '../config/constant';
// import { BaseDao } from '../modules/v1/base/BaseDao';
// import { redisService } from '../utils/redis.util';
// import { consolelog } from '../utils/console.log';
// import { joinRoom, leaveRoom, sendMsgToSocket , sendMsgToRoom , getClients } from '../utils/socket.util';
// // import { CustomNotification } from '../utils';
// // import { agoraUtil } from "../util/agora.util";
// import { Types } from 'mongoose';
// import {  ISocketVerifiedData, ISocketStartCall, ISocketCallInputFormat } from '../interface/socket';

// /**
//  * This class contains the methods used for socket control
//  */
// class SocketController extends BaseDao {

//     private intervalTime: any = [];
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
//         await socketDao.userConnected(data, socket);
//     }

//     /**
//      * @method userDisconnected
//      * @description Used to manage all the operations when a valid user disconnects from the socket
//      * @param data 
//      * @param socket
//      */
//     async userDisconnected(data: ISocketVerifiedData, socket: any) {
//         await socketDao.userDisconnected(data, socket);
//     }

//     /**
//      * Used to destroy user's socket session in case of logout/login
//      * @param userData 
//      * @param userType 
//      */
//     async userSessionEnd(userData: any, userType: number) {
//         let userSocketIds: any = socketDao.getUserSocketIds(userData._id.toString());
//         try {
//             for (let i=0; i<userSocketIds.length; i++) {
//                 await socketDao.userDisconnected({
//                     _id: userData._id.toString(),
//                     userData,
//                     type: userType
//                 }, {
//                     id: userSocketIds[i]
//                 });
//             }
//         } catch(err) {
//             global.log("error in userSessionEnd: ", err);
//             return;
//         }
//     }

//     async startVideoCall(payload: ISocketStartCall, data: ISocketVerifiedData, socket: any) {
//         try {
//             console.log('video call start function reached now');

//             let socketId = socket.id;
//             let p3 = await redisService.insertDataIntoArray(data._id, [socketId]); //user info to socket id
//             console.log('promise 3 run successfully');

//             let p1 = await redisService.insertDataIntoArray(payload.sessionId, [data._id, data.type]); //socket id to user info
//             console.log('promise 1 run successfully');

//             let p2 = await joinRoom(socketId, payload.sessionId); //adding user's socket id into to its own id's room
//             console.log('promise 2 run successfully');

//             await Promise.all([p1, p2, p3]);
//             console.log('all promises were executed successfully');

           
//             // //Send emit to current user
//             // await sendMsgToRoom(data._id, CONSTANT.SOCKET.ON_EVENTS.channelId, { channelId: payload.sessionId,
//             //                                                                      sessionId: payload.sessionId,
//             //                                                                      callDetailId: payload.sessionId,
//             //                                                                      userName: payload.recieverName,
//             //                                                                      userImage: payload.recieverImage,
//             //                                                                      userType: payload.userType  
//             //                                                                     });

//             // Send emit to end user
//             await sendMsgToRoom(payload.userId, CONSTANT.SOCKET.ON_EVENTS.channelId, {  channelId: payload.sessionId,
//                                                                                         sessionId: payload.sessionId,
//                                                                                         callDetailId: payload.sessionId,
//                                                                                         userName: data.userData.name,
//                                                                                         userImage: data.userData.imageUrl,
//                                                                                         userType: data.userData.userType 
//                                                                                       });

//             // const interval = setInterval(async () => {
//             //     await this.manageIntervalLimit(payload, "first", data._id);
//             //     console.log("Message sent with interval again for first user", payload.sessionId)
//             //     await sendMsgToRoom(data._id, CONSTANT.SOCKET.ON_EVENTS.channelId, { channelId: payload.sessionId,
//             //                                                                          callDetailId: payload.sessionId,
//             //                                                                          sessionId: payload.sessionId,
//             //                                                                          userName: payload.recieverName,
//             //                                                                          userImage: payload.recieverImage,
//             //                                                                          userType: payload.userType 
//             //                                                                         });
//             // }, CONSTANT.SOCKET.EVENT_INTERVAL.TIME);

//             console.log('sending message to room');

//             const intervalToOther = setInterval(async () => {
//                 await this.manageIntervalLimit(payload, "second", payload.userId);
//                 console.log("Message sent with interval again for second", payload.sessionId)
//                 await sendMsgToRoom(payload.userId, CONSTANT.SOCKET.ON_EVENTS.channelId, {  channelId: payload.sessionId,
//                                                                                             callDetailId: payload.sessionId,
//                                                                                             sessionId: payload.sessionId,
//                                                                                             userName: data.userData.name,
//                                                                                             userImage: data.userData.imageUrl,
//                                                                                             userType: data.userData.userType  
//                                                                                          });
//             }, CONSTANT.SOCKET.EVENT_INTERVAL.TIME);

//             // this.intervalTime.push({"data": interval , userId: data._id, "sessionId": payload.sessionId })
            
//             this.intervalTime.push({"data": intervalToOther , userId: payload.userId, "sessionId": payload.sessionId })

//             //await this.updateOne(CONSTANT.DB_MODEL_REF.USER_SESSIONS, { _id: payload.sessionId } , {status: CONSTANT.SESSION_STATUS.status.ongoing });

//             // Create call history 
//             await this.manageCallHistory(payload , data , socket);

//             // new CustomNotification().createNotification({
//             //     userType: payload.userType,
//             //     userId: payload.userId,
//             //     title: PUSH_TITLE.CALL_STARTED,
//             //     message: data.userData.name + PUSH_MESSAGE.CALL,
//             //     generalNotificationType: CONSTANT.GENERAL_NOTIFICATION_TYPE.CALL,
//             //     notificationType: CONSTANT.NOTIFICATION_TYPE.CALLING,
//             //     save: true,
//             //     tokenCreate: false,
//             //     userName: data.userData.name,
//             //     sessionId: payload.sessionId
//             // });

//         } catch (err) {
//             global.log("error in callEventManager: ", err);
//         }
//     }

//     async manageIntervalLimit(params, count, userId) {
//         const intervalCount = await redisService.getKeyFromRedis(`${params.sessionId}_interval_count_${count}`);
//         console.log(intervalCount , typeof parseInt(intervalCount));
//         if (!intervalCount) {
//             await redisService.insertKeyInRedis(`${params.sessionId}_interval_count_${count}`, 1);
//         } else if ( parseInt(intervalCount) < CONSTANT.SOCKET.EVENT_INTERVAL.LIMIT) {
//             await redisService.insertKeyInRedis(`${params.sessionId}_interval_count_${count}`, parseInt(intervalCount) + 1);
//         } else {
//             console.log("Clear all with limit");
//             await redisService.delKeyFromRedis(`${params.sessionId}_interval_count_${count}`);
//             this.clearIntervalEvent(params, {_id : userId });
//         }
//         return;
//     }

//     async clearIntervalEvent (params , data) {
//         this.intervalTime.forEach((element, index) => {
//             if (element.sessionId == params.sessionId && data._id == element.userId) {
//                 console.log("Interval stopped", element.data);
//                 clearInterval(element.data);
//                 this.intervalTime.splice(index, 1);
//             }
//         });

//         return;
//     }

//     async clearIntervalEventForUser(data) {
//         this.intervalTime.forEach((element, index) => {
//             if (data._id == element.userId) {
//                 console.log("Interval stopped", element.data);
//                 clearInterval(element.data);
//                 this.intervalTime.splice(index, 1);
//             }
//         });

//         return;
//     }

//     async clearAllSessionInterval(params) {
//         this.intervalTime.forEach((element, index) => {
//             if (element.sessionId == params.sessionId) {
//                 console.log("Interval for call disconnected stopped", element.data);
//                 clearInterval(element.data);
//                 this.intervalTime.splice(index, 1);
//             }
//         });

//         return;
//     }


//     async manageCallHistory(payload, data , socket) {
//         // const session = await this.findOne(CONSTANT.DB_MODEL_REF.CALL, {sessionId: Types.ObjectId(payload.sessionId), status: CONSTANT.CALLING.STATUS.ongoing });
//         // console.log("session", session);
//         // if (!session) {
//         //     if ( payload.userType == CONSTANT.USER_TYPES.teacher) {
//         //         return await this.save(CONSTANT.DB_MODEL_REF.CALL, { userId: data._id , teacherId: payload.userId , startTime: new Date().getTime() , sessionId: payload.sessionId, status: CONSTANT.CALLING.STATUS.ongoing });
//         //     } else {
//         //         return await this.save(CONSTANT.DB_MODEL_REF.CALL, { userId: payload.userId , teacherId: data._id, startTime: new Date().getTime() , sessionId: payload.sessionId, status: CONSTANT.CALLING.STATUS.ongoing });
//         //     }
//         // }
//     }

//     async callDisconnect(payload: ISocketStartCall, data: ISocketVerifiedData, socket: any) {
//         try {

//             //await this.updateOne(CONSTANT.DB_MODEL_REF.CALL, { sessionId: payload.sessionId , status: CONSTANT.CALLING.STATUS.ongoing } , {status: CONSTANT.CALLING.STATUS.completed });

//             await sendMsgToRoom(payload.userId, CONSTANT.SOCKET.ON_EVENTS.callEnd, { callDetailId: payload.callDetailId , sessionId: data.userData._id , ... data });
            
//             let socketId = socket.id;

//             await this.clearAllSessionInterval(payload);

//             sendMsgToSocket(socketId, CONSTANT.SOCKET.EMIT_TYPE.connection);

//             // const session = await this.findOne(CONSTANT.DB_MODEL_REF.USER_SESSIONS, { _id: Types.ObjectId(payload.sessionId) });

//             // if (session.status != CONSTANT.SESSION_STATUS.status.completed) {
//             //   await this.updateOne(CONSTANT.DB_MODEL_REF.TEACHER, { _id: session.teacherId }, { $inc: { totalSessions: 1 }});
//             // }

//             // new CustomNotification().createNotification({
//             //     userType: payload.userType,
//             //     userId: payload.userId,
//             //     title: PUSH_TITLE.COMMENT_ADDED,
//             //     message: PUSH_MESSAGE.CALL_ENDED + data.userData.name,
//             //     generalNotificationType: CONSTANT.GENERAL_NOTIFICATION_TYPE.CALL,
//             //     notificationType: CONSTANT.NOTIFICATION_TYPE.CALL_ENDED,
//             //     save: true,
//             //     tokenCreate: false,
//             //     userName: data.userData.name,
//             //     sessionId: payload.sessionId
//             // });

//         } catch (err) {
//             global.log("error in callEventManager: ", err);
//         }
//     }

//     /**
//      * Used to manage the call related events
//      * @param payload 
//      * @param data 
//      * @param socket 
//      */
//     async callEventManager(payload: ISocketCallInputFormat, data: ISocketVerifiedData, socket: any) {
//         try {
//             global.log("inside the callEventManager method");
//             switch (payload.action) {
//                 case CONSTANT.SOCKET.CALL_EVENT_RECEIVE_ACTIONS.networkStats: {
                    
//                     break;
//                 }
//                 default: {
//                     global.log("Invalid socket action: ", payload.action);
//                     break;
//                 }
//             }
//         } catch (err) {
//             global.log("error in callEventManager: ", err);
//         }
//     }
// }

// export const socketController = new SocketController();