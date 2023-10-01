export declare namespace NotificationRequest {

	export interface Id {
		notificationId?: string;
	}

	export interface Add {
		userId?: string;
		senderId?: string;
		receiverId?: any;
		title?: string;
		message?: string;
		type?: string;
		notificationType?: string;
		userType?: string;
		otherData?: any;
		created?: number;
	}

	declare interface ReadNotification extends TokenData {
		notificationId?: string;
		isRead?: boolean;
	}
}