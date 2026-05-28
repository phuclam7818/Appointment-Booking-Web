import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // Validate input before querying DB
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Please enter email and password");
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(credentials.email)) {
          throw new Error("Invalid email format");
        }

        if (credentials.password.length < 6) {
          throw new Error("Password must be at least 6 characters");
        }

        await connectDB();
        const user = await User.findOne({
          email: credentials.email.toLowerCase(),
        });

        if (!user) {
          throw new Error("Email does not exist");
        }

        if (!user.password) {
          throw new Error(
            "This account uses Google login, please use the Google button",
          );
        }

        const isValid = await bcrypt.compare(
          credentials.password,
          user.password,
        );
        if (!isValid) {
          throw new Error("Incorrect password");
        }

        // Trả về JWT payload
        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      if (account.provider === "google") {
        try {
          await connectDB();
          const existing = await User.findOne({ email: user.email });
          if (!existing) {
            await User.create({
              name: user.name,
              email: user.email,
              image: user.image,
              role: "patient",
            });
          }
        } catch (error) {
          console.error("Google signIn error:", error);
          return false; // Chặn login nếu lỗi DB
        }
      }
      return true;
    },

    // JWT callback — chạy mỗi khi tạo/refresh token
    async jwt({ token, user, account }) {
      // Lần đầu login — gắn thêm info vào token
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }

      // Google login — lấy role từ DB
      if (account?.provider === "google") {
        try {
          await connectDB();
          const dbUser = await User.findOne({ email: token.email });
          token.role = dbUser?.role || "patient";
          token.id = dbUser?._id.toString();
        } catch (error) {
          console.error("JWT callback error:", error);
        }
      }

      return token;
    },

    // Session callback — đưa JWT data vào session
    async session({ session, token }) {
      session.user.id = token.id;
      session.user.role = token.role;
      return session;
    },
  },

  pages: {
    signIn: "/login",
    error: "/login", // Redirect về login khi có lỗi auth
  },

  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
