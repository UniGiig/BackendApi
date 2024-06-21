const cron = require("node-cron")
import { ScheduledTask, ScheduledTaskStatus } from "src/interface/cron";

export class CronJob {

	private job: ScheduledTask;
	private status: ScheduledTaskStatus

	constructor(date: string, title: string, task: any) {
		this.start(date,title,task);
	}

	start(date: string, title: string, task: any){

		if(cron.validate(date)){
			// console.log("Date Valid")
			this.job = cron.schedule(date, async () => {
				this.status = ScheduledTaskStatus.ACTIVE;
				task()
			}, 
			{ 
				scheduled: true,
			});
		}
		else console.log("Cron Date Invalid")
	}

	stop(){
		this.job.stop()
		if(this.job && this.status === ScheduledTaskStatus.ACTIVE){
			this.status = ScheduledTaskStatus.CANCELLED
		}
	}

	getStatus(){
		return this.status
	}

}