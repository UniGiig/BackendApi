"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.orderController = exports.OrderController = void 0;
const orderDao_1 = require("./orderDao");
const config = require("../../../config");
const orderConstant = require("./orderConstant");
const cart_1 = require("../cart");
const offer_1 = require("../offer");
const json2csv_1 = require("../../../lib/json2csv");
const appUtils = require("../../../utils/appUtils");
class OrderController {
    /**
     * @function Create request history
     * @description This function is used for create request history
     */
    async createRequest(params) {
        try {
            delete params.status;
            const schedule = await orderDao_1.orderDao.createSchedule(params);
            return orderConstant.MESSAGES.SUCCESS.SCHEDULE_ADDED(schedule);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function Update request history
     * @description This function is used for update request history
     */
    async updateRequest(params) {
        try {
            orderDao_1.orderDao.updateRequest(params);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function createOrder
     * @description This function is used for create order
     */
    async createOrder(params) {
        try {
            console.log("********************payment params******", params);
            params.name = params.userData.name;
            params.countryCode = params.userData.countryCode;
            params.mobileNo = params.userData.mobileNo;
            params.userId = params.userData.userId;
            params.userCode = params.userData.userCode;
            // if (orderDetails && orderDetails.status === config.CONSTANT.ORDER_STATUS.DELIVERED) {
            //     return Promise.reject(orderConstant.MESSAGES.ERROR.ORDER_ALREADY_DELIVERED);
            // }
            if (params.offerId) {
                const offers = await offer_1.offerDao.findOfferById(params);
                // console.log("offers", offers);
                if (!offers) {
                    console.log("*******************Offer not found issue**************************");
                    return Promise.reject(orderConstant.MESSAGES.ERROR.SORRY_INVAILID_OFFER);
                }
            }
            // if (params.product) {
            // 	const totalProducts = params.product.length;
            // 	for (let i = 0; i < totalProducts; i++) {
            // 		params.product[i].storeId = params.storeId;
            // 		let quantity = 0;
            // 		if (params.product[i].priceType === config.CONSTANT.PRICE_TYPE.PER_PIECE) {
            // 			quantity = params.product[i].availbleQuantity - params.product[i].piece;
            // 		} else {
            // 			quantity = params.product[i].availbleQuantity - (params.product[i].kg + (params.product[i].gm / 1000));
            // 		}
            // 		await storeCart.updateCartStock({ storeCartId: params.product[i].cartAssignId, loadQuantity: quantity, productId: params.product[i].productId });
            // 	}
            // }
            if (params.offerId) {
                // update orders created by user
                const userOrder = await offer_1.offerDao.findUserCoupons({ userId: params.userData.userId, offerId: params.offerId });
                if (!userOrder) {
                    offer_1.offerDao.addUserCoupons({ userId: params.userData.userId, offerId: params.offerId });
                }
                else {
                    offer_1.offerDao.updateUserCoupons({ userId: params.userData.userId, offerId: params.offerId });
                }
            }
            cart_1.cartDao.clearCart(params);
            const orderDetails = await orderDao_1.orderDao.createDeliveryOrder(params);
            if (!orderDetails) {
                return Promise.reject(orderConstant.MESSAGES.ERROR.SOMETHING_WENT_WRONG);
            }
            // params.invoiceNo = await invoiceUtils.deliveryInvoice({ ...params });
            // console.log(params.invoiceNo);
            // const order = await orderDao.updateOrderProduct(params);
            this.createOrderCsv(orderDetails);
            return orderConstant.MESSAGES.SUCCESS.ORDER_CREATED(orderDetails);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    async createOrderCsv(params) {
        try {
            const productList = await orderDao_1.orderDao.getProductDetails(params);
            let products = [];
            productList.forEach((product) => {
                product.deliveryProducts.forEach((items) => {
                    const orders = {};
                    orders.salesDocument = 1;
                    orders.salesDocumentType = "ZDGT";
                    orders.createdOn = appUtils.formatDateForCSV(product.createdAt);
                    orders.salesOrganization = '';
                    orders.distributionChannel = product.distributionArea;
                    orders.division = '';
                    orders.customer = product.userCode;
                    orders.customerReference = product.customerReference || '';
                    orders.customerRefDate = appUtils.formatDateForCSV(product.customerRefDate) || '';
                    orders.material = items.itemCode;
                    orders.orderQuantity = items.quantity;
                    orders.salesUnit = items.cartPriceType;
                    orders.plant = items.plant || '';
                    orders.basePrice = items.price;
                    orders.sOValidTo = '';
                    orders.name = product.name;
                    orders.scheduleLineIndicator = '';
                    orders.scheduleLineDate = '';
                    orders.scheduleLineQty = '';
                    orders.orderId = product.orderId;
                    orders.lineRef = '';
                    products.push(orders);
                });
            });
            const fields = ["Sales document", "Sales Document Type", "Created on", "Sales Organization", "Distribution Channel", "Division", "Customer", "Customer Reference", "Customer Ref. Date", "Material", "Order Quantity", "Sales unit", "Plant", "Base Price", "SO Valid To", "Name", "Schedule Line Indicator", "Schedule Line Date", "Schedule Line Qty", "OrderId", "LIneRef"];
            const excelResponse = await (0, json2csv_1.generateOrderCsv)(products, fields);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async downloadSapOrders(params) {
        try {
            const productList = await orderDao_1.orderDao.getProductDetails(params);
            let products = [];
            productList.forEach((product) => {
                product.deliveryProducts.forEach((items) => {
                    const orders = {};
                    orders.salesDocument = 1;
                    orders.salesDocumentType = "ZDGT";
                    orders.createdOn = appUtils.formatDateForCSV(product.createdAt);
                    orders.salesOrganization = '1000';
                    orders.distributionChannel = product.distributionArea;
                    orders.division = '10';
                    orders.customer = product.userCode;
                    orders.customerReference = product.customerReference || '';
                    orders.customerRefDate = appUtils.formatDateForCSV(product.customerRefDate) || '';
                    orders.material = items.itemCode;
                    orders.orderQuantity = items.quantity;
                    orders.salesUnit = items.cartPriceType;
                    orders.plant = items.plant || '';
                    orders.basePrice = items.price;
                    orders.sOValidTo = '';
                    orders.name = product.name;
                    orders.scheduleLineIndicator = '';
                    orders.scheduleLineDate = '';
                    orders.scheduleLineQty = '';
                    orders.orderId = product.orderId;
                    orders.lineRef = '';
                    products.push(orders);
                });
            });
            const fields = ["Sales document", "Sales Document Type", "Created on", "Sales Organization", "Distribution Channel", "Division", "Customer", "Customer Reference", "Customer Ref. Date", "Material", "Order Quantity", "Sales unit", "Plant", "Base Price", "SO Valid To", "Name", "Schedule Line Indicator", "Schedule Line Date", "Schedule Line Qty", "OrderId", "LIneRef"];
            const excelResponse = await (0, json2csv_1.generateOrderCsv)(products, fields);
            (0, json2csv_1.removeExcelSheet)(excelResponse.path);
            return excelResponse.path;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    async downloadOrdersReport(params) {
        try {
            const productList = await orderDao_1.orderDao.getProductDetails(params);
            const fields = ["Sales document", "Sales Document Type", "Created on", "Sales Organization", "Distribution Channel", "Division", "Customer", "Customer Reference", "Customer Ref. Date", "Material", "Order Quantity", "Sales unit", "Plant", "Base Price", "SO Valid To", "Name", "Schedule Line Indicator", "Schedule Line Date", "Schedule Line Qty", "OrderId", "LIneRef"];
            const excelResponse = await (0, json2csv_1.generateOrderCsv)(productList, fields);
            (0, json2csv_1.removeExcelSheet)(excelResponse.path);
            return excelResponse.path;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function getUserOrders
     * @description This function is used for get user orders
     */
    async getUserOrders(params) {
        try {
            const order = await orderDao_1.orderDao.getUserOrders(params);
            return config.MESSAGES.SUCCESS.DEFAULT({ "orders": order });
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function getAllUserOrders
     * @description This function is used for get all user orders
     */
    async getAllUserOrders(params) {
        try {
            const order = await orderDao_1.orderDao.getAllUserOrders(params);
            return config.MESSAGES.SUCCESS.DEFAULT({ "orders": order });
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function getAllUserRequests
     * @description This function is used for get all user requests
     */
    async getAllUserRequests(params) {
        try {
            const order = await orderDao_1.orderDao.getAllUserRequests(params);
            return config.MESSAGES.SUCCESS.DEFAULT({ "requests": order });
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function orderSummary
     * @description This function is used for get user orderSummary
     */
    async orderSummary(params) {
        try {
            const orderSummary = await orderDao_1.orderDao.getOrderByRequestId(params);
            // orderSummary.orderId = "OD" + orderSummary.orderId;
            return config.MESSAGES.SUCCESS.DEFAULT(orderSummary.length > 0 ? orderSummary[0] : {});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function userCancelOrder
     * @description This function is used to cancel order by user
     */
    async userCancelOrder(params) {
        try {
            const deliveryStatus = await orderDao_1.orderDao.getOrderByUniqueId({ requestOrderId: params.Id });
            if (!deliveryStatus) {
                return Promise.reject(orderConstant.MESSAGES.ERROR.ORDER_NOT_EXISTS);
            }
            if (deliveryStatus.status === config.CONSTANT.ORDER_STATUS.CANCEL_BY_USER) {
                return Promise.reject(orderConstant.MESSAGES.ERROR.ORDER_ALREADY_CANCELED);
            }
            if (deliveryStatus.status === config.CONSTANT.ORDER_STATUS.CANCEL) {
                return Promise.reject(orderConstant.MESSAGES.ERROR.ORDER_ALREADY_CANCELED);
            }
            if (deliveryStatus.status === config.CONSTANT.ORDER_STATUS.DELIVERED || deliveryStatus.status === config.CONSTANT.ORDER_STATUS.COMPLETED) {
                return Promise.reject(orderConstant.MESSAGES.ERROR.ORDER_ALREADY_DELIVERED);
            }
            if (deliveryStatus.paymentStatus === config.CONSTANT.PAYMENT_STATUS.PAYMENT_PENDING) {
                return Promise.reject(orderConstant.MESSAGES.ERROR.PAYMENT_NOT_SETTELED);
            }
            const delivery = await orderDao_1.orderDao.updateOrderStatus(params);
            if (!delivery) {
                return config.MESSAGES.ERROR.INTERNAL_SERVER_ERROR;
            }
            console.log("***************Cancel Order AMount Status *************", deliveryStatus);
            let refundAmount;
            if (params.orderStatus !== config.CONSTANT.ORDER_STATUS.COMPLETED) {
                if (deliveryStatus.paymentMode !== config.CONSTANT.PAYMENT_MODE.CASH && deliveryStatus.paymentStatus === config.CONSTANT.PAYMENT_STATUS.SUCCESS) {
                    refundAmount = deliveryStatus.totalWallet + deliveryStatus.totalPrice + deliveryStatus.subTotalWallet + deliveryStatus.subTotalPrice;
                }
                else {
                    refundAmount = deliveryStatus.totalWallet + deliveryStatus.subTotalWallet;
                }
                console.log("Cancel Order AMount", refundAmount);
            }
            // Send text message to user when order cancelled by hawker
            // if (params.orderStatus === config.CONSTANT.ORDER_STATUS.CANCEL_BY_USER) {
            // 	if (deliveryStatus.requestType === config.CONSTANT.REQUEST_TYPE.ASAP_DELIVERY) {
            // 		await addUpdateStoreProductStock(deliveryStatus);
            // 	}
            // 	// orderCancelByUser(params.userCountryCode, params.userMobileNo, params.orderId, params.name);
            // }
            // Send text message to user when order delivered
            // if (params.orderStatus === config.CONSTANT.ORDER_STATUS.COMPLETED) {
            // 	orderDelivered(params.userCountryCode, params.userMobileNo, params.orderId, params.name);
            // }
            return config.MESSAGES.SUCCESS.DEFAULT({});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function onlineOrderListing
     * @param [ storeId, pageNo, limit,  searchKey, sortBy, sortOrder, fromDate, toDate, fromAmount, toAmount ]
     * @description This function is used to get the order listing on store
     */
    async onlineOrderListing(params, tokenData) {
        try {
            const step1 = await orderDao_1.orderDao.onlineOrderListing(params);
            return config.MESSAGES.SUCCESS.DEFAULT(step1);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    // async verifyOrderProductAvailability (params: any)  {
    // 	try {
    // 		console.log("******************Delivery Product Details****************", params.deliveryProducts);
    // 		let availbleProduct = true;
    // 		params.allProductSumPrice = 0;
    // 		const totalProduct = params.deliveryProducts.length;
    // 		for (let i = 0; i < totalProduct; i++) {
    // 			let productQuantity = 0;
    // 			const productPromise = storeProductDao.getAvailbleProduct(params.deliveryProducts[i]);
    // 			const productDetailsPromise = storeProductDao.getProductDetails(params.deliveryProducts[i]);
    // 			const [product, productDetails] = await Promise.all([productPromise, productDetailsPromise]);
    // 			console.log("order", product, productDetails);
    // 			if (params.deliveryProducts[i].cartPriceType === config.CONSTANT.PRICE_TYPE.PER_KG) {
    // 				productQuantity = ((params.deliveryProducts[i].packetSize) * (params.deliveryProducts[i].packetNo)) * 1000;
    // 			} else if ((params.deliveryProducts[i].cartPriceType === config.CONSTANT.PRICE_TYPE.PER_GM)) {
    // 				productQuantity = ((params.deliveryProducts[i].packetSize) * (params.deliveryProducts[i].packetNo));
    // 			} else {
    // 				productQuantity = (params.deliveryProducts[i].packetSize) * (params.deliveryProducts[i].packetNo);
    // 			}
    // 			let totalProductPrice = 0;
    // 			let unitProductPrice = 0;
    // 			if (product.priceType === config.CONSTANT.PRICE_TYPE.PER_KG &&
    // 				params.deliveryProducts[i].cartPriceType === config.CONSTANT.PRICE_TYPE.PER_KG) {
    // 				totalProductPrice = (productQuantity / 1000) * product.offerPrice;
    // 			} else if (product.priceType === config.CONSTANT.PRICE_TYPE.PER_GM &&
    // 				params.deliveryProducts[i].cartPriceType === config.CONSTANT.PRICE_TYPE.PER_KG) {
    // 				totalProductPrice = productQuantity * product.offerPrice;
    // 			} else if (product.priceType === config.CONSTANT.PRICE_TYPE.PER_KG &&
    // 				params.deliveryProducts[i].cartPriceType === config.CONSTANT.PRICE_TYPE.PER_GM) {
    // 				unitProductPrice = product.offerPrice / 1000;
    // 				totalProductPrice = (productQuantity) * unitProductPrice;
    // 			} else if (product.priceType === config.CONSTANT.PRICE_TYPE.PER_GM &&
    // 				params.deliveryProducts[i].cartPriceType === config.CONSTANT.PRICE_TYPE.PER_KG) {
    // 				unitProductPrice = product.offerPrice * 1000;
    // 				totalProductPrice = (productQuantity / 1000) * unitProductPrice;
    // 			} else {
    // 				totalProductPrice = productQuantity * product.offerPrice;
    // 			}
    // 			params.allProductSumPrice = params.allProductSumPrice + totalProductPrice;
    // 			params.deliveryProducts[i].productQuantity = productQuantity;
    // 			params.deliveryProducts[i].productName = productDetails.productName;
    // 			params.deliveryProducts[i].productType = productDetails.productType;
    // 			params.deliveryProducts[i].priceType = productDetails.priceType;
    // 			params.deliveryProducts[i].productPrice = totalProductPrice;
    // 			params.deliveryProducts[i].price = product.price;
    // 			params.deliveryProducts[i].offerPrice = product.offerPrice;
    // 			params.deliveryProducts[i].offerDiscount = product.offerDiscount;
    // 			params.deliveryProducts[i].images = productDetails.images;
    // 			if (product.quantity >= productQuantity) {
    // 				params.quantity = product.quantity - productQuantity;
    // 				params.productId = params.deliveryProducts[i].productId;
    // 				params.storeId = params.deliveryProducts[i].storeId;
    // 			} else {
    // 				availbleProduct = false;
    // 				params.deliveryProducts[i].availbleInStock = false;
    // 				params.productId = params.deliveryProducts[i].productId;
    // 				params.storeId = params.deliveryProducts[i].storeId;
    // 			}
    // 		}
    // 		if (!availbleProduct) {
    // 			return orderConstant.MESSAGES.SUCCESS.PRODUCT_NOT_AVAILBLE({ deliveryProducts: params.deliveryProducts });
    // 		}
    // 		return params;
    // 	} catch (err) {
    // 		return Promise.reject(err);
    // 	}
    // };
    /**
     * @function createUserOrder
     * @description This function is used to create user order
     */
    async createUserOrder(params) {
        try {
            console.log("****Request Params******", params);
            const totalPrice = params.totalPrice;
            let totalDiscount = 0;
            let oneRupeeProductAmount = 0;
            if (params.totalWallet > 0 && params.totalWallet > params.wallet) {
                return Promise.reject(orderConstant.MESSAGES.ERROR.APPLIED_WRONG_WALLET_AMOUNT);
            }
            // if (params.requestType === CONSTANT.REQUEST_TYPE.ASAP_DELIVERY) {
            //params = await this.verifyOrderProductAvailability(params);
            if (!params.storeId) {
                return params;
            }
            if (params.offerId) {
                const offers = await offer_1.offerDao.findOfferById(params);
                // console.log("offers", offers);
                if (!offers) {
                    console.log("*******************Offer not found issue**************************");
                    return Promise.reject(orderConstant.MESSAGES.ERROR.SORRY_INVAILID_OFFER);
                }
                if (offers.minAmount > params.allProductSumPrice) {
                    console.log("******************* Offer price issue *********************", offers.minAmount, params.allProductSumPrice);
                    return Promise.reject(orderConstant.MESSAGES.ERROR.SORRY_INVAILID_OFFER);
                }
                if (offers.usedBy && offers.usedBy.length > 0) {
                    console.log("*****************total Used************************", offers.usedBy, params.userId);
                    if (offers.userCodeLimit <= offers.usedBy[0].total) {
                        return Promise.reject(orderConstant.MESSAGES.ERROR.SORRY_COUPON_LIMIT_EXCEED);
                    }
                }
                if (offers && offers.discountType === config.CONSTANT.DISCOUNT_TYPE.CASHBACK) {
                    let cashbackAmount = (params.allProductSumPrice * offers.discount) / 100;
                    if (cashbackAmount > offers.maxDiscount) {
                        cashbackAmount = offers.maxDiscount;
                    }
                    params.cashbackAmount = cashbackAmount;
                }
                if (offers && offers.discountType === config.CONSTANT.DISCOUNT_TYPE.DISCOUNT) {
                    totalDiscount = (params.allProductSumPrice * offers.discount) / 100;
                    if (totalDiscount > offers.maxDiscount) {
                        totalDiscount = offers.maxDiscount;
                    }
                    params.totalDiscount = totalDiscount;
                }
                if (offers && offers.discountType === config.CONSTANT.DISCOUNT_TYPE.ONE_RUPEES_PRODUCT) {
                    oneRupeeProductAmount = offers.offerProducts.price;
                }
            }
            params.totalPrice = (params.allProductSumPrice + oneRupeeProductAmount - totalDiscount) - params.totalWallet;
            console.log("****|||||||||| Total Price |||||||*********", params.allProductSumPrice, oneRupeeProductAmount, totalDiscount, params.totalWallet, params.isAgree, params.totalPrice.toFixed(3).slice(0, -1), totalPrice.toFixed(3).slice(0, -1));
            if (!params.isAgree && Math.trunc(params.totalPrice) !== Math.trunc(totalPrice)) {
                // await this.refreshCart(params);
                return Promise.reject(orderConstant.MESSAGES.ERROR.PRICE_MISMATCH({ price: params.totalPrice }));
            }
            console.log("***** Cashback discount ******", params.allProductSumPrice, params.totalPrice, totalDiscount);
            if (params.offerId) {
                // update orders created by user
                const userOrder = await offer_1.offerDao.findUserCoupons({ userId: params.userId, offerId: params.offerId });
                if (!userOrder) {
                    offer_1.offerDao.addUserCoupons({ userId: params.userId, offerId: params.offerId });
                }
                else {
                    offer_1.offerDao.updateUserCoupons({ userId: params.userId, offerId: params.offerId });
                }
            }
            const delivery = await orderDao_1.orderDao.createDeliveryOrder(params);
            delivery.profilePicture = params.profilePicture;
            await cart_1.cartDao.clearCart(params);
            const summery = await orderDao_1.orderDao.getOrderByUniqueId({ requestOrderId: delivery._id });
            return config.MESSAGES.SUCCESS.DEFAULT(summery);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    // async refreshCart (params: any) {
    // 	try {
    // 		const carts = await cartDao.userCartProducts(params);
    // 		await cartDao.clearCart({ ...params });
    // 		const totalProduct = carts.length;
    // 		if (totalProduct) {
    // 			for (let i = 0; i < totalProduct; i++) {
    // 				const productPromise = storeProductDao.getAvailbleProduct({ storeId: params.storeId, productId: carts[i].productId });
    // 				const productDetailsPromise = storeProductDao.getProductDetails({ storeId: params.storeId, productId: carts[i].productId });
    // 				const [product, productDetails] = await Promise.all([productPromise, productDetailsPromise]);
    // 				carts[i].status = config.CONSTANT.STATUS.ACTIVE;
    // 				carts[i].userId = mongoose.Types.ObjectId(params.userId);
    // 				carts[i].productId = mongoose.Types.ObjectId(carts[i].productId);
    // 				carts[i].storeId = mongoose.Types.ObjectId(params.storeId);
    // 				carts[i].cartPrice = product.price;
    // 				carts[i].price = product.price;
    // 				carts[i].offerPrice = product.offerPrice;
    // 				carts[i].offerDiscount = product.offerDiscount;
    // 				carts[i].cartItemNo = carts[i].packetNo;
    // 				carts[i].cartPacketSize = carts[i].packetSize;
    // 			}
    // 			await cartDao.addToCart(carts);
    // 		}
    // 		return true;
    // 	} catch (error) {
    // 		return Promise.reject(error);
    // 	}
    // };
    /* @function onlineOrderListing
     * @param [ 	jMartId, storeId, pageNo, limit,  searchKey, sortBy, sortOrder, fromDate, toDate, fromAmount, toAmount ]
     * @description This function is used to get the order listing on jmart
     */
    async onlineOrderListingJMart(params, tokenData) {
        try {
            params.jMartId = tokenData.entityId;
            const step1 = await orderDao_1.orderDao.onlineOrderListingJMart(params);
            return config.MESSAGES.SUCCESS.DEFAULT(step1);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function onlineOrderListing
     * @description This function is used to get the order listing on e-green
     * @param [ 	jMartId, storeId, pageNo, limit,  searchKey, sortBy, sortOrder, fromDate, toDate, fromAmount, toAmount ]
     */
    async onlineOrderListingEgreen(params, tokenData) {
        try {
            const step1 = await orderDao_1.orderDao.onlineOrderListingEgreen(params);
            return config.MESSAGES.SUCCESS.DEFAULT(step1);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function onlineDetailsJmart
     * @param [Id]
     * @description This function is used to get details for a particular delivery on Jmart
     */
    async onlineDetailsJmart(params, tokenData) {
        try {
            const step1 = await orderDao_1.orderDao.onlineAndHawkerDetails(params);
            return config.MESSAGES.SUCCESS.DEFAULT(step1);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function onlineDetailsEgreen
     * @param [Id]
     * @description This function is used to get details for a particular delivery on Jmart
     */
    async onlineDetailsEgreen(params, tokenData) {
        try {
            const step1 = await orderDao_1.orderDao.onlineAndHawkerDetails(params);
            return config.MESSAGES.SUCCESS.DEFAULT(step1);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function onlineRequestEgreen
     * @param [jMartId , storeId ,pageNo ,limit ,searchKey ,sortBy, sortOrder, fromDate, toDate, paymentMode]
     * @description This function is used to today's date orders on Jmart
     */
    async onlineRequestEgreen(params, tokenData) {
        try {
            const step1 = await orderDao_1.orderDao.onlineRequest(params);
            return config.MESSAGES.SUCCESS.DEFAULT(step1);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    async updatePaymentMode(params) {
        try {
            const order = await orderDao_1.orderDao.updatePaymentMode(params);
            //await appUtils.checkOrderStatus(order);
            const orderSummary = await orderDao_1.orderDao.updatePaymentMode(params);
            return config.MESSAGES.SUCCESS.DEFAULT({ orderSummary });
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    async getUserOrdersHistory(params) {
        try {
            const todayOrderPromise = orderDao_1.orderDao.getTodayUserOrders(params);
            const weekOrderPromise = orderDao_1.orderDao.getWeeklyUserOrders(params);
            const allCompletedOrderPromise = orderDao_1.orderDao.getAllCompletedOrders(params);
            const [todayOrders, weeklyOrders, allCompletedOrders] = await Promise.all([todayOrderPromise, weekOrderPromise, allCompletedOrderPromise]);
            return config.MESSAGES.SUCCESS.DEFAULT({ todayOrders, weeklyOrders, allCompletedOrders });
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    // Get user invoice data
    async invoice(params) {
        try {
            const orderSummary = await orderDao_1.orderDao.getInvoiceData(params);
            // orderSummary.orderId = "OD" + orderSummary.orderId;
            return config.MESSAGES.SUCCESS.DEFAULT(orderSummary);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    // const scheduledOrderAction = async (params: any, tokenData: TokenData)  {
    // 	try {
    // 		if (params.type === config.CONSTANT.ORDER_STATUS.ACCEPT) {
    // 			return await acceptScheduledOrder(params, tokenData);
    // 		} else {
    // 			return await rejectScheduledOrder(params, tokenData);
    // 		}
    // 	} catch (error) {
    // 		return Promise.reject(error);
    // 	}
    // };
    async verifyOrderOtp(params) {
        try {
            const orderDetails = await orderDao_1.orderDao.getOrderByOrderId(params);
            if (!orderDetails) {
                return Promise.reject(orderConstant.MESSAGES.ERROR.ORDER_NOT_EXISTS);
            }
            if (config.SERVER.ENVIRONMENT === "production") {
                if (orderDetails.otp !== params.otp) {
                    return Promise.reject(orderConstant.MESSAGES.ERROR.INVALID_OTP);
                }
            }
            else if (params.otp !== "1234") {
                if (orderDetails.otp !== params.otp) {
                    return Promise.reject(orderConstant.MESSAGES.ERROR.INVALID_OTP);
                }
            }
            orderDao_1.orderDao.otpVerified(params);
            orderDetails.isOtpVerified = true;
            orderDetails.otp = "";
            return orderConstant.MESSAGES.SUCCESS.OTP_VERIFIED(orderDetails);
        }
        catch (err) {
            return Promise.reject(err);
        }
    }
    ;
}
exports.OrderController = OrderController;
exports.orderController = new OrderController();
//# sourceMappingURL=orderController.js.map