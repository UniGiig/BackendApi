"use strict";

import * as _ from "lodash";
// import * as atob from "atob";
// import * as bcrypt from "bcrypt";
import * as Boom from "boom";
// import * as btoa from "btoa";
import * as crypto from "crypto";
import * as argon2 from "argon2";
import * as del from "del";
import * as generatepassword from "generate-password";
import * as MD5 from "md5";
import * as moment from "moment-timezone";
import * as mongoose from "mongoose";
import * as randomstring from "randomstring";
import * as path from "path";
import * as TinyURL from "tinyurl";
import * as validator from "validator";
import { SERVER } from "../config/environment";
import { CONSTANT } from "../config/constant";

const TAG = "uni-gig-uploads";

let verifyEmailFormat = function (value: string) {
	return validator.isEmail(value);
};

const userLoginResponse = (data: any) => {

	delete data.salt;
	delete data.password;
	delete data.otpCreated;
	delete data.isForgotPassword;
	delete data.otp;
	delete data.hash;

	return data;
};

let setInsertObject = function (source, destination, fields) {
	_.each(fields, function (value, index) {
		if (source[value] != null) {
			destination[value] = source[value];
		}
	});

	return destination;
};

const currentDate = async () => {
	const d = new Date().setHours(0, 0, 0, 0);
	const g = new Date(d).setDate(new Date().getDate());
	return g;
};

let unsetInsertObject = function (source, destination, fields) {
	_.each(fields, function (value, index) {
		if (!source[value]) {
			destination[value] = "";
		}
	});

	return destination;
};

let buildToken = function (params: any) { // TokenData
	let userObject: any = {};

	if (params.userId)
		userObject.userId = params.userId;
	if (params.socialLoginType)
		userObject.socialLoginType = params.socialLoginType;
	if (params.socialId)
		userObject.socialId = params.socialId;
	if (params.email)
		userObject.email = params.email;
	if (params.name)
		userObject.name = params.name;

	if (params.countryCode)
		userObject.countryCode = params.countryCode;
	if (params.mobileNo)
		userObject.mobileNo = params.mobileNo;
	userObject.platform = params.platform;
	if (params.deviceId)
		userObject.deviceId = params.deviceId;
	if (params.salt)
		userObject.salt = params.salt;
	userObject.accountLevel = params.accountLevel;
	if (params.adminType)
		userObject.adminType = params.adminType;
	if (params.timezone)
		userObject.timezone = params.timezone;
	if (params.created)
		userObject.created = params.created;

	return userObject;
};

/**
 * generates random string of characters i.e salt
 * @function
 * @param {number} length - Length of the random string.
*/
let genRandomString = function (length) {
	return crypto.randomBytes(Math.ceil(length / 2))
		.toString("hex") /** convert to hexadecimal format */
		.slice(0, length);   /** return required number of characters */
};

let encryptHashPassword = async function (password: string) {
	// return bcrypt.hashSync(password, salt);
	// let hash = crypto.createHmac("sha512", salt); /** Hashing algorithm sha512 */
	// hash.update(password);
	// return hash.digest("hex");
	try {
		// This will keep the passwrod data in the DB
		// With the tradeoff of making the hash easier to find, it is a lot more secure.
		return await argon2.hash(password, {
			type: argon2.argon2id,
			secret: Buffer.from(SERVER.PEPPER)
		})
	} catch (error) {
		return Promise.reject(error)
	}

};

let verifyHash = async function (password: string, hash: string) {
	try {
		const correct = await argon2.verify(hash, password, {
			type: argon2.argon2id,
			secret: Buffer.from(SERVER.PEPPER)
		})
		return correct
	} catch (error) {
		return Promise.reject(error)
	}
}

let toObjectId = function (_id: string): mongoose.Types.ObjectId {
	return new mongoose.Types.ObjectId(_id);
};

