<script lang="ts">
    let {data} = $props()
</script>

<div class="border border-gray-500 p-3 items-center mx-auto rounded-xl bg-gray-900 w-md">
    <p class="font-bold text-3xl">{data.info.name}</p>
    <br>
    <p class="text-center"><span class="text-4xl font-bold">{data.info.playerCount}</span>/{data.info.maxPlayers} players</p>
    <div class="rounded-full h-2 bg-gray-500"><div class="rounded-full bg-green-500 h-full" style:width="calc({data.info.playerCount} / {data.info.maxPlayers} * 100%)"></div></div>
    <br>
    <div class="p-1 bg-gray-600 rounded-xl">
        <p>Join code</p>
        <p class="font-bold text-xl">{data.info.joinCode}</p>
    </div>
</div>