import userModel from "@/backend/models/user.model";
import connectDb from "@/lib/db";
import bcrypt from "bcryptjs";

import sendVerificationEmail from "@/backend/helpers/sendVerificationEmail";

export async function POST(req) {
  await connectDb();
  try {
    const { username, email, password } = await req.json();
    const existingUser = await userModel.findOne({
      $or: [{ email }, { username }],
      isVerified: true,
    });
    if (existingUser) {
      return new Response(JSON.stringify({ message: "User already exists" }), {
        status: 400,
      });
    }

    const existingUnverifiedUser = await userModel.findOne({
      $or: [{ email }, { username }],
      isVerified: false,
    });
    const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

    if (existingUnverifiedUser) {
      const hash = await bcrypt.hash(password, 10);
      existingUnverifiedUser.password = hash;
      existingUnverifiedUser.verificationCode = verifyCode;
      existingUnverifiedUser.verificationCodeExpiry = new Date(
        Date.now() + 3600000,
      ); // 1 hour
      await existingUnverifiedUser.save();
    } else {
      const hash = await bcrypt.hash(password, 10);
      const expiryDate = new Date();
      expiryDate.setHours(expiryDate.getHours() + 1);

      const newUser = new userModel({
        username,
        email,
        password: hash,
        verificationCode: verifyCode,
        verificationCodeExpiry: expiryDate,
        messages: [],
      });
      await newUser.save();
    }
    // Send verification email
    const emailResult = await sendVerificationEmail(email, verifyCode);

    if (!emailResult) {
      return new Response(
        JSON.stringify({ message: "Error sending verification email" }),
        { status: 500 },
      );
    } else {
      console.log("Verification email sent successfully");
      return new Response(
        JSON.stringify({
          message: "User created successfully, verification email sent",
        }),
        { status: 201 },
      );
    }
  } catch (error) {
    return new Response(
      JSON.stringify({ message: "Error creating user", error: error.message }),
      { status: 500 },
    );
  }
}
