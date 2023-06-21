"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fileupload = exports.readAndParseXLSX = void 0;
const fs = require("fs");
const XLSX = require("xlsx");
const appUtils = require("../utils/appUtils");
const config = require("../config/environment");
let readAndParseXLSX = function (file) {
    return new Promise(function (resolve, reject) {
        if (appUtils.excelFilter(file.hapi.filename)) {
            const fileName = appUtils.getDynamicName(file);
            const filePath = `${config.SERVER.UPLOAD_DIR}${fileName}`;
            const r = file.pipe(fs.createWriteStream(filePath));
            r.on("close", function () {
                const workbook = XLSX.readFile(filePath);
                const sheet_name_list = workbook.SheetNames;
                const xlData = XLSX.utils.sheet_to_json(workbook.Sheets[sheet_name_list[0]], {});
                appUtils.deleteFiles(filePath);
                resolve(xlData);
            });
        }
        else {
            reject(new Error("Invalid file type!"));
        }
    });
};
exports.readAndParseXLSX = readAndParseXLSX;
const fileupload = async (excelsheet) => {
    return new Promise((resolve, reject) => {
        const filePath = `${config.SERVER.UPLOAD_DIR}/${excelsheet.path}`;
        try {
            console.log(filePath);
            // fs.writeFileSync(filePath, excelsheet, {encoding: "utf-8"} );
            const workbook = XLSX.readFile(filePath);
            const sheet_name_list = workbook.SheetNames;
            const xlData = XLSX.utils.sheet_to_json(workbook.Sheets[sheet_name_list[0]], {});
            appUtils.deleteFiles(filePath);
            console.log(xlData);
            resolve(xlData);
        }
        catch (error) {
            reject(error);
        }
    });
};
exports.fileupload = fileupload;
//# sourceMappingURL=xlsx.js.map