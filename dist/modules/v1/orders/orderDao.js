"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.orderDao = exports.OrderDao = void 0;
const BaseDao_1 = require("../base/BaseDao");
const config = require("../../../config");
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
class OrderDao extends BaseDao_1.BaseDao {
    constructor() {
        super(...arguments);
        /**
         * @description This function is used for add request history
         */
        this.add = async (params) => {
            delete params.orderId;
            params.otp = await appUtils.getRandomOtp();
            params.paymentMode = "";
            params.userLocation = [params.l._longitude, params.l._latitude];
            params.created = await appUtils.nowTimeInMillisecond();
            return await this.save("orders", params);
        };
        /**
         * @description This function is used for add request history
         */
        this.createDeliveryOrder = async (params) => {
            params.status = params.paymentMode === config.CONSTANT.PAYMENT_MODE.CASH ? config.CONSTANT.ORDER_STATUS.ACCEPT : config.CONSTANT.ORDER_STATUS.PENDING;
            const priceZero = 0;
            if (params.totalPrice.toFixed(3).slice(0, -1) === priceZero.toFixed(3).slice(0, -1)) {
                params.status = config.CONSTANT.ORDER_STATUS.ACCEPT;
                params.paymentStatus = config.CONSTANT.PAYMENT_STATUS.SUCCESS;
            }
            params.orderCreated = new Date().getTime();
            params.created = await appUtils.nowTimeInMillisecond();
            if (params.offerId === "") {
                delete params.offerId;
                // delete params.paymentMode;
            }
            const result = await this.save("orders", params);
            return result;
        };
        /**
         * @description This function is used for create history
         */
        this.createSchedule = async (params) => {
            return await this.save("orders", params);
        };
        /**
         * @description This function is used for update request history
         */
        this.updateRequest = async (params) => {
            const orderDetails = await this.findOrderByRequestId(params);
            console.log("****************Request Type ***********", params.requestType, params.hawkerId);
            const query = { requestId: params.requestId };
            const update = {};
            const updateKey = {};
            if (params.hawkerId !== "") {
                updateKey.hawkerId = params.hawkerId;
            }
            if (params.hawkerId === "") {
                update["$unset"] = { hawkerId: 1 };
            }
            console.log("****************Request Type ***********", params.requestType, update);
            if (params.jMartId && params.jMartId !== "") {
                updateKey.jMartId = params.jMartId;
            }
            if (params.storeId && params.storeId !== "") {
                updateKey.storeId = params.storeId;
            }
            if (params.paymentMode && params.paymentMode !== "") {
                updateKey.paymentMode = params.paymentMode;
            }
            if (params.status === config.CONSTANT.ORDER_STATUS.CANCEL_BY_USER) {
                updateKey.cancelDate = new Date().getTime();
            }
            if (params.rejectReason && params.rejectReason !== "") {
                updateKey.rejectReason = params.rejectReason;
            }
            if (params.status === "paymentSuccess") {
                params.status = config.CONSTANT.ORDER_STATUS.ACCEPT;
            }
            else if (params.status === "paymentFailed") {
                params.status = config.CONSTANT.ORDER_STATUS.PENDING;
            }
            else if (params.status === config.CONSTANT.ORDER_STATUS.REJECT) {
                params.status = config.CONSTANT.ORDER_STATUS.PENDING;
            }
            else {
                updateKey.status = params.status;
            }
            if (orderDetails.status === config.CONSTANT.ORDER_STATUS.DELIVERED) {
                updateKey.status = config.CONSTANT.ORDER_STATUS.DELIVERED;
            }
            updateKey.requestId = params.requestId;
            update["$set"] = updateKey;
            console.log("**********************Order Update Staus ////////// *********", update, query);
            return await this.updateOne("orders", query, update, {});
        };
        /**
         * @description This function is used for update request Id
         */
        this.updateRequestId = async (orderId, requestId) => {
            const query = { _id: orderId };
            const update = {};
            update["$set"] = { requestId: requestId };
            return await this.updateOne("orders", query, update, {});
        };
        this.updateHawkerDoorStep = async (requestId, status) => {
            const query = { requestId: requestId };
            const update = {};
            update["$set"] = { atDoorStep: status, doorStepTime: new Date().getTime() };
            return await this.updateOne("orders", query, update, {});
        };
        /**
         * @description This function is used for update request history
         */
        this.getUserOrders = async (params) => {
            let aggPipe = [];
            let match = {
                $and: [
                    { userId: new mongoose.Types.ObjectId(params.userData.userId) },
                ],
                $or: [
                    { status: { $eq: config.CONSTANT.ORDER_STATUS.ACCEPT } },
                    { status: { $eq: config.CONSTANT.ORDER_STATUS.PENDING } }
                ]
            };
            aggPipe.push({ $match: match });
            aggPipe.push({ $sort: { createdAt: -1 } });
            let project = {
                _id: 1,
                orderId: 1,
                userId: 1,
                requestId: 1,
                status: 1,
                userRate: 1,
                itemRate: 1,
                feedback: 1,
                totalPrice: 1,
                atDoorStep: 1,
                isDeliveryBoy: 1,
                scheduleTime: 1,
                checksum: 1,
                paymentStatus: 1,
                userFeedback: 1,
                itemFeedback: 1,
                productType: 1,
                requestType: 1,
                paymentMode: 1,
                createdAt: "$created",
                transectionId: 1,
                profilePicture: { $ifNull: ["$profile", ""] },
                rating: { $ifNull: ["$rating", 0] },
                mobileNo: { $ifNull: ["$mobile", ""] },
                countryCode: 1,
            };
            aggPipe.push({ "$project": project });
            return await this.aggregate("orders", aggPipe, {});
        };
        /**
         * @description This function is used to get users all order
         */
        this.getAllUserOrders = async (params) => {
            let aggPipe = [];
            let match = {
                $and: [
                    { userId: new mongoose.Types.ObjectId(params.userId) }
                ]
            };
            aggPipe.push({ $match: match });
            let lookUp = {
                $lookup: {
                    from: "hawker_users",
                    let: { hawkerId: "$hawkerId" },
                    pipeline: [{
                            $match: {
                                $expr: {
                                    $and: [{ "$eq": ["$_id", { "$convert": { input: "$$hawkerId", to: "objectId", onError: 0, onNull: 0 } }] }]
                                }
                            }
                        },
                        {
                            $project: {
                                employeeId: 1,
                                hawkerName: "$name",
                                profile: "$profilePicture",
                                mobile: "$mobileNo",
                                vehicleName: 1,
                                vehicleNo: 1,
                                rating: 1,
                                itemRate: 1,
                                feedback: 1,
                                itemFeedback: 1,
                                userFeedback: 1,
                                rateAt: 1,
                                profilePicture: 1,
                                mobileNo: 1,
                                countryCode: 1,
                                requestType: 1,
                                paymentMode: 1,
                                totalWallet: 1,
                                createdAt: 1,
                                transectionId: 1,
                                customerServed: { $ifNull: ["$totalOrders", 0] },
                                hawkerId: 1
                            }
                        }
                    ],
                    as: "hawkers"
                }
            };
            aggPipe.push(lookUp);
            aggPipe.push({ $unwind: { path: "$hawkers", preserveNullAndEmptyArrays: true } });
            aggPipe.push({ $replaceRoot: { newRoot: { $mergeObjects: ["$hawkers", "$$ROOT"] } } });
            aggPipe.push({ $sort: { createdAt: -1 } });
            let project = {
                _id: 1,
                hawkerId: { $ifNull: ["$hawkerId", ""] },
                orderId: 1,
                userId: 1,
                requestId: 1,
                status: 1,
                userRate: 1,
                itemRate: 1,
                feedback: 1,
                totalPrice: 1,
                checksum: 1,
                paymentStatus: 1,
                scheduleTime: 1,
                userFeedback: 1,
                itemFeedback: 1,
                totalWallet: 1,
                requestType: 1,
                paymentMode: 1,
                createdAt: "$created",
                transectionId: 1,
                name: { $ifNull: ["$hawkerName", ""] },
                profilePicture: { $ifNull: ["$profile", ""] },
                customerServed: { $ifNull: ["$hawkers.customerServed", 0] },
                rating: { $ifNull: ["$rating", 0] },
                vehicleNo: { $ifNull: ["$vehicleNo", ""] },
                vehicleName: { $ifNull: ["$vehicleName", ""] },
                mobileNo: { $ifNull: ["$mobile", ""] },
                countryCode: 1,
            };
            aggPipe.push({ "$project": project });
            return await this.aggregate("orders", aggPipe, {});
        };
        /**
         * @description This function is used to get all order requests
         */
        this.getAllUserRequests = async (params) => {
            let aggPipe = [];
            let match = {
                $and: [
                    { userId: new mongoose.Types.ObjectId(params.userId) }
                ],
            };
            aggPipe.push({ $match: match });
            let lookUp = {
                $lookup: {
                    from: "hawker_users",
                    let: { hawkerId: "$hawkerId" },
                    pipeline: [{
                            $match: {
                                $expr: {
                                    $and: [{ "$eq": ["$_id", { "$convert": { input: "$$hawkerId", to: "objectId", onError: 0, onNull: 0 } }] },
                                        {
                                            "$in": ["$status", [config.CONSTANT.ORDER_STATUS.ACCEPT,
                                                    config.CONSTANT.ORDER_STATUS.CANCEL_BY_USER,
                                                    config.CONSTANT.ORDER_STATUS.COMPLETED,
                                                    config.CONSTANT.ORDER_STATUS.DELIVERED,
                                                    config.CONSTANT.ORDER_STATUS.PAYMENT_REQUEST
                                                ]]
                                        }
                                    ]
                                }
                            }
                        },
                        {
                            $project: {
                                employeeId: 1,
                                hawkerName: "$name",
                                profile: "$profilePicture",
                                mobile: "$mobileNo",
                                vehicleName: 1,
                                vehicleNo: 1,
                                rating: 1,
                                itemRate: 1,
                                feedback: 1,
                                userRate: 1,
                                itemFeedback: 1,
                                profilePicture: 1,
                                mobileNo: 1,
                                countryCode: 1,
                                requestType: 1,
                                rateAt: 1,
                                paymentMode: 1,
                                createdAt: 1,
                                transectionId: 1,
                                customerServed: { $ifNull: ["$totalOrders", 0] },
                                hawkerId: 1
                            }
                        }
                    ],
                    as: "hawkers"
                }
            };
            aggPipe.push(lookUp);
            aggPipe.push({ $unwind: { path: "$hawkers", preserveNullAndEmptyArrays: true } });
            aggPipe.push({ $replaceRoot: { newRoot: { $mergeObjects: ["$hawkers", "$$ROOT"] } } });
            aggPipe.push({ $sort: { createdAt: -1 } });
            let project = {
                _id: 1,
                hawkerId: { $ifNull: ["$hawkerId", ""] },
                orderId: 1,
                userId: 1,
                requestId: 1,
                status: 1,
                requestType: 1,
                userRate: 1,
                itemRate: 1,
                totalPrice: 1,
                paymentStatus: 1,
                scheduleTime: 1,
                checksum: 1,
                userFeedback: 1,
                totalWallet: 1,
                itemFeedback: 1,
                paymentMode: 1,
                productType: 1,
                createdAt: "$created",
                transectionId: 1,
                name: { $ifNull: ["$hawkerName", ""] },
                profilePicture: { $ifNull: ["$profile", ""] },
                customerServed: { $ifNull: ["$hawkers.customerServed", 0] },
                rating: { $ifNull: ["$rating", 0] },
                vehicleNo: { $ifNull: ["$vehicleNo", ""] },
                vehicleName: { $ifNull: ["$vehicleName", ""] },
                mobileNo: { $ifNull: ["$mobile", ""] },
                countryCode: 1,
            };
            aggPipe.push({ "$project": project });
            return await this.aggregate("orders", aggPipe, {});
        };
        /**
         * @function getUserOrderSummary
         * @Description This function is used for update product for order
         */
        this.getOrderByRequestId = async (params) => {
            try {
                if (params.notification) {
                    return await this.findOne("orders", { _id: params.orderId }, { _id: 1, status: 1, productType: 1, requestType: 1 }, {}, {});
                }
                const aggPipe = [];
                const match = {};
                match["_id"] = new mongoose.Types.ObjectId(params.orderId);
                aggPipe.push({ "$match": match });
                const offerLookup = {
                    from: "offers",
                    let: { offerId: "$offerId" },
                    pipeline: [
                        { "$match": { "$expr": { "$eq": ["$_id", "$$offerId"] } } },
                        { "$project": { _id: 1, couponCode: 1, offerTitle: 1 } }
                    ],
                    as: "offerDetail"
                };
                aggPipe.push({ "$lookup": offerLookup });
                aggPipe.push({
                    "$unwind": {
                        path: "$offerDetail",
                        preserveNullAndEmptyArrays: true
                    }
                });
                const result = await this.getAllDoc("orders", aggPipe);
                return result;
            }
            catch (error) {
                return Promise.reject(error);
            }
        };
        /**
         * @function getUserOrderSummary
         * @Description This function is used for update product for order
         */
        this.getInvoiceData = async (params) => {
            try {
                const aggPipe = [];
                const match = {};
                match["_id"] = new mongoose.Types.ObjectId(params.Id);
                const lookup = {
                    from: "stores",
                    let: { storeId: "$storeId" },
                    pipeline: [
                        { "$match": { "$expr": { "$eq": ["$_id", "$$storeId"] } } },
                        { "$project": { name: 1, contactNumber: 1, id: 1, address: 1, pincode: 1 } }
                    ],
                    as: "storeDetail",
                };
                aggPipe.push({ "$match": match });
                aggPipe.push({ "$lookup": lookup });
                aggPipe.push({ "$unwind": "$storeDetail" });
                const offerLookup = {
                    from: "coupons",
                    let: { offerId: "$offerId" },
                    pipeline: [
                        { "$match": { "$expr": { "$eq": ["$_id", "$$offerId"] } } },
                        { "$project": { _id: 1, couponCode: 1, offerTitle: 1 } }
                    ],
                    as: "offerDetail"
                };
                aggPipe.push({ "$lookup": offerLookup });
                aggPipe.push({
                    "$unwind": {
                        path: "$offerDetail",
                        preserveNullAndEmptyArrays: true
                    }
                });
                const result = await this.getAllDoc("orders", aggPipe);
                return result[0];
            }
            catch (error) {
                return Promise.reject(error);
            }
        };
        /**
         * @function getUserOrderSummary
         * @Description This function is used for update product for order
         */
        this.getOrderByOrderId = async (params) => {
            try {
                const query = {};
                query._id = params.Id;
                return await this.findOneLean("orders", query, {}, {});
            }
            catch (error) {
                return Promise.reject(error);
            }
        };
        /**
         * @function getOrderByUniqueId
         * @Description This function is used for get order by unique Id
         */
        this.getOrderByUniqueId = async (params) => {
            try {
                const query = {};
                query._id = params.requestOrderId;
                return await this.findOne("orders", query, {}, { lean: true }, {});
            }
            catch (error) {
                return Promise.reject(error);
            }
        };
        this.findOrderByRequestId = async (params) => {
            try {
                const query = {};
                query.requestId = params.requestId;
                return await this.findOne("orders", query, {}, { lean: true }, {});
            }
            catch (error) {
                return Promise.reject(error);
            }
        };
        /**
         * @function updateOrderProduct
         * @Description This function is used for update product for order
         */
        this.updateOrderProduct = async (params) => {
            const query = {};
            const update = {};
            query.requestId = params.requestId;
            const valueUpdate = {};
            const totalCash = {
                amount: params.amount || 0,
                return: params.return || 0,
            };
            const bag = {
                amount: params.bagAmount || 0,
                count: params.bagCount || 0,
            };
            valueUpdate["products"] = params.product,
                valueUpdate["paymentMode"] = params.paymentMode,
                valueUpdate["transactionId"] = params.transactionId,
                valueUpdate["paymentData"] = params.paymentData,
                valueUpdate["totalPrice"] = params.totalPrice,
                valueUpdate["orderCreated"] = new Date().getTime();
            valueUpdate["deliveryDate"] = new Date().getTime();
            valueUpdate["totalWallet"] = params.totalWallet || 0;
            valueUpdate["totalCash"] = totalCash;
            valueUpdate["bag"] = bag;
            valueUpdate["status"] = config.CONSTANT.ORDER_STATUS.DELIVERED;
            valueUpdate["paymentStatus"] = config.CONSTANT.PAYMENT_STATUS.SUCCESS;
            valueUpdate["invoiceNo"] = params.invoiceNo;
            if (params.offerId !== "") {
                valueUpdate["offerId"] = params.offerId;
            }
            valueUpdate["totalDiscount"] = params.totalDiscount,
                update["$set"] = valueUpdate;
            const orderDetails = await this.findOneAndUpdate("orders", query, update, { new: true });
            return orderDetails;
        };
        this.updateHawkerSubOrderProduct = async (params, orderRecord) => {
            try {
                const query = {};
                const update = {};
                if (orderRecord.products) {
                    const totalProduct = params.product.length;
                    const alreadyExistProduct = [];
                    let newProduct = [];
                    let updateProducts = [];
                    const products = params.product.map((prod) => {
                        return prod.productId.toString();
                    });
                    const previousProducts = orderRecord.products.map((prod) => {
                        return prod.productId.toString();
                    });
                    // newProduct = previousProducts;
                    console.log("********** Products array for new and previous **********", products, previousProducts);
                    newProduct = products.filter((element) => {
                        return previousProducts.indexOf(element) === -1;
                    });
                    updateProducts = products.filter((element) => {
                        return previousProducts.indexOf(element) !== -1;
                    });
                    console.log("******** Prevoius and new product array **********", newProduct, updateProducts);
                    params.product.forEach((product) => {
                        if (newProduct.includes(product.productId)) {
                            let query = {};
                            let update = {};
                            query = { "requestId": params.requestId };
                            update["$push"] = {
                                products: product
                            };
                            return this.updateOne("orders", query, update, {});
                        }
                    });
                    params.product.forEach(async (product, index) => {
                        if (updateProducts.includes(product.productId.toString())) {
                            const query = { "requestId": params.requestId, "products.productId": new mongoose.Types.ObjectId(product.productId) };
                            const update = {};
                            update["$inc"] = {
                                "products.$.kg": +product.kg,
                                "products.$.gm": +product.gm,
                                "products.$.piece": +product.piece
                            };
                            console.log("product.name", product.productName, product.kg, product.gm, product.piece);
                            await this.updateOne("orders", query, update, {});
                        }
                    });
                }
                query.requestId = params.requestId;
                const valueUpdate = {};
                const totalCash = {
                    amount: params.amount || 0,
                    return: params.return || 0,
                };
                const bag = {
                    amount: params.bagAmount || 0,
                    count: params.bagCount || 0,
                };
                valueUpdate["subProducts"] = params.product,
                    valueUpdate["subPaymentMode"] = params.paymentMode,
                    valueUpdate["subTransactionId"] = params.transactionId,
                    valueUpdate["subPaymentData"] = params.paymentData,
                    valueUpdate["subTotalPrice"] = params.totalPrice,
                    valueUpdate["subOrderCreated"] = new Date().getTime();
                valueUpdate["subTotalWallet"] = params.totalWallet || 0;
                valueUpdate["subTotalCash"] = totalCash;
                valueUpdate["subBag"] = bag;
                update["$set"] = valueUpdate;
                const orderDetails = await this.findOneAndUpdate("orders", query, update, { new: true });
                return orderDetails;
            }
            catch (err) {
                return Promise.reject(err);
            }
        };
        /**
         * @function updateOrderProduct
         * @Description This function is used for update product for order
         */
        this.updateUserFeedback = async (params) => {
            const query = {};
            const update = {};
            const updateData = {};
            query._id = new mongoose.Types.ObjectId(params.Id);
            if (params.rate) {
                updateData.userRate = params.rate;
            }
            if (params.itemRate) {
                updateData.itemRate = params.itemRate;
            }
            if (params.feedback) {
                updateData.userFeedback = params.feedback;
            }
            if (params.itemFeedback) {
                updateData.itemFeedback = params.itemFeedback;
            }
            update.rateAt = new Date().getTime();
            update["$set"] = updateData;
            return await this.findOneAndUpdate("orders", query, update, { new: true });
        };
        /**
         * @function updateOrderStatus
         * @description This function is used to update order status
         */
        this.updateOrderStatus = async (params) => {
            const query = { _id: params.Id };
            const update = {};
            const updateData = {};
            updateData.status = params.orderStatus;
            updateData.rejectReason = params.cancelReason;
            if (params.orderStatus === config.CONSTANT.ORDER_STATUS.DELIVERED) {
                updateData.deliveryDate = new Date().getTime();
            }
            update["$set"] = updateData;
            return await this.updateOne("orders", query, update, {});
        };
        /**
         * @description This function is used for update request Id
         */
        this.updateTransectionId = async (params) => {
            const query = { _id: params.Id };
            const update = {};
            console.log("*************Update Params ||||||||||***********", params);
            let status = config.CONSTANT.ORDER_STATUS.PENDING;
            const orderDetails = await this.getOrderByOrderId(params);
            if (orderDetails.paymentStatus === config.CONSTANT.PAYMENT_STATUS.SUCCESS) {
                return orderDetails;
            }
            if (params.STATUS === "TXN_SUCCESS") {
                status = config.CONSTANT.ORDER_STATUS.ACCEPT;
                // params.paymentStatus = config.CONSTANT.PAYMENT_STATUS.SUCCESS;
            }
            else if (params.STATUS === "TXN_FAILURE") {
                if (orderDetails.paymentMode === config.CONSTANT.PAYMENT_MODE.CASH) {
                    params.paymentStatus = config.CONSTANT.PAYMENT_STATUS.PENDING;
                    params.paymentMode = config.CONSTANT.PAYMENT_MODE.CASH;
                    status = config.CONSTANT.ORDER_STATUS.ACCEPT;
                }
                else {
                    params.paymentStatus = config.CONSTANT.PAYMENT_STATUS.FAILED;
                    params.paymentMode = config.CONSTANT.PAYMENT_MODE.PAYTM;
                    status = config.CONSTANT.ORDER_STATUS.PENDING;
                }
                // status = config.CONSTANT.ORDER_STATUS.PENDING;
                // params.paymentStatus = config.CONSTANT.PAYMENT_STATUS.FAILED;
            }
            else {
                status = config.CONSTANT.ORDER_STATUS.PENDING;
                // params.paymentStatus = config.CONSTANT.PAYMENT_STATUS.PENDING;
            }
            if (orderDetails.status === config.CONSTANT.ORDER_STATUS.DELIVERED) {
                status = config.CONSTANT.ORDER_STATUS.DELIVERED;
            }
            update["$set"] = {
                transectionId: params.TXNID,
                paymentMode: params.paymentMode,
                paymentStatus: params.paymentStatus,
                status: status
            };
            console.log("*************Update Status ||||||||||***********", status);
            return await this.findOneAndUpdate("orders", query, update, { new: true });
        };
        this.updatePaymentStatus = async (params) => {
            const query = { orderId: params.orderId };
            const update = {};
            const orderDetails = await this.orderDetails(params.orderId);
            if (orderDetails.status === config.CONSTANT.ORDER_STATUS.DELIVERED || orderDetails.status === config.CONSTANT.ORDER_STATUS.ASSIGNED) {
                return orderDetails;
            }
            console.log("*************Update Params ||||||||||***********", params);
            let status = config.CONSTANT.ORDER_STATUS.PENDING;
            if (params.STATUS === "TXN_SUCCESS") {
                status = config.CONSTANT.ORDER_STATUS.ACCEPT;
                // params.paymentStatus = config.CONSTANT.PAYMENT_STATUS.SUCCESS;
            }
            else if (params.STATUS === "TXN_FAILURE") {
                if (orderDetails.paymentMode === config.CONSTANT.PAYMENT_MODE.CASH) {
                    params.paymentStatus = config.CONSTANT.PAYMENT_STATUS.PENDING;
                    params.paymentMode = config.CONSTANT.PAYMENT_MODE.CASH;
                    status = config.CONSTANT.ORDER_STATUS.ACCEPT;
                }
                else {
                    params.paymentStatus = config.CONSTANT.PAYMENT_STATUS.FAILED;
                    params.paymentMode = config.CONSTANT.PAYMENT_MODE.PAYTM;
                    status = config.CONSTANT.ORDER_STATUS.PENDING;
                }
                // status = config.CONSTANT.ORDER_STATUS.PENDING;
                // params.paymentStatus = config.CONSTANT.PAYMENT_STATUS.FAILED;
            }
            else {
                status = config.CONSTANT.ORDER_STATUS.PENDING;
                // params.paymentStatus = config.CONSTANT.PAYMENT_STATUS.PENDING;
            }
            update["$set"] = {
                transectionId: params.TXNID,
                paymentMode: params.paymentMode,
                paymentStatus: params.paymentStatus,
                status: status
            };
            console.log("*************Update Status ||||||||||***********", status);
            return await this.findOneAndUpdate("orders", query, update, { new: true });
        };
        /**
         * @description This function is used for update request Id
         */
        this.updatePaymentMode = async (params) => {
            const query = { _id: params.Id };
            const update = {};
            const updateParams = {};
            if (params.paymentMode === config.CONSTANT.PAYMENT_MODE.CASH) {
                updateParams.paymentStatus = config.CONSTANT.PAYMENT_STATUS.PENDING;
                updateParams.status = config.CONSTANT.ORDER_STATUS.ACCEPT;
            }
            else if (params.paymentMode === config.CONSTANT.PAYMENT_MODE.VECASH) {
                updateParams.paymentStatus = config.CONSTANT.PAYMENT_STATUS.PENDING;
                updateParams.status = config.CONSTANT.ORDER_STATUS.PENDING;
            }
            updateParams.paymentMode = params.paymentMode;
            update["$set"] = updateParams;
            return await this.findOneAndUpdate("orders", query, update, { new: true });
        };
        this.orderDetails = async (orderId) => {
            return await this.findOne("orders", { orderId }, {}, { lean: true }, {});
        };
        this.updatePaymentPaytmStatus = async (params) => {
            const orderId = params.ORDERID.split("_");
            const query = { orderId: orderId[1] };
            const update = {};
            const orderDetails = await this.orderDetails(orderId[1]);
            if (orderDetails.paymentStatus === config.CONSTANT.PAYMENT_STATUS.SUCCESS) {
                return orderDetails;
            }
            let status = config.CONSTANT.ORDER_STATUS.PENDING;
            params.paymentMode = config.CONSTANT.PAYMENT_MODE.PAYTM;
            if (params.STATUS === "TXN_SUCCESS") {
                params.paymentStatus = config.CONSTANT.PAYMENT_STATUS.SUCCESS;
                status = config.CONSTANT.ORDER_STATUS.ACCEPT;
            }
            else if (params.STATUS === "TXN_FAILURE") {
                if (orderDetails.paymentMode === config.CONSTANT.PAYMENT_MODE.CASH) {
                    params.paymentStatus = config.CONSTANT.PAYMENT_STATUS.PENDING;
                    params.paymentMode = config.CONSTANT.PAYMENT_MODE.CASH;
                    status = config.CONSTANT.ORDER_STATUS.ACCEPT;
                }
                else {
                    params.paymentStatus = config.CONSTANT.PAYMENT_STATUS.FAILED;
                    params.paymentMode = config.CONSTANT.PAYMENT_MODE.PAYTM;
                    status = config.CONSTANT.ORDER_STATUS.PENDING;
                }
            }
            else {
                params.paymentStatus = config.CONSTANT.PAYMENT_STATUS.PENDING;
            }
            update["$set"] = {
                transectionId: params.TXNID,
                paymentMode: params.paymentMode,
                paymentStatus: params.paymentStatus,
                status: status
            };
            const order = await this.findOneAndUpdate("orders", query, update, { new: true });
            return order;
        };
        /**
         * @description This function is used for update request Id
         */
        this.updateCCAvenueTransectionId = async (params) => {
            console.log("********************** Update Payement Status *******************", params);
            const query = { _id: new mongoose.Types.ObjectId(params.Id) };
            const update = {};
            let status = config.CONSTANT.ORDER_STATUS.ACCEPT;
            let paymentStatus = config.CONSTANT.PAYMENT_STATUS.FAILED;
            if (params.order_status === "Success") {
                status = config.CONSTANT.ORDER_STATUS.ACCEPT;
                paymentStatus = config.CONSTANT.PAYMENT_STATUS.SUCCESS;
            }
            else if (params.order_status === "Pending") {
                status = config.CONSTANT.ORDER_STATUS.PENDING;
                paymentStatus = config.CONSTANT.PAYMENT_STATUS.PENDING;
            }
            else {
                status = config.CONSTANT.ORDER_STATUS.ACCEPT;
                paymentStatus = config.CONSTANT.PAYMENT_STATUS.PENDING;
                // params.paymentMode = config.CONSTANT.PAYMENT_MODE.CASH;
            }
            update["$set"] = {
                transactionId: params.transectionId,
                paymentMode: params.paymentMode || "Cash",
                paymentStatus: paymentStatus,
                status: status
            };
            const result = await this.findOneAndUpdate("orders", query, update, { new: true });
            return;
        };
        /**
         * @description This function is used for update request Id
         */
        this.updateCCAvenueTransectionIdToFailed = async (params) => {
            console.log("********************** Update Payement Status *******************", params);
            const query = { _id: new mongoose.Types.ObjectId(params.Id) };
            const update = {};
            const status = config.CONSTANT.ORDER_STATUS.PENDING;
            const paymentStatus = config.CONSTANT.PAYMENT_STATUS.PENDING;
            // params.paymentMode = config.CONSTANT.PAYMENT_MODE.CASH;
            update["$set"] = {
                transactionId: params.transectionId,
                paymentMode: params.paymentMode || "Cash",
                paymentStatus: paymentStatus,
                status: status
            };
            const result = await this.findOneAndUpdate("orders", query, update, { new: true });
            return;
        };
        this.updateOrderPaymentStatus = async (orderId, paymentMode, orderPaymentStatus) => {
            try {
                const query = { _id: new mongoose.Types.ObjectId(orderId) };
                const update = {};
                let paymentStatus = config.CONSTANT.PAYMENT_STATUS.FAILED;
                if (orderPaymentStatus === "Success") {
                    paymentStatus = config.CONSTANT.PAYMENT_STATUS.SUCCESS;
                }
                else if (orderPaymentStatus === "Pending") {
                    paymentStatus = config.CONSTANT.PAYMENT_STATUS.PENDING;
                }
                else {
                    // paymentMode = config.CONSTANT.PAYMENT_MODE.CASH;
                    paymentStatus = config.CONSTANT.PAYMENT_STATUS.PENDING;
                }
                update["$set"] = { paymentMode, paymentStatus };
                return await this.updateOne("orders", query, update, {});
            }
            catch (error) {
                return Promise.reject(error);
            }
        };
        /**
         * @description This function is used for update request Id
         */
        this.updateChecksum = async (params) => {
            const query = { _id: params.Id };
            const update = {};
            update["$set"] = { checksum: params.checksum };
            return await this.updateOne("orders", query, update, {});
        };
        this.getTodayUserOrders = async (params) => {
            let aggPipe = [];
            const todayDate = await appUtils.currentDate();
            let match = {
                $and: [
                    { userId: new mongoose.Types.ObjectId(params.userId) }
                ]
            };
            aggPipe.push({ $match: match });
            aggPipe.push({ $match: { filterDate: { $gte: todayDate } } });
            let lookUp = {
                $lookup: {
                    from: "hawker_users",
                    let: { hawkerId: "$hawkerId" },
                    pipeline: [{
                            $match: {
                                $expr: {
                                    $and: [{ "$eq": ["$_id", { "$convert": { input: "$$hawkerId", to: "objectId", onError: 0, onNull: 0 } }] }]
                                }
                            }
                        },
                        {
                            $project: {
                                employeeId: 1,
                                hawkerName: "$name",
                                profile: "$profilePicture",
                                mobile: "$mobileNo",
                                vehicleName: 1,
                                vehicleNo: 1,
                                rate: 1,
                                userRate: 1,
                                itemRate: 1,
                                feedback: 1,
                                itemFeedback: 1,
                                userFeedback: 1,
                                rateAt: 1,
                                profilePicture: 1,
                                mobileNo: 1,
                                countryCode: 1,
                                requestType: 1,
                                paymentMode: 1,
                                createdAt: 1,
                                transectionId: 1,
                                customerServed: { $ifNull: ["$totalOrders", 0] },
                                hawkerId: 1
                            }
                        }
                    ],
                    as: "hawkers"
                }
            };
            aggPipe.push(lookUp);
            aggPipe.push({ $unwind: { path: "$hawkers", preserveNullAndEmptyArrays: true } });
            aggPipe.push({ $replaceRoot: { newRoot: { $mergeObjects: ["$hawkers", "$$ROOT"] } } });
            aggPipe.push({ $sort: { updatedAt: -1 } });
            let project = {
                _id: 1,
                hawkerId: { $ifNull: ["$hawkerId", ""] },
                orderId: 1,
                userId: 1,
                requestId: 1,
                status: 1,
                userRate: 1,
                itemRate: 1,
                feedback: 1,
                totalPrice: 1,
                scheduleTime: 1,
                checksum: 1,
                atDoorStep: 1,
                isDeliveryBoy: 1,
                paymentStatus: 1,
                userFeedback: 1,
                itemFeedback: 1,
                productType: 1,
                requestType: 1,
                paymentMode: 1,
                totalWallet: 1,
                latitude: {
                    $cond: { if: { $isArray: "$userLocation" }, then: { $arrayElemAt: ["$userLocation", 1] }, else: 0 }
                },
                longitude: {
                    $cond: { if: { $isArray: "$userLocation" }, then: { $arrayElemAt: ["$userLocation", 0] }, else: 0 }
                },
                createdAt: "$created",
                transectionId: 1,
                name: { $ifNull: ["$hawkerName", ""] },
                profilePicture: { $ifNull: ["$profile", ""] },
                customerServed: { $ifNull: ["$hawkers.customerServed", 0] },
                rating: { $ifNull: ["$rating", 0] },
                vehicleNo: { $ifNull: ["$vehicleNo", ""] },
                vehicleName: { $ifNull: ["$vehicleName", ""] },
                mobileNo: { $ifNull: ["$mobile", ""] },
                countryCode: 1,
            };
            aggPipe.push({ "$project": project });
            return await this.aggregate("orders", aggPipe, {});
        };
        this.getWeeklyUserOrders = async (params) => {
            let aggPipe = [];
            const previousDate = await appUtils.previousDate();
            const dateOfPreviousWeek = await appUtils.dateOfPreviousWeek();
            let match = {
                $and: [
                    { userId: new mongoose.Types.ObjectId(params.userId) },
                    { created: { $lte: previousDate } },
                    { created: { $gte: dateOfPreviousWeek } },
                ],
                $or: [
                    { status: { $eq: config.CONSTANT.ORDER_STATUS.COMPLETED } },
                    { status: { $eq: config.CONSTANT.ORDER_STATUS.DELIVERED } },
                    { status: { $eq: config.CONSTANT.ORDER_STATUS.CANCEL_BY_USER } },
                    { status: { $eq: config.CONSTANT.ORDER_STATUS.CANCEL } }
                ]
            };
            aggPipe.push({ $match: match });
            let lookUp = {
                $lookup: {
                    from: "hawker_users",
                    let: { hawkerId: "$hawkerId" },
                    pipeline: [{
                            $match: {
                                $expr: {
                                    $and: [{ "$eq": ["$_id", { "$convert": { input: "$$hawkerId", to: "objectId", onError: 0, onNull: 0 } }] }]
                                }
                            }
                        },
                        {
                            $project: {
                                employeeId: 1,
                                hawkerName: "$name",
                                profile: "$profilePicture",
                                mobile: "$mobileNo",
                                vehicleName: 1,
                                vehicleNo: 1,
                                rate: 1,
                                userRate: 1,
                                itemRate: 1,
                                feedback: 1,
                                itemFeedback: 1,
                                userFeedback: 1,
                                rateAt: 1,
                                profilePicture: 1,
                                mobileNo: 1,
                                countryCode: 1,
                                requestType: 1,
                                paymentMode: 1,
                                createdAt: 1,
                                transectionId: 1,
                                customerServed: { $ifNull: ["$totalOrders", 0] },
                                hawkerId: 1
                            }
                        }
                    ],
                    as: "hawkers"
                }
            };
            aggPipe.push(lookUp);
            aggPipe.push({ $unwind: { path: "$hawkers", preserveNullAndEmptyArrays: true } });
            aggPipe.push({ $replaceRoot: { newRoot: { $mergeObjects: ["$hawkers", "$$ROOT"] } } });
            aggPipe.push({ $sort: { updatedAt: -1 } });
            let project = {
                _id: 1,
                hawkerId: { $ifNull: ["$hawkerId", ""] },
                orderId: 1,
                userId: 1,
                requestId: 1,
                status: 1,
                userRate: 1,
                itemRate: 1,
                feedback: 1,
                totalPrice: 1,
                scheduleTime: 1,
                atDoorStep: 1,
                isDeliveryBoy: 1,
                checksum: 1,
                paymentStatus: 1,
                userFeedback: 1,
                itemFeedback: 1,
                productType: 1,
                requestType: 1,
                paymentMode: 1,
                totalWallet: 1,
                latitude: {
                    $cond: { if: { $isArray: "$userLocation" }, then: { $arrayElemAt: ["$userLocation", 1] }, else: 0 }
                },
                longitude: {
                    $cond: { if: { $isArray: "$userLocation" }, then: { $arrayElemAt: ["$userLocation", 0] }, else: 0 }
                },
                createdAt: "$created",
                transectionId: 1,
                name: { $ifNull: ["$hawkerName", ""] },
                profilePicture: { $ifNull: ["$profile", ""] },
                customerServed: { $ifNull: ["$hawkers.customerServed", 0] },
                rating: { $ifNull: ["$rating", 0] },
                vehicleNo: { $ifNull: ["$vehicleNo", ""] },
                vehicleName: { $ifNull: ["$vehicleName", ""] },
                mobileNo: { $ifNull: ["$mobile", ""] },
                countryCode: 1,
            };
            aggPipe.push({ "$project": project });
            return await this.aggregate("orders", aggPipe, {});
        };
        this.getAllCompletedOrders = async (params) => {
            let aggPipe = [];
            const dateOfBeforeOneWeek = await appUtils.dateOfBeforeOneWeek();
            let match = {
                $and: [
                    { userId: new mongoose.Types.ObjectId(params.userId) },
                    { created: { $lte: dateOfBeforeOneWeek } },
                ],
                $or: [
                    { status: { $eq: config.CONSTANT.ORDER_STATUS.COMPLETED } },
                    { status: { $eq: config.CONSTANT.ORDER_STATUS.DELIVERED } }
                ]
            };
            aggPipe.push({ $match: match });
            let lookUp = {
                $lookup: {
                    from: "hawker_users",
                    let: { hawkerId: "$hawkerId" },
                    pipeline: [{
                            $match: {
                                $expr: {
                                    $and: [{ "$eq": ["$_id", { "$convert": { input: "$$hawkerId", to: "objectId", onError: 0, onNull: 0 } }] }]
                                }
                            }
                        },
                        {
                            $project: {
                                employeeId: 1,
                                hawkerName: "$name",
                                profile: "$profilePicture",
                                mobile: "$mobileNo",
                                vehicleName: 1,
                                vehicleNo: 1,
                                rate: 1,
                                userRate: 1,
                                itemRate: 1,
                                feedback: 1,
                                itemFeedback: 1,
                                userFeedback: 1,
                                rateAt: 1,
                                profilePicture: 1,
                                mobileNo: 1,
                                countryCode: 1,
                                requestType: 1,
                                paymentMode: 1,
                                createdAt: 1,
                                transectionId: 1,
                                customerServed: { $ifNull: ["$totalOrders", 0] },
                                hawkerId: 1
                            }
                        }
                    ],
                    as: "hawkers"
                }
            };
            aggPipe.push(lookUp);
            aggPipe.push({ $unwind: { path: "$hawkers", preserveNullAndEmptyArrays: true } });
            aggPipe.push({ $replaceRoot: { newRoot: { $mergeObjects: ["$hawkers", "$$ROOT"] } } });
            aggPipe.push({ $sort: { updatedAt: -1 } });
            let project = {
                _id: 1,
                hawkerId: { $ifNull: ["$hawkerId", ""] },
                orderId: 1,
                userId: 1,
                requestId: 1,
                status: 1,
                userRate: 1,
                itemRate: 1,
                feedback: 1,
                totalPrice: 1,
                scheduleTime: 1,
                checksum: 1,
                atDoorStep: 1,
                isDeliveryBoy: 1,
                paymentStatus: 1,
                userFeedback: 1,
                itemFeedback: 1,
                productType: 1,
                requestType: 1,
                paymentMode: 1,
                totalWallet: 1,
                latitude: {
                    $cond: { if: { $isArray: "$userLocation" }, then: { $arrayElemAt: ["$userLocation", 1] }, else: 0 }
                },
                longitude: {
                    $cond: { if: { $isArray: "$userLocation" }, then: { $arrayElemAt: ["$userLocation", 0] }, else: 0 }
                },
                createdAt: "$created",
                transectionId: 1,
                name: { $ifNull: ["$hawkerName", ""] },
                profilePicture: { $ifNull: ["$profile", ""] },
                customerServed: { $ifNull: ["$hawkers.customerServed", 0] },
                rating: { $ifNull: ["$rating", 0] },
                vehicleNo: { $ifNull: ["$vehicleNo", ""] },
                vehicleName: { $ifNull: ["$vehicleName", ""] },
                mobileNo: { $ifNull: ["$mobile", ""] },
                countryCode: 1,
            };
            aggPipe.push({ "$project": project });
            return await this.aggregate("orders", aggPipe, {});
        };
    }
    async otpVerified(params) {
        let query = {};
        let update = {};
        query._id = params.Id;
        update.otp = "";
        update.isOtpVerified = true;
        return await this.updateOne("orders", query, update, {});
    }
    /**
     * @function onlineOrderListingJMart
     * @Description This function is used for showing online order listing on Jmart
     */
    async onlineOrderListingJMart(params) {
        const aggregation = [];
        const match = {};
        match["jMartId"] = { $eq: new mongoose.Types.ObjectId(params.jMartId) };
        if (params.storeId) {
            match["storeId"] = { $eq: new mongoose.Types.ObjectId(params.storeId) };
        }
        if (params.searchKey) {
            match["$or"] = [{ "orderId": { "$regex": params.searchKey, "$options": "-i" } },
                { "name": { "$regex": params.searchKey, "$options": "-i" } }];
        }
        if (params.fromDate && !params.toDate) {
            match["orderCreated"] = { "$gte": params.fromDate };
        }
        else if (!params.fromDate && params.toDate) {
            match["orderCreated"] = { "$lte": params.toDate };
        }
        else if (params.fromDate && params.toDate) {
            match["orderCreated"] = { "$gte": params.fromDate, "$lte": params.toDate };
        }
        if (params.fromAmount && !params.toAmount) {
            match["totalPrice"] = { "$gte": +params.fromAmount };
        }
        else if (!params.fromAmount && params.toAmount) {
            match["totalPrice"] = { "$lte": +params.toAmount };
        }
        else if (params.fromAmount && params.toAmount) {
            match["totalPrice"] = { "$gte": +params.fromAmount, "$lte": +params.toAmount };
        }
        if (params.requestType) {
            match["requestType"] = { "$eq": params.requestType };
        }
        if (params.paymentStatus) {
            match["paymentStatus"] = { "$eq": params.paymentStatus };
        }
        if (params.paymentMode) {
            match["paymentMode"] = { "$eq": params.paymentMode };
        }
        if (params.status) {
            match["status"] = params.status;
        }
        aggregation.push({ "$match": match });
        aggregation.push({ "$lookup": { from: "hawker_users", localField: "hawkerId", foreignField: "_id", as: "hawkerDetails" } });
        aggregation.push({
            "$unwind": {
                path: "$hawkerDetails",
                preserveNullAndEmptyArrays: true
            }
        });
        let project = {
            orderId: 1,
            name: 1,
            mobileNo: 1,
            orderCreated: 1,
            totalItems: { $size: "$deliveryProducts" },
            totalPrice: 1,
            paymentMode: 1,
            status: 1,
            deliverBy: "$hawkerDetails.name",
            requestType: 1,
            deliveryDate: 1,
            scheduleTime: 1,
            created: 1,
            totalWallet: 1,
            paymentStatus: 1,
            cancelDate: 1,
            updatedTotalPrice: 1,
            isOrderUpdated: 1
        };
        aggregation.push({ "$project": project });
        let sort = {};
        if (params.sortBy && params.sortOrder) {
            if (params.sortBy === "orderCreated") {
                sort = { "orderCreated": params.sortOrder };
            }
            else {
                sort = { "orderId": params.sortOrder };
            }
        }
        else {
            sort = { "created": -1 };
        }
        aggregation.push({ "$sort": sort });
        return await this.paginateWithNextHit("orders", aggregation, params.limit, params.pageNo);
    }
    /**
     * @function onlineOrderListing
     * @Description This function is used for showing online order listing on Store
     */
    async onlineOrderListing(params) {
        const aggregation = [];
        const match = {};
        if (params.searchKey) {
            match["$or"] = [{ "orderId": { "$regex": params.searchKey, "$options": "-i" } },
                { "name": { "$regex": params.searchKey, "$options": "-i" } }];
        }
        if (params.requestType) {
            match["requestType"] = { "$eq": params.requestType };
        }
        if (params.paymentStatus) {
            match["paymentStatus"] = { "$eq": params.paymentStatus };
        }
        if (params.status) {
            match["status"] = params.status;
        }
        if (params.paymentMode) {
            match["paymentMode"] = { "$eq": params.paymentMode };
        }
        if (params.fromDate && !params.toDate) {
            match["orderCreated"] = { "$gte": params.fromDate };
        }
        else if (!params.fromDate && params.toDate) {
            match["orderCreated"] = { "$lte": params.toDate };
        }
        else if (params.fromDate && params.toDate) {
            match["orderCreated"] = { "$gte": params.fromDate, "$lte": params.toDate };
        }
        if (params.fromAmount && !params.toAmount) {
            match["totalPrice"] = { "$gte": +params.fromAmount };
        }
        else if (!params.fromAmount && params.toAmount) {
            match["totalPrice"] = { "$lte": +params.toAmount };
        }
        else if (params.fromAmount && params.toAmount) {
            match["totalPrice"] = { "$gte": +params.fromAmount, "$lte": +params.toAmount };
        }
        aggregation.push({ "$match": match });
        aggregation.push({ "$lookup": { from: "hawker_users", localField: "hawkerId", foreignField: "_id", as: "hawkerDetails" } });
        aggregation.push({
            "$unwind": {
                path: "$hawkerDetails",
                preserveNullAndEmptyArrays: true
            }
        });
        let project = {
            orderId: 1,
            name: 1,
            mobileNo: 1,
            orderCreated: 1,
            totalItems: { $size: "$deliveryProducts" },
            totalPrice: 1,
            paymentMode: 1,
            status: 1,
            deliverBy: "$hawkerDetails.name",
            requestType: 1,
            deliveryDate: 1,
            scheduleTime: 1,
            created: 1,
            paymentStatus: 1,
            totalWallet: 1,
            totalRefund: 1,
            updatedTotalPrice: 1,
            updatedRefundAmount: 1,
            updatedTotalWallet: 1,
            isOrderUpdated: 1,
            cancelDate: 1,
        };
        aggregation.push({ "$project": project });
        let sort = {};
        if (params.sortBy && params.sortOrder) {
            if (params.sortBy === "orderCreated") {
                sort = { "orderCreated": params.sortOrder };
            }
            else {
                sort = { "orderId": params.sortOrder };
            }
        }
        else {
            sort = { "created": -1 };
        }
        aggregation.push({ "$sort": sort });
        return await this.paginateWithNextHit("orders", aggregation, params.limit, params.pageNo);
    }
    /**
     * @function onlineOrderListingEgreen
     * @Description This function is used for showing online order listing on Egreen
     */
    async onlineOrderListingEgreen(params) {
        const aggregation = [];
        const match = {};
        if (params.jMartId) {
            match["jMartId"] = { $eq: new mongoose.Types.ObjectId(params.jMartId) };
        }
        if (params.storeId) {
            match["storeId"] = { $eq: new mongoose.Types.ObjectId(params.storeId) };
        }
        if (params.searchKey) {
            match["$or"] = [{ "orderId": { "$regex": params.searchKey, "$options": "-i" } },
                { "name": { "$regex": params.searchKey, "$options": "-i" } }];
        }
        if (params.fromDate && !params.toDate) {
            match["orderCreated"] = { "$gte": params.fromDate };
        }
        else if (!params.fromDate && params.toDate) {
            match["orderCreated"] = { "$lte": params.toDate };
        }
        else if (params.fromDate && params.toDate) {
            match["orderCreated"] = { "$gte": params.fromDate, "$lte": params.toDate };
        }
        if (params.fromAmount && !params.toAmount) {
            match["totalPrice"] = { "$gte": +params.fromAmount };
        }
        else if (!params.fromAmount && params.toAmount) {
            match["totalPrice"] = { "$lte": +params.toAmount };
        }
        else if (params.fromAmount && params.toAmount) {
            match["totalPrice"] = { "$gte": +params.fromAmount, "$lte": +params.toAmount };
        }
        if (params.requestType) {
            match["requestType"] = { "$eq": params.requestType };
        }
        if (params.paymentStatus) {
            match["paymentStatus"] = { "$eq": params.paymentStatus };
        }
        if (params.status) {
            match["status"] = params.status;
        }
        aggregation.push({ "$match": match });
        aggregation.push({ "$lookup": { from: "hawker_users", localField: "hawkerId", foreignField: "_id", as: "hawkerDetails" } });
        aggregation.push({
            "$unwind": {
                path: "$hawkerDetails",
                preserveNullAndEmptyArrays: true
            }
        });
        let project = {
            orderId: 1,
            name: 1,
            mobileNo: 1, orderCreated: 1, totalItems: { $size: "$deliveryProducts" },
            totalPrice: 1, paymentMode: 1, status: 1, deliverBy: "$hawkerDetails.name", requestType: 1,
            deliveryDate: 1, scheduleTime: 1, created: 1, totalWallet: 1, paymentStatus: 1, cancelDate: 1
        };
        aggregation.push({ "$project": project });
        let sort = {};
        if (params.sortBy && params.sortOrder) {
            if (params.sortBy === "orderCreated") {
                sort = { "orderCreated": params.sortOrder };
            }
            else {
                sort = { "orderId": params.sortOrder };
            }
        }
        else {
            sort = { "created": -1 };
        }
        aggregation.push({ "$sort": sort });
        return await this.paginateWithNextHit("orders", aggregation, params.limit, params.pageNo);
    }
    /**
     * @function onlineDetails
     * @Description This function is used for showing the details for a particular Online order  by Id
     */
    async onlineAndHawkerDetails(params) {
        const match = {};
        const Id = new mongoose.Types.ObjectId(params.Id);
        match["_id"] = Id;
        if (params.storeId) {
            match["storeId"] = new mongoose.Types.ObjectId(params.storeId);
        }
        const aggregation = [];
        aggregation.push({ "$match": match });
        const lookUp = {
            from: "hawker_users",
            let: { hawkerId: "$hawkerId" },
            pipeline: [
                { "$match": { $expr: { $eq: ["$_id", "$$hawkerId"] } } },
                { "$project": { _id: 1, name: 1 } }
            ],
            as: "hawkerData"
        };
        aggregation.push({ "$lookup": lookUp });
        aggregation.push({
            "$unwind": {
                path: "$hawkerData",
                preserveNullAndEmptyArrays: true
            }
        });
        const offerLookup = {
            from: "coupons",
            let: { offerId: "$offerId" },
            pipeline: [
                { "$match": { "$expr": { "$eq": ["$_id", "$$offerId"] } } },
                { "$project": { _id: 1, couponCode: 1, offerTitle: 1 } }
            ],
            as: "offerDetail"
        };
        aggregation.push({ "$lookup": offerLookup });
        aggregation.push({
            "$unwind": {
                path: "$offerDetail",
                preserveNullAndEmptyArrays: true
            }
        });
        const result = await this.getAllDoc("orders", aggregation); // subProducts // products
        let totalProducts = result[0].products.length;
        const totalSubProducts = result[0].subProducts.length;
        const products = [];
        for (let i = 0; i < totalProducts; i++) {
            for (let j = 0; j < totalSubProducts; j++) {
                if (result[0].products[i].productId.toString() === result[0].subProducts[j].productId.toString()) {
                    result[0].products[i].kg = result[0].products[i].kg - result[0].subProducts[j].kg;
                    result[0].products[i].gm = result[0].products[i].gm - result[0].subProducts[j].gm;
                    result[0].products[i].piece = result[0].products[i].piece - result[0].subProducts[j].piece;
                    break;
                }
            }
        }
        for (let i = 0; i < result[0].products.length; i++) {
            // console.log("DD", result[0].products[i].kg, result[0].products[i].gm, result[0].products[i].piece, typeof result[0].products[i].kg , typeof result[0].products[i].gm, typeof result[0].products[i].piece);
            if (result[0].products[i].kg !== 0 || result[0].products[i].gm !== 0 || result[0].products[i].piece !== 0) {
                products.push(result[0].products[i]);
                // totalProducts = totalProducts - 1;
                console.log("DD", result[0].products[i].kg, result[0].products[i].gm, result[0].products[i].piece, typeof result[0].products[i].kg, typeof result[0].products[i].gm, typeof result[0].products[i].piece);
            }
        }
        result[0].products = products;
        return result;
    }
    /**
     * @function onlineRequest
     * @Description This function is used for showing the list of today's online order request on store , jmart , egreen
     */
    async onlineRequest(params) {
        const aggregation = [];
        const previousDate = await appUtils.currentDate();
        const nextDate = await appUtils.nextDate();
        const match = {};
        if (params.jMartId) {
            match["jMartId"] = new mongoose.Types.ObjectId(params.jMartId);
        }
        if (params.storeId) {
            match["storeId"] = new mongoose.Types.ObjectId(params.storeId);
        }
        match["status"] = config.CONSTANT.ORDER_STATUS.ACCEPT;
        match["$or"] = [{ orderCreated: { $lt: nextDate } },
            { scheduleTime: { $lt: nextDate } }];
        if (params.paymentMode) {
            match["paymentMode"] = { $eq: params.paymentMode };
        }
        if (params.requestType) {
            match["requestType"] = { $eq: params.requestType };
        }
        if (params.fromDate && !params.toDate) {
            match["orderCreated"] = { "$gte": params.fromDate };
        }
        else if (!params.fromDate && params.toDate) {
            match["orderCreated"] = { "$lte": params.toDate };
        }
        else if (params.fromDate && params.toDate) {
            match["orderCreated"] = { "$gte": params.fromDate, "$lte": params.toDate };
        }
        aggregation.push({ "$match": match });
        aggregation.push({
            "$lookup": {
                from: "hawker_users", localField: "hawkerId",
                foreignField: "_id", as: "hawkerDetails"
            }
        });
        aggregation.push({
            "$unwind": {
                path: "$hawkerDetails",
                preserveNullAndEmptyArrays: true
            }
        });
        aggregation.push({
            "$lookup": {
                from: "vehicles", localField: "vehicleId",
                foreignField: "_id", as: "vehicleDetails"
            }
        });
        aggregation.push({
            "$unwind": {
                path: "$vehicleDetails",
                preserveNullAndEmptyArrays: true
            }
        });
        const project = {
            orderId: 1,
            name: 1,
            mobileNo: 1,
            orderCreated: 1,
            totalItems: { $size: "$deliveryProducts" },
            deliveryProducts: 1,
            totalPrice: 1,
            paymentMode: 1,
            hawkerName: "$hawkerDetails.name",
            hawkerId: "$hawkerDetails._id",
            vehicleDetails: "$vehicleDetails",
            requestType: 1,
            requestId: 1,
            assignedStatus: 1,
            scheduleTime: 1,
            totalWallet: 1,
            paymentStatus: 1,
            updatedTotalPrice: 1,
            updatedRefundAmount: 1,
            updatedTotalWallet: 1,
            isOrderUpdated: 1
        };
        aggregation.push({ "$project": project });
        if (params.searchKey) {
            const match1 = {};
            match1["$or"] = [{ "orderId": { "$regex": params.searchKey, "$options": "-i" } },
                { "name": { "$regex": params.searchKey, "$options": "-i" } }];
            aggregation.push({ "$match": match1 });
        }
        let sort = {};
        if (params.sortBy && params.sortOrder) {
            if (params.sortBy === "orderCreated") {
                sort = { "orderCreated": params.sortOrder };
            }
            else if (params.sortBy === "scheduleTime") {
                sort = { "scheduleTime": params.sortOrder };
            }
            else if (params.sortBy === "totalPrice") {
                sort = { "totalPrice": params.sortOrder };
            }
            else if (params.sortBy === "totalItems") {
                sort = { "totalItems": params.sortOrder };
            }
            else {
                sort = { "orderId": params.sortOrder };
            }
        }
        else {
            sort = { "orderCreated": 1 };
        }
        aggregation.push({ "$sort": sort });
        return await this.paginateWithNextHit("orders", aggregation, params.limit, params.pageNo);
    }
    /**
 * @function scheduledRequest
 * @Description This function is used for showing the list of today's n yesterday scheduled order request on store , jmart , egreen
 */
    async scheduledRequest(params) {
        const aggregation = [];
        const previousDate = await appUtils.currentDate();
        const nextDate = await appUtils.nextDate();
        const match = {};
        if (params.jMartId) {
            match["jMartId"] = new mongoose.Types.ObjectId(params.jMartId);
        }
        if (params.storeId) {
            match["storeId"] = new mongoose.Types.ObjectId(params.storeId);
        }
        match["status"] = config.CONSTANT.ORDER_STATUS.PENDING;
        if (params.fromDate && !params.toDate) {
            match["scheduleTime"] = { "$gte": params.fromDate };
        }
        else if (!params.fromDate && params.toDate) {
            match["scheduleTime"] = { "$lte": params.toDate };
        }
        else if (params.fromDate && params.toDate) {
            match["scheduleTime"] = { "$gte": params.fromDate, "$lte": params.toDate };
        }
        aggregation.push({ "$match": match });
        const project = {
            orderId: 1,
            name: 1,
            mobileNo: 1,
            orderCreated: 1,
            totalItems: { $size: "$products" },
            requestType: 1,
            requestId: 1,
            assignedStatus: 1,
            scheduleTime: 1,
            userId: 1
        };
        aggregation.push({ "$project": project });
        if (params.searchKey) {
            const match1 = {};
            match1["$or"] = [{ "orderId": { "$regex": params.searchKey, "$options": "-i" } },
                { "name": { "$regex": params.searchKey, "$options": "-i" } },
                { hawkerName: { "$regex": params.searchKey, "$options": "-i" } }
            ];
            aggregation.push({ "$match": match1 });
        }
        let sort = {};
        if (params.sortBy && params.sortOrder) {
            if (params.sortBy === "orderCreated") {
                sort = { "orderCreated": params.sortOrder };
            }
            else if (params.sortBy === "scheduleTime") {
                sort = { "scheduleTime": params.sortOrder };
            }
            else {
                sort = { "orderId": params.sortOrder };
            }
        }
        else {
            sort = { "scheduleTime": 1 };
        }
        aggregation.push({ "$sort": sort });
        return await this.paginateWithNextHit("orders", aggregation, params.limit, params.pageNo);
    }
    /**
     * @function assignedDeliveryBoyList
     * @description this function is used to give the list all delivery boy assigned for an order
     */
    async assignedDeliveryBoyList(entityId) {
        const storeId = new mongoose.Types.ObjectId(entityId);
        const prevDate = await appUtils.currentDate();
        const nextDate = await appUtils.nextDate();
        const query = {};
        query["storeId"] = storeId;
        query["status"] = { $eq: config.CONSTANT.ORDER_STATUS.ACCEPT };
        query["$or"] = [{ orderCreated: { $gt: prevDate, $lt: nextDate } }, { scheduleTime: { $gt: prevDate, $lt: nextDate } }];
        const projection = {};
        projection["hawkerId"] = 1;
        return await this.find("orders", query, projection, {}, {}, {}, {});
    }
    /**
     * @function BikeList
     * @Description This function is used for showing bike list which are not assigned
     */
    /**
     * @function order_Product_Validate
     * @Description This function is used to validate the quantity of the products in store [ it is called inside assignOnlineOrder]
     */
    // async order_Product_Validate(deliveryProduct: Array<any>) {
    // 	for (let i of deliveryProduct) {
    // 		const product = await this.findOne("storeproducts", { productId: i.productId, storeId: i.storeId }, { quantity: 1 }, {}, {});
    // 		let orderQuantity = i.packetNo;
    // 		if (i.cartPriceType === config.CONSTANT.PRICE_TYPE.PER_PIECE) {
    // 			orderQuantity = +orderQuantity;
    // 		} else {
    // 			switch (i.packetSize) {
    // 				case 0: {
    // 					orderQuantity = +orderQuantity * 100;
    // 					break;
    // 				}
    // 				case 1: {
    // 					orderQuantity = +orderQuantity * 250;
    // 					break;
    // 				}
    // 				case 2: {
    // 					orderQuantity = +orderQuantity * 500;
    // 					break;
    // 				}
    // 				case 3: {
    // 					orderQuantity = +orderQuantity * 1000;
    // 					break;
    // 				}
    // 			}
    // 		}
    // 		if (product.quantity < orderQuantity) {
    // 			return Promise.reject("Product Stock Is Empty , First Fill The Stock Then Assign It");
    // 		}
    // 	}
    // 	return;
    // }
    /**
     * @function rejectOrder
     * @Description This function is used for rejecting the online order in store
     */
    async getProductDetails(params) {
        try {
            const aggPipe = [];
            const match = {
            // status: config.CONSTANT.STATUS.ACTIVE
            };
            if (params && params._id)
                match._id = new mongoose.Types.ObjectId(params._id);
            aggPipe.push({
                $match: match
            });
            aggPipe.push({
                $lookup: {
                    from: "categories",
                    localField: "category",
                    foreignField: "_id",
                    as: "category"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$category",
                    preserveNullAndEmptyArrays: true
                }
            });
            aggPipe.push({
                $addFields: {
                    category: { $ifNull: ['$category.name', ''] }
                }
            });
            aggPipe.push({
                $lookup: {
                    from: "users",
                    localField: "userId",
                    foreignField: "_id",
                    as: "users"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$users",
                    preserveNullAndEmptyArrays: true
                }
            });
            aggPipe.push({
                $addFields: {
                    customer: "$users.userCode",
                    customerReference: "$users.userCode",
                    customerRefDate: "$users.createdAt",
                    plant: "$users.dispatchPlant",
                    name: "$users.name",
                    distributionArea: "$users.distributionArea"
                }
            });
            const productList = await this.aggregate("orders", aggPipe, {});
            return productList;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async rejectOrder(params) {
        const orderId = new mongoose.Types.ObjectId(params.orderId);
        const query = {};
        query["_id"] = orderId;
        const update = {};
        update["$set"] = { status: config.CONSTANT.ORDER_STATUS.CANCEL, cancelDate: new Date().getTime() };
        const orderDetails = await this.findOneAndUpdate("orders", query, update, { new: true });
        let walletAmount = 0;
        if (orderDetails.paymentMode === "Cash" && orderDetails.totalWallet > 0) {
            walletAmount += orderDetails.totalWallet;
        }
        else if (orderDetails.paymentMode !== "Cash" && orderDetails.paymentStatus === config.CONSTANT.PAYMENT_STATUS.SUCCESS) {
            if (orderDetails.totalWallet > 0) {
                walletAmount += orderDetails.totalWallet;
            }
            walletAmount += orderDetails.totalPrice;
        }
        return orderDetails;
    }
    /**
     * @function userListWithOrdersInformation
     */
    async userListWithOrdersInformation(params) {
        let { pageNo, limit, searchKey, sortBy, sortOrder, status, fromDate, toDate, rating, fromOrders, toOrders } = params;
        const storeId = new mongoose.Types.ObjectId(params.storeId);
        const aggPipe = [];
        const match = {};
        if (params.storeId) {
            match["storeId"] = storeId;
        }
        aggPipe.push({ "$match": match });
        const group = { _id: null, userId: { "$addToSet": "$userId" } };
        aggPipe.push({ "$group": group });
        let condtion = {};
        if (params.storeId) {
            condtion = { $eq: ["$$this.storeId", storeId] };
        }
        const lookupCustomer = {
            from: "users",
            let: { userId: "$userId" },
            pipeline: [
                { "$match": { "$expr": { $and: [{ "$in": ["$_id", "$$userId"] }, { "$ne": ["$status", config.CONSTANT.STATUS.DELETED] }] } } },
                {
                    "$project": {
                        name: 1,
                        email: 1,
                        countryCode: 1,
                        addressCount: { $cond: { if: { $isArray: "$addresses" }, then: { $size: "$addresses" }, else: 0 } },
                        mobileNo: 1,
                        dob: 1,
                        gender: 1,
                        avgRating: 1,
                        created: 1, status: 1, sno: 1,
                        totalPurchase: {
                            $reduce: {
                                input: "$orders",
                                initialValue: 0,
                                in: {
                                    $cond: {
                                        if: condtion,
                                        then: { "$add": ["$$value", "$$this.totalPurchase"] },
                                        else: "$$value"
                                    }
                                }
                            }
                        },
                        totalOrders: {
                            $reduce: {
                                input: "$orders",
                                initialValue: 0,
                                in: {
                                    $cond: {
                                        if: condtion,
                                        then: { "$add": ["$$value", "$$this.totalOrders"] },
                                        else: "$$value"
                                    }
                                }
                            }
                        },
                        totalReturns: {
                            $reduce: {
                                input: "$orders",
                                initialValue: 0,
                                in: {
                                    $cond: {
                                        if: condtion,
                                        then: { "$add": ["$$value", "$$this.totalReturns"] },
                                        else: "$$value"
                                    }
                                }
                            }
                        }
                    }
                }
            ],
            as: "customer"
        };
        aggPipe.push({ "$lookup": lookupCustomer });
        aggPipe.push({
            "$unwind": {
                path: "$customer",
                preserveNullAndEmptyArrays: true
            }
        });
        const match1 = {};
        if (searchKey) {
            match1["$or"] = [
                { "customer.name": { "$regex": searchKey, "$options": "-i" } },
                { "customer.mobileNo": { "$regex": searchKey, "$options": "-i" } },
                { "customer.sno": { "$regex": searchKey, "$options": "-i" } }
            ];
        }
        if (status) {
            match1["$and"] = [{ "customer.status": status }, { "customer.status": { "$ne": config.CONSTANT.STATUS.DELETED } }];
        }
        else {
            match1["customer.status"] = { "$ne": config.CONSTANT.STATUS.DELETED };
        }
        if (rating) {
            match1["customer.rating"] = { "$eq": rating };
        }
        if (fromDate && !toDate) {
            match1["customer.created"] = { "$gte": fromDate };
        }
        else if (toDate && !fromDate) {
            match1["customer.created"] = { "$lte": toDate };
        }
        else if (fromDate && toDate) {
            match1["customer.created"] = { "$gte": fromDate, "$lte": toDate };
        }
        if (fromOrders && !toOrders) {
            match1["customer.totalOrders"] = { "$gte": fromOrders };
        }
        else if (toOrders && !fromOrders) {
            match1["customer.totalOrders"] = { "$lte": toOrders };
        }
        else if (toOrders && fromOrders) {
            match1["customer.totalOrders"] = { "$gte": fromOrders, "$lte": toOrders };
        }
        aggPipe.push({ "$match": match1 });
        const project = { customer: 1 };
        aggPipe.push({ "$project": project });
        let sort = {};
        if (sortBy && sortOrder) {
            if (sortBy === "name") {
                sort = { "customer.name": sortOrder };
            }
            else if (sortBy === "orders") {
                sort = { "customer.totalOrders": sortOrder };
            }
            else if (sortBy === "purchases") {
                sort = { "customer.totalPurchase": sortOrder };
            }
            else if (sortBy === "totalAddress") {
                sort = { addressCount: sortOrder };
            }
            else {
                sort = { "customer.created": sortOrder };
            }
        }
        else {
            sort = { "customer.created": -1 };
        }
        aggPipe.push({ "$sort": sort });
        return this.paginateWithNextHit("orders", aggPipe, limit, pageNo);
    }
    /**
     * @function userOrdersList
     */
    async userOrdersList(params) {
        let { limit, pageNo, fromDate, toDate, sortBy, sortOrder } = params;
        const aggPipe = [];
        const match = {};
        match["userId"] = new mongoose.Types.ObjectId(params.userId);
        if (params.storeId) {
            match["storeId"] = new mongoose.Types.ObjectId(params.storeId);
        }
        if (params.jmartId) {
            match["jMartId"] = new mongoose.Types.ObjectId(params.jmartId);
        }
        if (params.searchKey) {
            match["orderId"] = { "$regex": params.searchKey, "$options": "-i" };
        }
        if (fromDate && !toDate) {
            match["deliveryDate"] = { "$gte": fromDate };
        }
        if (toDate && !fromDate) {
            match["deliveryDate"] = { "$lte": toDate };
        }
        if (fromDate && toDate) {
            match["deliveryDate"] = { "$gte": fromDate, "$lte": toDate };
        }
        aggPipe.push({ "$match": match });
        const project = {
            orderId: 1,
            requestType: 1,
            mobileNo: 1,
            deliveryDate: 1,
            deliveryProducts: 1,
            totalPrice: 1,
            paymentMode: 1,
            status: 1,
            created: 1,
            storeId: 1,
            jMartId: 1,
            scheduleTime: 1,
            orderCreated: 1,
            userRate: 1,
            hawkerRate: 1,
            subTotalPrice: 1,
            isOrderUpdated: 1,
            updatedTotalWallet: 1,
            updatedTotalPrice: 1
        };
        aggPipe.push({ "$project": project });
        let sort = {};
        if (sortBy && sortOrder) {
            if (sortBy === "orderType") {
                sort = { "requestType": sortOrder };
            }
            else if (sortBy === "deliveryDate") {
                sort = { "deliveryDate": sortOrder };
            }
            else {
                sort = { "totalPrice": sortOrder };
            }
        }
        else {
            sort = { "created": -1 };
        }
        aggPipe.push({ "$sort": sort });
        return await this.paginateWithNextHit("orders", aggPipe, limit, pageNo);
    }
    /**
     * @function hawkerSale
    */
    async hawkerSale(params) {
        try {
            const aggregation = [];
            const match = {};
            match["hawkerId"] = { $eq: new mongoose.Types.ObjectId(params.Id) };
            match["status"] = config.CONSTANT.ORDER_STATUS.DELIVERED;
            if (params.fromDate && !params.toDate) {
                match["orderCreated"] = { "$gte": params.fromDate };
            }
            else if (!params.fromDate && params.toDate) {
                match["orderCreated"] = { "$lte": params.toDate };
            }
            else if (params.fromDate && params.toDate) {
                match["orderCreated"] = { "$gte": params.fromDate, "$lte": params.toDate };
            }
            aggregation.push({ "$match": match });
            const facet = {
                totalSale: [{ "$group": { _id: null, price: { "$sum": { "$floor": "$totalPrice" } }, subTotalPrice: { "$sum": { "$floor": "$subTotalPrice" } } } },
                    { "$project": { price: { "$add": ["$price", "$subTotalPrice"] } } }],
                totalCash: [{ "$match": { paymentMode: { "$eq": "Cash" } } },
                    {
                        "$project": {
                            totalOnlinePrice: {
                                "$cond": {
                                    if: { "$eq": ["$isOrderUpdated", true] },
                                    then: { "$subtract": ["$updatedTotalPrice", "$updatedTotalWallet"] }, else: "$totalPrice"
                                }
                            }
                        }
                    },
                    { "$group": { _id: null, price: { $sum: { "$floor": "$totalOnlinePrice" } } } },
                ],
                totalSubCash: [{ "$match": { subPaymentMode: { "$eq": "Cash" } } },
                    { "$group": { _id: null, price: { "$sum": { "$floor": "$subTotalPrice" } } } },
                ],
                totalOnline: [
                    { "$match": { paymentMode: { "$ne": "Cash" } } },
                    { "$project": { totalOnlinePrice: { "$cond": { if: { "$eq": ["$isOrderUpdated", true] }, then: "$updatedTotalPrice", else: "$totalPrice" } } } },
                    { "$group": { _id: null, price: { $sum: { "$floor": "$totalOnlinePrice" } } } },
                ],
                totalSubOnline: [{ "$match": { subPaymentMode: { "$ne": "Cash" } } },
                    { "$group": { _id: null, price: { "$sum": { "$floor": "$subTotalPrice" } } } },
                ],
                totalCompleted: [{ "$count": "total" }],
            };
            aggregation.push({ "$facet": facet });
            return await this.getAllDoc("orders", aggregation);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    /**
    * @function onlineDashboardGraph (daily , weekly , monthly , yearly)
    */
    async onlineOrderDashboardGraph(params) {
        const aggregation = [];
        const match = {};
        match["status"] = {
            "$nin": [config.CONSTANT.ORDER_STATUS.REJECT,
                config.CONSTANT.ORDER_STATUS.CANCEL_BY_USER]
        };
        if (params.jmartId) {
            match["jMartId"] = { $eq: new mongoose.Types.ObjectId(params.jmartId) };
        }
        if (params.storeId) {
            match["storeId"] = { $eq: new mongoose.Types.ObjectId(params.storeId) };
        }
        aggregation.push({ "$match": match });
        aggregation.push({
            "$project": {
                year: { "$year": { "$toDate": "$created" } }, month: { "$month": { "$toDate": "$created" } },
                day: { "$dayOfMonth": { "$toDate": "$created" } },
                week: { "$add": [1, { "$floor": { "$divide": [{ "$dayOfMonth": { "$toDate": "$created" } }, 7] } }] },
                created: 1
            }
        });
        switch (params.type) {
            case config.CONSTANT.GRAPH_TYPE.DAILY: {
                const currentWeek = 1 + Math.floor(new Date().getDate() / 7);
                aggregation.push({ "$match": { year: params.year, month: params.month, week: currentWeek } });
                aggregation.push({
                    "$group": {
                        _id: { year: "$year", month: "$month", day: "$day" },
                        onlineOrder: { "$push": { month: "$month", day: "$day" } }
                    }
                });
                aggregation.push({ "$group": { _id: "$_id.year", data: { "$push": { day: "$_id.day", count: { "$size": "$onlineOrder" } } } } });
                aggregation.push({ "$unwind": "$data" });
                aggregation.push({ "$replaceRoot": { newRoot: "$data" } });
                break;
            }
            case config.CONSTANT.GRAPH_TYPE.WEEKLY: {
                aggregation.push({ "$match": { year: params.year, month: params.month } });
                aggregation.push({
                    "$group": {
                        _id: { year: "$year", month: "$month", week: "$week" },
                        onlineOrder: { "$push": { month: "$month", week: "$week" } }
                    }
                });
                aggregation.push({ "$group": { _id: "$_id.year", data: { "$push": { week: "$_id.week", count: { "$size": "$onlineOrder" } } } } });
                aggregation.push({ "$unwind": "$data" });
                aggregation.push({ "$replaceRoot": { newRoot: "$data" } });
                break;
            }
            case config.CONSTANT.GRAPH_TYPE.MONTHLY: {
                aggregation.push({ "$match": { year: params.year } });
                aggregation.push({ "$group": { _id: { year: "$year", month: "$month" }, onlineOrder: { "$push": { month: "$month" } } } });
                aggregation.push({ "$group": { _id: "$_id.year", data: { "$push": { month: "$_id.month", count: { "$size": "$onlineOrder" } } } } });
                aggregation.push({ "$unwind": "$data" });
                aggregation.push({ "$replaceRoot": { newRoot: "$data" } });
                break;
            }
            case config.CONSTANT.GRAPH_TYPE.YEARLY: {
                aggregation.push({ "$group": { _id: { year: "$year" }, onlineOrder: { "$push": { year: "$year" } } } });
                aggregation.push({ "$project": { year: "$_id.year", _id: 0, count: { "$size": "$onlineOrder" } } });
                break;
            }
        }
        return await this.aggregate("orders", aggregation, {});
    }
    /**
 * @function retailTotalOrders (weekly , monthly , yearly)
 */
    async deliveryRevenueGraph(params) {
        const aggregation = [];
        const match1 = {};
        match1["status"] = { $eq: config.CONSTANT.ORDER_STATUS.DELIVERED };
        if (params.jmartId) {
            match1["jMartId"] = { $eq: new mongoose.Types.ObjectId(params.jmartId) };
        }
        if (params.storeId) {
            match1["storeId"] = { $eq: new mongoose.Types.ObjectId(params.storeId) };
        }
        aggregation.push({ "$match": match1 });
        aggregation.push({
            "$project": {
                totalPrice: 1,
                year: { "$year": { "$toDate": "$createdAt" } }, month: { "$month": { "$toDate": "$createdAt" } },
                day: { "$dayOfMonth": { "$toDate": "$createdAt" } },
                week: { "$add": [1, { "$floor": { "$divide": [{ "$dayOfMonth": { "$toDate": "$createdAt" } }, 7] } }] },
                createdAt: 1
            }
        });
        switch (params.type) {
            case config.CONSTANT.GRAPH_TYPE.DAILY: {
                const currentWeek = 1 + Math.floor(new Date().getDate() / 7);
                aggregation.push({ "$match": { year: params.year, month: params.month, week: currentWeek } });
                aggregation.push({
                    "$group": {
                        _id: { year: "$year", month: "$month", day: "$day" },
                        deliveryPrice: { "$sum": "$totalPrice" }
                    }
                });
                aggregation.push({ "$group": { _id: "$_id.year", data: { "$push": { day: "$_id.day", count: "$deliveryPrice" } } } });
                aggregation.push({ "$unwind": "$data" });
                aggregation.push({ "$replaceRoot": { newRoot: "$data" } });
                break;
            }
            case config.CONSTANT.GRAPH_TYPE.WEEKLY: {
                aggregation.push({ "$match": { year: params.year, month: params.month } });
                aggregation.push({
                    "$group": {
                        _id: { year: "$year", month: "$month", week: "$week" },
                        deliveryPrice: { "$sum": "$totalPrice" }
                    }
                });
                aggregation.push({ "$group": { _id: "$_id.year", data: { "$push": { week: "$_id.week", count: "$deliveryPrice" } } } });
                aggregation.push({ "$unwind": "$data" });
                aggregation.push({ "$replaceRoot": { newRoot: "$data" } });
                break;
            }
            case config.CONSTANT.GRAPH_TYPE.MONTHLY: {
                aggregation.push({ "$match": { year: params.year } });
                aggregation.push({ "$group": { _id: { year: "$year", month: "$month" }, deliveryPrice: { "$sum": "$totalPrice" } } });
                aggregation.push({ "$group": { _id: "$_id.year", data: { "$push": { month: "$_id.month", count: "$deliveryPrice" } } } });
                aggregation.push({ "$unwind": "$data" });
                aggregation.push({ "$replaceRoot": { newRoot: "$data" } });
                break;
            }
            case config.CONSTANT.GRAPH_TYPE.YEARLY: {
                aggregation.push({ "$group": { _id: { year: "$year" }, deliveryPrice: { "$sum": "$totalPrice" } } });
                aggregation.push({ "$project": { year: "$_id.year", _id: 0, count: "$deliveryPrice" } });
                break;
            }
        }
        return await this.aggregate("orders", aggregation, {});
    }
    /**
     * @description This function is used to update the delivery Products inside the order
     */
    async updateDeliveryStatus(orderId, productId, status) {
        try {
            const query = { _id: new mongoose.Types.ObjectId(orderId) };
            const update = {};
            update["$set"] = { "deliveryProducts.$[i].productStatus": status };
            const options = {};
            options["arrayFilters"] = [{ "i.productId": productId }];
            return await this.findOneAndUpdate("orders", query, update, options);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async updateHawkerRequestStatus(orderId, productId, status) {
        try {
            const query = { _id: new mongoose.Types.ObjectId(orderId) };
            const update = {};
            update["$set"] = { "products.$[i].productStatus": status };
            const options = {};
            options["arrayFilters"] = [{ "i.productId": productId }];
            return await this.findOneAndUpdate("orders", query, update, options);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    /**
     * @description This function is used to dec the price of the orders
     */
    async decreaseOrderPrice(order_id, totalPrice, totalDiscount) {
        try {
            const query = { _id: new mongoose.Types.ObjectId(order_id) };
            const update = {};
            update["$inc"] = { totalPrice: -totalPrice, totalDiscount: -totalDiscount };
            await this.findOneAndUpdate("orders", query, update, { new: true });
            return;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    /**
     * @description This function is used to get the order requestType
     */
    async getRequestType(orderId) {
        try {
            return await this.findOne("orders", { _id: new mongoose.Types.ObjectId(orderId) }, { requestType: 1, requestId: 1 }, {}, {});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    // /**
    //  * @function topProductList
    //  */
    // async topProductList(params: AdminRequest.Dashboard) {
    // 	const aggregation = [];
    // 	const match = {};
    // 	if (params.jmartId) {
    // 		match["jMartId"] = { $eq: new mongoose.Types.ObjectId(params.jmartId) };
    // 	}
    // 	if (params.storeId) {
    // 		match["storeId"] = { $eq: new mongoose.Types.ObjectId(params.storeId) };
    // 	}
    // 	if (params.fromDate && !params.toDate) {
    // 		match["created"] = { "$gte": params.fromDate };
    // 	}
    // 	if (params.toDate && !params.fromDate) {
    // 		match["created"] = { "$lte": params.toDate };
    // 	}
    // 	if (params.fromDate && params.toDate) {
    // 		match["created"] = { "$gte": params.fromDate, "$lte": params.toDate };
    // 	}
    // 	aggregation.push({ "$match": match });
    // }
    /**
 * @function topUserList
 */
    async topUserList(params) {
        const storeId = new mongoose.Types.ObjectId(params.storeId);
        const jMartId = new mongoose.Types.ObjectId(params.jmartId);
        const aggPipe = [];
        const match = {};
        if (params.fromDate && !params.toDate) {
            match["created"] = { "$gte": params.fromDate };
        }
        if (params.toDate && !params.fromDate) {
            match["created"] = { "$lte": params.toDate };
        }
        if (params.fromDate && params.toDate) {
            match["created"] = { "$gte": params.fromDate, "$lte": params.toDate };
        }
        if (params.jmartId) {
            match["jMartId"] = jMartId;
        }
        if (params.storeId) {
            match["storeId"] = storeId;
        }
        match["status"] = config.CONSTANT.ORDER_STATUS.DELIVERED;
        aggPipe.push({ "$match": match });
        const group = { _id: null, userId: { "$addToSet": "$userId" } };
        aggPipe.push({ "$group": group });
        let condtion = {};
        if (params.storeId && !params.jmartId) {
            condtion = { $eq: ["$$this.storeId", storeId] };
        }
        else if (params.jmartId && !params.storeId) {
            condtion = { $eq: ["$$this.jMartId", jMartId] };
        }
        else if (params.jmartId && params.storeId) {
            condtion = { $and: [{ $eq: ["$$this.storeId", storeId] }, { $eq: ["$$this.jMartId", jMartId] }] };
        }
        const lookupCustomer = {
            from: "users",
            let: { userId: "$userId" },
            pipeline: [
                { "$match": { "$expr": { $and: [{ "$in": ["$_id", "$$userId"] }, { "$ne": ["$status", config.CONSTANT.STATUS.DELETED] }] } } },
                {
                    "$project": {
                        name: 1, mobileNo: 1, rating: 1, profilePicture: 1,
                        totalPurchase: {
                            $reduce: {
                                input: "$orders",
                                initialValue: 0,
                                in: {
                                    $cond: {
                                        if: condtion,
                                        then: { "$add": ["$$value", "$$this.totalPurchase"] },
                                        else: "$$value"
                                    }
                                }
                            }
                        },
                        totalOrders: {
                            $reduce: {
                                input: "$orders",
                                initialValue: 0,
                                in: {
                                    $cond: {
                                        if: condtion,
                                        then: { "$add": ["$$value", "$$this.totalOrders"] },
                                        else: "$$value"
                                    }
                                }
                            }
                        },
                    }
                },
                {
                    "$addFields": {
                        total: {
                            "$cond": {
                                "if": { "$eq": ["$totalOrders", 0] },
                                then: 0, else: { "$divide": ["$totalPurchase", "$totalOrders"] }
                            }
                        }
                    }
                },
                { "$sort": { total: -1 } },
                { "$match": { "$expr": { "$gt": ["$total", 0] } } },
                { "$limit": 5 }
            ],
            as: "customer"
        };
        aggPipe.push({ "$lookup": lookupCustomer });
        const project = { customer: 1 };
        aggPipe.push({ "$project": project });
        return await this.aggregate("orders", aggPipe, {});
    }
    /**
     * @function totalUser
     * @description get the total user of store / jmart who have purchased the products
     */
    async totalUser(params) {
        try {
            const storeId = new mongoose.Types.ObjectId(params.storeId);
            const jMartId = new mongoose.Types.ObjectId(params.jmartId);
            const aggPipe = [];
            const match = {};
            if (params.fromDate && !params.toDate) {
                match["created"] = { "$gte": params.fromDate };
            }
            if (params.toDate && !params.fromDate) {
                match["created"] = { "$lte": params.toDate };
            }
            if (params.fromDate && params.toDate) {
                match["created"] = { "$gte": params.fromDate, "$lte": params.toDate };
            }
            if (params.jmartId) {
                match["jMartId"] = jMartId;
            }
            if (params.storeId) {
                match["storeId"] = storeId;
            }
            aggPipe.push({ "$match": match });
            const group = { _id: null, count: { "$addToSet": "$userId" } };
            aggPipe.push({ "$group": group });
            aggPipe.push({ "$project": { count: { "$size": "$count" } } });
            const result = await this.getAllDoc("orders", aggPipe);
            return result;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async updateOrderDetails(params) {
        const query = { _id: new mongoose.Types.ObjectId(params.Id), "deliveryProducts.productId": params.productId };
        const update = {
            "deliveryProducts.$.actualQuantity": params.actualQuantity,
            "deliveryProducts.$.productPrice": params.productPrice,
            "finalAmount": params.finalAmount,
            "updatedTotalPrice": params.totalPrice,
            "updatedTotalWallet": params.walletAmount,
            "updatedRefundAmount": params.refundAmount,
            "isOrderUpdated": true
        };
        console.log("***************** Modifed Order update *******************", params);
        return await this.updateOne("orders", query, update, {});
    }
    async findOrderProduct(params) {
        const query = { _id: new mongoose.Types.ObjectId(params.Id), "deliveryProducts.productId": params.productId };
        const update = {
            "deliveryProducts.$.actualQuantity": params.actualQuantity,
            "deliveryProducts.$.productPrice": params.productPrice,
            "finalAmount": params.finalAmount,
            "updatedTotalPrice": params.totalPrice,
            "updatedTotalWallet": params.walletAmount,
            "updatedRefundAmount": params.refundAmount,
            "isOrderUpdated": true
        };
        console.log("***************** Modifed Order update *******************", params);
        return await this.updateOne("orders", query, update, {});
    }
    async getOrderProductDetails(params, orderId) {
        const query = {};
        query._id = orderId;
        const projection = {
            _id: 1,
            userId: 1,
            requestId: 1,
            storeCartId: 1,
            hawkerId: 1,
            productType: 1,
            requestType: 1,
            paymentStatus: 1,
            isOrderUpdated: 1,
            deliveryProducts: { $elemMatch: { productId: new mongoose.Types.ObjectId(params.productId) } }
        };
        return await this.findOneLean("orders", query, projection, {});
    }
    async rejectScheduledOrderAdmin(params, storeId) {
        try {
            const query = {};
            query["_id"] = new mongoose.Types.ObjectId(params.orderId);
            query["storeId"] = new mongoose.Types.ObjectId(storeId);
            const isExists = await this.findOne("orders", query, { _id: 1 }, {}, {});
            if (!isExists) {
                return Promise.reject("Scheduled Order not exists with this Id.");
            }
            const update = { status: config.CONSTANT.ORDER_STATUS.CANCEL, cancelDate: new Date().getTime() };
            return await this.findOneAndUpdate("orders", query, update, {});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
}
exports.OrderDao = OrderDao;
exports.orderDao = new OrderDao();
//# sourceMappingURL=orderDao.js.map