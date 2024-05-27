import { Algorithm } from "@types/jsonwebtoken";

// I only created this to avoid type errors
export declare interface Server {
    APP_NAME: string;
    OTP_VERIFICATION: string;
    APP_URL: string | null;
    FCM_SERVER_KEY: string;
    FCM_DATABASE_URL: string;
    APPLE_DATA: {
        APPLE_URL: string,
        KEY_FILE: string,
        KEY_ID: string,
        ACCOUNT: string,
    };
    TEMPLATE_PATH: string;
    UPLOAD_DIR: string;
	PUBLIC_DIR: string;
    SMS_URL: string | null;
    verifyEmailUrl: string;
    SUPPORT_MAIL: string;
    RABBIT_MQ: string | null;
    API_BASE_URL: string | null;
    MAIL: {
		SMTP: {
			HOST: string | null;
			PORT: string | null;
			USER: string | null;
			PASSWORD: string | null
		};
        SES: {
            SNS_ACCESS_KEY_ID: string | null;
            SNS_SECRET_ACCESS_KEY: string | null;
            SNS_API_VERSION: string | null;
            SNS_REGION: string | null
        }
    };
    FIRESTORE: any,
    BASIC_AUTH: {
		NAME: string;
		PASS: string
	};
    DEFAULT_OTP: string;
    ADMIN_CREDENTIALS: {
		EMAIL: string;
		PASSWORD: string;
		NAME: string;
	};
    REDIS_HOST: string;
    REDIS_PORT: string;
    REDIS_DB: string | number;
    IS_REDIS_ENABLE: boolean;
    IS_SINGLE_DEVICE_LOGIN: boolean;
    IN_ACTIVITY_SESSION: boolean;
    LOGIN_TOKEN_EXPIRATION_TIME: number; // 180 days
    API_KEY: string;
    JWT_CERT_KEY: string;
    JWT_ALGO: Algorithm;
    REDIS: {
        SERVER: string;
        PORT: number;
        NAMESPACE: string;
        APP_NAME: string
    };
    JOB_SCHEDULER_TYPE : {
        AUTO_SESSION_EXPIRE: string
    };
    SALT_ROUNDS: number;
    ENVIRONMENT: string;
    ADMIN_URL: string | null;
    PEPPER: string;
    TWILIO: {
		ACCOUNT_SID: string | null;
		AUTH_TOKEN: string | null;
		TWILIO_NUMBER: string | null
    };
    SNS: {
		ACCESS_KEY_ID: string | null;
		SECRET_ACCESS_KEY: string | null;
		ANDROID_ARN: string | null;
		IOS_ARN: string | null;
		API_VERSION: string | null;
		REGION: string | null;
		TOPIC_ARN: string | null;
		PROTOCOL: string | null
	};
    SMS_TYPE: number;
    S3: {
        AWS_BUCKET: string | null;
        AWS_ACCESS_KEY: string | null;
        AWS_SECRET_KEY: string | null;
        AWS_SESSION_KEY: string | null;
        AWS_REGION: string | null
    }
} 