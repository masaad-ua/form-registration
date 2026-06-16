import {UserRoleType} from "./types";

export interface SignUpStep1Values {
    name: string;
    lastName: string;
    email: string;
    password: string;
    repeatPassword: string;
}

export interface SignUpStep2Values {
    aboutMyself: string;
    role: UserRoleType;
    phone: string;
    street: string;
    apartment: string;
    region: string;
    city: string;
    post: string;
    photo?: File | null;
}

export interface RegisterPayload {
    name: string;
    lastName: string;
    email: string;
    password: string;
    aboutMyself: string;
    role: UserRoleType;
    phone: string;
    street: string;
    apartment: string;
    region: string;
    city: string;
    post: string;
}