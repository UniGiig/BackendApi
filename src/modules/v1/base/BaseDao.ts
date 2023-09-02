"use strict";

/// <reference path="Model.d.ts"/>
import * as _ from "lodash";
import mongoose, { Model, QueryOptions } from "mongoose";

import * as models from "../models";
import { ModelNames } from "../../../interface/Model";
export class BaseDao {

	constructor() { }

	async save(model: ModelNames, data: any): Promise<any> {
		try {
			let ModelName: Model<any> = models[model];
			return await new ModelName(data).save();
		} catch (error) {
			return Promise.reject(error);
		}
	}

	async find(model: ModelNames, query: any, projection: any, options: QueryOptions, sort: string | {
			[key /// <reference path="Model.d.ts"/>
				: string]: mongoose.SortOrder | { $meta: "textScore"; };
		} | [string, mongoose.SortOrder][], paginate: { pageNo?: any; limit?: any; }, populateQuery: any) {
		try {
			let ModelName: Model<any> = models[model];
			if (!_.isEmpty(sort) && !_.isEmpty(paginate) && _.isEmpty(populateQuery)) { // sorting with pagination
				return await ModelName.find(query, projection, options).skip((paginate.pageNo - 1) * paginate.limit).limit(paginate.limit).sort(sort);
			} else if (_.isEmpty(sort) && !_.isEmpty(paginate) && _.isEmpty(populateQuery)) { // pagination
				return await ModelName.find(query, projection, options).skip((paginate.pageNo - 1) * paginate.limit).limit(paginate.limit);
			} else if (_.isEmpty(sort) && _.isEmpty(paginate) && !_.isEmpty(populateQuery)) { // populate
				return await ModelName.find(query, projection, options).populate(populateQuery).exec();
			} else if (_.isEmpty(sort) && !_.isEmpty(paginate) && !_.isEmpty(populateQuery)) { // pagination with populate
				return await ModelName.find(query, projection, options).skip((paginate.pageNo - 1) * paginate.limit).limit(paginate.limit).populate(populateQuery).exec();
			} else {
				return await ModelName.find(query, projection, options);
			}
		} catch (error) {
			return Promise.reject(error);
		}
	}

	async findLean(model: ModelNames, query: any, projection: any, options: QueryOptions) {
		try {
			let ModelName: Model<any> = models[model];

			return await ModelName.find(query, projection, options).lean();
		} catch (error) {
			return Promise.reject(error);
		}
	}

	async findOneLean(model: ModelNames, query: any, projection: any, options: QueryOptions) {
		try {
			let ModelName: any = models[model];

			return await ModelName.findOne(query, projection, options).lean();
		} catch (error) {
			return Promise.reject(error);
		}
	}

	async distinct(model: ModelNames, path: string, query: any) {
		try {
			let ModelName: any = models[model];
			return await ModelName.distinct(path, query);
		} catch (error) {
			return Promise.reject(error);
		}
	}

	async findOne(model: ModelNames, query: any, projection: any, options: any, populateQuery: any) {
		try {
			let ModelName: any = models[model];
			if (!_.isEmpty(populateQuery)) { // populate
				return await ModelName.findOne(query, projection, options).populate(populateQuery).exec();
			} else {
				return await ModelName.findOne(query, projection, options);
			}
		} catch (error) {
			return Promise.reject(error);
		}
	}

	async findOneAndUpdate(model: ModelNames, query: any, update: any, options: QueryOptions) {
		try {
			let ModelName: any = models[model];
			return await ModelName.findOneAndUpdate(query, update, options);
		} catch (error) {
			return Promise.reject(error);
		}
	}

	async findAndRemove(model: ModelNames, query: any, update: any, options: QueryOptions) {
		try {
			let ModelName: any = models[model];
			return await ModelName.findOneAndRemove(query, update, options);
		} catch (error) {
			return Promise.reject(error);
		}
	}

	async update(model: ModelNames, query: any, update: any, options: QueryOptions) {
		try {
			let ModelName: any = models[model];
			return await ModelName.update(query, update, options);
		} catch (error) {
			return Promise.reject(error);
		}
	}

	async updateOne(model: ModelNames, query: any, update: any, options: QueryOptions) {
		try {
			let ModelName: any = models[model];
			return await ModelName.updateOne(query, update, options);
		} catch (error) {
			return Promise.reject(error);
		}
	}

	async updateMany(model: ModelNames, query: any, update: any, options: QueryOptions) {
		try {
			let ModelName: any = models[model];
			return await ModelName.updateMany(query, update, options);
		} catch (error) {
			return Promise.reject(error);
		}
	}

	async remove(model: ModelNames, query: any) {
		try {
			let ModelName: any = models[model];
			return await ModelName.remove(query);
		} catch (error) {
			return Promise.reject(error);
		}
	}

