const API_BASE_URL = "https://api.bitechx.com";

export interface LoginResponse {
  token: string;
}

export interface LoginRequest {
  email: string;
}

export const authAPI = {
  async login(email: string): Promise<LoginResponse> {
    const response = await fetch(`${API_BASE_URL}/auth`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      throw new Error("Login failed");
    }

    return response.json();
  },
};
