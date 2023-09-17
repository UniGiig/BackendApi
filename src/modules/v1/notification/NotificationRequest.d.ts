export declare namespace NotificationRequest {

	export interface Id {
		notificationId?: string;
	}

	export interface Add {
		senderId?: string;
		receiverId: string[];
		title: string;
		message: string;
		type: string;
		notificationType: string;
		userType: string;
		otherData: any;
		created?: number;
	}

	declare interface ReadNotification extends TokenData {
		notificationId?: string;
		isRead?: boolean;
	}
}