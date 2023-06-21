"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.offerController = exports.OfferController = void 0;
const offerDao_1 = require("./offerDao");
const config = require("../../../config");
const offerConstant = require("./offerConstant");
class OfferController {
    async adminOffersList(params) {
        try {
            const offers = await offerDao_1.offerDao.getOffersOnEgreen(params);
            return config.MESSAGES.SUCCESS.DEFAULT(offers);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async createOffers(params) {
        try {
            let coupon = "";
            let possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
            for (let i = 0; i < 6; i++) {
                coupon += possible.charAt(Math.floor(Math.random() * possible.length));
            }
            params.couponCode = coupon;
            if (params.discountType === config.CONSTANT.DISCOUNT_TYPE.PRODUCT) {
                const offer = await offerDao_1.offerDao.getProductsInOffer(params);
                if (offer) {
                    return Promise.reject(offerConstant.MESSAGES.ERROR.SORRY_INVAILID_OFFER);
                }
            }
            if (params.discountType === config.CONSTANT.DISCOUNT_TYPE.PRODUCT && params.status === config.CONSTANT.STATUS.ACTIVE) {
                params.productIds.forEach(async (product) => {
                    const productDetails = await offerDao_1.offerDao.getOfferProduct({ storeId: params.storeId, productId: product });
                    if (productDetails) {
                        params.offerPrice = productDetails.price - ((productDetails.price * params.discount) / 100);
                        params.offerDiscount = params.discount;
                        await offerDao_1.offerDao.updateStoreProductOffer(params, productDetails._id);
                    }
                });
            }
            if (params.userIds && params.userIds.length > 0) {
                params.showOfferType = config.CONSTANT.DISCOUNT_USER.SELECTED;
            }
            else {
                params.showOfferType = config.CONSTANT.DISCOUNT_USER.ALL;
            }
            const offers = await offerDao_1.offerDao.jmartOfferCreation(params);
            if (!offers) {
                return Promise.reject("Offer created unsuccessfully");
            }
            // const egreenDetail = await superAdminDao.getSuperAdminId();
            // const saveNotification: any = {};
            // saveNotification["title"] = config.CONSTANT.WEB_NOTIFICATION_DATA.OFFER_REQUESTED_BY_JMART.TITLE;
            // saveNotification["link"] = config.CONSTANT.WEB_NOTIFICATION_DATA.OFFER_REQUESTED_BY_JMART.LINK;
            // saveNotification["message"] = config.CONSTANT.WEB_NOTIFICATION_DATA.OFFER_REQUESTED_BY_JMART.MESSAGES + params.offerTitle;
            // saveNotification["platform"] = config.CONSTANT.DEVICE_TYPE.WEB;
            // saveNotification["module"] = config.CONSTANT.NOTIFICATION_MODULE.OFFER;
            // saveNotification["entityId"] = egreenDetail._id;
            // adminNotificationController.addNotification(saveNotification, config.CONSTANT.ADMIN_TYPE.E_GREEN);
            return offerConstant.MESSAGES.SUCCESS.OFFER_CREATED;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async editOffer(payload) {
        try {
            if (!payload.userIds) {
                payload.userIds = [];
            }
            if (payload.discountType === config.CONSTANT.DISCOUNT_TYPE.PRODUCT) {
                const offer = await offerDao_1.offerDao.getProductsInOfferExcept(payload);
                if (offer) {
                    return Promise.reject(offerConstant.MESSAGES.ERROR.SORRY_INVAILID_OFFER);
                }
            }
            const offerDetails = await offerDao_1.offerDao.offerDetails(payload);
            if (payload.discountType === config.CONSTANT.DISCOUNT_TYPE.PRODUCT && payload.status === config.CONSTANT.STATUS.ACTIVE) {
                if (offerDetails) {
                    offerDetails.productIds.forEach(async (product) => {
                        const productDetails = await offerDao_1.offerDao.getOfferProduct({ storeId: payload.storeId, productId: product });
                        if (productDetails) {
                            payload.offerPrice = productDetails.price - ((productDetails.price * payload.discount) / 100);
                            await offerDao_1.offerDao.updateStoreProductOffer({ storeProductId: payload.storeId, offerDiscount: 0, offerPrice: 0 }, productDetails._id);
                        }
                    });
                }
                payload.productIds.forEach(async (product) => {
                    const productDetails = await offerDao_1.offerDao.getOfferProduct({ storeId: payload.storeId, productId: product });
                    if (productDetails) {
                        payload.offerPrice = productDetails.price - ((productDetails.price * payload.discount) / 100);
                        payload.offerDiscount = payload.discount;
                        await offerDao_1.offerDao.updateStoreProductOffer(payload, productDetails._id);
                    }
                });
            }
            if (payload.discountType === config.CONSTANT.DISCOUNT_TYPE.PRODUCT && payload.status === config.CONSTANT.STATUS.INACTIVE) {
                const offerDetails = await offerDao_1.offerDao.offerDetails(payload);
                offerDetails.productIds.forEach(async (product) => {
                    const productDetails = await offerDao_1.offerDao.getOfferProduct({ storeId: payload.storeId, productId: product });
                    if (productDetails) {
                        payload.offerPrice = productDetails.price - ((productDetails.price * payload.discount) / 100);
                        await offerDao_1.offerDao.updateStoreProductOffer({ storeProductId: payload.storeId, offerDiscount: 0, offerPrice: 0 }, productDetails._id);
                    }
                });
            }
            // if (payload.userIds && offerDetails.userIds && Array.isArray(payload.userIds)) {
            //     payload.userIds.forEach(userId => {
            //         payload.title = config.MESSAGE.NOTIFICATION_TITLE.RECEIVED_COUPONS;
            //         payload.message = config.MESSAGE.NOTIFICATION_MESSAGE.RECEIVED_COUPONS(offerDetails);
            //         payload.notificationType = config.CONSTANT.NOTIFICATIONS.ORDER_DELIVERED;
            //         payload.hawkerId = payload.hawkerId;
            //         push.sendUserRequestPush({ ...payload, userId });
            //     });
            //     offerDetails.userIds.forEach(element => {
            //         payload.userIds.push(element);
            //     });
            // }
            // if (payload.userIds && payload.userIds.length > 0) {
            // 	payload.showOfferType = config.CONSTANT.DISCOUNT_USER.SELECTED;
            // } else {
            // 	payload.showOfferType = config.CONSTANT.DISCOUNT_USER.ALL;
            // }
            // payload.isNewUser = offerDetails.isNewUser;
            await offerDao_1.offerDao.editOffer(payload);
            return offerConstant.MESSAGES.SUCCESS.OFFER_UPDATED;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    async deleteOfferUser(params) {
        try {
            const offer = await offerDao_1.offerDao.offerDetailsTodelete(params);
            if (!offer || offer.length < 1) {
                return offerConstant.MESSAGES.ERROR.OFFER_NOT_EXIST;
            }
            params.userIds = offer[0].users;
            await offerDao_1.offerDao.deleteOfferUser(params);
            return offerConstant.MESSAGES.SUCCESS.USER_DELETED;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async verifyOffer(params) {
        try {
            const offers = await offerDao_1.offerDao.findUserOfferById(params);
            console.log("offers", offers);
            if (!offers) {
                return offerConstant.MESSAGES.SUCCESS.SORRY_INVAILID_OFFER({ valid: false });
            }
            if (offers.minAmount > params.price) {
                return offerConstant.MESSAGES.SUCCESS.SORRY_INVAILID_OFFER({ valid: false });
            }
            if (offers.usedBy && offers.usedBy.length > 0) {
                console.log("total used", offers.usedBy, params.userId);
                if (offers.userCodeLimit <= offers.usedBy[0].total) {
                    return offerConstant.MESSAGES.SUCCESS.SORRY_COUPON_LIMIT_EXCEED({ valid: false });
                }
            }
            return config.MESSAGES.SUCCESS.DEFAULT({ valid: true });
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    async offerAction(params, tokenData) {
        try {
            let status = '';
            if (params.status == config.CONSTANT.STATUS.ACTIVE) {
                status = 'activated';
            }
            else if (params.status == config.CONSTANT.STATUS.DELETED) {
                status = 'deleted';
            }
            else if (params.status == config.CONSTANT.STATUS.INACTIVE) {
                status = 'in-activated';
            }
            const result = await offerDao_1.offerDao.changeOfferStatus(params);
            return offerConstant.MESSAGES.SUCCESS.OFFER_ACTION(status);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    async offersList(params) {
        try {
            const offers = await offerDao_1.offerDao.getCoupons(params);
            return config.MESSAGES.SUCCESS.DEFAULT({ offers: offers });
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    async offerDetail(params) {
        try {
            const step1 = await offerDao_1.offerDao.offerDetails(params);
            if (step1.discountType === config.CONSTANT.DISCOUNT_TYPE.PRODUCT) {
                step1.product = await offerDao_1.offerDao.getProductDetails(step1) || [];
            }
            return config.MESSAGES.SUCCESS.DEFAULT(step1);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function verifyHawkerOffer
     * @description function is used for verifyHawkerOffer,
     */
    async offerAddedUser(params) {
        try {
            const offers = await offerDao_1.offerDao.findOfferDetails(params);
            console.log("offers", offers);
            if (!offers) {
                return offerConstant.MESSAGES.ERROR.OFFER_NOT_EXIST;
            }
            const offer = await offerDao_1.offerDao.findAddedUsersInOffer(params, offers);
            return config.MESSAGES.SUCCESS.DEFAULT(offer);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function verifyHawkerOffer
     * @description function is used for verifyHawkerOffer,
     */
    async offerNonAddedUser(params) {
        try {
            const offers = await offerDao_1.offerDao.findOfferDetails(params);
            console.log("offers", offers);
            if (!offers) {
                return offerConstant.MESSAGES.ERROR.OFFER_NOT_EXIST;
            }
            const offer = await offerDao_1.offerDao.findNonAddedUsersInOffer(params, offers);
            return config.MESSAGES.SUCCESS.DEFAULT(offer);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
}
exports.OfferController = OfferController;
exports.offerController = new OfferController();
//# sourceMappingURL=offerController.js.map