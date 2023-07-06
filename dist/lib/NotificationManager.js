"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.studentApplied = void 0;
const http2 = require("http2");
const fs = require("fs");
const app_1 = require("firebase-admin/app");
const messaging_1 = require("firebase-admin/messaging");
const config_1 = require("../config");
const jwt = require("jsonwebtoken");
const app = (0, app_1.initializeApp)({
    credential: (0, app_1.applicationDefault)()
});
const androidMessaging = (0, messaging_1.getMessaging)(app);
// IOS
const dirname = __dirname + "../../";
const client = http2.connect(config_1.ENVIRONMENT ? 'https://api.push.apple.com' : 'https://api.sandbox.push.apple.com');
const authorizationToken = () => jwt.sign({
    iss: config_1.SERVER.APPLE_DATA.ACCOUNT,
    iat: Math.round(new Date().getTime() / 1000),
}, fs.readFileSync(dirname + config_1.SERVER.APPLE_DATA.KEY_FILE, "utf8"), {
    header: {
        alg: "ES256",
        kid: config_1.SERVER.APPLE_DATA.KEY_ID,
    },
});
async function studentApplied(token, platform, gig) {
    const body = {
        title: "Student applied for your gig",
        body: `You now have ${gig.appliedUsers.length} students applied for ${gig.title}`
    };
    if (platform == 'android') {
        const message = {
            data: {
                gigId: gig.id
            },
            token,
            notification: body
        };
        return await androidMessaging.send(message);
    }
    else if (platform == 'ios') {
        const message = {
            aps: {
                alert: body,
                sound: "default",
                'thread-id': gig.id
            },
            gigId: gig.id
        };
        const request = client.request({
            ":method": 'POST',
            ":scheme": "https",
            "apns-topic": "com.unigiig.main",
            ':path': '/3/device/' + token,
            'authorization': `bearer ${authorizationToken()}`, // This is the JSON web token generated in the "Authorization" step
        });
        request.setEncoding("utf8");
        request.write(JSON.stringify(message));
        request.on('response', (headers, flags) => {
            for (const name in headers) {
                console.log(`${name}: ${headers[name]}`);
            }
        });
        let data = '';
        request.on('data', chunk => {
            data += chunk;
        });
        request.on('end', () => {
            console.log(`\n${data}`);
            client.close();
        });
        request.end();
        return data;
    }
    else {
        return Promise.reject("Something really bad went wrong!");
    }
}
exports.studentApplied = studentApplied;
//# sourceMappingURL=NotificationManager.js.map