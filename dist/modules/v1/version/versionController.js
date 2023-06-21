"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.versionController = void 0;
const config = require("../../../config");
const versionConstant = require("./versionConstant");
const VersionDao_1 = require("./VersionDao");
/**
 * @function addVersion
 */
const addVersion = async function (params, tokenData) {
    try {
        let version = await VersionDao_1.versionDao.checkVersion({ name: params.name, platform: params.platform, status: config.CONSTANT.STATUS.UN_BLOCKED });
        if (version) {
            return Promise.reject(versionConstant.MESSAGES.ERROR.VERSION_ALREADY_EXIST);
        }
        if (params.currentVersion === true) {
            await VersionDao_1.versionDao.changeStatus(params.platform, false);
        }
        let step1 = VersionDao_1.versionDao.addVersion(params);
        return versionConstant.MESSAGES.SUCCESS.ADD_VERSION;
    }
    catch (error) {
        throw error;
    }
};
/**
 * @function versionList
 */
const versionList = async function (params, tokenData) {
    try {
        let step1 = await VersionDao_1.versionDao.versionList(params);
        return versionConstant.MESSAGES.SUCCESS.VERSION_LIST({ "versionList": step1.data, "totalRecord": step1.total });
    }
    catch (error) {
        throw error;
    }
};
/**
 * @function deleteVersion
 */
const deleteVersion = async function (params, tokenData) {
    try {
        let step1 = VersionDao_1.versionDao.deleteVersion(params);
        return versionConstant.MESSAGES.SUCCESS.DELETE_VERSION;
    }
    catch (error) {
        throw error;
    }
};
/**
 * @function versionDetails
 */
const versionDetails = async function (params, tokenData) {
    try {
        let step1 = await VersionDao_1.versionDao.versionDetails(params);
        return versionConstant.MESSAGES.SUCCESS.VERSION_DETAILS(step1);
    }
    catch (error) {
        throw error;
    }
};
/**
 * @function editVersion
 */
const editVersion = async function (params, tokenData) {
    try {
        let step1 = VersionDao_1.versionDao.editVersion(params);
        return versionConstant.MESSAGES.SUCCESS.EDIT_VERSION;
    }
    catch (error) {
        throw error;
    }
};
/**
 * @function getApp version
 */
const getAppVersion = async (payloadData) => {
    try {
        let status = await VersionDao_1.versionDao.checkCurrentVersion(payloadData.platform);
        const maintenance = await VersionDao_1.versionDao.getMaintenanceDetails(payloadData.platform);
        status.isMaintenance = maintenance ? maintenance.isMaintenance : false;
        return config.MESSAGES.SUCCESS.DEFAULT(status || {});
    }
    catch (error) {
        console.log("................the error is", error);
        return Promise.reject(config.MESSAGES.ERROR.INTERNAL_SERVER_ERROR);
    }
};
exports.versionController = {
    addVersion,
    versionList,
    deleteVersion,
    versionDetails,
    editVersion,
    getAppVersion
};
//# sourceMappingURL=versionController.js.map