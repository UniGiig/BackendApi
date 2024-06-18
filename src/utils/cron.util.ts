import { adjustDateTime, dateToCron } from "./appUtils"
import * as push from "../utils/notificationManager";
import { cronUtils } from "../lib/cron";
import { CONSTANT } from "../config/constant";


export const sendReminderPushNotification = (reminderTitle: string, reminderType: number, params) => {

    const { reminderDatetime, reminderNotification  } = params
    
    const reminderTask = () => push.sendUserRequestPush(reminderNotification)

    const adjustedDateTime = adjustDateTime(reminderDatetime, reminderType)
    
    const reminderCronFormat = dateToCron(adjustedDateTime)

    cronUtils.scheduleTask(
        { 
            date: reminderCronFormat , 
            title: reminderTitle,
        },
        reminderTask
    )

}