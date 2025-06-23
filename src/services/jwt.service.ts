import { jwtDecode } from "jwt-decode";
import { IJwtDecoded } from '../models';


export const jwtService = {
    decode,
    getExpiry,
    isValid
};


function decode(token: string): IJwtDecoded {
    const decoded: IJwtDecoded = (jwtDecode(token) as IJwtDecoded);
    return decoded;
}

function getExpiry(token: string): number {
    const decoded = decode(token);
    return decoded.exp ?? 0;
}

function isValid(token: string, userId?: string): boolean {
    const decoded = decode(token);
    if (!decoded) {
        return false;
    }
    let valid = (decoded.sub && decoded.emails && decoded.exp > 0 && decoded.nbf > 0);
    valid = valid && isTimestampInFuture(decoded.exp);  // expires must be in future
    valid = valid && !isTimestampInFuture(decoded.nbf); // not before must be in past
    if (userId) {
        valid = valid && (userId === decoded.sub); // user id must match token sub
    }

    return (Boolean(valid).valueOf());
}


function isTimestampInFuture(unixTs: number): boolean {
    const ts = unixTs * 1000; // JS Date expects milliseconds
    const dtTs = new Date(ts);
    const dtNow = new Date();

    return dtTs > dtNow;
}