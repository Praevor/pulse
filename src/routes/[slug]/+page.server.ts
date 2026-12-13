import { getServerInfo } from "#lib/server/getServerInfo.ts";
import { error } from "@sveltejs/kit";
import type {PageServerLoad} from "./$types"

export const load: PageServerLoad = async ({params, locals}) => {
    const serverInfo = await getServerInfo(params.slug);
    if (!serverInfo.ok) return error(500, serverInfo.error);
    const isOwned = locals.user?.id === serverInfo.data.owner;
    return {info: serverInfo.data.server, isOwned}
}