import { adjustDateTime, dateToCron } from "./appUtils"
import * as push from "../utils/notificationManager";
import { cronUtils } from "../lib/cron";
import { CONSTANT } from "../config/constant";


export const sendReminderPushNotification = (params) => {

    const { reminderDatetime, reminderNotification, reminderTitle, reminderType  } = params
    
    const reminderTask = () => push.sendUserRequestPush(reminderNotification)

    const adjustedDateTime = adjustDateTime(reminderDatetime, reminderType)
    
    const reminderCronFormat = dateToCron(adjustedDateTime)

    const { senderId, receiverId } = reminderNotification
    const gigId = reminderNotification.otherData.gigId

    const key = `${senderId}-${receiverId}-${gigId}`

    console.log("Key", key)

    cronUtils.scheduleTask(
        {
            key: key, 
            date: reminderCronFormat , 
            title: reminderTitle,
        },
        reminderTask
    )

}