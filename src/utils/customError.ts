class CustomError extends Error {
    status: number;
    message: string;
    constructor(message: string, statusCode: number){
        super(message)
        this.status  = statusCode;
        this.message = message;

    }

}

export default CustomError