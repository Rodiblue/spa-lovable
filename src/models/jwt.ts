

export interface IJwt {
    token: string;
    expires: number;
}

export interface IJwtDecoded {
    nameid: string;
    email: string;
    emails: string[];
    role: string;
    given_name: string;
    family_name: string;
    nbf: number;
    exp: number;
    iat: number;
    iss: string;
    sub: string;
}