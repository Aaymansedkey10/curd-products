export interface IAuthUser {
  email: string;
  password: string;
  accessToken: string;
}

export interface IAuthState {
  user: IAuthUser | null;
  isLoading: boolean;
  error: string | null;
}
