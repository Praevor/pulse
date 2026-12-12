import { fail, redirect } from "@sveltejs/kit";
import type {Actions} from "./$types"
import { createServer } from "#lib/server/createServer.ts";

export const actions: Actions = {
    new: async ({request}) => {
        const formData = await request.formData();

        const key = formData.get("key") as string | undefined;
        if (!key) return fail(400, {error: "Missing key"});

        const res = await createServer(key);
        if (!res.ok) return fail(500, {error: res.error});

        return redirect(303, `/${res.data}`);
    }
}