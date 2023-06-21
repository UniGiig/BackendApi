import { NextFunction, Request, Response } from "express";
import CustomError from "../utils/customError";

const error_Handler = (err: Error, req: Request, res: Response, next: NextFunction) =>{
    if(err instanceof CustomError){
        return res.status(err.status).json({msg:err.message})
    }
    return res.status(500).send('Something went wrong try again later')

}

export default error_Handler