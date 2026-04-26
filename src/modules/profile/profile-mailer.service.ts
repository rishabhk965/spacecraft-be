import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class ProfileMailerService {
  private readonly logger = new Logger(ProfileMailerService.name);

  async sendPasswordVerification(email: string, otp: string, verificationId: string): Promise<void> {
    const verificationLink = `/profile?verificationId=${verificationId}`;
    this.logger.log(
      { email, verificationLink, otp },
      'Password verification email queued. Replace ProfileMailerService with a production email adapter.',
    );
  }
}
