import { cookies } from "next/headers";
import { type NextRequest, NextResponse } from "next/server";
import { STRAPI_BASE_URL } from "@/lib/strapi";
import { is } from "zod/locales";

const protectedRoutes = ["/dashboard"];

function checkIfProtectedRoute(path: string) {
  return protectedRoutes.includes(path);
}

export async function proxy(request: NextRequest) {
  const currentPath = request.nextUrl.pathname;

  const isProtectedRoute = checkIfProtectedRoute(currentPath);

  if (!isProtectedRoute) return NextResponse.next();

  // la ruta es protegida, verificamos si el usuario esta autenticado
  try {
    // 1 - Validar si el usuario tiene el token JWT
    // 2 - Si el usuario existe en la base de datos

    const cookieStore = await cookies();
    const jwt = cookieStore.get("jwt")?.value;

    if (!jwt) {
      return NextResponse.redirect(new URL("/signin", request.url));
    }

    const response = await fetch(`${STRAPI_BASE_URL}/api/users/me`, {
      headers: {
        Authorization: `Bearer ${jwt}`,
        "Content-Type": "application/json",
      },
    });

    const userResponse = await response.json();
    console.log("User response:", userResponse);

    if (!userResponse) {
      return NextResponse.redirect(new URL("/signin", request.url));
    }

    return NextResponse.next();
  } catch (error) {
    console.error("Error checking authentication:", error);
    return NextResponse.redirect(new URL("/signin", request.url));
  }
}

export const config = {
  matcher: ["/dashboard"],
};
