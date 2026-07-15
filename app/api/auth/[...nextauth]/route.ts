import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";

const handler=NextAuth({
    providers: [
        CredentialsProvider({
            name: "Login with email",   //ki vai user kya show ho ui pe
            credentials:{
                username: {label: "Username", type:"text", placeholder: "enter your name"},
                password: {label: "Password", type: "password"}
            },
            async authorize(credentials,req){
                const username = credentials?.username
                const password = credentials?.password

                const user={
                    name:"sanket",
                    id:"1",
                    username:"sanket@gmail.com"
                }

                if(user){
                    return user
                }
                else{
                    return null
                }
            }
        }),

        GoogleProvider({
        clientId: "asddws",
        clientSecret: "sdffh"
       }),

       GitHubProvider({
       clientId: "aqsdsg",
       clientSecret: "dsfdfgh",
         })

    ],
    secret: process.env.NEXTAUTH_SECRET
})


export {handler as GET,handler as POST}