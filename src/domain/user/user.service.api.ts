import { getUser, setUser, resetUser } from '$stores/user.store';
import type {
    AuthResponse,
    LoginRequest,
    SignupRequest,
    PasswordChangeRequest,
    AuthService
} from '$domain/user/user.interface';

// Get API URL from environment variables
const API_URL = import.meta.env.VITE_BASE_API_URL || '/api/v1';
console.log('API URL:', API_URL);

// Class ApiAuthService implement interface AuthService
export class ApiAuthService implements AuthService {
    // Hàm đăng nhập thực tế
    async login(loginRequest: LoginRequest): Promise<AuthResponse> {
        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(loginRequest)
            });

            if (!response.ok) {
                // Xử lý trường hợp response không thành công
                return {
                    success: false,
                    message: `Lỗi ${response.status}: ${response.statusText}`
                };
            }

            const data = await response.json();
            if (data.success) {
                // Lưu thông tin người dùng vào local storage
                setUser(data.user);
            }
            return data as AuthResponse;

        } catch (error) {
            console.error('Lỗi khi đăng nhập:', error);
            return {
                success: false,
                message: 'Đăng nhập thất bại. Vui lòng thử lại sau.'
            };
        }
    }

    // Hàm đăng ký thực tế
    async signup(signupRequest: SignupRequest): Promise<AuthResponse> {
        try {
            const response = await fetch(`${API_URL}/auth/signup`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(signupRequest)
            });
            if (!response.ok) {
                // Xử lý trường hợp response không thành công
                console.error('Lỗi khi đăng ký:', response);
                return {
                    success: false,
                    message: `Lỗi ${response.status}: ${response.statusText}`
                };
            }

            const data = await response.json();
            if (data.success) {
                // Lưu thông tin người dùng vào local storage
                setUser(data.user);
            }
            return data as AuthResponse;

        } catch (error) {
            console.error('Lỗi khi đăng ký:', error);
            return {
                success: false,
                message: 'Đã xảy ra lỗi khi kết nối đến máy chủ. Vui lòng thử lại sau.'
            };
        }
    }

    // Hàm đăng xuất thực tế
    async logout(): Promise<AuthResponse> {
        // Gọi API đăng xuất
        try {
            const response = await fetch('/api/auth/logout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                // Xử lý trường hợp response không thành công
                return {
                    success: false,
                    message: `Lỗi ${response.status}: ${response.statusText}`
                };
            }
            // ResetUser(); // Xóa thông tin người dùng khỏi local storage
            resetUser(); // Xóa thông tin người dùng khỏi local storage
            return { success: true, message: 'Đăng xuất thành công' };
        } catch (error) {
            console.error('Lỗi khi đăng xuất:', error);
            return {
                success: false,
                message: 'Đã xảy ra lỗi khi kết nối đến máy chủ. Vui lòng thử lại sau.'
            };
        }
    }

    // Hàm thay đổi mật khẩu thực tế
    async passwordChange(passwordChangeRequest: PasswordChangeRequest): Promise<AuthResponse> {
        try {
            const response = await fetch('/api/auth/password-change', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(passwordChangeRequest)
            });

            if (!response.ok) {
                // Xử lý trường hợp response không thành công
                return {
                    success: false,
                    message: `Lỗi ${response.status}: ${response.statusText}`
                };
            }

            const data = await response.json();
            return data as AuthResponse;
        } catch (error) {
            console.error('Lỗi khi thay đổi mật khẩu:', error);
            return {
                success: false,
                message: 'Đã xảy ra lỗi khi kết nối đến máy chủ. Vui lòng thử lại sau.'
            };
        }
    }

    // async googleLogin(googleRequest: GoogleLoginRequest): Promise<AuthResponse> {
    //     try {
    //         const response = await fetch('/api/auth/google', {
    //             method: 'POST',
    //             headers: { 'Content-Type': 'application/json' },
    //             body: JSON.stringify({ credential: googleRequest.credential })
    //         });

    //         if (!response.ok) {
    //             return {
    //                 success: false,
    //                 message: `Lỗi ${response.status}: ${response.statusText}`,
    //                 // errorCode: response.status === 401 ? 'INVALID_GOOGLE_TOKEN' : 'SERVER_ERROR'
    //             };
    //         }

    //         const data = await response.json() as AuthResponse;
    //         const validatedData = data as AuthResponse;
    //         // const validatedData = AuthResponseSchema.parse(data);

    //         if (validatedData.data) {
    //             setUser(validatedData.data);
    //         }
    //         return validatedData;
    //     } catch (error) {
    //         console.error('Lỗi khi đăng nhập bằng Google:', error);
    //         return {
    //             success: false,
    //             message: 'Đã xảy ra lỗi khi kết nối đến máy chủ. Vui lòng thử lại sau.',
    //             // errorCode: 'NETWORK_ERROR'
    //         };
    //     }
    // }


    // Hàm kiểm tra xem người dùng đã đăng nhập chưa
    isAuthenticated(): boolean {
        const user = getUser();
        if (user) {
            return true;
        }
        return false;
    }
}

