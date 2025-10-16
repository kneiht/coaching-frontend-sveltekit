import { getUser, setUser, resetUser } from '$stores/user.store';

import type {
    AuthResponse,
    LoginRequest,
    SignupRequest,
    PasswordChangeRequest,
    AuthService,
    User
} from '$domain/user/user.interface';

// Dữ liệu người dùng mẫu
export const mockUsers: User[] = [
    {
        id: '1', // Changed to string to match Uuid type
        display_name: 'Người Dùng',
        email: 'user@example.com',
        password_hash: '123123',
        email_verified: false,
        status: 'Active',
        role: 'Student',
        avatar_url: null,
        created: new Date().toISOString(),
        updated: new Date().toISOString(),
        last_login: null,
        membership: 'Free',
        gender: 'Male',
        date_of_birth: null,
        phone: null,
        bio: null
    },
    {
        id: '2',
        display_name: 'Admin',
        email: 'admin@example.com',
        password_hash: '123123',
        email_verified: true,
        status: 'Active',
        role: 'Admin',
        avatar_url: null,
        created: new Date().toISOString(),
        updated: new Date().toISOString(),
        last_login: null,
        membership: 'Premium',
        gender: 'Female',
        date_of_birth: null,
        phone: null,
        bio: null
    }
];

// Class MockAuthService implement interface AuthService
export class MockAuthService implements AuthService {
    // Hàm đăng nhập giả lập
    async login(loginRequest: LoginRequest): Promise<AuthResponse> {
        try {
            // Tìm người dùng trong mock data
            const user = mockUsers.find(u => u && u.email === loginRequest.email);

            if (!user) {
                return {
                    success: false,
                    message: 'Email không tồn tại'
                };
            }

            // Kiểm tra mật khẩu
            if (user.password_hash !== loginRequest.password) {
                return {
                    success: false,
                    message: 'Mật khẩu không chính xác'
                };
            }

            // Cập nhật thời gian đăng nhập
            const updatedUser = {
                ...user,
                last_login: new Date().toISOString()
            };

            // Tìm và cập nhật người dùng trong danh sách
            const userIndex = mockUsers.findIndex(u => u && u.id === updatedUser.id);
            if (userIndex > -1) {
                mockUsers[userIndex] = updatedUser;
            }

            // Tạo response thành công
            const authResponse: AuthResponse = {
                success: true,
                user: updatedUser,
                message: 'Đăng nhập thành công'
            };

            // Lưu thông tin người dùng vào store
            setUser(updatedUser);

            return authResponse;
        } catch (error) {
            console.error('Lỗi khi đăng nhập:', error);
            return {
                success: false,
                message: 'Đăng nhập thất bại. Vui lòng thử lại sau.'
            };
        }
    }

    // Hàm đăng ký giả lập
    async signup(signupRequest: SignupRequest): Promise<AuthResponse> {
        try {
            // Kiểm tra email đã tồn tại chưa
            const existingUser = mockUsers.find(u => u && u.email === signupRequest.email);
            
            if (existingUser) {
                return {
                    success: false,
                    message: 'Email đã được sử dụng'
                };
            }

            // Tạo người dùng mới
            const newUser: User = {
                id: Math.random().toString(36).substring(2, 15), // Tạo ID ngẫu nhiên
                display_name: signupRequest.display_name,
                email: signupRequest.email,
                password_hash: signupRequest.password, // Trong thực tế nên hash mật khẩu
                email_verified: false,
                status: 'Active',
                role: 'Student', // Mặc định là Student
                avatar_url: null,
                created: new Date().toISOString(),
                updated: new Date().toISOString(),
                last_login: null,
                membership: 'Free',
                gender: 'Other', // Mặc định là Other
                date_of_birth: null,
                phone: null,
                bio: null
            };

            // Thêm người dùng mới vào danh sách
            mockUsers.push(newUser);

            // Tạo response thành công
            const authResponse: AuthResponse = {
                success: true,
                user: newUser,
                message: 'Đăng ký thành công'
            };

            // Lưu thông tin người dùng vào store
            setUser(newUser);

            return authResponse;
        } catch (error) {
            console.error('Lỗi khi đăng ký:', error);
            return {
                success: false,
                message: 'Đăng ký thất bại. Vui lòng thử lại sau.'
            };
        }
    }

    // Hàm đổi mật khẩu giả lập
    async passwordChange(passwordChangeRequest: PasswordChangeRequest): Promise<AuthResponse> {
        try {
            // Tìm người dùng trong mock data
            const user = mockUsers.find(u => u && u.email === passwordChangeRequest.currentPassword);

            if (!user) {
                return {
                    success: false,
                    message: 'Người dùng không tồn tại'
                };
            }

            // Kiểm tra mật khẩu hiện tại
            if (user.password_hash !== passwordChangeRequest.currentPassword) {
                return {
                    success: false,
                    message: 'Mật khẩu hiện tại không chính xác'
                };
            }

            // Cập nhật mật khẩu mới
            const updatedUser = {
                ...user,
                password_hash: passwordChangeRequest.newPassword
            };

            // Tìm và cập nhật người dùng trong danh sách
            const userIndex = mockUsers.findIndex(u => u && u.id === updatedUser.id);
            if (userIndex > -1) {
                mockUsers[userIndex] = updatedUser;
            }

            // Tạo response thành công
            const authResponse: AuthResponse = {
                success: true,
                user: updatedUser,
                message: 'Đổi mật khẩu thành công'
            };

            // Lưu thông tin người dùng vào store
            setUser(updatedUser);

            return authResponse;
        } catch (error) {
            console.error('Lỗi khi đổi mật khẩu:', error);
            return {
                success: false,
                message: 'Đổi mật khẩu thất bại. Vui lòng thử lại sau.'
            };
        }
    }

    // Hàm đăng xuất giả lập
    async logout(): Promise<AuthResponse> {
        try {
            // Xóa thông tin người dùng khỏi store
            resetUser();

            return {
                success: true,
                message: 'Đăng xuất thành công'
            };
        } catch (error) {
            console.error('Lỗi khi đăng xuất:', error);
            return {
                success: false,
                message: 'Đăng xuất thất bại. Vui lòng thử lại sau.'
            };
        }
    }

    // Hàm kiểm tra xác thực
    isAuthenticated(): boolean {
        // Luôn trả về true trong môi trường mock
        return true;
    }
}
