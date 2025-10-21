import {http} from "./http"

export async function fazerLogin(email, senha){
    return http("/api/login", {
        method: "POST",
        body: JSON.stringify({
            email: String(email || "").trim(),
            senha: String(senha || "")
        })
    })
}