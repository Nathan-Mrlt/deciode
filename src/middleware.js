import { NextResponse } from "next/server";

// Routes qui ne nécessitent pas d'authentification
const PUBLIC_ROUTES = ["/login", "/register"];

export function middleware(request) {
  // Recherche du cookie de redux-persist
  const cookies = request.cookies.getAll();
  const persistCookie = cookies.find((c) => c.name === "persist%3Adeciode");

  let hasToken = false;

  if (persistCookie) {
    try {
      // Parse le cookie principal
      const outerObject = JSON.parse(persistCookie.value);

      // Parse la partie "user" qui est stockée comme string JSON
      if (outerObject.user) {
        const userData = JSON.parse(outerObject.user);

        // Vérifie si le token existe et n'est pas null
        hasToken =
          userData?.value?.token !== null &&
          userData?.value?.token !== undefined;
      }
    } catch (error) {
      console.error("Error parsing cookie:", error);
    }
  }

  // Vérifier si l'URL actuelle est une route publique
  const isPublicRoute = PUBLIC_ROUTES.some(
    (route) =>
      request.nextUrl.pathname === route ||
      request.nextUrl.pathname.startsWith(`${route}/`)
  );

  // Si pas de token et route privée, rediriger vers login
  if (!hasToken && !isPublicRoute) {
    console.log("Redirecting to login - no token found");
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

// Définir sur quelles routes le middleware s'applique
export const config = {
  matcher: ["/((?!api|_next|.*\\.).*)"],
};
