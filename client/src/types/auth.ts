export type AuthResponse = {
  success: boolean;
  token: string;
  role: string;
  user: { _id: string; name: string; email: string };
};
