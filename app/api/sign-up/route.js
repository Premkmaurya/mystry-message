import { connectDB } from "@/lib/db";
import userModel from "@/backend/models/user.model";
import bcrypt from "bcryptjs";
import sendVerificationEmail from "@/backend/helpers/sendVerificationEmail";
import { signupSchema } from "@/backend/middlewares/vaidate.middleware";

export async function POST(req) {
  await connectDB();
  try {
    const body = await req.json();

    // 1. Zod Payload Validation
    const validation = signupSchema.safeParse(body);
    if (!validation.success) {
      const errorMessages = validation.error.issues.map(issue => issue.message).join(", ");
      return new Response(
        JSON.stringify({ 
          success: false, 
          message: errorMessages || "Validation failed" 
        }), 
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const { username, email, password } = validation.data;

    // 2. Check if verified user already exists with this email or username
    const existingVerifiedUser = await userModel.findOne({
      $or: [{ email }, { username }],
      isVerified: true,
    });

    if (existingVerifiedUser) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          message: "User already exists with this email or username" 
        }), 
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // 3. Generate verification code (6-digit OTP) and 1 hour expiry
    const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();
    const expiryDate = new Date(Date.now() + 3600000); // 1 hour

    // 4. Check if unverified user exists with this email or username
    const existingUnverifiedUser = await userModel.findOne({
      $or: [{ email }, { username }],
      isVerified: false,
    });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    if (existingUnverifiedUser) {
      // Update existing unverified user
      existingUnverifiedUser.username = username; // Update username in case it was different
      existingUnverifiedUser.email = email;
      existingUnverifiedUser.password = hashedPassword;
      existingUnverifiedUser.verifyCode = verifyCode;
      existingUnverifiedUser.verifyCodeExpires = expiryDate;
      await existingUnverifiedUser.save();
      console.log(`Updated existing unverified user: ${username}`);
    } else {
      // Create entirely new user
      const newUser = new userModel({
        username,
        email,
        password: hashedPassword,
        verifyCode,
        verifyCodeExpires: expiryDate,
        isVerified: false,
        isAcceptingMessages: true,
        messages: [],
      });
      await newUser.save();
      console.log(`Created new unverified user: ${username}`);
    }

    // 5. Send Verification Email
    const emailResult = await sendVerificationEmail({ email, otp: verifyCode });

    if (!emailResult.success) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          message: emailResult.message || "Failed to send verification email" 
        }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: "User registered successfully. Please check your email for the verification code.",
      }),
      { status: 201, headers: { "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("Error in sign-up handler:", error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        message: "Error registering user", 
        error: error.message 
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
