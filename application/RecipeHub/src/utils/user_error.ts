export class UserError extends Error {
    redirectURL: string;
    status: number;

    constructor(message: string, redirectURL: string, status: number){
        super(message);
        this.redirectURL = redirectURL;
        this.status = status;
    }

    getMessage() {
        return this.message;
    }

    getRedirectURL() {
        return this.redirectURL;
    }

    getStatus() {
        return this.status;
    }
}

