"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateGigHistory = void 0;
const celebrate_1 = require("celebrate");
exports.validateGigHistory = (0, celebrate_1.celebrate)({
    body: {
        gigId: celebrate_1.Joi.string().required()
    }
});
//# sourceMappingURL=gigHistoryValidator.js.map