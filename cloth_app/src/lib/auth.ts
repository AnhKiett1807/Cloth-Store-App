async function postWithCrsf(
  url: string,
  body?: BodyInit,
  headers: Record<string, string> = {},
) {
  const csrfResponse = await fetch("/api/auth/csrf", {
    credentials: "same-origin",
  });
  if(!csrfResponse.ok) throw new Error("Không lấy được CSRF token");

  const { headerName, token } = await csrfResponse.json();

  return fetch(url, {
    method:"POST",
    credentials:"same-origin",
    headers: {...headers, [headerName]: token},
    body,
  });
}

export async function login(email: string, password: string) {
    const response = await postWithCrsf(
        "/api/auth/login",
        new URLSearchParams({ email, password }),
    );

    if(response.status === 401) {
        throw new Error("Email hoặc mật khẩu không đúng");
    }

    if(!response.ok) {
        throw new Error("Đăng nhập thất bại");
    }
    const me = await fetch("/api/auth/me", { credentials: "same-origin" });

    if(!me.ok) {
        throw new Error("Không lấy được thông tin người dùng");
    }
    return me.json();
}

export function register(username: string, email: string, password: string, fullName: string) {
    return postWithCrsf(
        "/api/auth/register",
        JSON.stringify({ username, email, password, fullName }),
        { "Content-Type": "application/json" }
    );
}

export function logout() {
    return postWithCrsf("/api/auth/logout");
}


