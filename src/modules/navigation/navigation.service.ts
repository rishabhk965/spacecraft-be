import { Injectable } from '@nestjs/common';

export interface UserMenuItem {
  id: 'profile' | 'spaces' | 'support' | 'contact' | 'logout';
  label: string;
  href: string | null;
  action: 'navigate' | 'logout';
}

@Injectable()
export class NavigationService {
  getUserMenu(): UserMenuItem[] {
    return [
      { id: 'profile', label: 'Profile', href: '/profile', action: 'navigate' },
      { id: 'spaces', label: 'My Spaces', href: '/spaces', action: 'navigate' },
      { id: 'support', label: 'Help & Support', href: '/support', action: 'navigate' },
      { id: 'contact', label: 'Contact Us', href: '/contact', action: 'navigate' },
      { id: 'logout', label: 'Logout', href: null, action: 'logout' },
    ];
  }
}
