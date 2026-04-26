export declare class ProfileMailerService {
    private readonly logger;
    sendPasswordVerification(email: string, otp: string, verificationId: string): Promise<void>;
}
