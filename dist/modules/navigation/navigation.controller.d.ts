import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { NavigationService } from './navigation.service';
export declare class NavigationController {
    private readonly navigationService;
    constructor(navigationService: NavigationService);
    getUserMenu(): ApiResponseDto<import("./navigation.service").UserMenuItem[]>;
}
