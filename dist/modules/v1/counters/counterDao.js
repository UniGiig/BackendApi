"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.counterDao = exports.CounterDao = void 0;
const BaseDao_1 = require("../base/BaseDao");
class CounterDao extends BaseDao_1.BaseDao {
    /**
     * @function addModel
     */
    async addModel(params) {
        let query = {
            model: params.model
        };
        let options = { lean: true };
        let model = await this.findOne("counters", query, {}, options, {});
        if (!model) {
            let insert = { model: params.model };
            if (params.incrementBy)
                insert.incrementBy = params.incrementBy;
            if (params.startAt) {
                insert.startAt = params.startAt;
                insert.counter = params.startAt;
            }
            if (params.incrementBy)
                insert.incrementBy = params.incrementBy;
            return await this.save("counters", insert);
        }
    }
    /**
     * @function changePassword
     */
    async getCounter(params) {
        let query = {};
        query.model = params.model;
        return await this.findOne("counters", query, {}, { lean: true }, {});
    }
    /**
     * @function changePassword
     */
    async updateCounter(params) {
        let query = { model: params.model };
        let update = { $inc: { counter: 1 } };
        return await this.findOneAndUpdate("counters", query, update, {});
    }
}
exports.CounterDao = CounterDao;
exports.counterDao = new CounterDao();
//# sourceMappingURL=counterDao.js.map