import NextAuth from "next-auth"
import "next-auth/jwt"

import Facebook from "next-auth/providers/facebook"
import Google from "next-auth/providers/google"
import Tiktok from "next-auth/providers/tiktok"
import Twitter from "next-auth/providers/twitter"

// Using JWT strategy for universal deployment compatibility
// Works on all platforms: Vercel, Heroku, Railway, Netlify, etc.
// No external dependencies or storage required

export const { handlers, auth, signIn, signOut } = NextAuth({
  debug: !!process.env.AUTH_DEBUG,
  // Using JWT strategy instead of database adapter for universal compatibility
  // adapter: UnstorageAdapter(storage), // Commented out - using JWT instead
  providers: [
    Facebook({
      clientId: process.env.AUTH_FACEBOOK_ID,
      clientSecret: process.env.AUTH_FACEBOOK_SECRET,
      authorization: {
        params: {
          scope: "public_profile"
        }
      }
    }),
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
    Tiktok({
      clientId: process.env.AUTH_TIKTOK_ID,
      clientSecret: process.env.AUTH_TIKTOK_SECRET,
    }),
    Twitter({
      clientId: process.env.AUTH_TWITTER_ID,
      clientSecret: process.env.AUTH_TWITTER_SECRET,
    }),
  ],
  basePath: "/api/auth",
  session: { 
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
    updateAge: 24 * 60 * 60, // 24 hours
  },
  callbacks: {
    authorized({ request, auth }) {
      const { pathname } = request.nextUrl
      if (pathname === "/middleware-example") return !!auth
      return true
    },
    jwt({ token, trigger, session, account, user }) {
      // Handle session updates
      if (trigger === "update") {
        token.name = session.user.name
        token.email = session.user.email
        token.picture = session.user.image
      }
      
      // Handle initial sign in - store provider info and access token
      if (account && user) {
        token.accessToken = account.access_token
        token.refreshToken = account.refresh_token
        token.provider = account.provider
        token.providerAccountId = account.providerAccountId
      }
      
      return token
    },
    async session({ session, token }) {
      // Add provider information and tokens to session
      if (token?.accessToken) {
        session.accessToken = token.accessToken
      }
      if (token?.refreshToken) {
        session.refreshToken = token.refreshToken
      }
      if (token?.provider) {
        session.provider = token.provider
      }
      if (token?.providerAccountId) {
        session.providerAccountId = token.providerAccountId
      }

      return session
    },
  },
  experimental: { enableWebAuthn: true },
})

declare module "next-auth" {
  interface Session {
    accessToken?: string
    refreshToken?: string
    provider?: string
    providerAccountId?: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string
    refreshToken?: string
    provider?: string
    providerAccountId?: string
  }
}

export default auth
