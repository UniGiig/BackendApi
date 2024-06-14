"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userLoginResponse = exports.generatePassword = exports.isTimeExpired = exports.generateRandomString = exports.timeConversion = exports.validateLatLong = exports.basicAuthFunction = exports.makeBaseAuth = exports.stringifyNumber = exports.deleteFiles = exports.getDynamicName = exports.excelFilter = exports.convertStringDateToTimestamp = exports.convertTimestampToLocalDate = exports.convertTimestampToUnixDate = exports.convertTimestampToDate = exports.captalizeFirstLetter = exports.convertMillisToEndOfTheDay = exports.clean = exports.smallClean = exports.isValidMobileNumber = exports.stringReplace = exports.stringToBoolean = exports.isValidEmail = exports.getRandomOtp = exports.tinyUrl = exports.decodeBase64 = exports.encodeToBase64 = exports.CryptDataMD5 = exports.convertRegExpToString = exports.convertStringToRegExp = exports.calculateAge = exports.convertISODateToTimestamp = exports.failActionFunction = exports.toObjectId = exports.verifyHash = exports.encryptHashPassword = exports.genRandomString = exports.buildToken = exports.unsetInsertObject = exports.setInsertObject = exports.verifyEmailFormat = exports.formatedTimeWithZoneSync = exports.formatedDateTimeWithZoneSync = exports.formatedDateWithZoneSync = exports.formatedTimeDateWithZoneSync = exports.financialYearWithCustomDate = exports.getCurrentFinancialYear = exports.createIOSPushPayload = exports.createAndroidPushPayload = void 0;
exports.get1HourBeforeDate = exports.dateToCron = exports.timeWithNext24Hours = exports.previousThirtyDate = exports.todaysDate = exports.basePath = exports.formatDateForCSV = exports.dateOfBeforeOneWeek = exports.dateOfPreviousWeek = exports.previousDate = exports.nextDate = exports.currentTimeInMillisecond = exports.nowTimeInMillisecond = exports.currentDate = exports.toFixedAmount = void 0;
const _ = require("lodash");
// import * as atob from "atob";
// import * as bcrypt from "bcrypt";
const Boom = require("boom");
// import * as btoa from "btoa";
const crypto = require("crypto");
const argon2 = require("argon2");
const generatepassword = require("generate-password");
const MD5 = require("md5");
const moment = require("moment-timezone");
const mongoose = require("mongoose");
const randomstring = require("randomstring");
const path = require("path");
const TinyURL = require("tinyurl");
const validator = require("validator");
const environment_1 = require("../config/environment");
const constant_1 = require("../config/constant");
const TAG = "uni-gig-uploads";
let verifyEmailFormat = function (value) {
    return validator.isEmail(value);
};
exports.verifyEmailFormat = verifyEmailFormat;
const userLoginResponse = (data) => {
    delete data.salt;
    delete data.password;
    delete data.otpCreated;
    delete data.isForgotPassword;
    delete data.otp;
    delete data.hash;
    return data;
};
exports.userLoginResponse = userLoginResponse;
let setInsertObject = function (source, destination, fields) {
    _.each(fields, function (value, index) {
        if (source[value] != null) {
            destination[value] = source[value];
        }
    });
    return destination;
};
exports.setInsertObject = setInsertObject;
const currentDate = async () => {
    const d = new Date().setHours(0, 0, 0, 0);
    const g = new Date(d).setDate(new Date().getDate());
    return g;
};
exports.currentDate = currentDate;
let unsetInsertObject = function (source, destination, fields) {
    _.each(fields, function (value, index) {
        if (!source[value]) {
            destination[value] = "";
        }
    });
    return destination;
};
exports.unsetInsertObject = unsetInsertObject;
let buildToken = function (params) {
    let userObject = {};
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
exports.buildToken = buildToken;
/**
 * generates random string of characters i.e salt
 * @function
 * @param {number} length - Length of the random string.
*/
let genRandomString = function (length) {
    return crypto.randomBytes(Math.ceil(length / 2))
        .toString("hex") /** convert to hexadecimal format */
        .slice(0, length); /** return required number of characters */
};
exports.genRandomString = genRandomString;
let encryptHashPassword = async function (password) {
    // return bcrypt.hashSync(password, salt);
    // let hash = crypto.createHmac("sha512", salt); /** Hashing algorithm sha512 */
    // hash.update(password);
    // return hash.digest("hex");
    try {
        // This will keep the passwrod data in the DB
        // With the tradeoff of making the hash easier to find, it is a lot more secure.
        return await argon2.hash(password, {
            type: argon2.argon2id,
            secret: Buffer.from(environment_1.SERVER.PEPPER)
        });
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.encryptHashPassword = encryptHashPassword;
let verifyHash = async function (password, hash) {
    try {
        const correct = await argon2.verify(hash, password, {
            type: argon2.argon2id,
            secret: Buffer.from(environment_1.SERVER.PEPPER)
        });
        return correct;
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.verifyHash = verifyHash;
let toObjectId = function (_id) {
    return new mongoose.Types.ObjectId(_id);
};
exports.toObjectId = toObjectId;
let failActionFunction = async function (request, h, error) {
    let customErrorMessage = "";
    if (error.name === "ValidationError") {
        customErrorMessage = error.details[0].message;
    }
    else {
        customErrorMessage = error.output.payload.message;
    }
    customErrorMessage = customErrorMessage.replace(/"/g, "");
    customErrorMessage = customErrorMessage.replace("[", "");
    customErrorMessage = customErrorMessage.replace("]", "");
    return Boom.badRequest(customErrorMessage);
};
exports.failActionFunction = failActionFunction;
let convertISODateToTimestamp = function (value) {
    // 2018-12-06T07:28:14.793Z to 1545578721887
    return new Date(value).getTime();
};
exports.convertISODateToTimestamp = convertISODateToTimestamp;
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
exports.calculateAge = calculateAge;
let convertStringToRegExp = function (value) {
    return new RegExp(value);
};
exports.convertStringToRegExp = convertStringToRegExp;
let convertRegExpToString = function (value) {
    return value.source;
};
exports.convertRegExpToString = convertRegExpToString;
let CryptDataMD5 = function (stringToCrypt) {
    return MD5(stringToCrypt);
};
exports.CryptDataMD5 = CryptDataMD5;
let encodeToBase64 = function (value) {
    // return btoa(value);
    return new Buffer(value).toString("base64");
};
exports.encodeToBase64 = encodeToBase64;
let decodeBase64 = function (value) {
    // return atob(value);
    return Buffer.from(value, "base64").toString("ascii");
};
exports.decodeBase64 = decodeBase64;
let tinyUrl = (url) => {
    return new Promise((resolve, reject) => {
        TinyURL.shorten(url, async (response) => {
            resolve(response);
        });
    });
};
exports.tinyUrl = tinyUrl;
let getRandomOtp = async function () {
    return randomstring.generate({ charset: "numeric", length: 6 });
};
exports.getRandomOtp = getRandomOtp;
let isValidEmail = function (email) {
    let pattern = constant_1.CONSTANT.REGEX.EMAIL;
    return new RegExp(pattern).test(email);
};
exports.isValidEmail = isValidEmail;
let stringToBoolean = function (value) {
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
exports.stringToBoolean = stringToBoolean;
let stringReplace = function (value) {
    return value.replace(constant_1.CONSTANT.REGEX.STRING_REPLACE, "");
};
exports.stringReplace = stringReplace;
let isValidMobileNumber = function (value) {
    let pattern = constant_1.CONSTANT.REGEX.MOBILE_NUMBER;
    return new RegExp(pattern).test(value); // countryCode + mobileNo
};
exports.isValidMobileNumber = isValidMobileNumber;
const toFixedAmount = (amount) => {
    return (amount).toFixed(3).slice(0, -1);
};
exports.toFixedAmount = toFixedAmount;
let smallClean = function (object) {
    for (let propName in object) {
        if (object[propName] === null || object[propName] === undefined || object[propName] === "") {
            delete object[propName];
        }
    }
    return object;
};
exports.smallClean = smallClean;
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
exports.clean = clean;
let convertMillisToEndOfTheDay = function (value) {
    // 1545868800000 to 1545955199999
    return value + 86399999;
};
exports.convertMillisToEndOfTheDay = convertMillisToEndOfTheDay;
let captalizeFirstLetter = function (value) {
    return value.charAt(0).toUpperCase() + value.substr(1);
};
exports.captalizeFirstLetter = captalizeFirstLetter;
let convertTimestampToDate = function (value) {
    // 1545868800000 to 01-01-2019
    let year = new Date(value).getFullYear();
    let month = ((new Date(value).getMonth() + 1) < 10) ? "0" + (new Date(value).getMonth() + 1) : (new Date(value).getMonth() + 1);
    let day = (new Date(value).getDate() < 10) ? "0" + new Date(value).getDate() : new Date(value).getDate();
    return day + "-" + month + "-" + year;
};
exports.convertTimestampToDate = convertTimestampToDate;
let convertTimestampToUnixDate = function (value) {
    // 1546281000000 to 31 Dec 2018
    return moment.utc(value).format("DD MMM YYYY");
};
exports.convertTimestampToUnixDate = convertTimestampToUnixDate;
let convertTimestampToLocalDate = function (value) {
    // 1546281000000 to 01 Jan 2019
    return moment(value).format("DD MMM YYYY");
};
exports.convertTimestampToLocalDate = convertTimestampToLocalDate;
let formatDateForCSV = function (value) {
    // 1546281000000 to 01 Jan 2019
    return moment(value).format("DD.MM.YYYY");
};
exports.formatDateForCSV = formatDateForCSV;
let convertStringDateToTimestamp = function (value) {
    // 03 Jun 2011 to 1307039400000
    // 3 Jun 2011 to 1307039400000
    return new Date(value).getTime();
};
exports.convertStringDateToTimestamp = convertStringDateToTimestamp;
let excelFilter = function (fileName) {
    // accept image only
    if (!fileName.toLowerCase().match(/\.(csv|xlsx|xls)$/)) {
        return false;
    }
    return true;
};
exports.excelFilter = excelFilter;
let getDynamicName = function (file) {
    return file.hapi ? (new Date().getTime() + "_" + randomstring.generate(5) + path.extname(file.hapi.filename)) : (new Date().getTime() + "_" + randomstring.generate(5) + path.extname(file.filename));
};
exports.getDynamicName = getDynamicName;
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
exports.deleteFiles = deleteFiles;
let stringifyNumber = function (n) {
    const special = ["zeroth", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelvth", "thirteenth", "fourteenth", "fifteenth", "sixteenth", "seventeenth", "eighteenth", "nineteenth"];
    const deca = ["twent", "thirt", "fourt", "fift", "sixt", "sevent", "eight", "ninet"];
    if (n < 20) {
        return special[n];
    }
    if (n % 10 === 0) {
        return deca[Math.floor(n / 10) - 2] + "ieth";
    }
    return deca[Math.floor(n / 10) - 2] + "y-" + special[n % 10];
};
exports.stringifyNumber = stringifyNumber;
let makeBaseAuth = function (username, password) {
    return new Buffer(username + ":" + password).toString("base64");
};
exports.makeBaseAuth = makeBaseAuth;
let basicAuthFunction = async (access_token) => {
    console.log("BB", access_token);
    const credentials = Buffer.from(access_token, "base64").toString("ascii");
    const [username, password] = credentials.split(":");
    if (username !== password) {
        return false;
    }
    return true;
};
exports.basicAuthFunction = basicAuthFunction;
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
exports.validateLatLong = validateLatLong;
function timeConversion(value) {
    let seconds = Number((value / 1000).toFixed(0));
    let minutes = Number((value / (1000 * 60)).toFixed(0));
    let hours = Number((value / (1000 * 60 * 60)).toFixed(0));
    let days = Number((value / (1000 * 60 * 60 * 24)).toFixed(0));
    if (seconds < 60) {
        return seconds + " Sec";
    }
    else if (minutes < 60) {
        return minutes + " Min";
    }
    else if (hours < 24) {
        return hours + " Hrs";
    }
    else {
        return days + " Days";
    }
}
exports.timeConversion = timeConversion;
function generateRandomString(length) {
    let result = "";
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    const charactersLength = characters.length;
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
}
exports.generateRandomString = generateRandomString;
let isTimeExpired = function (exp) {
    let isTimeExpired = false;
    if (Number(exp) < new Date().getTime()) {
        isTimeExpired = true;
    }
    return isTimeExpired;
};
exports.isTimeExpired = isTimeExpired;
let generatePassword = function (length) {
    return generatepassword.generate({
        length: length ? length : 10,
        numbers: true,
        uppercase: true,
        symbols: true,
        exclude: ",+!*()_-{}[];'`:/\?<>.\"|~",
        strict: true
    });
};
exports.generatePassword = generatePassword;
const formatedTimeDateWithZoneSync = (time) => {
    return moment(time).tz("Asia/Kolkata").format("MMMM Do YYYY, h:mm:ss a");
};
exports.formatedTimeDateWithZoneSync = formatedTimeDateWithZoneSync;
const formatedDateWithZoneSync = (time) => {
    return moment(time).tz("Asia/Kolkata").format("MMM DD YYYY");
};
exports.formatedDateWithZoneSync = formatedDateWithZoneSync;
const formatedDateTimeWithZoneSync = (time) => {
    return moment(time).tz("Asia/Kolkata").format("MMM DD YYYY, h:mm a");
};
exports.formatedDateTimeWithZoneSync = formatedDateTimeWithZoneSync;
const formatedTimeWithZoneSync = (time) => {
    return moment(time).tz("Asia/Kolkata").format("h:mm a");
};
exports.formatedTimeWithZoneSync = formatedTimeWithZoneSync;
const basePath = (filePath) => {
    return path.join(path.dirname(require.main.filename), filePath);
};
exports.basePath = basePath;
const nowTimeInMillisecond = async () => {
    return new Date((moment().add(0, "hours")).seconds(0).milliseconds(0).toISOString()).getTime();
};
exports.nowTimeInMillisecond = nowTimeInMillisecond;
const currentTimeInMillisecond = async () => {
    return new Date((moment().add(1, "hours")).seconds(0).milliseconds(0).toISOString()).getTime();
};
exports.currentTimeInMillisecond = currentTimeInMillisecond;
const nextDate = async () => {
    const d = new Date().setHours(0, 0, 0, 0);
    const g = new Date(d).setDate(new Date().getDate() + 1);
    return g;
};
exports.nextDate = nextDate;
const previousThirtyDate = async () => {
    const d = new Date().setHours(0, 0, 0, 0);
    const g = new Date(d).setDate(new Date().getDate() - 30);
    return g;
};
exports.previousThirtyDate = previousThirtyDate;
const previousDate = async () => {
    const d = new Date().setHours(23, 59, 59, 59);
    const g = new Date(d).setDate(new Date().getDate() - 1);
    return g;
};
exports.previousDate = previousDate;
const todaysDate = async () => {
    return moment().subtract(1, "days").endOf('day').toISOString();
};
exports.todaysDate = todaysDate;
const timeWithNext24Hours = async () => {
    return new Date(moment().subtract(24, "hour").toISOString());
};
exports.timeWithNext24Hours = timeWithNext24Hours;
const dateOfPreviousWeek = async () => {
    return new Date((moment().subtract(8, "days")).hours(23).minutes(59).seconds(59).milliseconds(59).toISOString()).getTime();
};
exports.dateOfPreviousWeek = dateOfPreviousWeek;
const dateOfBeforeOneWeek = async () => {
    return new Date((moment().subtract(9, "days")).hours(23).minutes(0).seconds(0).milliseconds(0).toISOString()).getTime();
};
exports.dateOfBeforeOneWeek = dateOfBeforeOneWeek;
const getCurrentFinancialYear = () => {
    let fiscalyear = "";
    let today = new Date();
    if ((today.getMonth() + 1) <= 3) {
        fiscalyear = ((today.getFullYear() - 1).toString()).substr(-2) + ((today.getFullYear()).toString()).substr(-2);
    }
    else {
        fiscalyear = ((today.getFullYear()).toString()).substr(-2) + ((today.getFullYear() + 1).toString()).substr(-2);
    }
    return fiscalyear;
};
exports.getCurrentFinancialYear = getCurrentFinancialYear;
const financialYearWithCustomDate = (params) => {
    let fiscalyear = "";
    let today = new Date(params.created);
    if ((today.getMonth() + 1) <= 3) {
        fiscalyear = ((today.getFullYear() - 1).toString()).substr(-2) + ((today.getFullYear()).toString()).substr(-2);
    }
    else {
        fiscalyear = ((today.getFullYear()).toString()).substr(-2) + ((today.getFullYear() + 1).toString()).substr(-2);
    }
    return fiscalyear;
};
exports.financialYearWithCustomDate = financialYearWithCustomDate;
const createAndroidPushPayload = function (data) {
    let set = {};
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
exports.createAndroidPushPayload = createAndroidPushPayload;
const createIOSPushPayload = function (data) {
    let set = {};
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
exports.createIOSPushPayload = createIOSPushPayload;
const dateToCron = (date) => {
    const seconds = date.getSeconds();
    const minutes = date.getMinutes();
    const hours = date.getHours();
    const dayOfMonth = date.getDate();
    const month = date.getMonth() + 1; // getMonth() returns 0-11, so we add 1
    const dayOfWeek = date.getDay();
    const cronTimeWithSeconds = `${seconds} ${minutes} ${hours} ${dayOfMonth} ${month} * ${dayOfWeek}`;
    return cronTimeWithSeconds;
};
exports.dateToCron = dateToCron;
const get1HourBeforeDate = (date) => {
    const adjustedDate = new Date(date.getTime() - (1 * 60 * 60 * 1000));
    return adjustedDate;
};
exports.get1HourBeforeDate = get1HourBeforeDate;
//# sourceMappingURL=appUtils.js.map