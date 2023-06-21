"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const environment_1 = require("./config/environment");
const port = environment_1.PORT || 3200;
app_1.default.listen(port, function () {
    console.log('Server listening on port ' + port);
});
// 45000 ms request timeout
app_1.default.timeout = 45000;
//# sourceMappingURL=server.js.map