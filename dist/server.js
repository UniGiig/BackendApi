"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log('a');
const app_1 = require("./app");
console.log('a');
const environment_1 = require("./config/environment");
console.log('a');
const port = environment_1.PORT || 3200;
console.log('a');
app_1.default.listen(port, function () {
    console.log('Server listening on port ' + port);
});
// 45000 ms request timeout
app_1.default.timeout = 45000;
//# sourceMappingURL=server.js.map