import * as redis from 'redis';
import * as util from 'util';
import { SERVER } from '../config/environment';

class RedisService {
    public client;

    constructor() {
        // create redis client
        this.createConn()

    }

    /**
     * Create redis connection
     */
    createConn() {
        this.client = redis.createClient({ url: `${SERVER.REDIS_HOST}:${SERVER.REDIS_PORT}` });
        // console.log(this.client);
        this.client.select(SERVER.REDIS_DB || 9);
    }

    /**
     * @method insertKeyInRedis
     * @description Used to insert key and value into redis database
     * @param key 
     * @param value 
     */
    async insertKeyInRedis(key, value) {
        try {
            if (key && key.toString()) key = key.toString();
            let promise1 = util.promisify(this.client.set).bind(this.client)
            let appSocket = await promise1(key.toString(), value.toString())
            return {}
        } catch (error) {
            return Promise.reject(error)
        }
    }

    /**
    * @description Get socket ids from redis db stored corresponding to userId
    */
    async getKeyFromRedis(key) {
        try {
            if (key && key.toString()) key = key.toString();
            let promise1 = util.promisify(this.client.get).bind(this.client)
            let value = await promise1(key.toString());
            return value
        } catch (error) {
            return Promise.reject(error)
        }
    }

    /**
* @description Delete socket ids from redis db stored corresponding to userId
*/
    async delKeyFromRedis(key) {
        try {
            if (key && key.toString()) key = key.toString();
            let promise1 = util.promisify(this.client.del).bind(this.client)
            let value = await promise1(key);
            return value
        } catch (error) {
            return Promise.reject(error)
        }
    }

    /**
    * @description Update room id one at a time from redis db stored corresponding to userId_room
    */
    async insertSetInRedis(chatId: string, userId: string) {
        try {
            let promise1 = util.promisify(this.client.sadd).bind(this.client)
            let addRoomToSet = await promise1(userId.toString() + '_room', chatId.toString());
            return {}
        } catch (error) {
            return Promise.reject(error)
        }
    }

    /**
     * used to save/update the array on a key i.e. user: [ socket1, socket2, socket3 ] etc.
     * @param key 
     * @param data 
     */
    async insertDataIntoArray(key: string, data: any) {
        try {
            console.log('redis is running now.');
            if (key && key.toString()) key = key.toString();
            if (!data.length) return {};
            let promise1 = util.promisify(this.client.hmset).bind(this.client);
            let to_store = {};
            data.forEach(ele => {
                if (ele.toString()) {
                    to_store[ele.toString()] = "";
                } else {
                    to_store[ele] = "";
                }
            });
            await promise1(key, to_store);
            return {};
        } catch (err) {
            return Promise.reject(err)
        }
    }

    /**
     * used to fetch the array values for a particular key
     * @param key 
     */
    async getArrayData(key: string) {
        try {
            if (key && key.toString()) key = key.toString();
            let promise1 = util.promisify(this.client.hkeys).bind(this.client);
            return await promise1(key);
        } catch (err) {
            return Promise.reject(err)
        }
    }

    /**
     * used to delete a value in array on a key i.e. socket1 delete from user: [ socket1, socket2, socket3 ] etc.
     * @param key 
     * @param data 
     */
    async deleteDataFromArray(key: string, value: string) {
        try {
            if (key && key.toString()) key = key.toString();
            if (value && value.toString()) value = value.toString();
            this.client.hdel(key, value);
            return {};
        } catch (err) {
            return Promise.reject(err)
        }
    }

    /**
     * used to delete multi values from an array i.e. [ socket1, socket2 ] delete from user: [ socket1, socket2, socket3 ] etc.
     * @param key
     * @param arr
     */
    async deleteMultiDataFromArray(key: string, arr: Array<string>) {
        try {
            if (key && key.toString()) key = key.toString();
            for (let i = 0; i < arr.length; i++) {
                try {
                    await this.deleteDataFromArray(key, arr[i]);
                } catch (er) { }
            }
        } catch (err) {
            return Promise.reject(err)
        }
    }

    /**
     * used to delete all items from an array
     * @param key 
     */
    async deleteFullArray(key: string) {
        try {
            await this.deleteMultiDataFromArray(key, await this.getArrayData(key));
        } catch (err) {
            return Promise.reject(err)
        }
    }

    /**
     * Used to check redis key exists
     * @param key 
     */
    async checkKeyExistsInRedis(key: string) {
        try {
            if (key && key.toString()) key = key.toString();
            let promise1 = util.promisify(this.client.exists).bind(this.client)
            const value = await promise1(key)
            if (value == 1) {
                return true;
            }
            else {
                return false;
            }
        } catch (error) {
            return Promise.reject(error);
        }
    }
}

export const redisService = new RedisService();