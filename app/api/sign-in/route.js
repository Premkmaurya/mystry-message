import userModel from "@/backend/models/user.model";
import { connectDB } from "@/lib/db";
import { loginSchema } from "@/backend/middlewares/vaidate.middleware";

import bcrypt from "bcryptjs";

export async function POST(req) {
  await connectDB();
  try {
    const loginStatus = await loginSchema.safeParseAsync(await req.json());
    if (!loginStatus.success) {
      return new Response(
        JSON.stringify({ message: loginStatus.error.issues[0].message }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" }
        },
      );
    }
    const { email, username, password } = loginStatus.data;

    const user = await userModel.findOne({
      $or: [{ email }, { username }],
    });

    if (!user) {
      return new Response(JSON.stringify({ message: "User not found!" }), {
        status: 401,
      });
    }

    const decoded = await bcrypt.compare(password, user.password);

    if (!decoded) {
      return new Response(JSON.stringify({ message: "Invalid credentials" }), {
        status: 401,
      });
    }

    return new Response(
      JSON.stringify({
        message: "Sign-in successful",
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
        },
      }),
      {
        status: 200,
      },
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ message: "Error signing in", error: error.message }),
      { status: 500 },
    );
  }
}
