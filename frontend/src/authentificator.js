export function getSavedUser() {
  try {
    const sessionUser = sessionStorage.getItem("user");
    if (sessionUser) return JSON.parse(sessionUser);

    const previousUser = localStorage.getItem("user");
    if (!previousUser) return null;

    const user = JSON.parse(previousUser);
    sessionStorage.setItem("user", previousUser);
    localStorage.removeItem("user");
    return user;
  } catch {
    return null;
  }
}

export function saveUser(user) {
  sessionStorage.setItem("user", JSON.stringify(user));
}
