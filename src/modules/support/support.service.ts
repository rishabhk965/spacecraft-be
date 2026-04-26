import { Injectable } from '@nestjs/common';
import { CreateSupportMessageDto } from './dto/create-support-message.dto';

export interface SupportFaq {
  id: string;
  question: string;
  answer: string;
}

export interface SupportChatResponse {
  id: string;
  author: 'SpaceCraft Support Bot';
  message: string;
  createdAt: string;
  suggestedActions: string[];
}

const SUPPORT_FAQS: SupportFaq[] = [
  {
    id: 'generate-3d-view',
    question: 'How do I generate a 3D view?',
    answer: 'Create a space, add room context and furniture inputs, then open the space studio and run Generate AI scene.',
  },
  {
    id: 'trial-auth',
    question: 'Can I try SpaceCraft without signing in?',
    answer: 'Yes. The Explore Trial page lets you define a virtual space and preview the 3D experience without an account.',
  },
  {
    id: 'themes',
    question: 'Can I change the design theme?',
    answer: 'Yes. Themes are backend-defined and can be applied from the Space Studio for each saved space.',
  },
  {
    id: 'subscription',
    question: 'What does the free plan include?',
    answer: 'The free plan is designed for exploration. The profile subscription section is ready for future plan expansion.',
  },
];

@Injectable()
export class SupportService {
  listFaqs(): SupportFaq[] {
    return SUPPORT_FAQS;
  }

  respondToMessage(dto: CreateSupportMessageDto): SupportChatResponse {
    const text = dto.message.toLowerCase();
    const message = this.resolveResponse(text);

    return {
      id: `support-${Date.now()}`,
      author: 'SpaceCraft Support Bot',
      message,
      createdAt: new Date().toISOString(),
      suggestedActions: ['Open My Spaces', 'Try Explore Trial', 'Review profile settings'],
    };
  }

  private resolveResponse(message: string): string {
    if (message.includes('password') || message.includes('otp')) {
      return 'Password changes start from Profile. Verify your current password, then confirm the OTP sent to your linked email.';
    }
    if (message.includes('space') || message.includes('3d')) {
      return 'Your saved spaces live in My Spaces. Open any tile to continue editing the 3D scene, theme, and recommendations.';
    }
    if (message.includes('theme') || message.includes('design')) {
      return 'Themes are selected per space and guide colors, materials, and visual tone. Start with the theme closest to your design goal, then refine the layout.';
    }
    return 'I can help with profile settings, saved spaces, 3D generation, themes, and account access. Tell me what you are trying to do next.';
  }
}
