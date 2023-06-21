"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.invoiceUtils = void 0;
const InvoiceCounterDao_1 = require("./../modules/v1/invoiceCounter/InvoiceCounterDao");
const appUtils = require("../utils/appUtils");
class InvoiceUtils {
    constructor() {
        this.invoiceCounter = 1;
        this.invoiceRetailCartCounter = 0;
        this.invoiceRetailStoreCounter = 0;
        this.invoiceOrderCounter = 0;
        this.invoiceOrderDeliveryCounter = 0;
        this.invoiceNewYearRetailCartCounter = 0;
        this.invoiceNewYearRetailStoreCounter = 0;
        this.invoiceNewYearOrderCounter = 0;
        this.invoiceNewYearOrderDeliveryCounter = 0;
        this.counterDetails = async (params) => {
            params.financialYear = appUtils.getCurrentFinancialYear();
            let counter = await InvoiceCounterDao_1.invoiceCounterDao.getInvoiceCounter(params);
            if (!counter) {
                counter = await InvoiceCounterDao_1.invoiceCounterDao.add(params);
            }
            else {
                counter = await InvoiceCounterDao_1.invoiceCounterDao.updateInvoiceCount(counter);
            }
            return counter;
        };
        this.counterDetailsWithDate = async (params) => {
            params.financialYear = await appUtils.financialYearWithCustomDate(params);
            let counter = await InvoiceCounterDao_1.invoiceCounterDao.getInvoiceCounter(params);
            if (!counter) {
                counter = await InvoiceCounterDao_1.invoiceCounterDao.add(params);
            }
            else {
                counter = await InvoiceCounterDao_1.invoiceCounterDao.updateInvoiceCount(counter);
            }
            return counter;
        };
        this.deliveryInvoice = async (params) => {
            const counter = await this.counterDetails(params);
            let generateStringId, id;
            if (counter.count < 1000) {
                generateStringId = (counter.count + 1000).toString();
                id = generateStringId.substr(1);
            }
            else {
                generateStringId = (counter.count).toString();
                id = generateStringId;
            }
            return `${counter.financialYear}${id}D`;
        };
    }
}
exports.invoiceUtils = new InvoiceUtils();
//# sourceMappingURL=Invoice.util.js.map