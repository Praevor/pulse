import { getServerInfo } from "#lib/server/getServerInfo.ts";
import type {PageServerLoad} from "./$types"

export const load: PageServerLoad = async ({params}) => {
    const serverInfo = await getServerInfo(params.slug);
    return {info: serverInfo}
}