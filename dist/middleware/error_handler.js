"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const customError_1 = require("../utils/customError");
const error_Handler = (err, req, res, next) => {
    if (err instanceof customError_1.default) {
        return res.status(err.status).json({ msg: err.message });
    }
    return res.status(500).send('Something went wrong try again later');
};
exports.default = error_Handler;
//# sourceMappingURL=error_handler.js.map