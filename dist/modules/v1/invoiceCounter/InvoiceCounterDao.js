"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.invoiceCounterDao = exports.InvoiceCounterDao = void 0;
const base_1 = require("../base");
const mongoose = require("mongoose");
const config_1 = require("../../../config");
class InvoiceCounterDao extends base_1.BaseDao {
    constructor() {
        super(...arguments);
        /**
         * @description This function is used for add request history
         */
        this.add = async (params) => {
            const query = {};
            query.type = params.invoiceType;
            query.count = 1;
            query.financialYear = params.financialYear.toString();
            query.storeId = new mongoose.Types.ObjectId(params.storeId);
            return await this.save("invoice_counter", query);
        };
        this.getInvoiceCounter = async (params) => {
            const query = {};
            query.type = params.invoiceType;
            query.financialYear = params.financialYear.toString();
            query.storeId = new mongoose.Types.ObjectId(params.storeId);
            return await this.findOne("invoice_counter", query, {}, {}, {});
        };
        this.updateInvoiceCount = async (params) => {
            const query = {};
            query._id = new mongoose.Types.ObjectId(params._id);
            query.storeId = new mongoose.Types.ObjectId(params.storeId);
            const update = {};
            update["$set"] = { count: parseInt(params.count) + 1 };
            return this.findOneAndUpdate("invoice_counter", query, update, { new: true });
        };
        this.getDeliveryOrders = async (storeId, skip) => {
            const pipeline = [];
            pipeline.push({
                $match: {
                    status: config_1.CONSTANT.ORDER_STATUS.DELIVERED,
                    storeId: new mongoose.Types.ObjectId(storeId)
                }
            });
            pipeline.push({ $sort: { series: 1 } });
            pipeline.push({ $skip: skip });
            pipeline.push({ $limit: 100 });
            return this.aggregate("orders", pipeline, {});
        };
        this.getCountTotalStoreOrder = async (storeId) => {
            const query = {};
            query.status = config_1.CONSTANT.ORDER_STATUS.DELIVERED;
            // query.requestType = { $in: [CONSTANT.REQUEST_TYPE.ASAP, CONSTANT.REQUEST_TYPE.SCHEDULE] };
            query.storeId = new mongoose.Types.ObjectId(storeId);
            // query.created = {$gt: 1617215400000};
            return this.count("orders", query);
        };
        this.updateDeliveryOrder = async (params) => {
            const query = {};
            const update = {};
            query._id = new mongoose.Types.ObjectId(params._id);
            update.invoiceNo = params.invoice;
            return this.findOneAndUpdate("orders", query, update, { new: true });
        };
    }
}
exports.InvoiceCounterDao = InvoiceCounterDao;
exports.invoiceCounterDao = new InvoiceCounterDao();
//# sourceMappingURL=InvoiceCounterDao.js.map