let failActionFunction = async function (request: any, h: any, error: any) {
	let customErrorMessage = "";
	if (error.name === "ValidationError") {
		customErrorMessage = error.details[0].message;
	} else {
		customErrorMessage = error.output.payload.message;
	}
	customErrorMessage = customErrorMessage.replace(/"/g, "");
	customErrorMessage = customErrorMessage.replace("[", "");
	customErrorMessage = customErrorMessage.replace("]", "");
	return Boom.badRequest(customErrorMessage);
};

let convertISODateToTimestamp = function (value) {
	// 2018-12-06T07:28:14.793Z to 1545578721887
	return new Date(value).getTime();
};

Object.defineProperty(Array.prototype, "chunk_inefficient", {
	value: function (chunkSize) {
		let array = this;
		return [].concat.apply([], array.map(function (elem, i) {
			return i % chunkSize ? [] : [array.slice(i, i + chunkSize)];
		}));
	}
});

let calculateAge = function (dob) {
	// 1545578721887 to 24
	dob = new Date(dob);
	let now = new Date();
	let otherDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
	let years = (otherDate.getFullYear() - dob.getFullYear());

	if (otherDate.getMonth() < dob.getMonth() || otherDate.getMonth() === dob.getMonth() && otherDate.getDate() < dob.getDate()) {
		years--;
	}

	return years;
};

let convertStringToRegExp = function (value: string) {
	return new RegExp(value);
};

let convertRegExpToString = function (value) {
	return value.source;
};

let CryptDataMD5 = function (stringToCrypt: string) {
	return MD5(stringToCrypt);
};

let encodeToBase64 = function (value: string) {
	// return btoa(value);
	return new Buffer(value).toString("base64");
};

let decodeBase64 = function (value: string) {
	// return atob(value);
	return Buffer.from(value, "base64").toString("ascii");
};

let tinyUrl = (url: string) => {
	return new Promise((resolve, reject) => {
		TinyURL.shorten(url, async (response) => {
			resolve(response);
		});
	});
};

let getRandomOtp = async function () {
	return randomstring.generate({ charset: "numeric", length: 6 });
};

let isValidEmail = function (email: string) {
	let pattern = CONSTANT.REGEX.EMAIL;
	return new RegExp(pattern).test(email);
};

let stringToBoolean = function (value: string) {
	switch (value.toString().toLowerCase().trim()) {
		case "true":
		case "yes":
		case "1":
			return true;
		case "false":
		case "no":
		case "0":
		case null:
			return false;
		default:
			return Boolean(value);
	}
};

let stringReplace = function (value: string) {
	return value.replace(CONSTANT.REGEX.STRING_REPLACE, "");
};

let isValidMobileNumber = function (value: string) {
	let pattern = CONSTANT.REGEX.MOBILE_NUMBER;
	return new RegExp(pattern).test(value); // countryCode + mobileNo
};

const toFixedAmount = (amount) => {
	return (amount).toFixed(3).slice(0, -1);
};

let smallClean = function (object) {
	for (let propName in object) {
		if (object[propName] === null || object[propName] === undefined || object[propName] === "") {
			delete object[propName];
		}
	}
	return object;
};

let clean = function (object) {
	for (let propName in object) {
		if (object[propName] === null || object[propName] === undefined || object[propName] === "") {
			delete object[propName];
		}
	}
	delete object["createdAt"];
	delete object["updatedAt"];
	return object;
};

let convertMillisToEndOfTheDay = function (value: number) {
	// 1545868800000 to 1545955199999
	return value + 86399999;
};

let captalizeFirstLetter = function (value: string) {
	return value.charAt(0).toUpperCase() + value.substr(1);
};

let convertTimestampToDate = function (value: number) {
	// 1545868800000 to 01-01-2019
	let year = new Date(value).getFullYear();
	let month = ((new Date(value).getMonth() + 1) < 10) ? "0" + (new Date(value).getMonth() + 1) : (new Date(value).getMonth() + 1);
	let day = (new Date(value).getDate() < 10) ? "0" + new Date(value).getDate() : new Date(value).getDate();

	return day + "-" + month + "-" + year;
};

let convertTimestampToUnixDate = function (value: number) {
	// 1546281000000 to 31 Dec 2018
	return moment.utc(value).format("DD MMM YYYY");
};

let convertTimestampToLocalDate = function (value: number) {
	// 1546281000000 to 01 Jan 2019
	return moment(value).format("DD MMM YYYY");
};

let formatDateForCSV = function (value) {
	// 1546281000000 to 01 Jan 2019
	return moment(value).format("DD.MM.YYYY");
};

let convertStringDateToTimestamp = function (value: string) {
	// 03 Jun 2011 to 1307039400000
	// 3 Jun 2011 to 1307039400000
	return new Date(value).getTime();
};

let excelFilter = function (fileName: string) {
	// accept image only
	if (!fileName.toLowerCase().match(/\.(csv|xlsx|xls)$/)) {
		return false;
	}
	return true;
};

let getDynamicName = function (file) {
	return file.hapi ? (new Date().getTime() + "_" + randomstring.generate(5) + path.extname(file.hapi.filename)) : (new Date().getTime() + "_" + randomstring.generate(5) + path.extname(file.filename));
};

let deleteFiles = function (filePath) {
	// delete files inside folder but not the folder itself
	// del.sync([`${filePath}`, `!${SERVER.UPLOAD_DIR}`]);
	// fs.unlink(filePath, (err) => {
	// 	if (err) {
	// 		console.error(err)
	// 		return;
	// 	}
	// });
	console.log(TAG, "All files deleted successfully.");
};

let stringifyNumber = function (n) {
	const special = ["zeroth", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelvth", "thirteenth", "fourteenth", "fifteenth", "sixteenth", "seventeenth", "eighteenth", "nineteenth"];
	const deca = ["twent", "thirt", "fourt", "fift", "sixt", "sevent", "eight", "ninet"];
	if (n < 20) { return special[n]; }
	if (n % 10 === 0) { return deca[Math.floor(n / 10) - 2] + "ieth"; }
	return deca[Math.floor(n / 10) - 2] + "y-" + special[n % 10];
};

let makeBaseAuth = function (username, password) {
	return new Buffer(username + ":" + password).toString("base64");
};

let basicAuthFunction = async (access_token) => {
	console.log("BB", access_token);
	const credentials = Buffer.from(access_token, "base64").toString("ascii");
	const [username, password] = credentials.split(":");
	if (username !== password) {
		return false;
	}
	return true;
};

let validateLatLong = function (lat, long) {
	let valid = true;
	if (lat < -90 || lat > 90) {
		valid = false;
	}
	if (long < -180 || long > 180) {
		valid = false;
	}
	return valid;
};

function timeConversion(value) {
	let seconds: number = Number((value / 1000).toFixed(0));
	let minutes: number = Number((value / (1000 * 60)).toFixed(0));
	let hours: number = Number((value / (1000 * 60 * 60)).toFixed(0));
	let days: number = Number((value / (1000 * 60 * 60 * 24)).toFixed(0));

	if (seconds < 60) {
		return seconds + " Sec";
	} else if (minutes < 60) {
		return minutes + " Min";
	} else if (hours < 24) {
		return hours + " Hrs";
	} else {
		return days + " Days";
	}
}

function generateRandomString(length) {
	let result = "";
	const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
	const charactersLength = characters.length;
	for (let i = 0; i < length; i++) {
		result += characters.charAt(Math.floor(Math.random() * charactersLength));
	}
	return result;
}

let isTimeExpired = function (exp) {
	let isTimeExpired = false;
	if (Number(exp) < new Date().getTime()) {
		isTimeExpired = true;
	}
	return isTimeExpired;
};

let generatePassword = function (length?: number) {
	return generatepassword.generate({
		length: length ? length : 10,
		numbers: true,
		uppercase: true,
		symbols: true,
		exclude: ",+!*()_-{}[];'`:/\?<>.\"|~",
		strict: true
	});
};

const formatedTimeDateWithZoneSync = (time) => {
	return moment(time).tz("Asia/Kolkata").format("MMMM Do YYYY, h:mm:ss a");
};

const formatedDateWithZoneSync = (time) => {
	return moment(time).tz("Asia/Kolkata").format("MMM DD YYYY");
};

const formatedDateTimeWithZoneSync = (time) => {
	return moment(time).tz("Asia/Kolkata").format("MMM DD YYYY, h:mm a");
};

const formatedTimeWithZoneSync = (time) => {
	return moment(time).tz("Asia/Kolkata").format("h:mm a");
};

const basePath = (filePath) => {
	return path.join(path.dirname(require.main.filename), filePath);
};

const nowTimeInMillisecond = async () => {
	return new Date((moment().add(0, "hours")).seconds(0).milliseconds(0).toISOString()).getTime();
};

const currentTimeInMillisecond = async () => {
	return new Date((moment().add(1, "hours")).seconds(0).milliseconds(0).toISOString()).getTime();
};

const nextDate = async () => {
	const d = new Date().setHours(0, 0, 0, 0);
	const g = new Date(d).setDate(new Date().getDate() + 1);
	return g;
};

const previousThirtyDate = async () => {
	const d = new Date().setHours(0, 0, 0, 0);
	const g = new Date(d).setDate(new Date().getDate() - 30);
	return g;
};

const previousDate = async () => {
	const d = new Date().setHours(23, 59, 59, 59);
	const g = new Date(d).setDate(new Date().getDate() - 1);
	return g;
};

const todaysDate = async () => {
	return moment().subtract(1, "days").endOf('day').toISOString();
};

const timeWithNext24Hours = async () => {
	return new Date(moment().subtract(24, "hour").toISOString());
}

const dateOfPreviousWeek = async () => {
	return new Date((moment().subtract(8, "days")).hours(23).minutes(59).seconds(59).milliseconds(59).toISOString()).getTime();
};

const dateOfBeforeOneWeek = async () => {
	return new Date((moment().subtract(9, "days")).hours(23).minutes(0).seconds(0).milliseconds(0).toISOString()).getTime();
};

const getCurrentFinancialYear = () => {
	let fiscalyear = "";
	let today = new Date();
	if ((today.getMonth() + 1) <= 3) {
		fiscalyear = ((today.getFullYear() - 1).toString()).substr(-2) + ((today.getFullYear()).toString()).substr(-2);
	} else {
		fiscalyear = ((today.getFullYear()).toString()).substr(-2) + ((today.getFullYear() + 1).toString()).substr(-2);
	}
	return fiscalyear;
};

const financialYearWithCustomDate = (params) => {
	let fiscalyear = "";
	let today = new Date(params.created);
	if ((today.getMonth() + 1) <= 3) {
		fiscalyear = ((today.getFullYear() - 1).toString()).substr(-2) + ((today.getFullYear()).toString()).substr(-2);
	} else {
		fiscalyear = ((today.getFullYear()).toString()).substr(-2) + ((today.getFullYear() + 1).toString()).substr(-2);
	}
	return fiscalyear;
};

const createAndroidPushPayload = function (data) {
	let set: any = {};
	const fieldsToFill = ["type", "title", "body", "link", "image", "contentType", "requestId", "orderId", "category", "priority", "sound", "click_action"];

	data.priority = data.priority ? data.priority : "high";
	// data.image = data.image ? data.image : "https://s3.amazonaws.com/appinventiv-development/ustandby/15644684745409Ri3K.png";
	data.contentType = data.image ? "image" : "text"; // video, audio, gif, text
	data.category = "action";
	// data.click_action = "FLUTTER_NOTIFICATION_CLICK";
	set = this.setInsertObject(data, set, fieldsToFill);

	delete data.body;
	delete data.otherData;

	return {
		"data": data
	};

};

const createIOSPushPayload = function (data) {
	let set: any = {};
	const fieldsToFill = ["type", "title", "otherData", "body", "link", "image", "contentType", "requestId", "orderId", "category", "mutableContent", "threadId", "priority", "sound"];

	data.priority = data.priority ? data.priority : "high";
	// data.image = data.image ? data.image : "https://s3.amazonaws.com/appinventiv-development/ustandby/15644684745409Ri3K.png";
	data.contentType = data.image ? "image" : "text"; // video, audio, gif, text
	data.category = "action"; // to show buttons
	data.mutableContent = "1";
	data.threadId = "RichPush";
	set = this.setInsertObject(data, set, fieldsToFill);
	if (set.otherData.otherData) {
		delete set.otherData.otherData;
	}

	return {
		"data": {
			data: set
		},
		"notification": {
			"title": data.title,
			"body": data.body.message,
			"sound": "default",
			"priority": data.priority ? data.priority : "high"
		}
	};

};

const dateToCron = (date: Date) => {
	const seconds = date.getSeconds();
	const minutes = date.getMinutes();
	const hours = date.getHours();
	const dayOfMonth = date.getDate();
	const month = date.getMonth() + 1; // getMonth() returns 0-11, so we add 1
	const dayOfWeek = date.getDay();

	const cronTimeWithSeconds = `${seconds} ${minutes} ${hours} ${dayOfMonth} ${month} * ${dayOfWeek}`;

	return cronTimeWithSeconds
	
}

const get1HourBeforeDate = (date: Date) => {
	const adjustedDate = new Date(date.getTime() - (1 * 60 * 60 * 1000))
	return adjustedDate
}

export {
	createAndroidPushPayload,
	createIOSPushPayload,
	getCurrentFinancialYear,
	financialYearWithCustomDate,
	formatedTimeDateWithZoneSync,
	formatedDateWithZoneSync,
	formatedDateTimeWithZoneSync,
	formatedTimeWithZoneSync,
	verifyEmailFormat,
	setInsertObject,
	unsetInsertObject,
	buildToken,
	genRandomString,
	encryptHashPassword,
	verifyHash,
	toObjectId,
	failActionFunction,
	convertISODateToTimestamp,
	calculateAge,
	convertStringToRegExp,
	convertRegExpToString,
	CryptDataMD5,
	encodeToBase64,
	decodeBase64,
	tinyUrl,
	getRandomOtp,
	isValidEmail,
	stringToBoolean,
	stringReplace,
	isValidMobileNumber,
	smallClean,
	clean,
	convertMillisToEndOfTheDay,
	captalizeFirstLetter,
	convertTimestampToDate,
	convertTimestampToUnixDate,
	convertTimestampToLocalDate,
	convertStringDateToTimestamp,
	excelFilter,
	getDynamicName,
	deleteFiles,
	stringifyNumber,
	makeBaseAuth,
	basicAuthFunction,
	validateLatLong,
	timeConversion,
	generateRandomString,
	isTimeExpired,
	generatePassword,
	userLoginResponse,
	toFixedAmount,
	currentDate,
	nowTimeInMillisecond,
	currentTimeInMillisecond,
	nextDate,
	previousDate,
	dateOfPreviousWeek,
	dateOfBeforeOneWeek,
	formatDateForCSV,
	basePath,
	todaysDate,
	previousThirtyDate,
	timeWithNext24Hours,
	dateToCron,
	get1HourBeforeDate
};