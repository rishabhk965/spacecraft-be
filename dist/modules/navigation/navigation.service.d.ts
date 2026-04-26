export interface UserMenuItem {
    id: 'profile' | 'spaces' | 'support' | 'contact' | 'logout';
    label: string;
    href: string | null;
    action: 'navigate' | 'logout';
}
export declare class NavigationService {
    getUserMenu(): UserMenuItem[];
}
