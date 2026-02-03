export const getAccessToken = (): string | null => {
  return localStorage.getItem('accessToken');
};

export const setTokens = (accessToken: string, refreshToken: string) => {
  localStorage.setItem('accessToken', accessToken);
  localStorage.setItem('refreshToken', refreshToken);
};

export const clearTokens = () => {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('userId');
  localStorage.removeItem('userEmail');
};

export const getUserId = (): number | null => {
  const id = localStorage.getItem('userId');
  return id ? parseInt(id, 10) : null;
};

export const getUserEmail = (): string | null => {
  return localStorage.getItem('userEmail');
};
