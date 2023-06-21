"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redisClient = exports.RedisClient = void 0;
const redis_1 = require("redis");
const config = require("../../config");
const LoginHistoryDao_1 = require("./../../modules/v1/loginHistory/LoginHistoryDao");
const loginHistoryDao = new LoginHistoryDao_1.LoginHistoryDao();
let pub, sub, client;
class RedisClient {
    constructor() { }
    static async init() {
        client = (0, redis_1.createClient)({ url: `redis://${config.SERVER.REDIS.SERVER}:${config.SERVER.REDIS.PORT}` }); // redis[s]://[[username][:password]@][host][:port][/db-number]:
        client.on('error', err => console.log('Redis Client Error', err));
        await client.connect();
        client.on("ready", () => {
            console.info("Redis is ready");
        });
        client.on("error", (error) => {
            console.error("Error in Redis", error);
            console.log("Error in Redis");
        });
        const CONF = { db: 3 };
        // .: Activate "notify-keyspace-events" for expired type events
        // pub = redis.createClient(CONF);
        // sub = redis.createClient(CONF);
        // await client.sendCommand("config", ["set", "notify-keyspace-events", "Ex"], SubscribeExpired);
        // // .: Subscribe to the "notify-keyspace-events" channel used for expired type events
        // function SubscribeExpired(e, r) {
        // 	const expired_subKey = "__keyevent@" + CONF.db + "__:expired";
        // 	sub.subscribe(expired_subKey, function () {
        // 		// console.log(" [i] Subscribed to \"" + expired_subKey + "\" event channel : " + r);
        // 		sub.on("message", function (chan, msg) {
        // 			// console.log("[expired]", msg);
        // 			RedisClient.listenJobs(msg);
        // 		});
        // 	});
        // }
    }
    // .: For example (create a key & set to expire in 10 seconds)
    static createJobs(params) {
        console.log("createJobs===========================>", params, Math.trunc((params.time - Date.now()) / 1000));
        switch (params.jobName) {
            case config.CONSTANT.JOB_SCHEDULER_TYPE.AUTO_SESSION_EXPIRE:
                pub.set(config.CONSTANT.JOB_SCHEDULER_TYPE.AUTO_SESSION_EXPIRE + "." + params.params.userId + "." + params.params.deviceId, JSON.stringify({ "deviceId": params.params.deviceId, "userId": params.params.userId }));
                pub.expire(config.CONSTANT.JOB_SCHEDULER_TYPE.AUTO_SESSION_EXPIRE + "." + params.params.userId + "." + params.params.deviceId, Math.trunc((params.time - Date.now()) / 1000)); // in secs
        }
    }
    static async listenJobs(key) {
        const jobName = key.split(".")[0];
        console.log("listenJobs===========================>", key, jobName);
        if (jobName === config.CONSTANT.JOB_SCHEDULER_TYPE.AUTO_SESSION_EXPIRE) {
            const userId = key.split(".")[1];
            const deviceId = key.split(".")[2];
            if (config.SERVER.IS_SINGLE_DEVICE_LOGIN) {
                await loginHistoryDao.removeDeviceById({ "userId": userId });
            }
            else {
                await loginHistoryDao.removeDeviceById({ "userId": userId, "deviceId": deviceId });
            }
        }
    }
    setExp(key, exp, value) {
        client.setex(key, exp, value);
    }
    storeValue(key, value) {
        if (!key || key === undefined || key === "undefined") {
            return true;
        }
        if (!value || value === undefined || value === "undefined") {
            return true;
        }
        // redisClient.set(['framework', 'AngularJS']);
        return client.set(key, value, function (error, reply) {
            if (error) {
                console.log(error);
            }
            return reply;
        });
    }
    getValue(key) {
        return new Promise(function (resolve, reject) {
            client.get(key, function (error, reply) {
                if (error) {
                    console.log(error);
                }
                resolve(reply);
            });
        });
    }
    storeHash(key, value) {
        // redisClient.hmset("tools", "webserver", "expressjs", "database", "mongoDB", "devops", "jenkins");
        // 													OR
        // redisClient.hmset("tools", {"webserver": "expressjs", "database": "mongoDB", "devops": "jenkins"});
        // {"webserver": "expressjs", "database": "mongoDB", "devops": "jenkins"} // store like this
        return client.hmset(key, value, function (error, object) {
            if (error) {
                console.log(error);
            }
            return object;
        });
    }
    getHash(key) {
        return new Promise(function (resolve, reject) {
            client.hgetall(key, function (error, object) {
                if (error) {
                    console.log(error);
                }
                resolve(object);
            });
        });
    }
    storeList(key, value) {
        value.unshift(key);
        // redisClient.rpush(['frameworks', 'angularjs', 'backbone']); // push the elements to the right.
        // redisClient.lpush(['frameworks', 'angularjs', 'backbone']); // push the elements to the left.
        return client.rpush(value, function (error, reply) {
            if (error) {
                console.log(error);
            }
            return reply;
        });
    }
    getList(key) {
        // redisClient.lrange(key, startIndex, endIndex or -1);
        return new Promise(function (resolve, reject) {
            client.lrange(key, 0, -1, function (error, reply) {
                if (error) {
                    console.log(error);
                }
                resolve(reply);
            });
        });
    }
    storeSet(key, value) {
        value.unshift(key);
        // Sets are similar to lists, but the difference is that they don’t allow duplicates
        // redisClient.sadd(['frameworks', 'angularjs', 'backbone']);
        return client.sadd(value, function (error, reply) {
            if (error) {
                console.log(error);
            }
            return reply;
        });
    }
    removeFromSet(key, value) {
        // Redis SREM is used to remove the specified member from the set stored at the key.
        // redisClient.srem('blocked_set', '5c07c44395a7ee2e99608bc9');
        // redisClient.srem('blocked_set', ['5c07c44395a7ee2e99608bc9', '5c07c44e95a7ee2e99608bca']);
        return client.srem(key, value, function (error, reply) {
            if (error) {
                console.log(error);
            }
            return reply;
        });
    }
    getSet(key) {
        return new Promise(function (resolve, reject) {
            client.smembers(key, function (error, reply) {
                if (error) {
                    console.log(error);
                }
                resolve(reply);
            });
        });
    }
    checkKeyExists(key) {
        return client.exists(key, function (error, reply) {
            if (error) {
                console.log(error);
            }
            return reply;
        });
    }
    deleteKey(key) {
        return client.del(key, function (error, reply) {
            if (error) {
                console.log(error);
            }
            return reply;
        });
    }
    expireKey(key, expiryTime) {
        // in seconds
        return client.expireAsync(key, expiryTime, function (error, reply) {
            if (error) {
                console.log(error);
            }
            return reply;
        });
    }
    incrementKey(key, value) {
        // or incrby()
        return client.set(key, 10, function () {
            return client.incr(key, function (error, reply) {
                if (error) {
                    console.log(error);
                }
                console.log(reply); // 11
            });
        });
    }
    decrementKey(key, value) {
        // or decrby()
        return client.set(key, 10, function () {
            return client.decr(key, function (error, reply) {
                if (error) {
                    console.log(error);
                }
                console.log(reply); // 11
            });
        });
    }
}
exports.RedisClient = RedisClient;
exports.redisClient = new RedisClient();
//# sourceMappingURL=RedisClient.js.map