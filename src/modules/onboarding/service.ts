export async function startKyc(payload: any){
  // call KYC provider adapter (send PAN, Aadhaar OTP flow, etc.)
  // persist KYC ref and return status
  return { status: 'kyc_initiated', ref: 'KYC-123' };
}
