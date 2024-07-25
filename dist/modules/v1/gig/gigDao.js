"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gigDao = exports.GigDao = void 0;
const base_1 = require("../base");
const mongoose_1 = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config");
class GigDao extends base_1.BaseDao {
    constructor() {
        super(...arguments);
        this.projectUser = { firstName: 1, lastName: 1, email: 1, isVirtual: 1, isInPerson: 1, address: 1, mobileNo: 1, profilePicture: 1, aboutYourSelf: 1, pushNotificationKey: 1, isPushNotification: 1 };
    }
    async addGig(params) {
        delete params._id;
        params.isEndDate = false;
        if (params.recurringType == config.CONSTANT.RECURRING_TYPE.ONETIME) {
            if (params.isDateTimeFlexible === false) {
                params.isEndDate = true;
            }
        }
        return await this.save("gigs", Object.assign(Object.assign({}, params), { userId: params.userData._id }));
    }
    async rescheduleGig(params) {
        return await this.updateOne("gigs", {
            _id: params.gigId
        }, {
            dateTime: params.dateTime,
            endDateTime: params.endDateTime,
        }, {});
    }
    async cancelGig(params) {
        try {
            const query = {};
            query._id = params.Id;
            const update = {};
            update.status = config.CONSTANT.GIG_STATUS.CANCELLED;
            update.reason = params.reason;
            return await this.findOneAndUpdate("studentGigs", query, update, { new: true });
        }
        catch (err) {
            throw err;
        }
    }
    async updateGigAsActive(params) {
        try {
            const query = {};
            query._id = params.gigId;
            return await this.findOneAndUpdate("gigs", query, { status: config.CONSTANT.GIG_STATUS.ACTIVE }, { new: true });
        }
        catch (err) {
            throw err;
        }
    }
    async unlistGig(params) {
        try {
            const query = {};
            query._id = params.Id;
            const update = {};
            update.status = config.CONSTANT.GIG_STATUS.UNLIST;
            return await this.findOneAndUpdate("gigs", query, update, { new: true });
        }
        catch (err) {
            throw err;
        }
    }
    async closeGig(params) {
        try {
            const query = {};
            query._id = params.Id;
            const update = {};
            update.status = config.CONSTANT.GIG_STATUS.CLOSED;
            return await this.findOneAndUpdate("gigs", query, update, { new: true });
        }
        catch (err) {
            throw err;
        }
    }
    async updateGigAsComplete(params) {
        try {
            const query = {};
            query._id = params.Id;
            const update = {};
            update.status = config.CONSTANT.GIG_STATUS.COMPLETED;
            return await this.findOneAndUpdate("gigs", query, update, { new: true });
        }
        catch (err) {
            throw err;
        }
    }
    async findScheduledGigsForStudent(params) {
        try {
            const query = {};
            query.gigId = params.Id;
            query.status = config.CONSTANT.GIG_STATUS.SCHEDULED;
            // const update: any = {};
            // update.status = config.CONSTANT.GIG_STATUS.SCHEDULED;
            return await this.findLean("studentGigs", query, {}, {});
        }
        catch (err) {
            throw err;
        }
    }
    async updateStudentSchduledGigsAsCompleted(params) {
        try {
            const query = {};
            query._id = params.Id;
            const update = {};
            update.status = config.CONSTANT.GIG_STATUS.COMPLETED;
            return await this.findOneAndUpdate("studentGigs", query, update, { new: true });
        }
        catch (err) {
            throw err;
        }
    }
    async updateGig(params) {
        try {
            const query = {};
            query._id = params.Id;
            return await this.findOneAndUpdate("gigs", query, params, { new: true });
        }
        catch (err) {
            throw err;
        }
    }
    async getGigById(params, isActive = false) {
        try {
            const query = {};
            query._id = params.Id;
            if (isActive) {
                query.status = { $eq: config.CONSTANT.GIG_STATUS.ACTIVE };
            }
            else {
                query.status = { $ne: config.CONSTANT.GIG_STATUS.DELETED };
            }
            return await this.findOneLean("gigs", query, {}, {});
        }
        catch (err) {
            throw err;
        }
    }
    async getGigDetailsById(params) {
        try {
            const query = {};
            query._id = params.Id;
            return await this.findOneLean("gigs", query, {}, {});
        }
        catch (err) {
            throw err;
        }
    }
    async getStudentGigById(params, isActive = false) {
        try {
            const query = {};
            query._id = params.Id;
            return await this.findOneLean("studentGigs", query, {}, {});
        }
        catch (err) {
            throw err;
        }
    }
    async getStudentScheduledGigById(params, isActive = false) {
        try {
            const query = {};
            query.gigId = params.Id;
            query.status = config.CONSTANT.GIG_STATUS.SCHEDULED;
            return await this.findOneLean("studentGigs", query, {}, {});
        }
        catch (err) {
            throw err;
        }
    }
    async getGigs(params) {
        let gigs;
        if (params.id) {
            // gigs = await this.findOne('gigs', {_id: params.id}, {}, {}, '')
            gigs = await this.findOne('gigs', { _id: params.id }, {}, {}, {
                path: 'userId',
                select: '_id firstName'
            });
            console.log(gigs);
            gigs = Array(gigs);
        }
        else {
            gigs = await this.findLean('gigs', {}, {}, {});
        }
        gigs = gigs.map(data => {
            if (data.isShowMobileNo) {
                delete data.mobileNo;
            }
            if (!data.isPriceNegotiable) {
                delete data.price;
            }
            if (!data.isShowLocation) {
                delete data.address;
            }
            return data;
        });
        return gigs;
    }
    async studentGigsList(params) {
        try {
            const aggPipe = [];
            const todaysDate = await appUtils.todaysDate();
            const nextDay = await appUtils.nextDate();
            const match = { status: { $eq: config.CONSTANT.GIG_STATUS.ACTIVE } };
            const matchTwo = {};
            if (params.id) {
                match._id = {
                    _id: new mongoose_1.default.Types.ObjectId(params.id)
                };
            }
            if (params.search) {
                match["$or"] = [
                    { "title": { "$regex": params.search, "$options": "mi" } }
                ];
            }
            if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                match.userId = new mongoose_1.default.Types.ObjectId(params.userData._id);
            }
            if (params === null || params === void 0 ? void 0 : params.isVirtual) {
                match.isVirtual = true;
                match.isInPerson = false;
            }
            if (params === null || params === void 0 ? void 0 : params.isInPerson) {
                match.isVirtual = false;
                match.isInPerson = true;
            }
            if ((params === null || params === void 0 ? void 0 : params.isVirtual) && (params === null || params === void 0 ? void 0 : params.isInPerson)) {
                match.isVirtual = true;
                match.isInPerson = true;
            }
            aggPipe.push({
                $match: match
            });
            // aggPipe.push({
            //     $addFields: {
            //         endTime:
            //         {
            //             $cond: { if: { $eq: ["$isEndDate", true] }, then: "$endDateTime", else: new Date(nextDay) }
            //         }
            //     }
            // });
            // if (params.gigType == config.CONSTANT.GIG_LIST_TYPE.PAST) {
            //     matchTwo.status = { $eq: config.CONSTANT.GIG_STATUS.SCHEDULED };
            //     matchTwo.endDateTime = { $lt: new Date(todaysDate) };
            // } else if (params.gigType == config.CONSTANT.GIG_LIST_TYPE.SCHEDULED) {
            //     // match.endDateTime = { $gte: new Date(todaysDate) };
            //     matchTwo.status = { $eq: config.CONSTANT.GIG_STATUS.SCHEDULED }
            // } else if (params.gigType == config.CONSTANT.GIG_LIST_TYPE.REQUESTS) {
            //     // match.endDateTime = { $gte: new Date(todaysDate) };
            //     matchTwo.status = { $ne: config.CONSTANT.GIG_STATUS.SCHEDULED }
            //     //match.appliedUsers = { $gt: 0 }
            // } else if (!params.gigType && params.userData.userType === config.CONSTANT.USER_TYPES.student) {
            //     matchTwo.endTime = { $gte: new Date(todaysDate) };
            // }
            // aggPipe.push({
            //     $match: matchTwo
            // });
            aggPipe.push({
                $lookup: {
                    from: "users",
                    let: { userId: "$userId" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$_id", "$$userId"] }
                                    ]
                                }
                            }
                        },
                        {
                            $project: this.projectUser
                        }
                    ],
                    as: "client"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$client",
                    preserveNullAndEmptyArrays: true
                }
            });
            aggPipe.push({
                $lookup: {
                    from: "studentgigs",
                    let: { gigId: "$_id" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$gigId", "$$gigId"] },
                                        { "$eq": ["$status", config.CONSTANT.GIG_STATUS.APPLIED] },
                                    ]
                                }
                            }
                        }
                    ],
                    as: "appliedGigs"
                }
            });
            aggPipe.push({
                $addFields: {
                    appliedUsers: { $cond: { if: { $isArray: "$appliedGigs" }, then: { $size: "$appliedGigs" }, else: 0 } }
                }
            });
            aggPipe.push({
                $lookup: {
                    from: "studentgigs",
                    let: { gigId: "$_id", userId: new mongoose_1.default.Types.ObjectId(params.userData._id) },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$gigId", "$$gigId"] },
                                        { "$eq": ["$userId", "$$userId"] },
                                        { "$eq": ["$status", config.CONSTANT.GIG_STATUS.APPLIED] },
                                    ]
                                }
                            }
                        }
                    ],
                    as: "userAppliedGigs"
                }
            });
            aggPipe.push({
                $addFields: {
                    isUserApplied: { $cond: { if: { $isArray: "$userAppliedGigs" }, then: { $size: "$userAppliedGigs" }, else: 0 } }
                }
            });
            aggPipe.push({
                $lookup: {
                    from: "studentgigs",
                    let: { gigId: "$_id", userId: new mongoose_1.default.Types.ObjectId(params.userData._id) },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$gigId", "$$gigId"] },
                                        { "$eq": ["$userId", "$$userId"] },
                                        { "$eq": ["$status", config.CONSTANT.GIG_STATUS.CANCELLED] },
                                    ]
                                }
                            }
                        }
                    ],
                    as: "userCancelledGigs"
                }
            });
            aggPipe.push({
                $addFields: {
                    isUserCancelled: { $cond: { if: { $isArray: "$userCancelledGigs" }, then: { $size: "$userCancelledGigs" }, else: 0 } }
                }
            });
            aggPipe.push({
                $project: {
                    appliedGigs: 0,
                    userAppliedGigs: 0,
                    userCancelledGigs: 0
                }
            });
            aggPipe.push({
                $sort: {
                    createdAt: -1
                }
            });
            return await this.paginate("gigs", aggPipe, params.limit, params.pageNo);
        }
        catch (err) {
            throw err;
        }
    }
    async getClientActiveGigs(params) {
        try {
            const aggPipe = [];
            const match = { status: config.CONSTANT.GIG_STATUS.ACTIVE };
            if (params.id) {
                match._id = {
                    _id: new mongoose_1.default.Types.ObjectId(params.id)
                };
            }
            if (params.search) {
                match["$or"] = [
                    { "title": { "$regex": params.search, "$options": "mi" } }
                ];
            }
            if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                match.userId = new mongoose_1.default.Types.ObjectId(params.userData._id);
            }
            if (params === null || params === void 0 ? void 0 : params.isVirtual) {
                match.isVirtual = true;
                match.isInPerson = false;
            }
            if (params === null || params === void 0 ? void 0 : params.isInPerson) {
                match.isVirtual = false;
                match.isInPerson = true;
            }
            if ((params === null || params === void 0 ? void 0 : params.isVirtual) && (params === null || params === void 0 ? void 0 : params.isInPerson)) {
                match.isVirtual = true;
                match.isInPerson = true;
            }
            aggPipe.push({
                $match: match
            });
            aggPipe.push({
                $lookup: {
                    from: "studentgigs",
                    let: { gigId: "$_id" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$gigId", "$$gigId"] }
                                    ]
                                }
                            }
                        }
                    ],
                    as: "appliedGigs"
                }
            });
            aggPipe.push({
                $addFields: {
                    appliedUsers: { $cond: { if: { $isArray: "$appliedGigs" }, then: { $size: "$appliedGigs" }, else: 0 } }
                }
            });
            aggPipe.push({
                $project: {
                    appliedGigs: 0
                }
            });
            aggPipe.push({
                $sort: {
                    createdAt: -1
                }
            });
            return await this.paginate("gigs", aggPipe, params.limit, params.pageNo);
        }
        catch (err) {
            throw err;
        }
    }
    async getClientUnlistGigs(params) {
        try {
            const aggPipe = [];
            const match = { status: config.CONSTANT.GIG_STATUS.UNLIST };
            if (params.id) {
                match._id = {
                    _id: new mongoose_1.default.Types.ObjectId(params.id)
                };
            }
            if (params.search) {
                match["$or"] = [
                    { "title": { "$regex": params.search, "$options": "mi" } }
                ];
            }
            if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                match.userId = new mongoose_1.default.Types.ObjectId(params.userData._id);
            }
            if (params === null || params === void 0 ? void 0 : params.isVirtual) {
                match.isVirtual = true;
                match.isInPerson = false;
            }
            if (params === null || params === void 0 ? void 0 : params.isInPerson) {
                match.isVirtual = false;
                match.isInPerson = true;
            }
            if ((params === null || params === void 0 ? void 0 : params.isVirtual) && (params === null || params === void 0 ? void 0 : params.isInPerson)) {
                match.isVirtual = true;
                match.isInPerson = true;
            }
            aggPipe.push({
                $match: match
            });
            aggPipe.push({
                $lookup: {
                    from: "studentgigs",
                    let: { gigId: "$_id" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$gigId", "$$gigId"] }
                                    ]
                                }
                            }
                        }
                    ],
                    as: "appliedGigs"
                }
            });
            aggPipe.push({
                $addFields: {
                    appliedUsers: { $cond: { if: { $isArray: "$appliedGigs" }, then: { $size: "$appliedGigs" }, else: 0 } }
                }
            });
            aggPipe.push({
                $project: {
                    appliedGigs: 0
                }
            });
            aggPipe.push({
                $sort: {
                    createdAt: -1
                }
            });
            return await this.paginate("gigs", aggPipe, params.limit, params.pageNo);
        }
        catch (err) {
            throw err;
        }
    }
    async getApplicantsList(params) {
        try {
            const aggPipe = [];
            const match = {
                gigId: new mongoose_1.default.Types.ObjectId(params.Id),
                status: { $in: [config.CONSTANT.GIG_STATUS.APPLIED, config.CONSTANT.GIG_STATUS.HIRED, config.CONSTANT.GIG_STATUS.SCHEDULED] }
            };
            aggPipe.push({
                $match: match
            });
            return await this.aggregate("studentGigs", aggPipe, {});
        }
        catch (err) {
            throw err;
        }
    }
    async getClientScheduledGigs(params) {
        try {
            const aggPipe = [];
            const match = { status: { $in: [config.CONSTANT.GIG_STATUS.SCHEDULED, config.CONSTANT.GIG_STATUS.UNLIST] } };
            if (params.id) {
                match._id = {
                    _id: new mongoose_1.default.Types.ObjectId(params.id)
                };
            }
            if (params.search) {
                match["$or"] = [
                    { "title": { "$regex": params.search, "$options": "mi" } }
                ];
            }
            if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                match.userId = new mongoose_1.default.Types.ObjectId(params.userData._id);
            }
            if (params === null || params === void 0 ? void 0 : params.isVirtual) {
                match.isVirtual = true;
                match.isInPerson = false;
            }
            if (params === null || params === void 0 ? void 0 : params.isInPerson) {
                match.isVirtual = false;
                match.isInPerson = true;
            }
            if ((params === null || params === void 0 ? void 0 : params.isVirtual) && (params === null || params === void 0 ? void 0 : params.isInPerson)) {
                match.isVirtual = true;
                match.isInPerson = true;
            }
            aggPipe.push({
                $match: match
            });
            aggPipe.push({
                $lookup: {
                    from: "studentgigs",
                    let: { gigId: "$_id" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$gigId", "$$gigId"] },
                                        { "$eq": ["$status", config.CONSTANT.GIG_STATUS.SCHEDULED] }
                                    ]
                                }
                            }
                        }
                    ],
                    as: "appliedGigs"
                }
            });
            aggPipe.push({
                $addFields: {
                    scheduledUser: { $cond: { if: { $isArray: "$appliedGigs" }, then: { $size: "$appliedGigs" }, else: 0 } }
                }
            });
            aggPipe.push({
                $match: {
                    scheduledUser: { $gt: 0 }
                }
            });
            aggPipe.push({
                $project: {
                    appliedGigs: 0
                }
            });
            aggPipe.push({
                $lookup: {
                    from: "users",
                    let: { userId: "$userId" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$_id", "$$userId"] }
                                    ]
                                }
                            }
                        },
                        {
                            $project: this.projectUser
                        }
                    ],
                    as: "client"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$client",
                    preserveNullAndEmptyArrays: true
                }
            });
            aggPipe.push({
                $lookup: {
                    from: "studentgigs",
                    let: { gigId: "$_id" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$gigId", "$$gigId"] },
                                        { "$eq": ["$status", config.CONSTANT.GIG_STATUS.SCHEDULED] },
                                    ]
                                }
                            }
                        },
                        {
                            $lookup: {
                                from: "users",
                                let: { userId: "$userId" },
                                pipeline: [
                                    {
                                        "$match": {
                                            "$expr": {
                                                "$and": [
                                                    { "$eq": ["$_id", "$$userId"] }
                                                ]
                                            }
                                        }
                                    }
                                ],
                                as: "user"
                            }
                        },
                        {
                            $unwind: {
                                path: "$user",
                                preserveNullAndEmptyArrays: true
                            }
                        },
                        {
                            $addFields: { applicationId: "$_id" }
                        },
                        { $replaceRoot: { newRoot: { $mergeObjects: ["$$ROOT", "$user"] } } },
                        { $project: Object.assign({ applicationId: 1 }, this.projectUser) }
                    ],
                    as: "students"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$students",
                    preserveNullAndEmptyArrays: true
                }
            });
            aggPipe.push({
                $sort: {
                    createdAt: -1
                }
            });
            return await this.paginate("gigs", aggPipe, params.limit, params.pageNo);
        }
        catch (err) {
            throw err;
        }
    }
    async clientGigRequests(params) {
        try {
            const aggPipe = [];
            const match = { status: { $nin: [config.CONSTANT.GIG_STATUS.COMPLETED, config.CONSTANT.GIG_STATUS.EXPIRED, config.CONSTANT.GIG_STATUS.CLOSED, config.CONSTANT.GIG_STATUS.CANCELLED] } };
            if (params.id) {
                match._id = {
                    _id: new mongoose_1.default.Types.ObjectId(params.id)
                };
            }
            if (params.search) {
                match["$or"] = [
                    { "title": { "$regex": params.search, "$options": "mi" } }
                ];
            }
            if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                match.userId = new mongoose_1.default.Types.ObjectId(params.userData._id);
            }
            if (params === null || params === void 0 ? void 0 : params.isVirtual) {
                match.isVirtual = true;
                match.isInPerson = false;
            }
            if (params === null || params === void 0 ? void 0 : params.isInPerson) {
                match.isVirtual = false;
                match.isInPerson = true;
            }
            if ((params === null || params === void 0 ? void 0 : params.isVirtual) && (params === null || params === void 0 ? void 0 : params.isInPerson)) {
                match.isVirtual = true;
                match.isInPerson = true;
            }
            aggPipe.push({
                $match: match
            });
            aggPipe.push({
                $lookup: {
                    from: "studentgigs",
                    let: { gigId: "$_id" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$gigId", "$$gigId"] }
                                    ]
                                }
                            }
                        }
                    ],
                    as: "appliedGigs"
                }
            });
            aggPipe.push({
                $addFields: {
                    appliedUsers: { $cond: { if: { $isArray: "$appliedGigs" }, then: { $size: "$appliedGigs" }, else: 0 } }
                }
            });
            aggPipe.push({
                $project: {
                    appliedGigs: 0
                }
            });
            // Comented for temporary fix
            // aggPipe.push({
            //     $match: {
            //         appliedUsers: { $gt: 0 }
            //     }
            // });
            aggPipe.push({
                $sort: {
                    createdAt: -1
                }
            });
            return await this.paginate("gigs", aggPipe, params.limit, params.pageNo);
        }
        catch (err) {
            throw err;
        }
    }
    async getScheduledGigsForClient(params) {
        try {
            const aggPipe = [];
            const match = { status: { $nin: [config.CONSTANT.GIG_STATUS.COMPLETED, config.CONSTANT.GIG_STATUS.CLOSED, config.CONSTANT.GIG_STATUS.EXPIRED] } };
            if (params.id) {
                match._id = {
                    _id: new mongoose_1.default.Types.ObjectId(params.id)
                };
            }
            if (params.search) {
                match["$or"] = [
                    { "title": { "$regex": params.search, "$options": "mi" } }
                ];
            }
            if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                match.userId = new mongoose_1.default.Types.ObjectId(params.userData._id);
            }
            if (params === null || params === void 0 ? void 0 : params.isVirtual) {
                match.isVirtual = true;
                match.isInPerson = false;
            }
            if (params === null || params === void 0 ? void 0 : params.isInPerson) {
                match.isVirtual = false;
                match.isInPerson = true;
            }
            if ((params === null || params === void 0 ? void 0 : params.isVirtual) && (params === null || params === void 0 ? void 0 : params.isInPerson)) {
                match.isVirtual = true;
                match.isInPerson = true;
            }
            aggPipe.push({
                $match: match
            });
            aggPipe.push({
                $lookup: {
                    from: "studentgigs",
                    let: { gigId: "$_id" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$gigId", "$$gigId"] },
                                        { "$eq": ["$status", config.CONSTANT.GIG_STATUS.SCHEDULED] }
                                    ]
                                }
                            }
                        }
                    ],
                    as: "appliedGigs"
                }
            });
            aggPipe.push({
                $addFields: {
                    scheduledUser: { $cond: { if: { $isArray: "$appliedGigs" }, then: { $size: "$appliedGigs" }, else: 0 } }
                }
            });
            aggPipe.push({
                $match: {
                    scheduledUser: { $gt: 0 }
                }
            });
            aggPipe.push({
                $project: {
                    appliedGigs: 0
                }
            });
            aggPipe.push({
                $lookup: {
                    from: "users",
                    let: { userId: "$userId" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$_id", "$$userId"] }
                                    ]
                                }
                            }
                        },
                        {
                            $project: this.projectUser
                        }
                    ],
                    as: "client"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$client",
                    preserveNullAndEmptyArrays: true
                }
            });
            aggPipe.push({
                $lookup: {
                    from: "studentgigs",
                    let: { gigId: "$_id" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$gigId", "$$gigId"] },
                                        { "$eq": ["$status", config.CONSTANT.GIG_STATUS.SCHEDULED] }
                                    ]
                                }
                            }
                        },
                        {
                            $lookup: {
                                from: "users",
                                let: { userId: "$userId" },
                                pipeline: [
                                    {
                                        "$match": {
                                            "$expr": {
                                                "$and": [
                                                    { "$eq": ["$_id", "$$userId"] }
                                                ]
                                            }
                                        }
                                    }
                                ],
                                as: "user"
                            }
                        },
                        {
                            $unwind: {
                                path: "$user",
                                preserveNullAndEmptyArrays: true
                            }
                        },
                        {
                            $addFields: { applicationId: "$_id" }
                        },
                        { $replaceRoot: { newRoot: { $mergeObjects: ["$$ROOT", "$user"] } } },
                        { $project: Object.assign({ applicationId: 1 }, this.projectUser) }
                    ],
                    as: "students"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$students",
                    preserveNullAndEmptyArrays: true
                }
            });
            aggPipe.push({
                $sort: {
                    updatedAt: -1
                }
            });
            return await this.paginate("gigs", aggPipe, params.limit, params.pageNo);
        }
        catch (err) {
            throw err;
        }
    }
    async clientPastGigs(params) {
        try {
            const aggPipe = [];
            const match = {
                status: {
                    $in: [config.CONSTANT.GIG_STATUS.UNLIST,
                        config.CONSTANT.GIG_STATUS.PAST,
                        config.CONSTANT.GIG_STATUS.COMPLETED,
                        config.CONSTANT.GIG_STATUS.ACTIVE,
                        config.CONSTANT.GIG_STATUS.EXPIRED
                    ]
                }
            };
            if (params.id) {
                match._id = {
                    _id: new mongoose_1.default.Types.ObjectId(params.id)
                };
            }
            if (params.search) {
                match["$or"] = [
                    { "title": { "$regex": params.search, "$options": "mi" } }
                ];
            }
            if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                match.userId = new mongoose_1.default.Types.ObjectId(params.userData._id);
            }
            if (params === null || params === void 0 ? void 0 : params.isVirtual) {
                match.isVirtual = true;
                match.isInPerson = false;
            }
            if (params === null || params === void 0 ? void 0 : params.isInPerson) {
                match.isVirtual = false;
                match.isInPerson = true;
            }
            if ((params === null || params === void 0 ? void 0 : params.isVirtual) && (params === null || params === void 0 ? void 0 : params.isInPerson)) {
                match.isVirtual = true;
                match.isInPerson = true;
            }
            aggPipe.push({
                $match: match
            });
            aggPipe.push({
                $lookup: {
                    from: "studentgigs",
                    let: { gigId: "$_id" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$gigId", "$$gigId"] }
                                    ]
                                }
                            }
                        }
                    ],
                    as: "appliedGigs"
                }
            });
            aggPipe.push({
                $addFields: {
                    appliedUsers: { $cond: { if: { $isArray: "$appliedGigs" }, then: { $size: "$appliedGigs" }, else: 0 } }
                }
            });
            aggPipe.push({
                $lookup: {
                    from: "studentgigs",
                    let: { gigId: "$_id" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$gigId", "$$gigId"] },
                                        { "$in": ["$status", [
                                                    config.CONSTANT.GIG_STATUS.COMPLETED,
                                                    // TODO: Any reason we want to show cancelled gigs in client past section? 
                                                    config.CONSTANT.GIG_STATUS.CANCELLED,
                                                    // config.CONSTANT.GIG_STATUS.SCHEDULED
                                                ]] }
                                    ]
                                }
                            }
                        },
                        {
                            $lookup: {
                                from: "users",
                                let: { userId: "$userId" },
                                pipeline: [
                                    {
                                        "$match": {
                                            "$expr": {
                                                "$and": [
                                                    { "$eq": ["$_id", "$$userId"] }
                                                ]
                                            }
                                        }
                                    }
                                ],
                                as: "user"
                            }
                        },
                        {
                            $unwind: {
                                path: "$user",
                                preserveNullAndEmptyArrays: true
                            }
                        },
                        {
                            $addFields: { applicationId: "$_id", hiringStatus: "$status" }
                        },
                        { $replaceRoot: { newRoot: { $mergeObjects: ["$$ROOT", "$user"] } } },
                        { $project: Object.assign({ applicationId: 1, hiringStatus: 1 }, this.projectUser) }
                    ],
                    as: "hiredStudent"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$hiredStudent",
                    preserveNullAndEmptyArrays: false
                }
            });
            aggPipe.push({
                $lookup: {
                    from: "reviewgigs",
                    let: { gigId: "$_id", clientId: "$userId" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$gigId", "$$gigId"] },
                                        { "$eq": ["$clientId", "$$clientId"] }
                                    ]
                                }
                            }
                        }
                    ],
                    as: "review"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$review",
                    preserveNullAndEmptyArrays: true
                }
            });
            aggPipe.push({
                $addFields: {
                    review: { $ifNull: ["$review", {}] },
                    hiredStudent: { $ifNull: ["$hiredStudent", {}] },
                }
            });
            aggPipe.push({
                $project: {
                    appliedGigs: 0
                }
            });
            aggPipe.push({
                $sort: {
                    createdAt: -1
                }
            });
            return await this.paginate("gigs", aggPipe, params.limit, params.pageNo);
        }
        catch (err) {
            throw err;
        }
    }
    async gigsList(params) {
        try {
            const aggPipe = [];
            const todaysDate = await appUtils.todaysDate();
            const nextDay = await appUtils.nextDate();
            const match = {};
            const matchTwo = {};
            if (params.id) {
                match._id = {
                    _id: new mongoose_1.default.Types.ObjectId(params.id)
                };
            }
            if (params.search) {
                match["$or"] = [
                    { "title": { "$regex": params.search, "$options": "mi" } }
                ];
            }
            if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                match.userId = new mongoose_1.default.Types.ObjectId(params.userData._id);
            }
            if (params === null || params === void 0 ? void 0 : params.isVirtual) {
                match.isVirtual = true;
                match.isInPerson = false;
            }
            if (params === null || params === void 0 ? void 0 : params.isInPerson) {
                match.isVirtual = false;
                match.isInPerson = true;
            }
            if ((params === null || params === void 0 ? void 0 : params.isVirtual) && (params === null || params === void 0 ? void 0 : params.isInPerson)) {
                match.isVirtual = true;
                match.isInPerson = true;
            }
            aggPipe.push({
                $match: match
            });
            aggPipe.push({
                $addFields: {
                    endTime: {
                        $cond: { if: { $eq: ["$isEndDate", true] }, then: "$endDateTime", else: new Date(nextDay) }
                    },
                    gigId: "$_id"
                }
            });
            if (params.gigType == config.CONSTANT.GIG_LIST_TYPE.PAST) {
                matchTwo.status = { $eq: config.CONSTANT.GIG_STATUS.UNLIST };
                matchTwo.endDateTime = { $lt: new Date(todaysDate) };
            }
            else if (params.gigType == config.CONSTANT.GIG_LIST_TYPE.SCHEDULED) {
                // match.endDateTime = { $gte: new Date(todaysDate) };
                matchTwo.status = { $eq: config.CONSTANT.GIG_STATUS.UNLIST };
            }
            else if (params.gigType == config.CONSTANT.GIG_LIST_TYPE.REQUESTS) {
                // match.endDateTime = { $gte: new Date(todaysDate) };
                matchTwo.status = { $ne: config.CONSTANT.GIG_STATUS.UNLIST };
                //match.appliedUsers = { $gt: 0 }
            }
            else if (!params.gigType && params.userData.userType === config.CONSTANT.USER_TYPES.student) {
                matchTwo.endTime = { $gte: new Date(todaysDate) };
            }
            aggPipe.push({
                $match: matchTwo
            });
            aggPipe.push({
                $lookup: {
                    from: "users",
                    let: { userId: "$userId" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$_id", "$$userId"] }
                                    ]
                                }
                            }
                        },
                        {
                            $project: this.projectUser
                        }
                    ],
                    as: "client"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$client",
                    preserveNullAndEmptyArrays: true
                }
            });
            aggPipe.push({
                $lookup: {
                    from: "studentgigs",
                    let: { gigId: "$gigId" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$gigId", "$$gigId"] }
                                    ]
                                }
                            }
                        },
                        {
                            $lookup: {
                                from: "users",
                                let: { userId: "$userId" },
                                pipeline: [
                                    {
                                        "$match": {
                                            "$expr": {
                                                "$and": [
                                                    { "$eq": ["$_id", "$$userId"] }
                                                ]
                                            }
                                        }
                                    }
                                ],
                                as: "user"
                            }
                        },
                        {
                            $unwind: {
                                path: "$user",
                                preserveNullAndEmptyArrays: true
                            }
                        },
                        { $replaceRoot: { newRoot: { $mergeObjects: ["$$ROOT", "$user"] } } },
                        { $project: this.projectUser }
                    ],
                    as: "students"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$students",
                    preserveNullAndEmptyArrays: true
                }
            });
            aggPipe.push({
                $lookup: {
                    from: "studentgigs",
                    let: { gigId: "$gigId" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$gigId", "$$gigId"] }
                                    ]
                                }
                            }
                        }
                    ],
                    as: "appliedGigs"
                }
            });
            aggPipe.push({
                $addFields: {
                    appliedUsers: { $cond: { if: { $isArray: "$appliedGigs" }, then: { $size: "$appliedGigs" }, else: 0 } },
                    _id: "$gigId"
                }
            });
            aggPipe.push({
                $project: {
                    appliedGigs: 0
                }
            });
            aggPipe.push({
                $sort: {
                    createdAt: -1
                }
            });
            return await this.paginate("gigs", aggPipe, params.limit, params.pageNo);
        }
        catch (err) {
            throw err;
        }
    }
    async getStudentPastGigsList(params) {
        try {
            const aggPipe = [];
            const match = {};
            aggPipe.push({ $match: {
                    userId: new mongoose_1.default.Types.ObjectId(params.userData._id),
                    status: { $nin: [config.CONSTANT.GIG_STATUS.APPLIED, config.CONSTANT.GIG_STATUS.SCHEDULED] }
                } });
            aggPipe.push({ $project: { applyStatus: "$status", studentUserId: "$userId", gigId: 1 } });
            aggPipe.push({
                $lookup: {
                    from: "gigs",
                    let: { gigId: "$gigId" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$_id", "$$gigId"] }
                                    ]
                                }
                            }
                        }
                    ],
                    as: "gigs"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$gigs",
                    preserveNullAndEmptyArrays: true
                }
            });
            aggPipe.push({ $replaceRoot: { newRoot: { $mergeObjects: ["$$ROOT", "$gigs"] } } });
            match['$or'] = [
                { status: { $in: [config.CONSTANT.GIG_STATUS.EXPIRED, config.CONSTANT.GIG_STATUS.CLOSED, config.CONSTANT.GIG_STATUS.COMPLETED, config.CONSTANT.GIG_STATUS.CANCELLED] } },
                { applyStatus: { $in: [config.CONSTANT.GIG_STATUS.COMPLETED, config.CONSTANT.GIG_STATUS.CANCELLED] } }
            ];
            aggPipe.push({
                $match: match
            });
            aggPipe.push({
                $lookup: {
                    from: "users",
                    let: { userId: "$userId" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$_id", "$$userId"] }
                                    ]
                                }
                            }
                        },
                        {
                            $project: this.projectUser
                        }
                    ],
                    as: "client"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$client",
                    preserveNullAndEmptyArrays: true
                }
            });
            if (params.search) {
                aggPipe.push({
                    $match: {
                        "$or": [
                            { "title": { "$regex": params.search, "$options": "mi" } }
                        ]
                    }
                });
            }
            aggPipe.push({
                $lookup: {
                    from: "studentgigs",
                    let: { gigId: "$_id", studentUserId: "$studentUserId" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$gigId", "$$gigId"] },
                                        { "$eq": ["$userId", "$$studentUserId"] }
                                    ]
                                }
                            }
                        },
                        {
                            $lookup: {
                                from: "users",
                                let: { userId: "$userId" },
                                pipeline: [
                                    {
                                        "$match": {
                                            "$expr": {
                                                "$and": [
                                                    { "$eq": ["$_id", "$$userId"] }
                                                ]
                                            }
                                        }
                                    }
                                ],
                                as: "user"
                            }
                        },
                        {
                            $unwind: {
                                path: "$user",
                                preserveNullAndEmptyArrays: true
                            }
                        },
                        { $replaceRoot: { newRoot: { $mergeObjects: ["$$ROOT", "$user"] } } },
                        { $project: this.projectUser }
                    ],
                    as: "students"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$students",
                    preserveNullAndEmptyArrays: true
                }
            });
            aggPipe.push({
                $sort: {
                    createdAt: -1
                }
            });
            aggPipe.push({ $project: { gigs: 0 } });
            return await this.paginate("studentGigs", aggPipe, params.limit, params.pageNo);
        }
        catch (err) {
            throw err;
        }
    }
    async getStudentScheduledGigsList(params) {
        try {
            const aggPipe = [];
            const match = {};
            aggPipe.push({ $match: { userId: new mongoose_1.default.Types.ObjectId(params.userData._id), status: config.CONSTANT.GIG_LIST_TYPE.SCHEDULED } });
            aggPipe.push({ $project: { applyStatus: "$status", studentUserId: "$userId", gigId: 1 } });
            aggPipe.push({
                $lookup: {
                    from: "gigs",
                    let: { gigId: "$gigId" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$_id", "$$gigId"] }
                                    ]
                                }
                            }
                        }
                    ],
                    as: "gigs"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$gigs",
                    preserveNullAndEmptyArrays: true
                }
            });
            aggPipe.push({ $replaceRoot: { newRoot: { $mergeObjects: ["$$ROOT", "$gigs"] } } });
            aggPipe.push({
                $match: match
            });
            aggPipe.push({
                $lookup: {
                    from: "users",
                    let: { userId: "$userId" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$_id", "$$userId"] }
                                    ]
                                }
                            }
                        },
                        {
                            $project: this.projectUser
                        }
                    ],
                    as: "client"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$client",
                    preserveNullAndEmptyArrays: true
                }
            });
            if (params.search) {
                aggPipe.push({
                    $match: {
                        "$or": [
                            { "title": { "$regex": params.search, "$options": "mi" } }
                        ]
                    }
                });
            }
            aggPipe.push({
                $lookup: {
                    from: "studentgigs",
                    let: { gigId: "$_id" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$gigId", "$$gigId"] },
                                        { "$eq": ["$status", config.CONSTANT.GIG_STATUS.SCHEDULED] },
                                    ]
                                }
                            }
                        },
                        {
                            $lookup: {
                                from: "users",
                                let: { userId: "$userId" },
                                pipeline: [
                                    {
                                        "$match": {
                                            "$expr": {
                                                "$and": [
                                                    { "$eq": ["$_id", "$$userId"] }
                                                ]
                                            }
                                        }
                                    }
                                ],
                                as: "user"
                            }
                        },
                        {
                            $unwind: {
                                path: "$user",
                                preserveNullAndEmptyArrays: true
                            }
                        },
                        {
                            $addFields: { applicationId: "$_id" }
                        },
                        { $replaceRoot: { newRoot: { $mergeObjects: ["$$ROOT", "$user"] } } },
                        { $project: Object.assign({ applicationId: 1 }, this.projectUser) }
                    ],
                    as: "students"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$students",
                    preserveNullAndEmptyArrays: true
                }
            });
            aggPipe.push({
                $sort: {
                    updatedAt: -1
                }
            });
            aggPipe.push({ $project: { gigs: 0 } });
            return await this.paginate("studentGigs", aggPipe, params.limit, params.pageNo);
        }
        catch (err) {
            throw err;
        }
    }
    async getStudentAppliedGigsList(params) {
        try {
            const aggPipe = [];
            // const todaysDate = await appUtils.todaysDate();
            const match = {};
            aggPipe.push({ $match: { userId: new mongoose_1.default.Types.ObjectId(params.userData._id), status: { $in: [
                            config.CONSTANT.GIG_STATUS.APPLIED,
                            // config.CONSTANT.GIG_STATUS.SCHEDULED
                        ] } } });
            aggPipe.push({ $project: { applyStatus: "$status", studentUserId: "$userId", gigId: 1 } });
            aggPipe.push({
                $lookup: {
                    from: "gigs",
                    let: { gigId: "$gigId" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$_id", "$$gigId"] }
                                    ]
                                }
                            }
                        }
                    ],
                    as: "gigs"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$gigs",
                    preserveNullAndEmptyArrays: true
                }
            });
            aggPipe.push({ $replaceRoot: { newRoot: { $mergeObjects: ["$$ROOT", "$gigs"] } } });
            // match.endDateTime = { $gte: new Date(todaysDate) }
            // aggPipe.push({
            //     $match: match
            // });
            aggPipe.push({
                $lookup: {
                    from: "users",
                    let: { userId: "$userId" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$_id", "$$userId"] }
                                    ]
                                }
                            }
                        },
                        {
                            $project: this.projectUser
                        }
                    ],
                    as: "client"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$client",
                    preserveNullAndEmptyArrays: true
                }
            });
            if (params.search) {
                aggPipe.push({
                    $match: {
                        "$or": [
                            { "title": { "$regex": params.search, "$options": "mi" } }
                        ]
                    }
                });
            }
            aggPipe.push({
                $sort: {
                    createdAt: -1
                }
            });
            aggPipe.push({ $project: { gigs: 0 } });
            return await this.paginate("studentGigs", aggPipe, params.limit, params.pageNo);
        }
        catch (err) {
            throw err;
        }
    }
    async getMyGigs(params) {
        try {
            const aggPipe = [{ $match: { userId: new mongoose_1.default.Types.ObjectId(params.userData._id) } }];
            if (params.search) {
                aggPipe.push({
                    $match: {
                        "$or": [
                            { "title": { "$regex": params.search, "$options": "mi" } }
                        ]
                    }
                });
            }
            aggPipe.push({
                $lookup: {
                    from: "studentgigs",
                    let: { gigId: "$_id" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$gigId", "$$gigId"] },
                                        { "$eq": ["$status", config.CONSTANT.GIG_STATUS.APPLIED] },
                                    ]
                                }
                            }
                        }
                    ],
                    as: "appliedGigs"
                }
            });
            aggPipe.push({
                $addFields: {
                    appliedUsers: { $cond: { if: { $isArray: "$appliedGigs" }, then: { $size: "$appliedGigs" }, else: 0 } }
                }
            });
            aggPipe.push({
                $project: {
                    appliedGigs: 0
                }
            });
            aggPipe.push({ $sort: { createdAt: -1 } });
            return this.paginate("gigs", aggPipe, params.limit, params.pageNo);
        }
        catch (err) {
            throw err;
        }
    }
    // async hireApplicants(params: GigRequest.HireApplicant) {
    //     // Overdo the number of conditions
    //     // We want to make sure that all of the conditions are right
    //     // const gig: any = await this.findOne('gigs', {
    //     //     _id: params.gigId,
    //     //     status: config.CONSTANT.GIG_STATUS.ACTIVE
    //     // }, {}, {}, {})
    //     // const studentGig = await this.findOne('studentGigs', {
    //     //     gigId: params.gigId,
    //     //     userId: params.applicantId,
    //     //     status: config.CONSTANT.GIG_STATUS.APPLIED
    //     // }, {}, {}, {})
    //     // if (!gig || !studentGig) {
    //     //     return Promise.reject(MESSAGES.ERROR.INVALID_DATA)
    //     // }
    //     // Set the status to scheduled
    //     // gig.status = config.CONSTANT.GIG_STATUS.SCHEDULED;
    //     // studentGig.status = config.CONSTANT.GIG_STATUS.SCHEDULED;
    //     // await gig.save();
    //     // await studentGig.save();
    // }
    async updateScheduledGig(params) {
        try {
            const query = {};
            query._id = params.gigId;
            query.status = config.CONSTANT.GIG_STATUS.ACTIVE;
            const update = {};
            update.status = config.CONSTANT.GIG_STATUS.SCHEDULED;
            return await this.findOneAndUpdate('gigs', query, update, { new: true });
        }
        catch (err) {
            return Promise.reject(err);
        }
    }
    async updateAppliedStudent(params) {
        try {
            const query = {};
            query.gigId = params.gigId;
            query.status = config.CONSTANT.GIG_STATUS.APPLIED;
            query.userId = params.applicantId;
            const update = {};
            update.status = config.CONSTANT.GIG_STATUS.SCHEDULED;
            return await this.findOneAndUpdate('studentGigs', query, update, { new: true });
        }
        catch (err) {
            return Promise.reject(err);
        }
    }
    async getStudentAppliedGig(params) {
        try {
            const query = {};
            query.gigId = params.gigId;
            query.userId = params.applicantId;
            return await this.findOneLean('studentGigs', query, {}, {});
        }
        catch (err) {
            return Promise.reject(err);
        }
    }
    async cronMakeGiigExpire() {
        try {
            const todaysDate = await appUtils.timeWithNext24Hours();
            const pipeline = [{
                    $match: {
                        recurringType: config.CONSTANT.RECURRING_TYPE.ONETIME,
                        status: config.CONSTANT.GIG_STATUS.ACTIVE,
                        isDateTimeFlexible: false,
                        endDateTime: { $lt: new Date(todaysDate) }
                    }
                }];
            pipeline.push({
                $lookup: {
                    from: "studentgigs",
                    let: { gigId: "$_id" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$gigId", "$$gigId"] }
                                    ]
                                }
                            }
                        }
                    ],
                    as: "appliedGigs"
                }
            });
            pipeline.push({
                $addFields: {
                    appliedUsers: { $cond: { if: { $isArray: "$appliedGigs" }, then: { $size: "$appliedGigs" }, else: 0 } }
                }
            });
            pipeline.push({
                $project: {
                    appliedGigs: 0
                }
            });
            pipeline.push({
                $match: {
                    appliedUsers: { $lte: 0 }
                }
            });
            const gigs = await this.aggregate('gigs', pipeline, {});
            gigs.forEach(element => {
                console.log("Element of gigs", element.title);
                this.updateOne('gigs', { _id: element._id }, { status: config.CONSTANT.GIG_STATUS.EXPIRED }, {});
            });
        }
        catch (err) {
            return Promise.reject(err);
        }
    }
    async cronMakeGigExpireForRecurring() {
        try {
            const nextDate = await appUtils.previousThirtyDate();
            const pipeline = [{
                    $match: {
                        recurringType: { $in: [config.CONSTANT.RECURRING_TYPE.DAILY, config.CONSTANT.RECURRING_TYPE.WEEKLY, config.CONSTANT.RECURRING_TYPE.MONTHLY] },
                        status: config.CONSTANT.GIG_STATUS.ACTIVE,
                        createdAt: { $lt: new Date(nextDate) }
                    }
                }];
            pipeline.push({
                $lookup: {
                    from: "studentgigs",
                    let: { gigId: "$_id" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$gigId", "$$gigId"] }
                                    ]
                                }
                            }
                        }
                    ],
                    as: "appliedGigs"
                }
            });
            pipeline.push({
                $addFields: {
                    appliedUsers: { $cond: { if: { $isArray: "$appliedGigs" }, then: { $size: "$appliedGigs" }, else: 0 } }
                }
            });
            pipeline.push({
                $project: {
                    appliedGigs: 0
                }
            });
            pipeline.push({
                $match: {
                    appliedUsers: { $lte: 0 }
                }
            });
            const gigs = await this.aggregate('gigs', pipeline, {});
            gigs.forEach(element => {
                console.log("Element of gigs", element.title);
                this.updateOne('gigs', { _id: element._id }, { status: config.CONSTANT.GIG_STATUS.EXPIRED }, {});
            });
        }
        catch (err) {
            return Promise.reject(err);
        }
    }
    async getAllScheduledGigsClientAndApplicant() {
        try {
            const aggPipeline = [{
                    $match: {
                        status: config.CONSTANT.GIG_STATUS.SCHEDULED
                    }
                }];
            aggPipeline.push({
                $lookup: {
                    from: "studentgigs",
                    localField: "_id",
                    foreignField: "gigId",
                    as: "applicants"
                }
            });
            aggPipeline.push({
                $unwind: "$applicants"
            });
            aggPipeline.push({
                $project: {
                    _id: 0,
                    gigId: "$_id",
                    clientId: "$userId",
                    studentId: "$applicants.userId",
                    gigStartDate: "$dateTime"
                }
            });
            return await this.aggregate("gigs", aggPipeline, {});
        }
        catch (error) {
            throw error;
        }
    }
    async getLatestApplicantForAllUnscheduledGig() {
        try {
            const aggPipeline = [{
                    $match: {
                        status: config.CONSTANT.GIG_STATUS.ACTIVE
                    }
                }];
            aggPipeline.push({
                $lookup: {
                    from: "studentgigs",
                    localField: "_id",
                    foreignField: "gigId",
                    as: "latestApplicant",
                    pipeline: [
                        { $match: { $expr: { $eq: ["$status", config.CONSTANT.GIG_STATUS.APPLIED] } } },
                        { $sort: { createdAt: -1 } },
                        { $limit: 1 }
                    ]
                }
            });
            aggPipeline.push({
                $unwind: "$latestApplicant"
            });
            aggPipeline.push({
                $project: {
                    _id: 0,
                    gigId: "$_id",
                    clientId: "$userId",
                    latestApplicant: 1
                }
            });
            return await this.aggregate("gigs", aggPipeline, {});
        }
        catch (error) {
            throw error;
        }
    }
}
exports.GigDao = GigDao;
exports.gigDao = new GigDao();
//# sourceMappingURL=gigDao.js.map