"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadFiles = exports.UploadFile = void 0;
const multer = require("multer");
const response_1 = require("../utils/response");
class UploadFile {
    constructor() {
    }
    async file(req, res, next) {
        try {
            const storage = multer.diskStorage({
                destination: (req, file, cb) => {
                    cb(null, "uploads/");
                },
                filename: (req, file, cb) => {
                    const fileName = file.originalname.toLowerCase().split(' ').join('-');
                    cb(null, fileName);
                },
                mimetype: "xlsx"
            });
            const upload = multer({ storage: storage });
            return upload.single('excelsheet')(req, res, () => {
                // Remember, the middleware will call it's next function
                // so we can inject our controller manually as the next()
                // @ts-ignore
                if (!req.file)
                    return res.json({ error: "ErrorMessages.invalidFiletype" });
                next();
            });
            next();
        }
        catch (err) {
            return (0, response_1.handleError)(res, err);
        }
    }
}
exports.UploadFile = UploadFile;
exports.uploadFiles = new UploadFile();
//# sourceMappingURL=uploadFIle.js.map