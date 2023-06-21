"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redisService = void 0;
const redis = require("redis");
const util = require("util");
const environment_1 = require("../config/environment");
class RedisService {
    constructor() {
        // create redis client
        this.createConn();
    }
    /**
     * Create redis connection
     */
    createConn() {
        this.client = redis.createClient({ url: `${environment_1.SERVER.REDIS_HOST}:${environment_1.SERVER.REDIS_PORT}` });
        // console.log(this.client);
        this.client.select(environment_1.SERVER.REDIS_DB || 9);
    }
    /**
     * @method insertKeyInRedis
     * @description Used to insert key and value into redis database
     * @param key
     * @param value
     */
    async insertKeyInRedis(key, value) {
        try {
            if (key && key.toString())
                key = key.toString();
            let promise1 = util.promisify(this.client.set).bind(this.client);
            let appSocket = await promise1(key.toString(), value.toString());
            return {};
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    /**
    * @description Get socket ids from redis db stored corresponding to userId
    */
    async getKeyFromRedis(key) {
        try {
            if (key && key.toString())
                key = key.toString();
            let promise1 = util.promisify(this.client.get).bind(this.client);
            let value = await promise1(key.toString());
            return value;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    /**
* @description Delete socket ids from redis db stored corresponding to userId
*/
    async delKeyFromRedis(key) {
        try {
            if (key && key.toString())
                key = key.toString();
            let promise1 = util.promisify(this.client.del).bind(this.client);
            let value = await promise1(key);
            return value;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    /**
    * @description Update room id one at a time from redis db stored corresponding to userId_room
    */
    async insertSetInRedis(chatId, userId) {
        try {
            let promise1 = util.promisify(this.client.sadd).bind(this.client);
            let addRoomToSet = await promise1(userId.toString() + '_room', chatId.toString());
            return {};
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    /**
     * used to save/update the array on a key i.e. user: [ socket1, socket2, socket3 ] etc.
     * @param key
     * @param data
     */
    async insertDataIntoArray(key, data) {
        try {
            console.log('redis is running now.');
            if (key && key.toString())
                key = key.toString();
            if (!data.length)
                return {};
            let promise1 = util.promisify(this.client.hmset).bind(this.client);
            let to_store = {};
            data.forEach(ele => {
                if (ele.toString()) {
                    to_store[ele.toString()] = "";
                }
                else {
                    to_store[ele] = "";
                }
            });
            await promise1(key, to_store);
            return {};
        }
        catch (err) {
            return Promise.reject(err);
        }
    }
    /**
     * used to fetch the array values for a particular key
     * @param key
     */
    async getArrayData(key) {
        try {
            if (key && key.toString())
                key = key.toString();
            let promise1 = util.promisify(this.client.hkeys).bind(this.client);
            return await promise1(key);
        }
        catch (err) {
            return Promise.reject(err);
        }
    }
    /**
     * used to delete a value in array on a key i.e. socket1 delete from user: [ socket1, socket2, socket3 ] etc.
     * @param key
     * @param data
     */
    async deleteDataFromArray(key, value) {
        try {
            if (key && key.toString())
                key = key.toString();
            if (value && value.toString())
                value = value.toString();
            this.client.hdel(key, value);
            return {};
        }
        catch (err) {
            return Promise.reject(err);
        }
    }
    /**
     * used to delete multi values from an array i.e. [ socket1, socket2 ] delete from user: [ socket1, socket2, socket3 ] etc.
     * @param key
     * @param arr
     */
    async deleteMultiDataFromArray(key, arr) {
        try {
            if (key && key.toString())
                key = key.toString();
            for (let i = 0; i < arr.length; i++) {
                try {
                    await this.deleteDataFromArray(key, arr[i]);
                }
                catch (er) { }
            }
        }
        catch (err) {
            return Promise.reject(err);
        }
    }
    /**
     * used to delete all items from an array
     * @param key
     */
    async deleteFullArray(key) {
        try {
            await this.deleteMultiDataFromArray(key, await this.getArrayData(key));
        }
        catch (err) {
            return Promise.reject(err);
        }
    }
    /**
     * Used to check redis key exists
     * @param key
     */
    async checkKeyExistsInRedis(key) {
        try {
            if (key && key.toString())
                key = key.toString();
            let promise1 = util.promisify(this.client.exists).bind(this.client);
            const value = await promise1(key);
            if (value == 1) {
                return true;
            }
            else {
                return false;
            }
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
}
exports.redisService = new RedisService();
//# sourceMappingURL=redis.util.js.map