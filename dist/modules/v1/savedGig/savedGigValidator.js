"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateSaveGig = void 0;
const celebrate_1 = require("celebrate");
exports.validateSaveGig = (0, celebrate_1.celebrate)({
    body: {
        gigId: celebrate_1.Joi.string().required()
    }
});
//# sourceMappingURL=savedGigValidator.js.map