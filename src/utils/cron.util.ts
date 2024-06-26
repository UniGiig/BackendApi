import * as push from "../utils/notificationManager";
import { CONSTANT } from "../config/constant";
import { gigDao } from "../modules/v1/gig/gigDao";


export const sendReminderPushNotification = async (params) => {

    console.log("Sending Reminders")

    const now = new Date();
    
        // Start time: 1 hour from now
    const startTime = new Date(now.getTime() + 60 * 60 * 1000);
    
    // End time: 1 hour and 5 minutes from now
    const endTime = new Date(now.getTime() + 65 * 60 * 1000);

    const scheduledGigs = await gigDao.getOnlyScheduledGigsClientAndApplicant()
    scheduledGigs.forEach(gig => {

        // Check if the dateToCheck is within the period
        if( gig.gigStartDate >= startTime && gig.gigStartDate <= endTime){

            const reminderNotification = {
                senderId: gig.clientId.toString(),
                receiverId: gig.studentId.toString(),
                title: "You have a gig scheduled in an hour!",
                message: `Be sure to reach early`,
                type: CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                userType: CONSTANT.ACCOUNT_LEVEL.USER,
                notificationType: CONSTANT.NOTIFICATIONS.GIG_REMINDER,
                otherData: { ...{ gigId: gig.gigId.toString() } }
            };
        
            push.sendUserRequestPush(reminderNotification)
        }


    });


}