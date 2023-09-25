import { UserType } from "../modules/v1/models";
import { Device, TokenData, UserData, UserId } from "./Shared";
export declare namespace UserRequest {

	interface UserDetails extends UserData {
		userId?: string;
		isProfileCompleted?: boolean;
	}

	interface Signup extends Device {
		address?: object;
		addresses?: Array<object>;
		email?: string;
		password: string;
		countryCode?: string;
		mobileNo?: string;
		fullMobileNo: string;
		name: string;
		verifyEmailToken: string;
		created?: number;
		role?: string[];
	}

	export interface ClientSignup {
		userId: string;
		countryCode: string;
		mobileNo: string;
		userType?: number;
		otpCreated?: string;
		fullMobileNo?: string;
		otp?: string;
		platform: 'ios' | 'android';
	}

	interface FinishClientSignup extends UserData {
		firstName: string,
		lastName: string,
		address: string,
		pushNotificationKey?: string,
		isProfileCompleted?: boolean
	}

	export interface StudentSignup {
		email: string,
		password: string,
		otp?: string,
		otpCreated?: Date,
		userId?: string,
		hash?: string;
		deviceId: string,
		deviceToken: string,
		platform: 'ios' | 'android'
	}

	interface FinishStudentSignup extends UserData {
		categories: [string]
	}

	interface StudentLogin {
		email: string,
		password: string
		platform: 'ios' | 'android'
	}

	interface StudentSetup extends UserData {
		firstName: string,
		lastName: string,

		countryCode: string,
		mobileNo: string,
		zipcode: string
	}

	interface StudentSetupOtp extends UserData {
		countryCode: string,
		mobileNo: string,
		otp: string,
	}

	interface StudentSetupFinish extends UserData {
		about: string,
		isProfileCompleted: boolean
	}

	interface AddPushKey extends UserData {
		pushKey: string
	}

	declare interface UserSetting extends TokenData {
		isPushNotification?: boolean;
	}

	declare interface UserDetailsWithOrders {
		userId: string;
		storeId?: string;
		jmartId?: string;
	}
	interface UpdateMobileNumber extends UserId {
		otp?: string;
		created?: number;
		mobileNo?: string;
		countryCode?: string;
	}
	interface Login extends Device {
		address?: object;
		addresses?: Array<object>;
		email?: string;
		password: string;
		countryCode?: string;
		mobileNo?: string;
		fullMobileNo?: string;
		created?: number;
		hash?: string;
	}

	interface LoginWithOtp extends Device {
		otp?: string;
		countryCode?: string;
		mobileNo?: string;
		fullMobileNo?: string;
		created?: number;
	}

	interface SocialLogin extends Device {
		socialId?: string;
		socialLoginType?: string;
	}

	interface SocialSignup extends Device {
		email?: string;
		agreeMerge?: number;
		countryCode?: string;
		isEmailVerified ?: boolean;
		mobileNo?: string;
		fullMobileNo?: string;
		name: string;
		socialLoginType: string;
		facebookId: string;
		isFacebookLogin: boolean;
		googleId: string;
		isGoogleLogin: boolean;
		appleId?: string;
		isAppleLogin?: boolean;
		socialId: string;
		dob: number;
		age: number;
		actionType: string;
		created: number;
	}

	interface AppleSignup extends Device {
		appleId: string;
		email?: string;
		isAppleLogin?: boolean;
		created: number;
		name?: string;
	}

	interface MultiBlock {
		userIds?: string[];
		status: string;
		userId: string;
	}

	interface ImportUsers {
		file: any;
	}

	interface Otp extends UserId {
		otp?: string;
		actionType: string;
		actionId?: string;
		isForgotPassword?: boolean;
		created?: number;
		token?: string;
	}
	interface UpdateMobileNumber extends UserId {
		otp?: string;
		created?: number;
		mobileNo?: string;
		countryCode?: string;
	}

	interface AddAddress extends TokenData {
		userData?: any;
		address?: string;
		landmark?: string;
		longitude?: number;
		latitude?: number;
		city?: string;
		state?: string;
		houseNo?: string;
		pincode?: number;
		mobileNumber?: string;
		countryCode?: string;
		addressType?: string;
		defaultAddress?: boolean;
		coordinates?: number[];
	}

	interface AddPrefferedDemo extends TokenData {
		storeId?: string;
		DemoId?: string;
	}

	interface AddOrders extends TokenData {
		storeId?: string;
		jMartId?: string;
	}

	interface DeleteAddress extends TokenData {
		userData?: any;
		addressId?: number;
	}

	interface EditAddress extends DeleteAddress, AddAddress { }

	interface VerifyEmail {
		token: string;
	}
}