"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mailManager = exports.MailManager = void 0;
const nodemailer = require("nodemailer");
const ses = require("nodemailer-ses-transport");
const appUtils = require("../utils/appUtils");
const config = require("../config");
const TemplateUtil_1 = require("../utils/TemplateUtil");
const sgMail = require('@sendgrid/mail');
const transporter = {};
// const transporter = nodemailer.createTransport({
// 	host: config.SERVER.MAIL.SMTP.HOST,
// 	port: config.SERVER.MAIL.SMTP.PORT,
// 	secure: true, // use SSL
// 	requireTLS: true,
// 	auth: {
// 		user: config.SERVER.MAIL.SMTP.USER,
// 		pass: config.SERVER.MAIL.SMTP.PASSWORD
// 	}
// });
// using Amazon SES
const sesTransporter = nodemailer.createTransport(ses({
    accessKeyId: config.SERVER.MAIL.SES.SNS_ACCESS_KEY_ID,
    secretAccessKey: config.SERVER.MAIL.SES.SNS_ACCESS_KEY_ID,
    region: config.SERVER.MAIL.SES.SNS_REGION
}));
class MailManager {
    constructor() {
        this.fromEmail = config.CONSTANT.EMAIL_TEMPLATE.FROM_MAIL;
        this.mailUtils = {
            supportMail: config.SERVER.SUPPORT_MAIL,
            projectName: config.SERVER.APP_NAME,
            appUrl: config.SERVER.APP_URL,
            facebook: config.CONSTANT.SOCIAL_LINKS.FACEBOOK,
            instagram: config.CONSTANT.SOCIAL_LINKS.INSTAGRAM,
            twitter: config.CONSTANT.SOCIAL_LINKS.TWITTER
        };
    }
    async sendMailViaSmtp(params) {
        try {
            const mailOptions = {
                from: `${config.SERVER.APP_NAME} <${this.fromEmail}>`,
                to: params.email,
                subject: params.subject,
                html: params.content,
                // bcc: config.CONSTANT.EMAIL_TEMPLATE.BCC_MAIL
            };
            return new Promise(function (resolve, reject) {
                transporter.sendMail(mailOptions, function (error, info) {
                    if (error) {
                        console.log(error);
                        reject(error);
                    }
                    else {
                        console.log("Message sent: " + info.response);
                        resolve(info);
                    }
                });
            });
        }
        catch (error) {
            console.log(error);
        }
        return {};
    }
    async sendMailViaSendGrid(params) {
        try {
            sgMail.setApiKey(config.SERVER.MAIL.SMTP.PASSWORD);
            const msg = {
                to: params.email,
                from: `${config.SERVER.APP_NAME} <${this.fromEmail}>`,
                subject: params.subject,
                html: params.content,
            };
            return new Promise(function (resolve, reject) {
                sgMail
                    .send(msg)
                    .then((response) => {
                    console.log("Mail Sent:", response);
                    resolve(response);
                })
                    .catch((error) => {
                    console.log("Email Error", error);
                    reject(error);
                });
            });
        }
        catch (error) {
            console.log(error);
        }
        return {};
    }
    async sendMailViaAmazonSes(params) {
        try {
            sesTransporter.sendMail({
                from: `${config.SERVER.APP_NAME} <${this.fromEmail}>`,
                to: params.email,
                subject: params.subject,
                text: params.content,
                // cc: 'superganteng@yopmail.com, supertampan@yopmail.com',
                bcc: config.CONSTANT.EMAIL_TEMPLATE.BCC_MAIL,
                // attachments: [{
                // 	filename: 'My Cool Document',
                // 	path: 'https://path/to/cool-document.docx',
                // 	contentType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
                // }]
            });
        }
        catch (error) {
            console.log(error);
        }
        return {};
    }
    async sendMail(params) {
        return await this.sendMailViaSendGrid(params);
    }
    async forgotPasswordEmailToAdmin(params, url) {
        const mailContent = await (new TemplateUtil_1.TemplateUtil(config.SERVER.TEMPLATE_PATH + "forgot-password.html"))
            .compileFile(Object.assign({ "url": `${url}` + `/account/reset-password/${params.accessToken}`, "year": new Date().getFullYear(), "name": params.name, "validity": appUtils.timeConversion(10 * 60 * 1000) }, this.mailUtils));
        await this.sendMail({ "email": params.email, "subject": config.CONSTANT.EMAIL_TEMPLATE.SUBJECT.FORGOT_PWD_EMAIL, "content": mailContent });
    }
    async sendWelcomeEmail(params) {
        const mailContent = await (new TemplateUtil_1.TemplateUtil(config.SERVER.TEMPLATE_PATH + "welcome-email.html"))
            .compileFile(Object.assign({ "year": new Date().getFullYear(), "userName": params.name, "mobileNo": params.mobileNo }, this.mailUtils));
        await this.sendMail({ "email": params.email, "subject": config.CONSTANT.EMAIL_TEMPLATE.SUBJECT.WELCOME, "content": mailContent });
    }
    async sendStudentSignup(params) {
        const mailContent = await (new TemplateUtil_1.TemplateUtil(config.SERVER.TEMPLATE_PATH + "student-signup-otp.html"))
            .compileFile(Object.assign({ "year": new Date().getFullYear(), "otp": params.otp, "email": params.email }, this.mailUtils));
        await this.sendMail({ "email": params.email, "subject": config.CONSTANT.EMAIL_TEMPLATE.SUBJECT.WELCOME, "content": mailContent });
    }
    async appCrashReportEmail(params) {
        console.log("send mail report", params);
        const mailContent = await (new TemplateUtil_1.TemplateUtil(config.SERVER.TEMPLATE_PATH + "crash-email.html"))
            .compileFile(Object.assign({ "crashReport": params }, this.mailUtils));
        await this.sendMail({ "email": config.CONSTANT.EMAIL_TEMPLATE.CRASH_REPORT_EMAIL_TO, "subject": config.CONSTANT.EMAIL_TEMPLATE.SUBJECT.CARSH_EMAIL, "content": mailContent });
    }
    async appCronEmail(params) {
        const mailContent = await (new TemplateUtil_1.TemplateUtil(config.SERVER.TEMPLATE_PATH + "cronTime.html"))
            .compileFile(Object.assign({ "MSG": params.MSG }, this.mailUtils));
        await this.sendMail({ "email": config.CONSTANT.EMAIL_TEMPLATE.CRASH_REPORT_EMAIL_TO, "subject": config.CONSTANT.EMAIL_TEMPLATE.SUBJECT.CARSH_EMAIL, "content": mailContent });
    }
    async sendAdminWelcomeEmail(params) {
        const mailContent = await (new TemplateUtil_1.TemplateUtil(config.SERVER.TEMPLATE_PATH + "welcome-email-admin.html"))
            .compileFile(Object.assign({ "email": params.email, "password": params.password, "name": params.adminName, "year": new Date().getFullYear() }, this.mailUtils));
        await this.sendMail({ "email": params.email, "subject": config.CONSTANT.EMAIL_TEMPLATE.SUBJECT.WELCOME, "content": mailContent });
    }
    async sendPassword(payload) {
        const mailContent = await (new TemplateUtil_1.TemplateUtil(config.SERVER.TEMPLATE_PATH + "register-user.html"))
            .compileFile(Object.assign({ "name": payload.firstName + " " + payload.middleName + " " + payload.lastName, "email": payload.email, "password": payload.password, "url": `${config.SERVER.APP_URL}${config.SERVER.API_BASE_URL}/common/deepLink?fallback=${config.SERVER.ADMIN_URL}/login&android=${config.CONSTANT.DEEPLINK.ANDROID_SCHEME}?type=login&ios=${config.CONSTANT.DEEPLINK.IOS_SCHEME}login@&type=login`, "year": new Date().getFullYear() }, this.mailUtils));
        await this.sendMail({
            "email": payload.email,
            "subject": config.CONSTANT.EMAIL_TEMPLATE.SUBJECT.WELCOME,
            "content": mailContent
        });
    }
    async sendEmailForChangePassword(params) {
        const mailContent = await (new TemplateUtil_1.TemplateUtil(config.SERVER.TEMPLATE_PATH + "student-change-password-otp.html"))
            .compileFile(Object.assign({ "year": new Date().getFullYear(), "otp": params.otp, "email": params.email }, this.mailUtils));
        await this.sendMail({ "email": params.email, "subject": config.CONSTANT.EMAIL_TEMPLATE.SUBJECT.STUDENT_RESET_PASSWORD, "content": mailContent });
    }
}
exports.MailManager = MailManager;
exports.mailManager = new MailManager();
//# sourceMappingURL=MailManager.js.map