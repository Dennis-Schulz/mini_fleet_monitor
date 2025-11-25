const TOKEN_KEY = "token";
const TOKEN_TIME_KEY = "token_time";

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(TOKEN_TIME_KEY, Date.now());
}


export function getToken() {
  const token = localStorage.getItem(TOKEN_KEY);
  const savedTime = localStorage.getItem(TOKEN_TIME_KEY);

  if (!token || !savedTime) return null;

  const now = Date.now();
  if (now - Number(savedTime) > 3600_000) {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(TOKEN_TIME_KEY);
    return null;
  }

  return token;
}

export function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(TOKEN_TIME_KEY);
}
