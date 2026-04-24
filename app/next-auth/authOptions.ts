import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import {jwtDecode} from "jwt-decode"

export const authOptions: NextAuthOptions ={
    providers :[
        Credentials({
            name:"myLogin",
            credentials:{
                email:{
                    label:"email",
                    type:"email", 
                    placeholder:"example@example.com",
                },
                password:{
                    label:"password", 
                    type:"password", 
                    placeholder:"*********"},
            },
            async authorize(credentials , req){
                try {
                    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signin`, {
                        method: "POST",
                        body: JSON.stringify({
                            email: credentials?.email,
                            password: credentials?.password
                        }),
                        headers: { "content-type": "application/json" },
                    });
                
                    const result = await res.json();
                    console.log("API Response:", result);
                
                    if (!res.ok) {
                        throw new Error(result.message)
                        }

                    const jwt :{id:string}= jwtDecode(result.token)
                    // console.log(jwt)

                    return{
                        id:jwt.id,
                        name: result.user.name,
                        email: result.user.email,
                        accessToken: result.token
                    }; 
                }catch (err) {
                    console.error("Fetch Error:", err);
                    throw new Error((err as Error).message || "invailed Login")
                }
            },
        }),
    ],


callbacks: {
    async jwt({ token, user }: any) {
        if (user) {
            token.routeToken = user.accessToken; 
            token.userToken = user.accessToken; 
            token.id = user.id;
        }
        return token;
    },

    async session({ session, token }: any) {
        if (session.user) {
            (session.user as any).routeToken = token.routeToken;
            (session.user as any).userToken = token.userToken;
            (session.user as any).id = token.id;
        }
        return session;
    }
},

    pages:{
        signIn:"/login"
    }

};