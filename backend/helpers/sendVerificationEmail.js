import React from 'react';
import { resend } from '@/lib/resend';
import PlaidVerifyIdentityEmail from '../../emails/VerificationEmail';

/**
 * Sends a verification email with an OTP verification code.
 * @param {Object} params
 * @param {string} params.email - The recipient's email address
 * @param {string} params.otp - The 6-digit verification code
 * @returns {Promise<{success: boolean, message: string}>}
 */
export default async function sendVerificationEmail({ email, otp }) {
    try {
        if (!email || !otp) {
            throw new Error("Missing email or verification code");
        }

        console.log(`Sending verification email to ${email} with OTP ${otp}...`);
        
        const data = await resend.emails.send({
            from: 'Mystery Message <onboarding@resend.dev>',
            to: email,
            subject: 'Mystery Message | Verification Code',
            react: React.createElement(PlaidVerifyIdentityEmail, { validationCode: otp }),
        });

        if (data.error) {
            console.error("Resend returned error details:", data.error);
            return { success: false, message: data.error.message || 'Error sending verification email' };
        }

        return { success: true, message: 'Verification email sent successfully' };
    }
    catch (error) {
        console.error('Error sending verification email:', error);
        return { success: false, message: error.message || 'Failed to send verification email' };
    }
}