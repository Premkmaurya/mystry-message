import resend from '@lib/resend';
import PlaidVerifyIdentityEmail from '@emails/VerificationEmail';

export default async function sendVerificationEmail({ email, otp }) {
    try {
        await resend.emails.send({
            from: 'premmaurya537@gmail.com',
            to: email,
            subject: 'Your OTP for Email Verification',
            html: PlaidVerifyIdentityEmail({ validationCode: otp }),
        });
    }
    catch (error) {
        console.error('Error sending verification email:', error);
        throw new Error('Failed to send verification email');
    }
}