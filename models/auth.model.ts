export interface IUserInfo {
    id?: number;
    userId?: string;
    email: string;
    username?: string;
    name?: string;
    picture?: string;
    roles?: string[];
    preferences?: Record<string, unknown>;
    createdAt?: string;
    lastLoginAt?: string;
}

export interface ILoginData {
    success?: boolean;
    accessToken: string;
    refreshToken?: string;
    tokenType: string;
    expiresIn?: number;
    userInfo?: IUserInfo;
}

export interface IProfileData {
    userId: string;
    email: string;
    name: string;
    preferences?: Record<string, unknown>;
    lastLoginAt?: string;
}

export interface IRefreshTokenResponse {
    // Backend response dùng camelCase
    accessToken: string;
    refreshToken?: string;
    tokenType?: string;
    expiresIn?: number;
    idToken?: string;
    // Fallback snake_case (nếu có)
    access_token?: string;
    refresh_token?: string;
}

export interface IRefreshResponse {
    success: boolean;
    accessToken: string;
    refreshToken?: string;
    tokenType?: string;
    expiresIn?: number;
    idToken?: string;
}

export interface ILogoutResponse {
    success: boolean;
    message: string;
    idpLogoutUrl?: string;
}