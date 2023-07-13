import * as multer  from 'multer';
import { NextFunction, Request, Response } from "express";
import { handleError, sendResp } from "../utils/response";

export class UploadFile {

    constructor() {
    }

    async file(req: Request, res: Response, next: NextFunction) {
      try {

        const storage = multer.diskStorage({
            destination: (req, file, cb) => {
              cb(null, "uploads/")
            },
            filename: (req, file, cb) => {
              const fileName = file.originalname.toLowerCase().split(' ').join('-')
              cb(null, fileName)
            },
            mimetype:"xlsx"
          })

        const upload = multer({ storage: storage });
        return upload.single('excelsheet')(req, res, () => {
            // Remember, the middleware will call it's next function
            // so we can inject our controller manually as the next()

            // @ts-ignore
            if (!req.file) return res.json({ error: "ErrorMessages.invalidFiletype" })
            next()
          })
      next();
    } catch (err) {
      return handleError(res, err);
    }

   }
    
}
export const uploadFiles = new UploadFile();