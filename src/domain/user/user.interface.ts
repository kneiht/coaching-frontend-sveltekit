import type { Response } from '$domain/base/base.interface';
import type { ISODateString } from "$types";

export type AuthResponse = Response<User>;

export type User = null | {
    readonly id: string; // Changed from number to string to match Uuid
    email: string;
    display_name: string; // Changed from name to display_name
    email_verified: boolean; // Added email_verified field
    password_hash: string; // Added password_hash field (read-only)
    status: UserStatus;
    role: UserRole;
    avatar_url: string | null; // Changed from image to avatar_url
    created: ISODateString; // Changed from created_at to created
    updated: ISODateString; // Changed from updated_at to updated
    last_login: ISODateString | null; // Added last_login field
    membership: Membership;
    gender: Gender;
    date_of_birth: ISODateString | null;
    phone: string | null;
    bio: string | null;
    settings?: Settings;
}

export type SignupRequest = {
    display_name: string; // Changed from name to display_name
    email: string;
    password: string;
};

export type LoginRequest = {
    email: string;
    password: string;
    rememberMe: boolean;
};

export type PasswordChangeRequest = {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
};

export type Settings = {
    theme: "light" | "dark";
    language: "en" | "vi";
    notifications: boolean;
};

// Keep the enum types but update their values to match Rust enums
export type Gender = "Male" | "Female" | "Other";
export type Membership = "Free" | "Premium" | "Trial";
export type UserStatus = "Active" | "Pending" | "Suspended";
export type UserRole = "Student" | "Teacher" | "Admin";

// Export AuthService interface
export interface AuthService {
    login(loginRequest: LoginRequest): Promise<AuthResponse>;
    signup(signupRequest: SignupRequest): Promise<AuthResponse>;
    passwordChange(passwordChangeRequest: PasswordChangeRequest): Promise<AuthResponse>;
    logout(): Promise<AuthResponse>;
    isAuthenticated(): boolean;
}
