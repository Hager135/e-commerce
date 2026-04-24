import NextAuth from "next-auth"

declare module "next-auth" {
    interface User{
        id:string,
        name:string,
        email:string,
        accessToken:string
    }

    interface Session {
        user:{
            name:string,
            email:string,
            image?: string |undefined
        },
        expires:string,
        id:string,
    }
}

import { JWT } from "next-auth/jwt"

declare module "next-auth/jwt" {
    interface JWT {
        routeToken:string,
        id:string
    }
}