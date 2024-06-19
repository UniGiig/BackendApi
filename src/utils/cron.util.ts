import { adjustDateTime, dateToCron } from "./appUtils"
import * as push from "../utils/notificationManager";
import { cronUtils } from "../lib/cron";
import { CONSTANT } from "../config/constant";


export const sendReminderPushNotification = (params) => {

    const { reminderDatetime, reminderNotification, reminderTitle, reminderType  } = params
    
    const reminderTask = () => push.sendUserRequestPush(reminderNotification)

    const adjustedDateTime = adjustDateTime(reminderDatetime, reminderType)
    
    const reminderCronFormat = dateToCron(adjustedDateTime)

    cronUtils.scheduleTask(
        {
            key: `${reminderNotification.senderId}-${reminderNotification.receiverId}-${reminderType}`, 
            date: reminderCronFormat , 
            title: reminderTitle,
        },
        reminderTask
    )

}