import { auth } from "#lib/server/auth.ts";
import { redirect, type RequestHandler } from "@sveltejs/kit";

export const GET: RequestHandler = async ({request}) => {
    const res = await auth.api.signInSocial({
        body: {provider: "discord", callbackURL: "/me"},
        headers: request.headers
    });

    redirect(302, res.url!, { external: true });
}