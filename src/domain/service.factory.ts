import type { AuthService } from '$domain/user/user.interface';
import { ApiAuthService } from '$domain/user/user.service.api';
import { MockAuthService } from '$domain/user/user.service.mock';

// Biến để kiểm soát việc sử dụng mock services hay API thực tế
const USE_MOCK_SERVICES = false;

// Factory class để tạo các service instances
export class ServiceFactory {
    // Singleton instances
    private static authService: AuthService;

    // Lấy instance của AuthService
    static getAuthService(): AuthService {
        if (!this.authService) {
            this.authService = USE_MOCK_SERVICES ? new MockAuthService() : new ApiAuthService();
        }
        return this.authService;
    }
}
