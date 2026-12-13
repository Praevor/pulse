<script lang="ts">
    let {data} = $props()
    const isOnline = data.info.playerCount !== "0"
</script>

<div class="border border-gray-500 p-3 items-center mx-auto rounded-xl bg-gray-900 lg:w-md sm:w-sm">
    <div class="flex items-center">
        <p class="font-bold text-3xl">{data.info.name}</p>
        {#if data.isOwned}
            <img src="/crown.svg" alt="owned" width="35" title="owned">
        {/if}
        <div class="p-0.5 ml-auto rounded-full bg-gray-500 flex items-center">
            <div class={`w-4 h-4 rounded-full bg-${isOnline ? "green-400" : "gray-700"} mr-1 mt-0.5`}></div>
            <p>{isOnline ? "Online" : "Offline"}</p>
        </div>
    </div>
    <br>
    <p class="text-center"><span class="text-4xl font-bold">{data.info.playerCount}</span>/{data.info.maxPlayers} players</p>
    <div class="rounded-full h-2 bg-gray-500"><div class="rounded-full bg-green-500 h-full" style:width="calc({data.info.playerCount} / {data.info.maxPlayers} * 100%)"></div></div>
    <br>
    <div class="p-1 bg-gray-600 rounded-xl">
        <p>Join code</p>
        <p class="font-bold text-xl">{data.info.joinCode}</p>
    </div>
    {#if data.isOwned}
        <br>
        <form action="?/delete" method="POST">
            <input type="submit" value="Delete server" class="w-full bg-red-500 rounded-xl cursor-pointer hover:bg-red-700 duration-300">
        </form>
    {/if}
</div>