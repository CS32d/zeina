export type UserRole = "CUSTOMER" | "EMPLOYEE" | "ADMIN";

export type VerificationStatus =
  | "NONE"
  | "PENDING"
  | "APPROVED"
  | "REJECTED";

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: UserRole;
}

export interface UserProfile extends AuthUser {
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  verificationStatus: VerificationStatus;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

export interface TokenPair {
  access_token: string;
  refresh_token: string;
}

export interface LoginResponse extends TokenPair {
  user: AuthUser;
  session_id: number;
}

export interface RegisterResponse {
  message: string;
  user: AuthUser & {
    createdAt: string;
  };
}
