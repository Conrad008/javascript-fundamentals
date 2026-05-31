document.cookie = "username=ConradRuto, theme:dark"
console.log(document.cookie)

function createCookie(){
    const key = "session_token";
    const value = "gtdgu48787er";
    const maxAge = "max-age" + 3600;
    const path = "path=/";
    const security = "secure; sameSite=lax";

    document.cookie = `${key}=${value}; ${maxAge}; ${path}; ${security} `

    console.log("cookie created successfully!")
}
createCookie();