	async deleteMany(model: ModelNames, query: any) {
		try {
			let ModelName: any = models[model];
			return await ModelName.deleteMany(query);
		} catch (error) {
			return Promise.reject(error);
		}
	}

	async count(model: ModelNames, query: any) {
		try {
			let ModelName: any = models[model];
			return await ModelName.count(query);
		} catch (error) {
			return Promise.reject(error);
		}
	}

	async countDocuments(model: ModelNames, query: any) {
		try {
			let ModelName: any = models[model];
			return await ModelName.countDocuments(query);
		} catch (error) {
			return Promise.reject(error);
		}
	}

	async aggregate(model: ModelNames, aggPipe, options: QueryOptions) {
		try {
			let ModelName: any = models[model];
			let aggregation: any = ModelName.aggregate(aggPipe);
			if (options) {
				aggregation.options = options;
			}
			return await aggregation.exec();
		} catch (error) {
			return Promise.reject(error);
		}
	}

	async insert(model: ModelNames, data, options: QueryOptions) {
		try {
			let ModelName: any = models[model];
			let obj = new ModelName(data);
			await obj.save();
			return obj;
		} catch (error) {
			return Promise.reject(error);
		}
	}

	async insertMany(model: ModelNames, data, options: QueryOptions) {
		try {
			let ModelName: any = models[model];
			return await ModelName.collection.insertMany(data, options);
		} catch (error) {
			return Promise.reject(error);
		}
	}

	async aggregateDataWithPopulate(model: ModelNames, group, populateOptions) {
		try {
			let ModelName: any = models[model];
			let aggregate = await ModelName.aggregate(group);
			let populate = await ModelName.populate(aggregate, populateOptions);
			return populate;
		} catch (error) {
			return Promise.reject(error);
		}
	}

	async bulkFindAndUpdate(bulk, query: any, update: any, options: QueryOptions) {
		try {
			return await bulk.find(query).upsert().update(update, options);
		} catch (error) {
			return Promise.reject(error);
		}
	}

	async bulkFindAndUpdateOne(bulk, query: any, update: any, options: QueryOptions) {
		try {
			return await bulk.find(query).upsert().updateOne(update, options);
		} catch (error) {
			return Promise.reject(error);
		}
	}

	async findByIdAndUpdate(model: ModelNames, query: any, update: any, options: QueryOptions) {
		try {
			let ModelName: any = models[model];
			return await ModelName.findByIdAndUpdate(query, update, options);
		} catch (error) {
			return Promise.reject(error);
		}
	}

	async populate(model: ModelNames, data: any, populateQuery: any) {
		try {
			let ModelName: any = models[model];
			return await ModelName.populate(data, populateQuery);
		} catch (error) {
			return Promise.reject(error);
		}
	}

	queryBuilder = (pipeline: any, skip: number, limit: number, pageNo: number) => {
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
	}

	paginate = async (model: any, pipeline?: Array<Object>, limit?: number, pageNo?: number) => {
		try {
			let ModelName = models[model];

			if (limit) {
				limit = Math.abs(limit);

				// If limit exceeds max limit
				if (limit > 100) {
					limit = 100;
				}
			} else {
				limit = 50;
			}
			if (pageNo && (pageNo !== 0)) {
				pageNo = Math.abs(pageNo);
			} else {
				pageNo = 1;
			}
			let skip = (limit * (pageNo - 1));
			const result = await ModelName.aggregate(this.queryBuilder(pipeline, skip, limit, pageNo)).exec();

			return {
				"data": result[0]["data"],
				"total": result[0]["metadata"] && result[0]["metadata"][0] ? result[0]["metadata"][0]["total"] : 0
			};
		} catch (error) {
			throw new Error(error);
		}
	}

	paginateWithNextHit = async (model: ModelNames, pipeline?: Array<Object>, limit?: number, pageNo?: number) => {
		try {
			let ModelName = models[model];
			if (limit) {
				limit = Math.abs(limit);
				if (limit > 3000) {
					limit = 3000;
				}
			} else {
				limit = 10;
			}
			if (pageNo && (pageNo !== 0)) {
				pageNo = Math.abs(pageNo);
			} else {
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
		} catch (err) {
			throw new Error(err);
		}
	}

	async pipelineLookupPagination(model: any, pipeline: Array<Object>, pipeline1: Array<Object>, limit: number, pageNo: number) {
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

	async getAllDoc(model: ModelNames, pipeline: Array<Object>) {
		try {
			let ModelName: any = models[model];
			return await ModelName.aggregate(pipeline);
		} catch (error) {
			return Promise.reject(error);
		}
	}

	/*async getColl(model: ModelNames) {
		try {
			let ModelName: any = models[model];
			let changeStream = await ModelName.watch({fullDocument: "updateLookup"});
			changeStream.on("change", (error, data) => {
				console.log(data);
			});
			console.log(changeStream);
			return changeStream;
		} catch (error) {
			return Promise.reject(error);
		}
	}*/
}

export const baseDao = new BaseDao();