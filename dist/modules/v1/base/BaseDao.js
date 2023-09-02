"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.baseDao = exports.BaseDao = void 0;
/// <reference path="Model.d.ts"/>
const _ = require("lodash");
const models = require("../models");
class BaseDao {
    constructor() {
        this.queryBuilder = (pipeline, skip, limit, pageNo) => {
            let query = pipeline || [];
            query.push({
                "$facet": {
                    data: [
                        { "$skip": skip },
                        { "$limit": limit }
                    ],
                    metadata: [
                        { "$count": "total" },
                        { "$addFields": { page: pageNo } }
                    ]
                }
            });
            return query;
        };
        this.paginate = async (model, pipeline, limit, pageNo) => {
            try {
                let ModelName = models[model];
                if (limit) {
                    limit = Math.abs(limit);
                    // If limit exceeds max limit
                    if (limit > 100) {
                        limit = 100;
                    }
                }
                else {
                    limit = 50;
                }
                if (pageNo && (pageNo !== 0)) {
                    pageNo = Math.abs(pageNo);
                }
                else {
                    pageNo = 1;
                }
                let skip = (limit * (pageNo - 1));
                const result = await ModelName.aggregate(this.queryBuilder(pipeline, skip, limit, pageNo)).exec();
                return {
                    "data": result[0]["data"],
                    "total": result[0]["metadata"] && result[0]["metadata"][0] ? result[0]["metadata"][0]["total"] : 0
                };
            }
            catch (error) {
                throw new Error(error);
            }
        };
        this.paginateWithNextHit = async (model, pipeline, limit, pageNo) => {
            try {
                let ModelName = models[model];
                if (limit) {
                    limit = Math.abs(limit);
                    if (limit > 3000) {
                        limit = 3000;
                    }
                }
                else {
                    limit = 10;
                }
                if (pageNo && (pageNo !== 0)) {
                    pageNo = Math.abs(pageNo);
                }
                else {
                    pageNo = 1;
                }
                let skip = (limit * (pageNo - 1));
                const result = await ModelName.aggregate(this.queryBuilder(pipeline, skip, limit, pageNo));
                let next_hit = 0;
                let total_page = (result[0]["data"].length > 0) ? Math.ceil(result[0].metadata[0].total / limit) : 0;
                if (result[0]["data"].length > limit) {
                    result[0]["data"].pop();
                }
                if (total_page > pageNo) {
                    next_hit = pageNo + 1;
                }
                return {
                    "total": result[0]["metadata"] && result[0]["metadata"][0] ? result[0]["metadata"][0]["total"] : 0,
                    "pageNo": result[0]["metadata"] && result[0]["metadata"][0] ? result[0]["metadata"][0]["page"] : pageNo,
                    "totalPage": total_page,
                    "nextHit": next_hit,
                    "limit": limit,
                    "data": result[0]["data"],
                    "filterCount": result[0]["data"].length
                };
            }
            catch (err) {
                throw new Error(err);
            }
        };
    }
    async save(model, data) {
        try {
            let ModelName = models[model];
            return await new ModelName(data).save();
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async find(model, query, projection, options, sort, paginate, populateQuery) {
        try {
            let ModelName = models[model];
            if (!_.isEmpty(sort) && !_.isEmpty(paginate) && _.isEmpty(populateQuery)) { // sorting with pagination
                return await ModelName.find(query, projection, options).skip((paginate.pageNo - 1) * paginate.limit).limit(paginate.limit).sort(sort);
            }
            else if (_.isEmpty(sort) && !_.isEmpty(paginate) && _.isEmpty(populateQuery)) { // pagination
                return await ModelName.find(query, projection, options).skip((paginate.pageNo - 1) * paginate.limit).limit(paginate.limit);
            }
            else if (_.isEmpty(sort) && _.isEmpty(paginate) && !_.isEmpty(populateQuery)) { // populate
                return await ModelName.find(query, projection, options).populate(populateQuery).exec();
            }
            else if (_.isEmpty(sort) && !_.isEmpty(paginate) && !_.isEmpty(populateQuery)) { // pagination with populate
                return await ModelName.find(query, projection, options).skip((paginate.pageNo - 1) * paginate.limit).limit(paginate.limit).populate(populateQuery).exec();
            }
            else {
                return await ModelName.find(query, projection, options);
            }
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async findLean(model, query, projection, options) {
        try {
            let ModelName = models[model];
            return await ModelName.find(query, projection, options).lean();
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async findOneLean(model, query, projection, options) {
        try {
            let ModelName = models[model];
            return await ModelName.findOne(query, projection, options).lean();
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async distinct(model, path, query) {
        try {
            let ModelName = models[model];
            return await ModelName.distinct(path, query);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async findOne(model, query, projection, options, populateQuery) {
        try {
            let ModelName = models[model];
            if (!_.isEmpty(populateQuery)) { // populate
                return await ModelName.findOne(query, projection, options).populate(populateQuery).exec();
            }
            else {
                return await ModelName.findOne(query, projection, options);
            }
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async findOneAndUpdate(model, query, update, options) {
        try {
            let ModelName = models[model];
            return await ModelName.findOneAndUpdate(query, update, options);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async findAndRemove(model, query, update, options) {
        try {
            let ModelName = models[model];
            return await ModelName.findOneAndRemove(query, update, options);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async update(model, query, update, options) {
        try {
            let ModelName = models[model];
            return await ModelName.update(query, update, options);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async updateOne(model, query, update, options) {
        try {
            let ModelName = models[model];
            return await ModelName.updateOne(query, update, options);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async updateMany(model, query, update, options) {
        try {
            let ModelName = models[model];
            return await ModelName.updateMany(query, update, options);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async remove(model, query) {
        try {
            let ModelName = models[model];
            return await ModelName.remove(query);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async deleteMany(model, query) {
        try {
            let ModelName = models[model];
            return await ModelName.deleteMany(query);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async count(model, query) {
        try {
            let ModelName = models[model];
            return await ModelName.count(query);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async countDocuments(model, query) {
        try {
            let ModelName = models[model];
            return await ModelName.countDocuments(query);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async aggregate(model, aggPipe, options) {
        try {
            let ModelName = models[model];
            let aggregation = ModelName.aggregate(aggPipe);
            if (options) {
                aggregation.options = options;
            }
            return await aggregation.exec();
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async insert(model, data, options) {
        try {
            let ModelName = models[model];
            let obj = new ModelName(data);
            await obj.save();
            return obj;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async insertMany(model, data, options) {
        try {
            let ModelName = models[model];
            return await ModelName.collection.insertMany(data, options);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async aggregateDataWithPopulate(model, group, populateOptions) {
        try {
            let ModelName = models[model];
            let aggregate = await ModelName.aggregate(group);
            let populate = await ModelName.populate(aggregate, populateOptions);
            return populate;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async bulkFindAndUpdate(bulk, query, update, options) {
        try {
            return await bulk.find(query).upsert().update(update, options);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async bulkFindAndUpdateOne(bulk, query, update, options) {
        try {
            return await bulk.find(query).upsert().updateOne(update, options);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async findByIdAndUpdate(model, query, update, options) {
        try {
            let ModelName = models[model];
            return await ModelName.findByIdAndUpdate(query, update, options);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async populate(model, data, populateQuery) {
        try {
            let ModelName = models[model];
            return await ModelName.populate(data, populateQuery);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async pipelineLookupPagination(model, pipeline, pipeline1, limit, pageNo) {
        let ModelName = models[model];
        const result = await Promise.all([ModelName.aggregate(pipeline), ModelName.aggregate(pipeline1)]);
        console.log(result);
        let next_hit = 0;
        let total_page = (result[0].length > 0) ? Math.ceil(result[1][0].total / limit) : 0;
        if (result[0].length > limit) {
            result[0].pop();
        }
        if (total_page > pageNo) {
            next_hit = pageNo + 1;
        }
        return {
            "total": result[1] && result[1].length > 0 ? result[1][0]["total"] : 0,
            "pageNo": pageNo,
            "totalPage": total_page,
            "nextHit": next_hit,
            "limit": limit,
            "data": result[0],
            "filterCount": result[0].length
        };
    }
    async getAllDoc(model, pipeline) {
        try {
            let ModelName = models[model];
            return await ModelName.aggregate(pipeline);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
}
exports.BaseDao = BaseDao;
exports.baseDao = new BaseDao();
//# sourceMappingURL=BaseDao.js.map