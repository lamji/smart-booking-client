// Mock OTP service - replace with real email service in production
const DEV_OTP = '123456';

export const sendOtp = async (email: string) => {
  console.log(`Mock OTP sent to ${email}: ${DEV_OTP} (Development OTP)`);
  return true;
};

export const verifyOtp = async (otp: string) => {
  return otp === DEV_OTP;
};
