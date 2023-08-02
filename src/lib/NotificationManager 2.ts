import * as http2 from "http2";
import * as fs from "fs"
import { applicationDefault, initializeApp } from "firebase-admin/app";
import { getMessaging } from "firebase-admin/messaging"
import { ENVIRONMENT, SERVER } from "../config";
import * as jwt from "jsonwebtoken";
import { IGig } from "../modules/v1/models";

const app = initializeApp({
    credential: applicationDefault()
});

const androidMessaging = getMessaging(app)

// IOS
const dirname = __dirname + "../../"

const client = http2.connect(
    ENVIRONMENT ? 'https://api.push.apple.com' : 'https://api.sandbox.push.apple.com'
);

const authorizationToken = ()=>jwt.sign(
    {
      iss: SERVER.APPLE_DATA.ACCOUNT,
      iat: Math.round(new Date().getTime() / 1000),
    },
    fs.readFileSync(dirname + SERVER.APPLE_DATA.KEY_FILE, "utf8"),
    {
      header: {
        alg: "ES256",
        kid: SERVER.APPLE_DATA.KEY_ID,
      },
    }
  );


export async function studentApplied(token, platform: 'ios' | 'android', gig: IGig) {
    const body = {
        title: "Student applied for your gig",
        body: `You now have ${gig.appliedUsers.length} students applied for ${gig.title}`
    }
    if (platform == 'android') {
        const message = {
            data: {
                gigId: gig.id
            },
            token,
            notification: body
        };
        
        return await androidMessaging.send(message)
    } else if (platform == 'ios') {
        const message = {
            aps: {
                alert: body,
                sound: "default",
                'thread-id': gig.id
            },
            gigId: gig.id
        }

        const request = client.request({
            ":method": 'POST',
            ":scheme": "https",
            "apns-topic": "com.unigiig.main",
            ':path': '/3/device/' + token, // This is the native device token you grabbed client-side
            'authorization': `bearer ${authorizationToken()}`, // This is the JSON web token generated in the "Authorization" step
        })
        request.setEncoding("utf8")

        request.write(JSON.stringify(message))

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
        
        request.end()
        return data
    } else {
        return Promise.reject("Something really bad went wrong!")
    }
}
