import { connectDB } from "@/lib/db";
import userModel from "@/backend/models/user.model";

export async function POST(req) {
  await connectDB();
  try {
    const { username, code } = await req.json();

    if (!username || !code) {
      return new Response(
        JSON.stringify({ success: false, message: "Username and verification code are required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const user = await userModel.findOne({ username });

    if (!user) {
      return new Response(
        JSON.stringify({ success: false, message: "User not found" }),
        { status: 404, headers: { "Content-Type": "application/json" } }
      );
    }

    if (user.isVerified) {
      return new Response(
        JSON.stringify({ success: false, message: "User is already verified" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Check code matches and hasn't expired
    const isCodeValid = user.verifyCode === code;
    const isCodeNotExpired = new Date(user.verifyCodeExpires) > new Date();

    if (!isCodeValid) {
      return new Response(
        JSON.stringify({ success: false, message: "Invalid verification code" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    if (!isCodeNotExpired) {
      return new Response(
        JSON.stringify({ success: false, message: "Verification code has expired. Please sign up again to get a new code." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Mark user as verified
    user.isVerified = true;
    await user.save();

    return new Response(
      JSON.stringify({
        success: true,
        message: "Account verified successfully. You can now sign in.",
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("Error in verification handler:", error);
    return new Response(
      JSON.stringify({ success: false, message: "Error verifying account", error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
