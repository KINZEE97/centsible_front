export interface RegisterPayload {
    name: string;
    email: string;
    password: string;
}

export interface LoginPayload {
    email: string;
    password: string;
}

export interface LoginResponse {
    accessToken: string;
}

export interface RegisterResponse {
    message: string;
}

export interface FieldError {
    field: string;
    message: string;
}

export interface ApiError {
    message: string;
    errors?: FieldError[];
}
