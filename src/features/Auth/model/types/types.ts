

export type UserRoleType = "user"| "admin"
export interface UserPrivate {
    id: number;
    role: UserRoleType;
    name: string;
    lastName: string;
    email: string;
    photoUrl?: string | null;
}

export interface LoginRequest {
    email: string;
    password: string;
    remember: boolean;
    appVersion: string;
}

export interface ServerLoginResponse {
    access_token: string;
    refresh_token: string;
    user: UserPrivate;
}

export interface RefreshResponse {
    access_token: string;
    refresh_token: string;
}