import { Request,Response } from "express"
const not_found = (req: Request, res: Response) => {
    res.status(404).send("Route not exists")
}

export default not_found