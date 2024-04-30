"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateGetVersion = void 0;
const celebrate_1 = require("celebrate");
exports.validateGetVersion = (0, celebrate_1.celebrate)({
    query: {
        version: celebrate_1.Joi.string().optional(),
        deviceType: celebrate_1.Joi.string().optional()
    }
});
//# sourceMappingURL=versionValidator.js.map