import { redirect } from "react-router";
import type { Route } from "./+types/logout";
import { destroySession, sessionCookie } from "~/.server/auth";

// Logout is a POST-only action; there is no page to render.
export async function action({ request }: Route.ActionArgs) {
  await destroySession(request);
  return redirect("/", {
    headers: {
      "Set-Cookie": await sessionCookie.serialize("", { expires: new Date(0) }),
    },
  });
}

export function loader() {
  return redirect("/");
}
