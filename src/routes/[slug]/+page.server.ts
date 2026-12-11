import { getServerInfo } from "#lib/server/getServerInfo.ts";
import { error } from "@sveltejs/kit";
import type {PageServerLoad} from "./$types"

export const load: PageServerLoad = async ({params}) => {
    const serverInfo = await getServerInfo(params.slug);
    if (!serverInfo.ok) return error(500, serverInfo.error);
    return {info: serverInfo.data}
}