import { IUser } from '../modules/v1/models';
import { CONSTANT } from '../config'

export declare interface Device extends UserId {
	platform?: 'ios' | 'android'
    deviceId?: string;
    deviceToken?: string;
    refreshToken?: string;
    accessToken?: string;
    remoteAddress?: string;
    arn?: string;
    salt?: string;
    timezone?: number;
}

declare interface UserSetting extends TokenData {
	isPushNotification?: boolean;
}

declare interface TokenData {
	_id: string;
	accountLevel: UserType.client | UserType.student;
	otp?: string;
	userId?: string;
	platform: "ios" | "android";
}

declare interface AuthParams extends TokenData, IUser {}

export declare interface UserData {
	userData?: AuthParams
}

export declare interface UserId {
    userId?: string;
}

// export declare interface TokenData extends Device {
    
//     socialLoginType?: string;
//     socialId?: string;
//     email?: string;
//     wallet?: number;
//     profilePicture?: string;
//     name?: string;
//     countryCode?: string;
//     isEmailVerified?: boolean;
//     mobileNo?: string;
//     mobileNumber?: string;
//     salt?: string;
//     hash?: string;
//     addresses?: any;
//     permission?: string[];
//     accountLevel?: string;
//     adminType?: string;
//     entityId?: string;
//     created?: number;
//     createdAt?: number;
//     authorization?: string;
//     roles?: SubAdminRole;
//     jobRole?: string;
//     is_admin?: boolean;
//     isCartController?: boolean;
//     cartControllerId?: string;
// }

declare interface ChangeForgotPasswordRequest {
	password?: string;
	hash?: string;
	mobileNo?: string;
	userId?: UserId;
}

declare interface ChangePasswordRequest {
	password: string;
	oldPassword: string;
	salt?: string;
	hash?: string;
}

declare interface Pagination {
	pageNo?: number;
	limit?: number;
}

declare interface Filter {
	searchKey?: string;
	sortBy: string;
	sortOrder: number | string;
	status?: string;
	fromDate?: number;
	toDate?: number;
	type?: string;
	jmartId?: string;
	storeId?: string;
	isCartController?: boolean;
}

declare interface ListingRequest extends Pagination, Filter {
	adminId?: string;
	entityId?: string;
	orderId?: string;
	totalPrice?: string;
	module?: string[];
}

declare interface BlockRequest {
	status: string;
	userId: string;
}


declare interface ForgotPasswordRequest {
	email?: string;
	countryCode?: string;
	mobileNo?: string;
	forgotToken: string;
	userId?: UserId;
	password?: string;
	hash?: string;
}

declare interface ChangeForgotPasswordRequest {
	password?: string;
	hash?: string;
	salt?: string;
	mobileNo?: string;
	userId?: UserId;
	deviceId?: String;
}

declare interface ChangePasswordRequest {
	password: string;
	oldPassword: string;
	salt?: string;
	hash?: string;
	deviceId?: String;
}

declare interface RefreshTokenRequest {
	refreshToken?: string;
}

declare interface UpdateProfile {
	profilePicture?: string;
	name?: string;
	email?: string;
	mailVerified?: boolean;
}

declare interface CreateEmailOtp {
	email: string,
}

declare interface VerifyEmailOtp extends UserData {
	otp: string;
	email: string;
}

declare interface CreateOtp {
	countryCode: string,
	phoneNumber: string
}

declare interface VerifyOtp extends UserData {
	otp: string;
	mobileNo: string;
	countryCode: string;
}

declare interface ContactUs extends TokenData {
	title: string;
	description: string;
}

declare interface UserListingWithOrders extends Pagination, Filter {
	rating?: number;
	fromOrders?: number;
	toOrders?: number;
}

declare interface GenerateUserToken {
	type: CONSTANT.TOKEN_TYPE.USER_LOGIN | CONSTANT.TOKEN_TYPE.USER_LOGIN | CONSTANT.TOKEN_TYPE.FORGOT_PASSWORD | CONSTANT.TOKEN_TYPE.VERIFY_OTP; 
	object: TokenData; 
	salt?: string;
}
