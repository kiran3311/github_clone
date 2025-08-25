


export const readJWTPayload = (token)=> {
    try {
        const base64Url = token.split('.')[1]; // payload is the 2nd part
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split('')
                .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        );

        return JSON.parse(jsonPayload);
    } catch (e) {
        console.error("Invalid JWT token:", e);
        return null;
    }
}


export const isTokenExpired = (token)=> {
    console.log("Token in isTokenExpired block", token);
    const payload = readJWTPayload(token);
    if (!payload || !payload.exp) return true;

    const now = Math.floor(Date.now() / 1000); // current time in seconds
    return now >= payload.exp;
}



//export default readJWTPayload