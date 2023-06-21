import { Filter, Device } from "./Shared";
export declare namespace AdminRequest {

    export declare interface IAdminLogin {
        email: string;
        password: string;
    }

    export declare interface IAdmin {
        adminData: any;
        tokenInfo?: any;
    }

    export interface Create {
		name: string;
		email: string;
		password: string;
		created?: number;
		id?: string;
		adminType?: string;
		adminLevel?: string;
	}

	export interface CreateNewJMart {
		name: string;
		adminName?: string;
		email?: string;
		password?: string;
		created?: number;
		id?: string;
		eGreenId?: string;
		adminType?: string;
		adminLevel?: string;
		entityId?: string;
		products?: Array<string>;
		streetNumber?: string;
		pincode?: number;
		contactNumber?: string;
	}
	export interface UpdateJMart {
		Id: string;
		name: string;
		products: Array<string>;
		type: Array<string>;
		streetNumber: string;
		pincode: number;
		adminName: string;
		email: string;
		entityId?: string;
		address?: any;
		serviceAreaPincode?: string[];
		contactNumber?: string;
	}
	export interface CreateNewEmployee {
		email: string;
		name: string;
		employeeId: string;
		storeId: string;
		jMartId: string;
		password: string;
		jobType: string;
		salary: number;
		shift: string;
		countryCode: string;
		mobileNo: string;
		preferredArea: string;
		areaCode: string;
		referredBy: string;
		documents: [];
		emergencyNumber: string;
		relationWithNumber: string;
		permanentAddress: string;
		currentAddress: string;
		fullMobileNo: string;
		salt: string;
		hash: string;
		isForgotPassword: string;
		role: string[];
		profilePicture: string;
		created?: number;
		cartAssigned?: string[];
	}

	export interface EditEmployee {
		userId: string;
		name: string;
		password: string;
		jobType: string;
		salary: number;
		shift: string;
		countryCode: string;
		mobileNo: string;
		preferredArea: string;
		areaCode: string;
		referredBy: string;
		documents: [];
		emergencyNumber: string;
		relationWithNumber: string;
		permanentAddress: string;
		currentAddress: string;
		fullMobileNo: string;
		hash: string;
		salt: string;
		role: string[];
		profilePicture: string;
		storeId?: string;
		cartAssigned?: string[];
		email?: string;
	}

	export interface CreateNewStore {
		name: string;
		adminName?: string;
		email: string;
		password: string;
		created?: number;
		id?: string;
		adminType?: string;
		adminLevel?: string;
		entityId?: string;
		jMartId?: string;
		products: any[];
		contactNumber?: string;
		all?: string;
	}
	export interface CreateNewVehicle {
		number: string;
		name: string;
		storeId?: string;
		jMartId?: string;
		type?: string;
		id?: string;
		created?: number;
		sno?: number;
	}

	export interface CreateJMart {
		name: string;
		email: string;
		address: string;
		created?: number;
	}

	export interface Login extends Device {
		email: string;
		password: string;
		salt: string;
		hash: string;
	}

	export interface Dashboard extends Filter {
		year?: string;
		month?: string;
		type: string;
		key: string;
	}

	export interface EditProfile {
		name: string;
		email: string;
	}

	export interface UserReportGraph extends Filter {
		year?: string;
		month?: string;
		type: string;
		platform?: string;
	}
}

declare namespace SubAdminRequest {

	export interface Create {
		name: string;
		email: string;
		password: string;
		created?: number;
		adminType?: string;
	}
	interface SubAdminRole {
		retail: number;
		onlineOrders: number;
		hawkerOrders: number;
		employee: number;
		attendance: number;
		vehicles: number;
		customer: number;
		product: number;
	}

	export interface Edit {
		name: string;
		email: string;
		password?: string;
		salt?: string;
		hash?: string;
		userId: string;
		permission: string[];
		roles: SubAdminRole;
	}
}