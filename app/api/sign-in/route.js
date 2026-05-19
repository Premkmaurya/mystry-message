import userModel from "@/backend/models/user.model";
import connectDb from "@/lib/db";

export async function POST(req) {
  try {
    await connectDb();
    const { username, email, password } = await req.json();
    const user = await userModel.findOne({
      $or: [{ email }, { username }],
      password,
    });
    if (!user) {
      return new Response(JSON.stringify({ message: "Invalid credentials" }), {
        status: 401,
      });
    }
    return new Response(JSON.stringify({ message: "Sign-in successful" }), {
      status: 200,
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ message: "Error signing in", error: error.message }),
      { status: 500 },
    );
  }
}
