"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeExcelSheet = exports.generateSkuWiseCartReport = exports.generateStockUpReport = exports.generateCartReport = exports.generateAllOrderFeedbackSaleList = exports.generateAllOrderSaleList = exports.generateHourlyReport = exports.generateCustomerList = exports.generateRTWReport = exports.generateSkuWiseDeliveryReport = exports.generateUserOrderSkuProductReport = exports.generateUserProductReport = exports.generateOnlineExcel = exports.generateInventoryExcel = exports.generateProductSaleExcel = exports.generateHawkerExcel = exports.generateRetailExcel = exports.generateOrderCsv = exports.generateExcel = exports.convertToCsv = void 0;
const fs = require("fs");
let json2xls = require("json2xls");
const config = require("../config");
const constant_1 = require("../config/constant");
const appUtils = require("../utils/appUtils");
const appUtils_1 = require("../utils/appUtils");
const Excel = require("exceljs");
const convertToCsv = async (json, fields) => {
    try {
        const opts = { fields };
        const parser = new json2xls.Parser(opts);
        const csv = parser.parse(json);
        const filePath = `${config.SERVER.PUBLIC_DIR}/productPrice${new Date().getTime()}.xlsx`;
        console.log(filePath);
        fs.writeFileSync(filePath, csv, { encoding: "utf-8" });
        return { path: filePath };
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.convertToCsv = convertToCsv;
const generateExcel = async (json, fields) => {
    try {
        let workbook = new Excel.Workbook();
        let worksheet = workbook.addWorksheet(`productPrice${new Date().getTime()}.xlsx`);
        const coulmns = [];
        if (Array.isArray(fields)) {
            fields.forEach(field => {
                coulmns.push({
                    header: field,
                    key: field,
                    width: 22
                });
            });
        }
        worksheet.columns = coulmns;
        json.forEach((product) => {
            if (product._id) {
                product._id = (product._id.toString()).replace(/^,|,$/g, "");
            }
            if (product.storeId) {
                product.storeId = (product.storeId.toString()).replace(/^,|,$/g, "");
            }
            if (product.productId) {
                product.productId = (product.productId.toString()).replace(/^,|,$/g, "");
            }
            worksheet.addRow(product);
        });
        const filePath = `${config.SERVER.PUBLIC_DIR}/productPrice${new Date().getTime()}.xlsx`;
        console.log(filePath);
        await workbook.xlsx.writeFile(filePath, { encoding: "utf-8" });
        return { path: filePath };
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.generateExcel = generateExcel;
const generateOrderCsv = async (json, fields) => {
    try {
        let workbook = new Excel.Workbook();
        let worksheet = workbook.addWorksheet(`orderCsv${new Date().getTime()}.xlsx`);
        const customField = { "Sales document": "salesDocument", "Sales Document Type": "salesDocumentType", "Created on": "createdOn", "Sales Organization": "salesOrganization", "Distribution Channel": "distributionChannel", "Division": "division", "Customer": "customer", "Customer Reference": "customerReference", "Customer Ref. Date": "customerRefDate", "Material": "material", "Order Quantity": "orderQuantity", "Sales unit": "salesUnit", "Plant": "plant", "Base Price": "basePrice", "SO Valid To": "sOValidTo", "Name": "name", "Schedule Line Indicator": "scheduleLineIndicator", "Schedule Line Date": "scheduleLineDate", "Schedule Line Qty": "scheduleLineQty", "OrderId": "orderId", "LIneRef": "lineRef" };
        const coulmns = [];
        if (Array.isArray(fields)) {
            fields.forEach(field => {
                coulmns.push({
                    header: field,
                    key: customField[field],
                    width: 22
                });
            });
        }
        worksheet.columns = coulmns;
        json.forEach((product) => {
            if (product._id) {
                product._id = (product._id.toString()).replace(/^,|,$/g, "");
            }
            if (product.storeId) {
                product.storeId = (product.storeId.toString()).replace(/^,|,$/g, "");
            }
            if (product.productId) {
                product.productId = (product.productId.toString()).replace(/^,|,$/g, "");
            }
            console.log(product);
            worksheet.addRow(product);
        });
        const filePath = `${config.SERVER.PUBLIC_DIR}/orderCsv${new Date().getTime()}.xlsx`;
        console.log(filePath);
        await workbook.xlsx.writeFile(filePath, { encoding: "utf-8" });
        return { path: filePath };
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.generateOrderCsv = generateOrderCsv;
const generateRetailExcel = async (json) => {
    try {
        let workbook = new Excel.Workbook();
        let worksheet = workbook.addWorksheet(`retail${new Date().getTime()}.xlsx`);
        worksheet.columns = [
            { header: "Order Id", key: "orderId", width: 10 },
            { header: "Customer Name", key: "name", width: 32 },
            { header: "Order Date and Time", key: "createdAt", width: 20 },
            { header: "Cart Captian Name", key: "hawker", width: 10 },
            { header: "Total Item", key: "totalItem", width: 20 },
            { header: "Amount", key: "totalPrice", width: 20 },
            { header: "Mode of Payment", key: "paymentType", width: 10 },
            { header: "Status", key: "status", width: 10 },
        ];
        let totalPrice = 0;
        json.forEach((retail) => {
            const retailPrice = Number(retail.totalPrice);
            worksheet.addRow({
                orderId: retail.sno,
                name: retail.name,
                createdAt: new Date(retail.createdAt).toLocaleDateString(),
                hawker: retail.hawkerData ? retail.hawkerData.name : "",
                totalItem: retail.totalItems,
                totalPrice: retailPrice.toFixed(3).slice(0, -1),
                paymentType: retail.paymentType,
                status: retail.status,
            });
            totalPrice += Number(retailPrice);
        });
        worksheet.addRow({
            orderId: "", name: "", createdAt: "", hawker: "", totalItem: "",
            totalPrice: "", paymentType: "", status: ""
        });
        worksheet.addRow({
            orderId: "", name: "", createdAt: "", hawker: "", totalItem: "TOTAL AMOUNT",
            totalPrice: Number(totalPrice).toFixed(3).slice(0, -1), paymentType: "", status: ""
        });
        const filePath = `${config.SERVER.PUBLIC_DIR}/retail${new Date().getTime()}.xlsx`;
        console.log(filePath);
        await workbook.xlsx.writeFile(filePath, { encoding: "utf-8" });
        return { path: filePath };
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.generateRetailExcel = generateRetailExcel;
const generateHawkerExcel = async (json, params) => {
    try {
        let filter;
        if (params.fromDate && params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}/${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else if (params.fromDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}`;
        }
        else if (params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else {
            filter = `${appUtils.formatedDateWithZoneSync(new Date())}`;
        }
        let workbook = new Excel.Workbook();
        let worksheet = workbook.addWorksheet(`cDeliveryReport${new Date().getTime()}.xlsx`);
        worksheet.columns = [
            { header: "From Date / To Date", key: "filterDate", width: 25 },
            { header: "City", key: "city", width: 10 },
            { header: "Hub", key: "store", width: 25 },
            { header: "Date", key: "createdAt", width: 15 },
            { header: "Inoivce No", key: "invoiceNo", width: 15 },
            { header: "Vehilce No", key: "vehicleNo", width: 15 },
            // { header: "Vehilce Id", key: "vehicleId", width: 15 },
            { header: "Cart Id", key: "vehicleId", width: 15 },
            { header: "Employee Name", key: "hawker", width: 32 },
            { header: "Employee Id", key: "hawkerId", width: 15 },
            { header: "Customer Name", key: "name", width: 32 },
            { header: "Order No", key: "orderId", width: 32 },
            { header: "Order Value (Rs)", key: "totalPrice", width: 20 },
            // {header: "Schedule Date and Time", key: "scheduled", width: 15},
            // {header: "Delivery Date and Time", key: "delivered", width: 15},
            { header: "Total Item", key: "totalItems", width: 15 },
            { header: "Total Sub Price (Rs)", key: "totalSubPrice", width: 20 },
            { header: "Request Time", key: "requestTime", width: 25 },
            { header: "Customer Doorstep Time", key: "doorStepTime", width: 25 },
            { header: "Sales Close Time", key: "requestEndTime", width: 25 },
            // { header: "Inprocess time", key: "totalItem", width: 15 },
            // { header: "Sales time", key: "salesTime", width: 25 },
            { header: "Total Transaction Time", key: "salesTime", width: 25 },
            { header: "Pay By Wallet", key: "wallet", width: 20 },
            { header: "Amount (Rs)", key: "total", width: 20 },
            { header: "Request Type", key: "requestType", width: 20 },
            { header: "Mode of Payment", key: "paymentType", width: 10 },
            { header: "Customer Rating", key: "customerRate", width: 10 },
            { header: "Customer Feedback", key: "customerFeedback", width: 30 },
            // {header: "Status", key: "status", width: 20},
        ];
        const HAWKER_ORDER_STATUS = {
            "accept": "Accept",
            "reject": "Reject",
            "cancelByUser": "Cancel By Customer",
            "cancelByHawker": "Cancel By Cart Captian",
            "delivered": "Delivered",
            "pending": "Pending",
            "autoReject": "Auto Reject"
        };
        const HAWKER_REQUEST_TYPE = {
            "requestNow": "ASAP",
            "schedule": "Scheduled",
        };
        let totalPrice = 0;
        json.forEach((hawkerOrder) => {
            // const city = appUtils.getAddressDetails(hawkerOrder.address.address);
            worksheet.addRow({
                orderId: hawkerOrder.orderId,
                hawker: hawkerOrder.deliverBy ? hawkerOrder.deliverBy : "",
                hawkerId: hawkerOrder.hawkerId ? hawkerOrder.hawkerId : "",
                name: hawkerOrder.name ? hawkerOrder.name : "",
                invoiceNo: hawkerOrder.invoiceNo,
                vehicleNo: hawkerOrder.vehicleNo ? hawkerOrder.vehicleNo : "",
                vehicleId: hawkerOrder.vehicleId ? hawkerOrder.vehicleId : "",
                createdAt: appUtils.formatedDateWithZoneSync(hawkerOrder.orderCreated),
                // scheduled: hawkerOrder.scheduleTime ? new Date(hawkerOrder.scheduleTime).toLocaleDateString() : "",
                // delivered: hawkerOrder.deliveryDate ? new Date(hawkerOrder.deliveryDate).toLocaleDateString() : "",
                totalItems: Number(hawkerOrder.totalItems),
                totalPrice: Number(Number(hawkerOrder.totalPrice).toFixed(3).slice(0, -1)),
                totalSubPrice: Number(Number(hawkerOrder.subTotalPrice).toFixed(3).slice(0, -1)),
                wallet: Number(Number(hawkerOrder.totalWallet).toFixed(3).slice(0, -1)),
                total: Number((Number(hawkerOrder.totalPrice) + Number(hawkerOrder.subTotalPrice)).toFixed(3).slice(0, -1)),
                requestType: HAWKER_REQUEST_TYPE[hawkerOrder.requestType],
                paymentType: hawkerOrder.paymentMode,
                customerRate: hawkerOrder.userRate > 0 ? hawkerOrder.userRate : "",
                customerFeedback: hawkerOrder.userFeedback,
                //city: city.state ? (city.state).toUpperCase() : "",
                store: hawkerOrder.store,
                doorStepTime: appUtils.formatedDateTimeWithZoneSync(hawkerOrder.doorStepTime),
                requestTime: appUtils.formatedDateTimeWithZoneSync(hawkerOrder.requestTime),
                requestEndTime: appUtils.formatedDateTimeWithZoneSync(hawkerOrder.deliveryTime),
                // salesTime: appUtils.dateDiffTimeWithZoneSync(hawkerOrder.requestTime, hawkerOrder.deliveryTime),
                // status: HAWKER_ORDER_STATUS[hawkerOrder.status],
                filterDate: filter
            });
            totalPrice += (Number(hawkerOrder.totalPrice) + Number(hawkerOrder.subTotalPrice));
        });
        worksheet.addRow({
            orderId: "", hawker: "", name: "", createdAt: "", scheduled: "",
            delivered: "", totalItem: "", totalPrice: "", requestType: "", paymentType: "", status: "",
        });
        worksheet.addRow({
            orderId: "TOTAL AMOUNT",
            totalPrice: Number(Number(totalPrice).toFixed(3).slice(0, -1))
        });
        const filePath = `${config.SERVER.PUBLIC_DIR}/hawker${new Date().getTime()}.xlsx`;
        console.log(filePath);
        await workbook.xlsx.writeFile(filePath, { encoding: "utf-8" });
        return { path: filePath };
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.generateHawkerExcel = generateHawkerExcel;
const generateProductSaleExcel = async (json, params) => {
    try {
        let filter;
        if (params.fromDate && params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}/${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else if (params.fromDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}`;
        }
        else if (params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else {
            filter = `${appUtils.formatedDateWithZoneSync(new Date())}`;
        }
        let workbook = new Excel.Workbook();
        let worksheet = workbook.addWorksheet(`pwSaleReport${new Date().getTime()}.xlsx`);
        worksheet.columns = [
            { header: "From Date / To Date", key: "filterDate", width: 25 },
            { header: "PRODUCT ID", key: "productId", width: 10 },
            { header: "HUB", key: "store", width: 22 },
            { header: "DEPARTMENT", key: "productType", width: 25 },
            { header: "PRODUCT NAME", key: "productName", width: 25 },
            { header: "PRODUCT WEIGHT", key: "totalQuantity", width: 20 },
        ];
        let totalAmountCal = 0;
        let totalQuantityCal = 0;
        let retailQuantityCal = 0;
        let orderQuantityCal = 0;
        let requestQuantityCal = 0;
        json.forEach((product) => {
            const retail = product.retailSale ? (Number(product.retailSale)).toFixed(3).slice(0, -1) : 0;
            const hawker = product.scheduleSale ? (Number(product.scheduleSale)).toFixed(3).slice(0, -1) : 0;
            const online = product.onlineSale ? (Number(product.onlineSale)).toFixed(3).slice(0, -1) : 0;
            const total = Number(retail) + Number(hawker) + Number(online);
            const retailQuantity = product.retailQuantity ? product.retailQuantity : 0;
            const onlineQuantity = product.onlineQuantity ? product.onlineQuantity : 0;
            const hawkerQuantity = product.scheduleQuantity ? product.scheduleQuantity : 0;
            const totalQuantity = Number(retailQuantity) + Number(onlineQuantity) + Number(hawkerQuantity);
            totalAmountCal = totalAmountCal + Number(total);
            totalQuantityCal = totalQuantityCal + totalQuantity;
            retailQuantityCal = retailQuantityCal + retailQuantity;
            orderQuantityCal = orderQuantityCal + onlineQuantity;
            requestQuantityCal = requestQuantityCal + hawkerQuantity;
            worksheet.addRow({
                productId: product.productId,
                store: product.store,
                productType: product.productType,
                productName: product.productName,
                totalQuantity: totalQuantity,
                quantity: product.priceType === constant_1.CONSTANT.PRICE_TYPE.PER_KG ? Number(product.quantity / 1000) : Number(product.quantity),
                filterDate: filter
            });
        });
        console.log("Quantity Log", retailQuantityCal, orderQuantityCal, requestQuantityCal);
        // worksheet.addRow({
        // 	productId: "",
        // 	store: "",
        // 	productType: "",
        // 	productName: "TOTAL QUANTITY",
        // 	totalQuantity: toFixedAmount(totalQuantityCal),
        // 	quantity: "",
        // 	totalSale: "",
        // 	status: "",
        // });
        worksheet.addRow({
            productId: "",
            store: "",
            productType: "",
            productName: "TOTAL AMOUNT",
            totalQuantity: Number(totalAmountCal).toFixed(3).slice(0, -1),
            quantity: "",
            totalSale: "",
            status: "",
        });
        const filePath = `${config.SERVER.PUBLIC_DIR}/productSale${new Date().getTime()}.xlsx`;
        console.log(filePath);
        await workbook.xlsx.writeFile(filePath, { encoding: "utf-8" });
        return { path: filePath };
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.generateProductSaleExcel = generateProductSaleExcel;
const generateInventoryExcel = async (json, params) => {
    try {
        let filter;
        if (params.fromDate && params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}/${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else if (params.fromDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}`;
        }
        else if (params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else {
            filter = `${appUtils.formatedDateWithZoneSync(new Date())}`;
        }
        let workbook = new Excel.Workbook();
        let worksheet = workbook.addWorksheet(`productSale${new Date().getTime()}.xlsx`);
        worksheet.columns = [
            { header: "From Date / To Date", key: "filterDate", width: 25 },
            { header: "Product Id", key: "productId", width: 10 },
            { header: "Product Name", key: "productName", width: 25 },
            { header: "Product Type", key: "productType", width: 25 },
            { header: "Quantity", key: "quantity", width: 20 },
            { header: "Rs Price", key: "price", width: 10 },
            { header: "Warehouse Inventory", key: "warehouse", width: 20 },
            { header: "Cart Inventory", key: "cart", width: 20 },
            { header: "Scheduled Inventory", key: "scheduled", width: 20 },
            { header: "Total Inventory", key: "total", width: 20 },
        ];
        json.forEach((product) => {
            worksheet.addRow({
                filterDate: filter,
                productId: product.productData.productId,
                productName: product.productData.productName,
                productType: product.productData.productType,
                quantity: product.productData.priceType === constant_1.CONSTANT.PRICE_TYPE.PER_KG ? Number(product.quantity / 1000) : Number(product.quantity),
                price: product.price.toString() + "/" + product.productData.priceType.toString(),
                warehouse: Number(product.totalWarehouse),
                cart: Number(product.totalCart),
                scheduled: Number(product.totalScheduled),
                total: Number((product.totalWarehouse + product.totalCart).toFixed(3))
            });
        });
        const filePath = `${config.SERVER.PUBLIC_DIR}/inventoryReport${new Date().getTime()}.xlsx`;
        console.log(filePath);
        await workbook.xlsx.writeFile(filePath, { encoding: "utf-8" });
        return { path: filePath };
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.generateInventoryExcel = generateInventoryExcel;
const generateOnlineExcel = async (json, params) => {
    try {
        let filter;
        if (params.fromDate && params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}/${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else if (params.fromDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}`;
        }
        else if (params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else {
            filter = `${appUtils.formatedDateWithZoneSync(new Date())}`;
        }
        let workbook = new Excel.Workbook();
        let worksheet = workbook.addWorksheet(`onlineDeliveryReport${new Date().getTime()}.xlsx`);
        worksheet.columns = [
            { header: "From Date / To Date", key: "filterDate", width: 25 },
            { header: "City", key: "city", width: 25 },
            { header: "Hub", key: "store", width: 25 },
            { header: "Date", key: "created", width: 25 },
            { header: "Invoice No", key: "invoiceNo", width: 25 },
            { header: "Vehilce No", key: "vehicleNo", width: 25 },
            { header: "Employee Name", key: "hawker", width: 32 },
            { header: "Employee ID", key: "hawkerId", width: 32 },
            { header: "Order No", key: "orderId", width: 20 },
            { header: "Order Value(Rs)", key: "totalPrice", width: 20 },
            { header: "Order Request time", key: "requestTime", width: 25 },
            { header: "Delivered Time", key: "delivered", width: 25 },
            { header: "Total Transaction Time", key: "transactionTime", width: 25 },
            { header: "Pay By Wallet", key: "totalWallet", width: 20 },
            { header: "Discount", key: "totalDiscount", width: 20 },
            { header: "Mode of Payment", key: "paymentMode", width: 20 },
            { header: "Payment Status", key: "paymentStatus", width: 20 },
            { header: "Request Type", key: "requestType", width: 20 },
            { header: "Customer Rating", key: "customerRate", width: 20 },
            { header: "Customer Feedback", key: "customerFeedback", width: 30 },
        ];
        const PAYMENT_MODE = {
            Cash: "Cash",
            paytm: "Paytm",
            RAZOR_PAY: "RazorPay",
            NETBANKING: "Netbanking",
            WALLET: "Wallet",
            VECASH: "VeCash",
            CARD: "Card",
            UPI: "Upi"
        };
        const ONLINE_REQUEST_TYPE = {
            "asapDelivery": "ASAP Delivery",
            "scheduleDevlivery": "Scheduled Delivery",
        };
        const STATUS = {
            "accept": "Accept",
            "delivered": "Delivered",
            "pending": "Pending",
            "reject": "Reject",
            "cancelByUser": "Cancel By Customer",
            "cancelByHawker": "Cancel By Cart Captian",
        };
        json.forEach((online) => {
            let totalPrice, totalWallet, totalDiscount;
            if (online.isOrderUpdated === true) {
                totalPrice = Number(online.updatedTotalPrice - online.updatedTotalWallet).toFixed(3).slice(0, -1);
                totalWallet = Number(online.updatedTotalWallet).toFixed(3).slice(0, -1);
                totalDiscount = Number(0).toFixed(3).slice(0, -1);
            }
            else {
                totalPrice = Number(online.totalPrice).toFixed(3).slice(0, -1);
                totalWallet = Number(online.totalWallet).toFixed(3).slice(0, -1);
                totalDiscount = Number(online.totalDiscount).toFixed(3).slice(0, -1);
            }
            let paymentStatus = online.paymentStatus;
            if (online.paymentMode === "Cash") {
                // if (online.status === CONSTANT.REQUEST_STATUS.DELIVERED) {
                // 	paymentStatus = "Paid";
                // } else {
                paymentStatus = "Unpaid";
                //}
            }
            //const city = appUtils.getAddressDetails(online.address.address);
            worksheet.addRow({
                filterDate: filter,
                created: appUtils.formatedDateTimeWithZoneSync(online.created),
                store: online.store,
                invoiceNo: online.invoiceNo,
                vehicleNo: online.vehicleNo,
                requestTime: appUtils.formatedDateTimeWithZoneSync(online.requestTime),
                orderId: online.orderId,
                name: online.name,
                hawker: online.deliverBy ? online.deliverBy : "",
                hawkerId: online.hawkerId ? online.hawkerId : "",
                // orderCreated: online.orderCreated > 0 ? new Date(online.orderCreated).toLocaleDateString() : "",
                // scheduled: online.scheduleTime > 0 ? new Date(online.scheduleTime).toLocaleDateString() : "",
                delivered: online.deliveryDate > 0 ? appUtils.formatedDateTimeWithZoneSync(online.deliveryDate) : "",
                // cancel: online.cancelDate > 0 ? new Date(online.cancelDate).toLocaleDateString() : "",
                totalItem: Number(online.totalItems),
                totalPrice: Number(totalPrice),
                totalWallet: Number(totalWallet),
                totalDiscount: Number(totalDiscount),
                paymentMode: online.paymentMode,
                paymentStatus,
                requestType: ONLINE_REQUEST_TYPE[online.requestType],
                // status: STATUS[online.status],
                customerRate: online.userRate > 0 ? online.userRate : "",
                customerFeedback: online.userFeedback,
                //city: city.state ? (city.state).toUpperCase() : "",
                //transactionTime: appUtils.dateDiffTimeWithZoneSync(online.requestTime, online.deliveryDate)
            });
        });
        const filePath = `${config.SERVER.PUBLIC_DIR}/onlineSale${new Date().getTime()}.xlsx`;
        console.log(filePath);
        await workbook.xlsx.writeFile(filePath, { encoding: "utf-8" });
        return { path: filePath };
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.generateOnlineExcel = generateOnlineExcel;
const generateUserProductReport = async (online, hawker, retail, params) => {
    try {
        let filter;
        if (params.fromDate && params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}/${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else if (params.fromDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}`;
        }
        else if (params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else {
            filter = `${appUtils.formatedDateWithZoneSync(new Date())}`;
        }
        let workbook = new Excel.Workbook();
        let worksheet = workbook.addWorksheet(`userProductReport${new Date().getTime()}.xlsx`);
        worksheet.columns = [
            { header: "From Date / To Date", key: "filterDate", width: 25 },
            { header: "Order Id", key: "orderId", width: 20 },
            { header: "User Name", key: "name", width: 30 },
            { header: "Delivery Date", key: "deliveryDate", width: 20 },
            { header: "Total Product", key: "totalItems", width: 20 },
            { header: "Total Sale (Rs)", key: "totalSale", width: 20 },
            { header: "Product Name", key: "productName", width: 30 },
            { header: "Product Quantity", key: "quantity", width: 20 },
        ];
        online.forEach((online) => {
            worksheet.addRow({
                filterDate: filter,
                orderId: online.orderId,
                name: online.name,
                deliveryDate: new Date(online.deliveryDate).toLocaleDateString(),
                totalItems: Number(online.totalItems),
                totalSale: Number(Number(online.totalSale).toFixed(2)),
                productName: online.deliveryProducts[0].productName,
                quantity: `${online.deliveryProducts[0].actualQuantity}  ${online.deliveryProducts[0].cartPriceType}`,
            });
            for (let i = 1; i < online.deliveryProducts.length; i++) {
                worksheet.addRow({
                    orderId: "",
                    name: "",
                    deliveryDate: "",
                    totalItems: "",
                    totalSale: "",
                    productName: online.deliveryProducts[i].productName,
                    quantity: `${online.deliveryProducts[i].actualQuantity}  ${online.deliveryProducts[i].cartPriceType}`,
                });
            }
        });
        hawker.forEach((online) => {
            let quantity = 0;
            if (online.products[0].kg) {
                quantity += online.products[0].kg;
            }
            if (online.products[0].gm) {
                quantity += online.products[0].gm;
            }
            if (online.products[0].piece) {
                quantity = online.products[0].piece;
            }
            worksheet.addRow({
                filterDate: filter,
                orderId: online.orderId,
                name: online.name,
                deliveryDate: new Date(online.deliveryDate).toLocaleDateString(),
                totalItems: Number(online.totalItems),
                totalSale: Number(Number(online.totalSale).toFixed(2)),
                productName: online.products[0].productName,
                quantity: `${quantity}  ${online.products[0].priceType}`,
            });
            for (let i = 1; i < online.products.length; i++) {
                let quantity1 = 0;
                if (online.kg) {
                    quantity1 += online.products[i].kg;
                }
                if (online.gm) {
                    quantity1 += online.products[i].gm;
                }
                if (online.piece) {
                    quantity1 = online.products[i].piece;
                }
                worksheet.addRow({
                    orderId: "",
                    name: "",
                    deliveryDate: "",
                    totalItems: "",
                    totalSale: "",
                    productName: online.products[i].productName,
                    quantity: `${quantity1}  ${online.products[i].priceType}`,
                });
            }
            for (let i = 0; i < online.subProducts.length; i++) {
                let quantity1 = 0;
                if (online.subProducts[i].kg) {
                    quantity1 += online.subProducts[i].kg;
                }
                if (online.subProducts[i].gm) {
                    quantity1 += online.subProducts[i].gm;
                }
                if (online.subProducts[i].piece) {
                    quantity1 = online.subProducts[i].piece;
                }
                worksheet.addRow({
                    orderId: "",
                    name: "",
                    deliveryDate: "",
                    totalItems: "",
                    totalSale: "",
                    productName: online.subProducts[i].productName,
                    quantity: `${quantity1}  ${online.subProducts[i].priceType}`,
                });
            }
        });
        retail.forEach((online) => {
            worksheet.addRow({
                filterDate: filter,
                orderId: online.orderId,
                name: online.name,
                deliveryDate: new Date(online.delivered).toLocaleDateString(),
                totalItems: Number(online.totalItems),
                totalSale: Number(Number(online.totalSale).toFixed(2)),
                productName: online.products[0].productName,
                quantity: `${online.products[0].quantity}  ${online.products[0].quantityType}`,
            });
            for (let i = 1; i < online.products.length; i++) {
                worksheet.addRow({
                    orderId: "",
                    name: "",
                    deliveryDate: "",
                    totalItems: "",
                    totalSale: "",
                    productName: online.products[i].productName,
                    quantity: `${online.products[i].quantity}  ${online.products[i].quantityType}`,
                });
            }
        });
        const filePath = `${config.SERVER.PUBLIC_DIR}/userProductSale${new Date().getTime()}.xlsx`;
        console.log(filePath);
        await workbook.xlsx.writeFile(filePath, { encoding: "utf-8" });
        return { path: filePath };
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.generateUserProductReport = generateUserProductReport;
const generateUserOrderSkuProductReport = async (onlineOrders, hawker, retail, params) => {
    try {
        let filter;
        if (params.fromDate && params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}/${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else if (params.fromDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}`;
        }
        else if (params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else {
            filter = `${appUtils.formatedDateWithZoneSync(new Date())}`;
        }
        let workbook = new Excel.Workbook();
        let worksheet = workbook.addWorksheet(`skuWiseReport${new Date().getTime()}.xlsx`);
        worksheet.columns = [
            { header: "From Date / To Date", key: "filterDate", width: 25 },
            { header: "STORE CODE", key: "storeId", width: 20 },
            { header: "STORE PLACE", key: "address", width: 20 },
            { header: "STORE STATE", key: "city", width: 20 },
            { header: "RCPT DATE", key: "orderCreated", width: 20 },
            { header: "RCPT TIME", key: "receiptTime", width: 20 },
            { header: "RCPT_TYPE (REGULAR/RETURN)", key: "receiptType", width: 20 },
            { header: "RECEIPT_NUM", key: "orderId", width: 20 },
            // { header: "CUSTID", key: "orderId", width: 20 },
            { header: "INVOICE NO", key: "invoiceNo", width: 20 },
            { header: "CUSTOMER_NAME", key: "name", width: 20 },
            { header: "PLACE OF SUPPLY", key: "state", width: 20 },
            { header: "CATEGORY", key: "productType", width: 20 },
            // { header: "PRODUCT CODE", key: "productId", width: 20 },
            { header: "Item", key: "productName", width: 20 },
            { header: "Item Price", key: "itemPrice", width: 20 },
            { header: "Qty", key: "quantity", width: 20 },
            { header: "Amount", key: "itemsPrice", width: 20 },
            { header: "UOM", key: "priceType", width: 20 },
            { header: "Discount %", key: "itemDiscount", width: 20 },
            { header: "Discount amount", key: "itemDiscountAmount", width: 20 },
            { header: "Net Amount", key: "netAmount", width: 20 },
            { header: "VeDiscount", key: "veDiscount", width: 20 },
            { header: "Net Collection", key: "netCollection", width: 20 }
        ];
        let totalSaleAmount = 0;
        let totalAmountCollected = 0;
        // *************** Worked on iterating online order records ****************//
        const totalOnlineSales = onlineOrders.length;
        const onlineOrderRows = [];
        let totalQuantity = 0;
        for (let i = 0; i < totalOnlineSales; i++) {
            const online = onlineOrders[i];
            let totalPrice, totalWallet, totalSubWallet, totalDiscount;
            if (online.isOrderUpdated) {
                totalPrice = Number(online.totalSale).toFixed(3).slice(0, -1);
                totalWallet = Number(online.updatedTotalWallet).toFixed(3).slice(0, -1);
                totalDiscount = Number(online.totalDiscount).toFixed(3).slice(0, -1);
                totalSaleAmount = Number(totalSaleAmount) + Number(totalPrice) + Number(totalWallet);
                totalAmountCollected = Number(totalAmountCollected) + Math.floor(Number(totalPrice)) + Math.floor(Number(totalWallet));
            }
            else {
                totalPrice = Number(online.totalSale).toFixed(3).slice(0, -1);
                totalWallet = Number(online.totalWallet).toFixed(3).slice(0, -1);
                totalDiscount = Number(online.totalDiscount).toFixed(3).slice(0, -1);
                totalSaleAmount = Number(totalSaleAmount) + Number(totalPrice) + Number(totalWallet);
                totalAmountCollected = Number(totalAmountCollected) + Math.floor(Number(totalPrice)) + Math.floor(Number(totalWallet));
            }
            //const city = appUtils.getAddressDetails(online.address.address);
            let orderNetAmount = 0;
            for (let i = 0; i < online.deliveryProducts.length; i++) {
                //const calculatedQuantity = appUtils.getQuantityInKgCalculation(online.deliveryProducts[i], online);
                //const itemsPrice = Number(online.deliveryProducts[i].offerPrice) * calculatedQuantity;
                // const itmeDiscount = (Number(itemsPrice) / 100) * Number(online.deliveryProducts[i].offerDiscount);
                // const netAmount = Number(itemsPrice) - Number(itmeDiscount);
                // orderNetAmount = Number(orderNetAmount) + Number(netAmount);
            }
            for (let i = 0; i < online.deliveryProducts.length; i++) {
                //const calculatedQuantity = appUtils.getQuantityInKgCalculation(online.deliveryProducts[i], online);
                // const itemsPrice = Number(online.deliveryProducts[i].offerPrice) * calculatedQuantity;
                // const itmeDiscount = (Number(itemsPrice) / 100) * Number(online.deliveryProducts[i].offerDiscount);
                // const netAmount = Number(itemsPrice) - Number(itmeDiscount);
                let veDiscount = 0;
                if (Number(totalDiscount) > 0) {
                    //veDiscount = (netAmount / orderNetAmount) * Number(totalDiscount);
                }
                // console.log("*********** Item Discount **********", calculatedQuantity , itemsPrice , online.deliveryProducts[i].offerPrice);
                //totalQuantity = totalQuantity + Number(calculatedQuantity);
                onlineOrderRows.push({
                    filterDate: filter,
                    orderCreated: appUtils.formatedDateWithZoneSync(online.deliveryDate),
                    // city: city.state ? (city.state).toUpperCase() : "",
                    // state: city.state ? (city.state).toUpperCase() : "",
                    address: online.address.address || "",
                    storeId: online.storeId,
                    store: online.store,
                    invoiceNo: online.invoiceNo,
                    receiptTime: appUtils.formatedTimeWithZoneSync(online.deliveryDate),
                    orderId: online.orderId,
                    receiptType: "Regular",
                    name: online.name,
                    itemPrice: Number(online.deliveryProducts[i].offerPrice),
                    itemDiscount: Number(online.deliveryProducts[i].offerDiscount),
                    //itemDiscountAmount: Number(itmeDiscount),
                    mrp: Number(online.deliveryProducts[i].price),
                    deliveryDate: new Date(online.deliveryDate).toLocaleDateString(),
                    totalItems: Number(online.totalItems),
                    totalSale: Number(Number(online.totalSale).toFixed(2)),
                    productName: online.deliveryProducts[i].productName,
                    productType: online.deliveryProducts[i].productType,
                    priceType: online.deliveryProducts[i].priceType,
                    // itemsPrice: Number(toFixedAmount(itemsPrice)),
                    // quantity: Number(Number(calculatedQuantity).toFixed(3)),
                    // netAmount: Number(toFixedAmount(netAmount)),
                    // veDiscount: Number(toFixedAmount(veDiscount)),
                    // netCollection: Number(toFixedAmount((netAmount - veDiscount)))
                });
            }
        }
        worksheet.addRows(onlineOrderRows);
        console.log("Total quantity online", totalQuantity);
        // *************** Worked on iterating Hawker order records ****************//
        const totalHawkerSales = hawker.length;
        const hawkerOrderRows = [];
        for (let i = 0; i < totalHawkerSales; i++) {
            const online = hawker[i];
            let totalPrice, totalWallet, totalDiscount;
            totalPrice = Number(online.totalSale).toFixed(3).slice(0, -1);
            totalWallet = Number(online.totalWallet).toFixed(3).slice(0, -1);
            totalDiscount = Number(online.totalDiscount).toFixed(3).slice(0, -1);
            totalSaleAmount = Number(totalSaleAmount) + Number(totalPrice) + Number(totalWallet);
            totalAmountCollected = Number(totalAmountCollected) + Math.floor(Number(totalPrice)) + Math.floor(Number(totalWallet));
            //const city = appUtils.getAddressDetails(online.address.address);
            let orderNetAmount = 0;
            for (let i = 0; i < online.products.length; i++) {
                let quantity1 = 0;
                if (online.products[i].kg) {
                    quantity1 = quantity1 + Number(online.products[i].kg);
                }
                if (online.products[i].gm) {
                    quantity1 = quantity1 + online.products[i].gm / 1000;
                }
                if (online.products[i].piece) {
                    quantity1 = online.products[i].piece;
                }
                const itemsPrice = Number(online.products[i].price) * quantity1;
                const itmeDiscount = (Number(itemsPrice) / 100) * Number(online.products[i].offerDiscount);
                const netAmount = Number(itemsPrice) - Number(itmeDiscount);
                orderNetAmount = orderNetAmount + netAmount;
            }
            for (let i = 0; i < online.products.length; i++) {
                let quantity1 = 0;
                if (online.products[i].kg) {
                    quantity1 += Number(online.products[i].kg);
                }
                if (online.products[i].gm) {
                    quantity1 += online.products[i].gm / 1000;
                }
                if (online.products[i].piece) {
                    quantity1 = online.products[i].piece;
                }
                const itemsPrice = Number(online.products[i].price) * quantity1;
                const itmeDiscount = (Number(itemsPrice) / 100) * Number(online.products[i].offerDiscount);
                const netAmount = Number(itemsPrice) - Number(itmeDiscount);
                let veDiscount = 0;
                if (Number(totalDiscount) > 0) {
                    veDiscount = (netAmount / orderNetAmount) * Number(totalDiscount);
                }
                totalQuantity = totalQuantity + Number(quantity1);
                hawkerOrderRows.push({
                    filterDate: filter,
                    orderCreated: appUtils.formatedDateWithZoneSync(online.orderCreated),
                    // city: city.state ? (city.state).toUpperCase() : "",
                    // state: city.state ? (city.state).toUpperCase() : "",
                    address: online.address.address || "",
                    storeId: online.storeId,
                    invoiceNo: online.invoiceNo,
                    store: online.store,
                    receiptTime: appUtils.formatedTimeWithZoneSync(online.orderCreated),
                    orderId: online.orderId,
                    receiptType: "Regular",
                    name: online.name,
                    itemPrice: Number((0, appUtils_1.toFixedAmount)(online.products[i].price)),
                    itemDiscount: Number(online.products[i].offerDiscount),
                    itemDiscountAmount: Number(itmeDiscount),
                    mrp: Number((0, appUtils_1.toFixedAmount)(online.products[i].price)),
                    deliveryDate: appUtils.formatedDateWithZoneSync(online.deliveryDate),
                    totalItems: Number(online.totalItems),
                    totalSale: Number(Number(online.totalSale).toFixed(2)),
                    productName: online.products[i].productName,
                    productType: online.products[i].productType,
                    priceType: online.products[i].priceType,
                    itemsPrice: Number(appUtils.toFixedAmount(Number(online.products[i].price) * quantity1)),
                    quantity: Number(quantity1.toFixed(3)),
                    netAmount: Number((0, appUtils_1.toFixedAmount)(Number(itemsPrice) - Number(itmeDiscount))),
                    veDiscount: Number((0, appUtils_1.toFixedAmount)(veDiscount)),
                    netCollection: Number((0, appUtils_1.toFixedAmount)(netAmount - veDiscount))
                });
            }
        }
        worksheet.addRows(hawkerOrderRows);
        console.log("Total quantity hawking", totalQuantity);
        // console.log("Hawking Sale Report", totalSaleAmount);
        // *************** Worked on iterating retail order records ****************//
        const totalRetailSales = retail.length;
        const retailOrderRows = [];
        for (let i = 0; i < totalRetailSales; i++) {
            const online = retail[i];
            let totalPrice;
            totalPrice = Number(online.totalSale).toFixed(3).slice(0, -1);
            totalSaleAmount = Number(totalSaleAmount) + Number(totalPrice);
            totalAmountCollected = Number(totalAmountCollected) + Math.floor(Number(totalPrice));
            //const city = appUtils.getAddressDetails(online.address.address);
            for (let i = 0; i < online.products.length; i++) {
                let quantity1 = 0;
                if (online.products[i].quantityType === constant_1.CONSTANT.PRICE_TYPE.PER_GM) {
                    quantity1 = online.products[i].quantity / 1000;
                }
                else {
                    quantity1 = online.products[i].quantity;
                }
                const itemsPrice = online.products[i].price;
                // console.log("*********** Item Discount **********", quantity1 , itemsPrice , online.products[i].unitPriceType);
                const itmeDiscount = 0;
                const veDiscount = 0;
                totalQuantity = totalQuantity + Number(quantity1);
                retailOrderRows.push({
                    filterDate: filter,
                    orderCreated: appUtils.formatedDateWithZoneSync(online.delivered),
                    // city: city.state ? (city.state).toUpperCase() : "",
                    // state: city.state ? (city.state).toUpperCase() : "",
                    address: online.address.address || "",
                    storeId: online.storeId,
                    store: online.store,
                    invoiceNo: online.invoiceNo,
                    receiptTime: appUtils.formatedTimeWithZoneSync(online.delivered),
                    orderId: online.orderId,
                    receiptType: "Regular",
                    name: online.name,
                    itemDiscount: 0,
                    itemDiscountAmount: 0,
                    mrp: Number((0, appUtils_1.toFixedAmount)(online.products[i].unitPrice)),
                    deliveryDate: appUtils.formatedDateWithZoneSync(online.deliveryDate),
                    totalItems: Number(online.totalItems),
                    totalSale: Number(Number(online.totalSale).toFixed(2)),
                    productName: online.products[i].productName,
                    productType: online.products[i].productType,
                    priceType: online.products[i].unitPriceType,
                    itemsPrice: Number((0, appUtils_1.toFixedAmount)(itemsPrice)),
                    itemPrice: Number((0, appUtils_1.toFixedAmount)(online.products[i].unitPrice)),
                    quantity: Number(quantity1.toFixed(3)),
                    netAmount: Number((0, appUtils_1.toFixedAmount)(Number(itemsPrice) - Number(itmeDiscount))),
                    veDiscount: 0,
                    netCollection: Number((0, appUtils_1.toFixedAmount)(Number(itemsPrice) - Number(itmeDiscount)))
                });
            }
        }
        console.log("Total quantity retail", totalQuantity);
        // console.log("Retail Sale Report", totalSaleAmount);
        worksheet.addRows(retailOrderRows);
        worksheet.addRow({
            orderCreated: "",
            city: "",
            state: "",
            address: "",
            storeId: "",
            store: "",
            receiptTime: "",
            orderId: "",
            receiptType: "",
            name: "",
            itemDiscount: "",
            mrp: "",
            deliveryDate: "",
            totalItems: "",
            totalSale: "",
            itemPrice: "Total Amount",
            productType: "",
            priceType: "",
            itemsPrice: "",
            quantity: Number((0, appUtils_1.toFixedAmount)(totalSaleAmount)),
        });
        worksheet.addRow({
            orderCreated: "",
            city: "",
            state: "",
            address: "",
            storeId: "",
            store: "",
            receiptTime: "",
            orderId: "",
            receiptType: "",
            name: "",
            itemDiscount: "",
            mrp: "",
            deliveryDate: "",
            totalItems: "",
            totalSale: "",
            productName: "",
            itemPrice: "Collected Amount",
            productType: "",
            priceType: "",
            itemsPrice: "",
            quantity: Number((0, appUtils_1.toFixedAmount)(totalAmountCollected)),
        });
        const filePath = `${config.SERVER.PUBLIC_DIR}/accountReport${new Date().getTime()}.xlsx`;
        await workbook.xlsx.writeFile(filePath, { encoding: "utf-8" });
        return { path: filePath };
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.generateUserOrderSkuProductReport = generateUserOrderSkuProductReport;
const generateSkuWiseDeliveryReport = async (onlineOrders, params) => {
    try {
        let filter;
        if (params.fromDate && params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}/${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else if (params.fromDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}`;
        }
        else if (params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else {
            filter = `${appUtils.formatedDateWithZoneSync(new Date())}`;
        }
        let workbook = new Excel.Workbook();
        let worksheet = workbook.addWorksheet(`skuWiseReport${new Date().getTime()}.xlsx`);
        worksheet.columns = [
            { header: "From Date / To Date", key: "filterDate", width: 25 },
            { header: "STORE CODE", key: "storeId", width: 20 },
            { header: "STORE PLACE", key: "address", width: 20 },
            { header: "STORE STATE", key: "city", width: 20 },
            { header: "INVOICE NO", key: "invoiceNo", width: 20 },
            { header: "RCPT DATE", key: "orderCreated", width: 20 },
            { header: "RCPT TIME", key: "receiptTime", width: 20 },
            { header: "RCPT_TYPE (REGULAR/RETURN)", key: "receiptType", width: 20 },
            { header: "RECEIPT_NUM", key: "orderId", width: 20 },
            // { header: "CUSTID", key: "orderId", width: 20 },
            { header: "CUSTOMER_NAME", key: "name", width: 20 },
            { header: "PLACE OF SUPPLY", key: "state", width: 20 },
            { header: "CATEGORY", key: "productType", width: 20 },
            // { header: "PRODUCT CODE", key: "productId", width: 20 },
            { header: "Item", key: "productName", width: 20 },
            { header: "Item Price", key: "itemPrice", width: 20 },
            { header: "Qty", key: "quantity", width: 20 },
            { header: "Amount", key: "itemsPrice", width: 20 },
            { header: "UOM", key: "priceType", width: 20 },
            { header: "Discount %", key: "itemDiscount", width: 20 },
            { header: "Discount amount", key: "itemDiscountAmount", width: 20 },
            { header: "Net Amount", key: "netAmount", width: 20 },
            { header: "VeDiscount", key: "veDiscount", width: 20 },
            { header: "Net Collection", key: "netCollection", width: 20 },
        ];
        let totalSaleAmount = 0;
        let totalAmountCollected = 0;
        // *************** Worked on iterating online order records ****************//
        const totalOnlineSales = onlineOrders.length;
        const onlineOrderRows = [];
        for (let i = 0; i < totalOnlineSales; i++) {
            const online = onlineOrders[i];
            let totalPrice, totalWallet, totalSubWallet, totalDiscount;
            if (online.isOrderUpdated) {
                totalPrice = Number(online.totalSale).toFixed(3).slice(0, -1);
                totalWallet = Number(online.updatedTotalWallet).toFixed(3).slice(0, -1);
                totalDiscount = Number(online.totalDiscount).toFixed(3).slice(0, -1);
                totalSaleAmount = Number(totalSaleAmount) + Number(totalPrice) + Number(totalWallet);
                totalAmountCollected = Number(totalAmountCollected) + Math.floor(Number(totalPrice)) + Math.floor(Number(totalWallet));
            }
            else {
                totalPrice = Number(online.totalSale).toFixed(3).slice(0, -1);
                totalWallet = Number(online.totalWallet).toFixed(3).slice(0, -1);
                totalDiscount = Number(online.totalDiscount).toFixed(3).slice(0, -1);
                totalSaleAmount = Number(totalSaleAmount) + Number(totalPrice) + Number(totalWallet);
                totalAmountCollected = Number(totalAmountCollected) + Math.floor(Number(totalPrice)) + Math.floor(Number(totalWallet));
            }
            //const city = appUtils.getAddressDetails(online.address.address);
            let orderNetAmount = 0;
            for (let i = 0; i < online.deliveryProducts.length; i++) {
                //const calculatedQuantity = appUtils.getQuantityInKgCalculation(online.deliveryProducts[i], online);
                // const itemsPrice = Number(online.deliveryProducts[i].offerPrice) * calculatedQuantity;
                // const itmeDiscount = (Number(itemsPrice) / 100) * Number(online.deliveryProducts[i].offerDiscount);
                // const netAmount = Number(itemsPrice) - Number(itmeDiscount);
                // orderNetAmount = Number(orderNetAmount) + Number(netAmount);
            }
            for (let i = 0; i < online.deliveryProducts.length; i++) {
                // const calculatedQuantity = appUtils.getQuantityInKgCalculation(online.deliveryProducts[i], online);
                // const itemsPrice = Number(online.deliveryProducts[i].offerPrice) * calculatedQuantity;
                // const itmeDiscount = (Number(itemsPrice) / 100) * Number(online.deliveryProducts[i].offerDiscount);
                // const netAmount = Number(itemsPrice) - Number(itmeDiscount);
                let veDiscount = 0;
                if (Number(totalWallet) > 0) {
                    //veDiscount = (netAmount / orderNetAmount) * Number(totalWallet);
                }
                onlineOrderRows.push({
                    filterDate: filter,
                    orderCreated: appUtils.formatedDateWithZoneSync(online.orderCreated),
                    // city: city.state ? (city.state).toUpperCase() : "",
                    // state: city.state ? (city.state).toUpperCase() : "",
                    address: online.address.address || "",
                    storeId: online.storeId,
                    invoiceNo: online.invoiceNo,
                    store: online.store,
                    receiptTime: appUtils.formatedTimeWithZoneSync(online.orderCreated),
                    orderId: online.orderId,
                    receiptType: "Regular",
                    name: online.name,
                    itemPrice: Number(online.deliveryProducts[i].offerPrice),
                    itemDiscount: Number(online.deliveryProducts[i].offerDiscount),
                    //itemDiscountAmount: Number(itmeDiscount),
                    mrp: Number(online.deliveryProducts[i].price),
                    deliveryDate: new Date(online.deliveryDate).toLocaleDateString(),
                    totalItems: Number(online.totalItems),
                    totalSale: Number(Number(online.totalSale).toFixed(2)),
                    productName: online.deliveryProducts[i].productName,
                    productType: online.deliveryProducts[i].productType,
                    priceType: online.deliveryProducts[i].priceType,
                    // itemsPrice: Number(itemsPrice),
                    // quantity: Number(calculatedQuantity),
                    // netAmount: Number(toFixedAmount(netAmount)),
                    // veDiscount: Number(toFixedAmount(veDiscount)),
                    // netCollection: Number(toFixedAmount((netAmount - veDiscount)))
                });
            }
        }
        worksheet.addRows(onlineOrderRows);
        // console.log("Online Sale Report", totalSaleAmount);
        worksheet.addRow({
            orderCreated: "",
            city: "",
            state: "",
            address: "",
            storeId: "",
            store: "",
            receiptTime: "",
            orderId: "",
            receiptType: "",
            name: "",
            itemDiscount: "",
            mrp: "",
            deliveryDate: "",
            totalItems: "",
            totalSale: "",
            itemPrice: "Total Amount",
            productType: "",
            priceType: "",
            itemsPrice: "",
            quantity: totalSaleAmount,
        });
        worksheet.addRow({
            orderCreated: "",
            city: "",
            state: "",
            address: "",
            storeId: "",
            store: "",
            receiptTime: "",
            orderId: "",
            receiptType: "",
            name: "",
            itemDiscount: "",
            mrp: "",
            deliveryDate: "",
            totalItems: "",
            totalSale: "",
            productName: "",
            itemPrice: "Collected Amount",
            productType: "",
            priceType: "",
            itemsPrice: "",
            quantity: totalAmountCollected,
        });
        const filePath = `${config.SERVER.PUBLIC_DIR}/deliverySku${new Date().getTime()}.xlsx`;
        await workbook.xlsx.writeFile(filePath, { encoding: "utf-8" });
        return { path: filePath };
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.generateSkuWiseDeliveryReport = generateSkuWiseDeliveryReport;
const generateRTWReport = async (json, params) => {
    try {
        let filter;
        if (params.fromDate && params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}/${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else if (params.fromDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}`;
        }
        else if (params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else {
            filter = `${appUtils.formatedDateWithZoneSync(new Date())}`;
        }
        let workbook = new Excel.Workbook();
        let worksheet = workbook.addWorksheet(`rtw${new Date().getTime()}.xlsx`);
        worksheet.columns = [
            { header: "From Date / To Date", key: "filterDate", width: 25 },
            { header: "Date", key: "created", width: 20 },
            // { header: "City", key: "city", width: 10 },
            { header: "Hub", key: "storeName", width: 40 },
            // { header: "Stock Type", key: "stockType", width: 10 },
            { header: "RTV ID", key: "id", width: 20 },
            // { header: "Employee ID", key: "id", width: 10 },
            { header: "Total Product", key: "totalProducts", width: 10 },
            { header: "Return Quantity (KG)", key: "returnKg", width: 30 },
            { header: "Return Quantity (PIECE)", key: "returnPiece", width: 30 },
            { header: "Waste Quantity (KG)", key: "wasteKg", width: 30 },
            { header: "Waste Quantity (PIECE)", key: "wastePiece", width: 30 },
        ];
        json.forEach((rtw) => {
            worksheet.addRow({
                filterDate: filter,
                id: rtw.id,
                created: new Date(rtw.created).toLocaleDateString(),
                totalProducts: rtw.totalProducts,
                storeName: rtw.storeName,
                returnKg: rtw.return.kg,
                returnPiece: rtw.return.piece,
                wasteKg: rtw.waste.kg,
                wastePiece: rtw.waste.piece
            });
        });
        const filePath = `${config.SERVER.PUBLIC_DIR}/rtw${new Date().getTime()}.xlsx`;
        // console.log(filePath);
        await workbook.xlsx.writeFile(filePath, { encoding: "utf-8" });
        return { path: filePath };
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.generateRTWReport = generateRTWReport;
const generateCustomerList = async (customer, sales, params) => {
    try {
        let filter;
        if (params.fromDate && params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}/${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else if (params.fromDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}`;
        }
        else if (params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else {
            filter = `${appUtils.formatedDateWithZoneSync(new Date())}`;
        }
        let workbook = new Excel.Workbook();
        let worksheet = workbook.addWorksheet(`rtw${new Date().getTime()}.xlsx`);
        worksheet.columns = [
            { header: "From Date / To Date", key: "filterDate", width: 25 },
            { header: "Customer Name", key: "name", width: 30 },
            { header: "Mobile No", key: "mobileNo", width: 20 },
            { header: "Email", key: "email", width: 50 },
            { header: "Address", key: "address", width: 100 },
            { header: "Total Orders", key: "totalOrder", width: 100 },
            { header: "Total Returns", key: "totalReturn", width: 100 },
            { header: "Total Purchases", key: "totalPurchase", width: 100 },
            { header: "Total Address", key: "totalAddress", width: 100 },
            { header: "Registered On", key: "created", width: 100 },
        ];
        customer.forEach((customer) => {
            worksheet.addRow({
                filterDate: filter,
                name: customer.name,
                mobileNo: customer.mobileNo,
                email: customer.email,
                address: customer.address.length > 0 ? customer.address[0].address : "N/A",
                totalOrder: customer.totalOrder || 0,
                totalReturn: customer.totalReturn || 0,
                totalPurchase: customer.totalPurchase || 0,
                totalAddress: customer.totalAddress || 0,
                created: appUtils.formatedDateWithZoneSync(customer.created)
            });
        });
        sales.forEach((customer) => {
            worksheet.addRow({
                filterDate: filter,
                name: customer.name,
                mobileNo: customer.mobileNo,
                email: "N/A",
                address: "N/A",
                totalOrder: 0,
                totalReturn: 0,
                totalPurchase: 0,
                totalAddress: 0,
                created: appUtils.formatedDateWithZoneSync(customer.createdAt)
            });
        });
        const filePath = `${config.SERVER.PUBLIC_DIR}/customerList${new Date().getTime()}.xlsx`;
        console.log(filePath);
        await workbook.xlsx.writeFile(filePath, { encoding: "utf-8" });
        return { path: filePath };
    }
    catch (error) {
        console.log("Excel generate Error", error);
        return Promise.reject(error);
    }
};
exports.generateCustomerList = generateCustomerList;
const generateHourlyReport = async (json, params) => {
    try {
        let filter;
        if (params.fromDate && params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}/${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else if (params.fromDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}`;
        }
        else if (params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else {
            filter = `${appUtils.formatedDateWithZoneSync(new Date())}`;
        }
        let workbook = new Excel.Workbook();
        let worksheet = workbook.addWorksheet(`hourly${new Date().getTime()}.xlsx`);
        const columns = [];
        // columns.push({
        // 	header: "Date", key: "date", width: 20
        // });
        columns.push({ header: "From Date / To Date", key: "filterDate", width: 25 });
        columns.push({
            header: "", key: "placeholder", width: 20
        });
        for (let i = 6; i < 23; i++) {
            let j = i;
            let clock = "AM";
            let header = "";
            if (j === 11) {
                header = "11:00AM - 12:00PM";
            }
            else if (j === 12) {
                header = "12:00PM - 1:00PM";
            }
            else if (j > 12) {
                clock = "PM";
                j = j - 12;
            }
            if (j > 12 || j < 11) {
                header = `${j}${clock} - ${j + 1}${clock}`;
            }
            columns.push({
                header: header, key: i, width: 25
            });
        }
        worksheet.columns = columns;
        const hourSheet = ["Total No Of Orders", "Cart Order", "Online Order", "Retail Order", "Total SKU Sold", "Sales Value", "ABV"];
        const hourColumn = ["totalOrders", "hawkerOrder", "onlineOrder", "retailOrder", "totalItem", "totalSale", "average"];
        for (let i = 0; i < 7; i++) {
            let date = "";
            if (i === 0) {
                date = new Date().toDateString();
            }
            const data = {
                filterDate: filter,
                date,
                placeholder: hourSheet[i],
                6: json[0][hourColumn[i]],
                7: json[1][hourColumn[i]],
                8: json[2][hourColumn[i]],
                9: json[3][hourColumn[i]],
                10: json[4][hourColumn[i]],
                11: json[5][hourColumn[i]],
                12: json[6][hourColumn[i]],
                13: json[7][hourColumn[i]],
                14: json[8][hourColumn[i]],
                15: json[9][hourColumn[i]],
                16: json[10][hourColumn[i]],
                17: json[11][hourColumn[i]],
                18: json[12][hourColumn[i]],
                19: json[13][hourColumn[i]],
                20: json[14][hourColumn[i]],
                21: json[15][hourColumn[i]],
                22: json[16][hourColumn[i]],
            };
            // console.log("...............", data);
            worksheet.addRow(data);
        }
        const filePath = `${config.SERVER.PUBLIC_DIR}/hourly${new Date().getTime()}.xlsx`;
        // console.log(filePath);
        await workbook.xlsx.writeFile(filePath, { encoding: "utf-8" });
        return { path: filePath };
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.generateHourlyReport = generateHourlyReport;
const generateAllOrderSaleList = async (online, hawker, retail, params) => {
    try {
        let filter;
        if (params.fromDate && params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}/${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else if (params.fromDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}`;
        }
        else if (params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else {
            filter = `${appUtils.formatedDateWithZoneSync(new Date())}`;
        }
        let workbook = new Excel.Workbook();
        let worksheet = workbook.addWorksheet(`allOnlineSale${new Date().getTime()}.xlsx`);
        worksheet.columns = [
            { header: "From Date / To Date", key: "filterDate", width: 25 },
            { header: "HUB", key: "store", width: 25 },
            { header: "Sales Type", key: "type", width: 15 },
            { header: "Order No", key: "orderId", width: 10 },
            { header: "Customer Name", key: "name", width: 32 },
            { header: "Invoice No", key: "invoiceNo", width: 32 },
            // {header: "Order Date and Time", key: "orderCreated", width: 15},
            // {header: "Schedule Date and Time", key: "scheduled", width: 15},
            // {header: "Delivery Date and Time", key: "delivered", width: 15},
            // {header: "Cart Captian Name", key: "hawker", width: 32},
            { header: "Total SKU Count", key: "totalItem", width: 15 },
            { header: "Order Value (Rs)", key: "totalPrice", width: 20 },
            { header: "Pay By Wallet", key: "totalWallet", width: 20 },
            { header: "Discount", key: "totalDiscount", width: 20 },
            { header: "Mode of Payment", key: "paymentMode", width: 10 },
            // {header: "Request Type", key: "requestType", width: 20},
            // {header: "Status", key: "status", width: 20},
            { header: "Customer Rating", key: "customerRate", width: 10 },
            { header: "Customer Feedback", key: "customerFeedback", width: 30 },
            // { header: "Address", key: "address", width: 40 },
            // { header: "Pincode", key: "pincode", width: 30 },
        ];
        const ONLINE_REQUEST_TYPE = {
            "asapDelivery": "ASAP Delivery",
            "scheduleDevlivery": "Scheduled Delivery",
            "requestNow": "ASAP",
            "schedule": "Scheduled",
            "store": "Retail Store",
            "hawker": "Retail Cart"
        };
        const STATUS = {
            "accept": "Accept",
            "delivered": "Delivered",
            "pending": "Pending",
            "reject": "Reject",
            "cancelByUser": "Cancel By Customer",
            "cancelByHawker": "Cancel By Cart Captian",
        };
        let totalSaleAmount = 0;
        let totalAmountCollected = 0;
        // console.log("Request For online orders");
        console.time("⏳");
        const totalOnlineItems = online.length;
        const onlineRows = [];
        for (let i = 0; i < totalOnlineItems; i++) {
            let totalPrice, totalWallet, totalDiscount;
            if (online[i].isOrderUpdated === true) {
                totalPrice = Number(online[i].totalSale).toFixed(3).slice(0, -1);
                totalWallet = Number(online[i].updatedTotalWallet).toFixed(3).slice(0, -1);
                totalDiscount = 0;
                totalSaleAmount = totalSaleAmount + Number(totalPrice) + Number(totalWallet);
                totalAmountCollected = totalAmountCollected + Math.floor(Number(totalPrice)) + Math.floor(Number(totalWallet));
            }
            else {
                totalPrice = Number(online[i].totalSale).toFixed(3).slice(0, -1);
                totalWallet = Number(online[i].totalWallet).toFixed(3).slice(0, -1);
                totalDiscount = Number(online[i].totalDiscount).toFixed(3).slice(0, -1);
                totalSaleAmount = totalSaleAmount + Number(totalPrice) + Number(totalWallet);
                totalAmountCollected = totalAmountCollected + Math.floor(Number(totalPrice)) + Math.floor(Number(totalWallet));
            }
            onlineRows.push({
                filterDate: filter,
                store: online[i].store,
                orderId: online[i].orderId,
                type: online[i].type,
                name: online[i].name,
                invoiceNo: online[i].invoiceNo,
                // orderCreated: online.created > 0 ? new Date(online.created).toLocaleDateString() : "",
                // scheduled: online.scheduleTime > 0 ? new Date(online.scheduleTime).toLocaleDateString() : "",
                // delivered: online.delivered > 0 ? new Date(online.delivered).toLocaleDateString() : "",
                hawker: online[i].hawker,
                totalItem: Number(online[i].totalItems),
                totalPrice: Number(totalPrice),
                totalWallet: Number(totalWallet),
                totalDiscount: Number(totalDiscount),
                paymentMode: online[i].paymentMode,
                requestType: ONLINE_REQUEST_TYPE[online[i].requestType],
                customerRate: online[i].userRate > 0 ? online[i].userRate : "",
                customerFeedback: online[i].userFeedback,
                // address: online[i].houseNo  + ", " + online[i].address,
                // pincode: online[i].pincode
            });
        }
        // Adding all online orders in the sheet
        worksheet.addRows(onlineRows);
        // console.log("Online Order Sales", totalSaleAmount);
        const totalHawkerItems = hawker.length;
        const hawkerRows = [];
        for (let i = 0; i < totalHawkerItems; i++) {
            let totalPrice, totalWallet, totalDiscount;
            totalPrice = Number(hawker[i].totalSale).toFixed(3).slice(0, -1);
            totalWallet = Number(hawker[i].totalWallet).toFixed(3).slice(0, -1);
            totalDiscount = Number(hawker[i].totalDiscount).toFixed(3).slice(0, -1);
            totalSaleAmount = totalSaleAmount + Number(totalPrice) + Number(totalWallet);
            totalAmountCollected = totalAmountCollected + Math.floor(Number(totalPrice)) + Math.floor(Number(totalWallet));
            hawkerRows.push({
                filterDate: filter,
                store: hawker[i].store,
                orderId: hawker[i].orderId,
                type: hawker[i].type,
                name: hawker[i].name,
                invoiceNo: hawker[i].invoiceNo,
                hawker: hawker[i].hawker,
                totalItem: Number(hawker[i].totalItems),
                totalPrice: Number(totalPrice),
                totalWallet: Number(totalWallet),
                totalDiscount: Number(totalDiscount),
                paymentMode: hawker[i].paymentMode,
                requestType: ONLINE_REQUEST_TYPE[hawker[i].requestType],
                // status: STATUS[online.status],
                customerRate: hawker[i].userRate > 0 ? hawker[i].userRate : "",
                customerFeedback: hawker[i].userFeedback,
                // address: hawker[i].houseNo + ", " + hawker[i].address ,
                // pincode: hawker[i].pincode
            });
        }
        worksheet.addRows(hawkerRows);
        // console.log("Hawking Order Sales", totalSaleAmount);
        const totalRetailItems = retail.length;
        const retailRows = [];
        for (let i = 0; i < totalRetailItems; i++) {
            let totalPrice, totalWallet, totalDiscount;
            totalPrice = Number(retail[i].totalSale).toFixed(3).slice(0, -1);
            totalWallet = Number(0).toFixed(3).slice(0, -1);
            totalDiscount = Number(retail[i].totalDiscount).toFixed(3).slice(0, -1);
            totalSaleAmount = totalSaleAmount + Number(totalPrice) + Number(totalWallet);
            totalAmountCollected = totalAmountCollected + Math.floor(Number(totalPrice)) + Math.floor(totalWallet);
            retailRows.push({
                filterDate: filter,
                store: retail[i].store,
                orderId: retail[i].retailId,
                type: retail[i].type,
                name: retail[i].name,
                invoiceNo: retail[i].invoiceNo,
                // orderCreated: online.created > 0 ? new Date(online.created).toLocaleDateString() : "",
                // scheduled:  "",
                // delivered: online.delivered > 0 ? new Date(online.delivered).toLocaleDateString() : "",
                hawker: retail[i].hawker,
                totalItem: Number(retail[i].totalItems),
                totalPrice: Number(totalPrice),
                totalWallet: Number(totalWallet),
                totalDiscount: Number(totalDiscount),
                paymentMode: retail[i].paymentType,
                requestType: ONLINE_REQUEST_TYPE[retail[i].requestType],
                // status: "Completed",
                customerRate: "",
                customerFeedback: ""
            });
        }
        worksheet.addRows(retailRows);
        // console.log("Retail Order Sales", totalSaleAmount);
        worksheet.addRow({
            store: "", type: "", orderId: "", name: "",
            totalItem: "TOTAL AMOUNT",
            totalPrice: Number(totalSaleAmount).toFixed(3).slice(0, -1),
            requestType: "", paymentType: "", status: "",
        });
        worksheet.addRow({
            store: "", type: "", orderId: "", name: "",
            totalItem: "TOTAL COLLECTION",
            totalPrice: Number(totalAmountCollected).toFixed(3).slice(0, -1),
            requestType: "", paymentType: "", status: "",
        });
        console.timeEnd("⏳");
        const filePath = `${config.SERVER.PUBLIC_DIR}/allOnlineSale${new Date().getTime()}.xlsx`;
        await workbook.xlsx.writeFile(filePath, { encoding: "utf-8" });
        return { path: filePath };
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.generateAllOrderSaleList = generateAllOrderSaleList;
const generateAllOrderFeedbackSaleList = async (online, hawker, params) => {
    try {
        let filter;
        if (params.fromDate && params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}/${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else if (params.fromDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}`;
        }
        else if (params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else {
            filter = `${appUtils.formatedDateWithZoneSync(new Date())}`;
        }
        let workbook = new Excel.Workbook();
        let worksheet = workbook.addWorksheet(`allOnlineSale${new Date().getTime()}.xlsx`);
        worksheet.columns = [
            { header: "From Date / To Date", key: "filterDate", width: 25 },
            { header: "HUB", key: "store", width: 25 },
            { header: "Sales Type", key: "type", width: 15 },
            { header: "Order No", key: "orderId", width: 10 },
            { header: "Customer Name", key: "name", width: 32 },
            // {header: "Order Date and Time", key: "orderCreated", width: 15},
            // {header: "Schedule Date and Time", key: "scheduled", width: 15},
            // {header: "Delivery Date and Time", key: "delivered", width: 15},
            // {header: "Cart Captian Name", key: "hawker", width: 32},
            { header: "Total SKU Count", key: "totalItem", width: 15 },
            { header: "Order Value (Rs)", key: "totalPrice", width: 20 },
            { header: "Pay By Wallet", key: "totalWallet", width: 20 },
            { header: "Discount", key: "totalDiscount", width: 20 },
            { header: "Mode of Payment", key: "paymentMode", width: 10 },
            // {header: "Request Type", key: "requestType", width: 20},
            // {header: "Status", key: "status", width: 20},
            { header: "Customer Rating", key: "customerRate", width: 10 },
            { header: "Customer Feedback", key: "customerFeedback", width: 30 },
        ];
        const ONLINE_REQUEST_TYPE = {
            "asapDelivery": "ASAP Delivery",
            "scheduleDevlivery": "Scheduled Delivery",
            "requestNow": "ASAP",
            "schedule": "Scheduled",
            "store": "Retail Store",
            "hawker": "Retail Cart"
        };
        const STATUS = {
            "accept": "Accept",
            "delivered": "Delivered",
            "pending": "Pending",
            "reject": "Reject",
            "cancelByUser": "Cancel By Customer",
            "cancelByHawker": "Cancel By Cart Captian",
        };
        let totalSaleAmount = 0;
        let totalAmountCollected = 0;
        // console.log("Request For online orders");
        console.time("⏳");
        const totalOnlineItems = online.length;
        const onlineRows = [];
        for (let i = 0; i < totalOnlineItems; i++) {
            let totalPrice, totalWallet, totalDiscount;
            if (online[i].isOrderUpdated === true) {
                totalPrice = Number(online[i].totalSale).toFixed(3).slice(0, -1);
                totalWallet = Number(online[i].updatedTotalWallet).toFixed(3).slice(0, -1);
                totalDiscount = 0;
                totalSaleAmount = totalSaleAmount + Number(totalPrice) + Number(totalWallet);
                totalAmountCollected = totalAmountCollected + Math.floor(Number(totalPrice)) + Math.floor(Number(totalWallet));
            }
            else {
                totalPrice = Number(online[i].totalSale).toFixed(3).slice(0, -1);
                totalWallet = Number(online[i].totalWallet).toFixed(3).slice(0, -1);
                totalDiscount = Number(online[i].totalDiscount).toFixed(3).slice(0, -1);
                totalSaleAmount = totalSaleAmount + Number(totalPrice) + Number(totalWallet);
                totalAmountCollected = totalAmountCollected + Math.floor(Number(totalPrice)) + Math.floor(Number(totalWallet));
            }
            onlineRows.push({
                filterDate: filter,
                store: online[i].store,
                orderId: online[i].orderId,
                type: online[i].type,
                name: online[i].name,
                // orderCreated: online.created > 0 ? new Date(online.created).toLocaleDateString() : "",
                // scheduled: online.scheduleTime > 0 ? new Date(online.scheduleTime).toLocaleDateString() : "",
                // delivered: online.delivered > 0 ? new Date(online.delivered).toLocaleDateString() : "",
                hawker: online[i].hawker,
                totalItem: Number(online[i].totalItems),
                totalPrice: Number(totalPrice),
                totalWallet: Number(totalWallet),
                totalDiscount: Number(totalDiscount),
                paymentMode: online[i].paymentMode,
                requestType: ONLINE_REQUEST_TYPE[online[i].requestType],
                customerRate: online[i].userRate > 0 ? online[i].userRate : "",
                customerFeedback: online[i].userFeedback
            });
        }
        // Adding all online orders in the sheet
        worksheet.addRows(onlineRows);
        // console.log("Online Order Sales", totalSaleAmount);
        const totalHawkerItems = hawker.length;
        const hawkerRows = [];
        for (let i = 0; i < totalHawkerItems; i++) {
            let totalPrice, totalWallet, totalDiscount;
            totalPrice = Number(hawker[i].totalSale).toFixed(3).slice(0, -1);
            totalWallet = Number(hawker[i].totalWallet).toFixed(3).slice(0, -1);
            totalDiscount = Number(hawker[i].totalDiscount).toFixed(3).slice(0, -1);
            totalSaleAmount = totalSaleAmount + Number(totalPrice) + Number(totalWallet);
            totalAmountCollected = totalAmountCollected + Math.floor(Number(totalPrice)) + Math.floor(Number(totalWallet));
            hawkerRows.push({
                filterDate: filter,
                store: hawker[i].store,
                orderId: hawker[i].orderId,
                type: hawker[i].type,
                name: hawker[i].name,
                // orderCreated: online.created > 0 ? new Date(online.created).toLocaleDateString() : "",
                // scheduled: online.scheduleTime > 0 ? new Date(online.scheduleTime).toLocaleDateString() : "",
                // delivered: online.delivered > 0 ? new Date(online.delivered).toLocaleDateString() : "",
                hawker: hawker[i].hawker,
                totalItem: Number(hawker[i].totalItems),
                totalPrice: Number(totalPrice),
                totalWallet: Number(totalWallet),
                totalDiscount: Number(totalDiscount),
                paymentMode: hawker[i].paymentMode,
                requestType: ONLINE_REQUEST_TYPE[hawker[i].requestType],
                // status: STATUS[online.status],
                customerRate: hawker[i].userRate > 0 ? hawker[i].userRate : "",
                customerFeedback: hawker[i].userFeedback
            });
        }
        worksheet.addRows(hawkerRows);
        // console.log("Retail Order Sales", totalSaleAmount);
        worksheet.addRow({
            store: "", type: "", orderId: "", name: "",
            totalItem: "TOTAL AMOUNT",
            totalPrice: Number(totalSaleAmount).toFixed(3).slice(0, -1),
            requestType: "", paymentType: "", status: "",
        });
        worksheet.addRow({
            store: "", type: "", orderId: "", name: "",
            totalItem: "TOTAL COLLECTION",
            totalPrice: Number(totalAmountCollected).toFixed(3).slice(0, -1),
            requestType: "", paymentType: "", status: "",
        });
        console.timeEnd("⏳");
        const filePath = `${config.SERVER.PUBLIC_DIR}/feedback${new Date().getTime()}.xlsx`;
        await workbook.xlsx.writeFile(filePath, { encoding: "utf-8" });
        return { path: filePath };
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.generateAllOrderFeedbackSaleList = generateAllOrderFeedbackSaleList;
const generateCartReport = async (json, params) => {
    try {
        let filter;
        if (params.fromDate && params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}/${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else if (params.fromDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}`;
        }
        else if (params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else {
            filter = `${appUtils.formatedDateWithZoneSync(new Date())}`;
        }
        let workbook = new Excel.Workbook();
        let worksheet = workbook.addWorksheet(`cartReport${new Date().getTime()}.xlsx`);
        worksheet.columns = [
            { header: "From Date / To Date", key: "filterDate", width: 25 },
            { header: "City", key: "city", width: 20 },
            { header: "HUB", key: "store", width: 30 },
            { header: "Date", key: "date", width: 30 },
            { header: "Vehicle No", key: "vehicleNo", width: 20 },
            { header: "Cart ID", key: "cartId", width: 30 },
            { header: "Employee Name", key: "hawker", width: 30 },
            { header: "Employee Id", key: "hawkerId", width: 30 },
            { header: "Load QTY(KG)", key: "loadKg", width: 30 },
            { header: "Load QTY(PIECE)", key: "loadPiece", width: 30 },
            { header: "Sales QTY(KG)", key: "saleKg", width: 30 },
            { header: "Sales QTY(PIECE)", key: "salePiece", width: 30 },
            { header: "Offload QTY(KG)", key: "offloadKg", width: 30 },
            { header: "Offload QTY(PIECE)", key: "offloadPiece", width: 30 },
            { header: "Variance (KG)", key: "varianceKg", width: 30 },
            { header: "Variance (Piece)", key: "variancePiece", width: 30 }
        ];
        json.forEach((cart) => {
            //const city = appUtils.getAddressDetails(cart.address.address);
            const offloadKg = cart.totalOffload.kg + (cart.totalOffload.gm / 1000);
            const offloadPiece = cart.totalOffload.piece;
            const saleKg = cart.saleQuantity.kg + (cart.saleQuantity.gm / 1000);
            const salePiece = cart.saleQuantity.piece;
            const loadKg = cart.totalLoad.kg + (cart.totalLoad.gm / 1000);
            const loadPiece = cart.totalLoad.piece;
            worksheet.addRow({
                filterDate: filter,
                date: appUtils.formatedDateWithZoneSync(cart.createdAt),
                vehicleNo: cart.cartNo,
                cartId: cart.vehcileId,
                hawker: cart.employeeName,
                hawkerId: cart.employeeId,
                loadKg: Number(appUtils.toFixedAmount(loadKg)),
                loadPiece: Number(loadPiece),
                offloadKg: Number(appUtils.toFixedAmount(offloadKg)),
                offloadPiece: Number(offloadPiece),
                saleKg: Number(appUtils.toFixedAmount(saleKg)),
                salePiece: Number(salePiece),
                // sale: `${cart.totalLoad.kg}/${cart.totalLoad.gm}/${cart.totalLoad.piece}`,
                // offload: `${appUtils.toFixedAmount(cart.totalOffload.kg)}/${appUtils.toFixedAmount(cart.totalOffload.gm)}/${cart.totalOffload.piece}`,
                varianceKg: Number(appUtils.toFixedAmount(loadKg - (saleKg + offloadKg))),
                variancePiece: Number(appUtils.toFixedAmount(loadPiece - (salePiece + offloadPiece))),
                // city: city.state ? (city.state).toUpperCase() : "",
                store: cart.store
            });
        });
        const filePath = `${config.SERVER.PUBLIC_DIR}/cartReport${new Date().getTime()}.xlsx`;
        console.log(filePath);
        await workbook.xlsx.writeFile(filePath, { encoding: "utf-8" });
        return { path: filePath };
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.generateCartReport = generateCartReport;
const generateStockUpReport = async (json, params) => {
    try {
        let filter;
        if (params.fromDate && params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}/${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else if (params.fromDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}`;
        }
        else if (params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else {
            filter = `${appUtils.formatedDateWithZoneSync(new Date())}`;
        }
        let workbook = new Excel.Workbook();
        let worksheet = workbook.addWorksheet(`cartReport${new Date().getTime()}.xlsx`);
        worksheet.columns = [
            { header: "From Date / To Date", key: "filterDate", width: 25 },
            { header: "City", key: "city", width: 20 },
            { header: "HUB", key: "store", width: 30 },
            { header: "Date", key: "date", width: 30 },
            { header: "Product Id", key: "productId", width: 30 },
            { header: "Product Name", key: "productName", width: 30 },
            { header: "UOM", key: "priceType", width: 30 },
            { header: "Previous Quantity", key: "previousQuantity", width: 30 },
            { header: "Updated QTY", key: "loadQuantity", width: 30 },
        ];
        json.forEach((cart) => {
            //const city = appUtils.getAddressDetails(cart.address.address);
            let startQuantity = 0;
            let quantity = 0;
            if (cart.priceType === constant_1.CONSTANT.PRICE_TYPE.PER_KG || cart.priceType === constant_1.CONSTANT.PRICE_TYPE.PER_GM) {
                startQuantity = cart.startQuantity / 1000;
                quantity = cart.quantity / 1000;
            }
            else {
                startQuantity = cart.startQuantity;
                quantity = cart.quantity;
            }
            worksheet.addRow({
                filterDate: filter,
                date: appUtils.formatedDateWithZoneSync(cart.createdDate),
                previousQuantity: Number((0, appUtils_1.toFixedAmount)(startQuantity)),
                loadQuantity: Number((0, appUtils_1.toFixedAmount)(quantity)),
                priceType: cart.priceType,
                productId: cart.productId,
                productName: cart.productName,
                //city: city.state ? (city.state).toUpperCase() : "",
                store: cart.store
            });
        });
        const filePath = `${config.SERVER.PUBLIC_DIR}/stockup${new Date().getTime()}.xlsx`;
        console.log(filePath);
        await workbook.xlsx.writeFile(filePath, { encoding: "utf-8" });
        return { path: filePath };
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.generateStockUpReport = generateStockUpReport;
const generateSkuWiseCartReport = async (json, params) => {
    try {
        let filter;
        if (params.fromDate && params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}/${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else if (params.fromDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.fromDate)}`;
        }
        else if (params.toDate) {
            filter = `${appUtils.formatedDateWithZoneSync(params.toDate)}`;
        }
        else {
            filter = `${appUtils.formatedDateWithZoneSync(new Date())}`;
        }
        let workbook = new Excel.Workbook();
        let worksheet = workbook.addWorksheet(`cartReport${new Date().getTime()}.xlsx`);
        worksheet.columns = [
            { header: "From Date / To Date", key: "filterDate", width: 25 },
            { header: "City", key: "city", width: 20 },
            { header: "HUB", key: "store", width: 30 },
            { header: "Date", key: "date", width: 30 },
            { header: "Vehicle No", key: "vehicleNo", width: 20 },
            { header: "Cart ID", key: "cartId", width: 30 },
            { header: "Employee Name", key: "hawker", width: 30 },
            { header: "Employee Id", key: "hawkerId", width: 30 },
            { header: "Item Name", key: "itemName", width: 30 },
            { header: "UOM", key: "uom", width: 30 },
            { header: "Load QTY(KG)", key: "loadKg", width: 30 },
            { header: "Load QTY(PIECE)", key: "loadPiece", width: 30 },
            { header: "Sales QTY(KG)", key: "saleKg", width: 30 },
            { header: "Sales QTY(PIECE)", key: "salePiece", width: 30 },
            { header: "Offload QTY(KG)", key: "offloadKg", width: 30 },
            { header: "Offload QTY(PIECE)", key: "offloadPiece", width: 30 },
            { header: "Variance (KG)", key: "varianceKg", width: 30 },
            { header: "Variance (Piece)", key: "variancePiece", width: 30 }
        ];
        // console.log("Request sku wise cart report");
        console.time("⏳");
        const totalOrders = json.length;
        const jsonOrdersRow = [];
        for (let i = 0; i < totalOrders; i++) {
            const totalProducts = json[i].productLoad.length;
            for (let j = 1; j < totalProducts; j++) {
                // const city = appUtils.getAddressDetails(json[i].address.address);
                // const loadQuantity: any = appUtils.calculateLoadOffloadStockQuantity(json[i].productLoad[j], "load");
                // const currentQuantity: any = appUtils.calculateLoadOffloadStockQuantity(json[i].productLoad[j]);
                // let saleKg = loadQuantity.kgQuantity - currentQuantity.kgQuantity;
                // let salePiece = loadQuantity.pieceQuantity - currentQuantity.pieceQuantity;
                let offloadQuantity = { kgQuantity: 0, pieceQuantity: 0 };
                json[i].productOffload.map((offload) => {
                    if (json[i].productLoad[j].productId.toString() === offload.productId.toString()) {
                        //offloadQuantity = appUtils.calculateLoadOffloadStockQuantity(offload);
                    }
                });
                jsonOrdersRow.push({
                    filterDate: filter,
                    date: appUtils.formatedDateWithZoneSync(json[i].createdAt),
                    vehicleNo: json[i].cartNo,
                    cartId: json[i].vehcileId,
                    hawker: json[i].employeeName,
                    hawkerId: json[i].employeeId,
                    itemName: json[i].productLoad[j].productName,
                    uom: json[i].productLoad[j].quantityType,
                    // loadKg: Number(appUtils.toFixedAmount(loadQuantity.kgQuantity)),
                    // loadPiece: Number(loadQuantity.pieceQuantity),
                    // offloadKg: Number(appUtils.toFixedAmount(offloadQuantity.kgQuantity)),
                    // offloadPiece: Number(offloadQuantity.pieceQuantity),
                    // saleKg: Number(appUtils.toFixedAmount(saleKg)),
                    // salePiece: Number(salePiece),
                    // // sale: `${cart.totalLoad.kg}/${cart.totalLoad.gm}/${cart.totalLoad.piece}`,
                    // // offload: `${appUtils.toFixedAmount(cart.totalOffload.kg)}/${appUtils.toFixedAmount(cart.totalOffload.gm)}/${cart.totalOffload.piece}`,
                    // varianceKg: Number(appUtils.toFixedAmount(loadQuantity.kgQuantity - (saleKg + offloadQuantity.kgQuantity))),
                    // variancePiece: Number(appUtils.toFixedAmount(loadQuantity.pieceQuantity - (salePiece + offloadQuantity.pieceQuantity))),
                    // city: city.state ? (city.state).toUpperCase() : "",
                    // store: json[i].store
                });
            }
            // json[i].productLoad.forEach(product => {
            // });
        }
        worksheet.addRows(jsonOrdersRow);
        console.timeEnd("⏳");
        const filePath = `${config.SERVER.PUBLIC_DIR}/cartSkuReport${new Date().getTime()}.xlsx`;
        console.log(filePath);
        await workbook.xlsx.writeFile(filePath, { encoding: "utf-8" });
        return { path: filePath };
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.generateSkuWiseCartReport = generateSkuWiseCartReport;
const removeExcelSheet = (filePath) => {
    try {
        setTimeout(() => {
            fs.unlinkSync(filePath);
        }, 60000);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.removeExcelSheet = removeExcelSheet;
//# sourceMappingURL=json2csv.js.map