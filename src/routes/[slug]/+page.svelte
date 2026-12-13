<script lang="ts">
	let { data } = $props();
	const isOnline = data.info.playerCount !== '0';
</script>

<svelte:head>
	<meta
		name={data.info.name}
		content={`Players: ${data.info.playerCount}/${data.info.maxPlayers}, Join code: ${data.info.joinCode}`}
	/>
</svelte:head>

<div class="mx-auto items-center rounded-xl border border-gray-500 bg-gray-900 p-3 sm:w-sm lg:w-md">
	<div class="flex items-center">
		<p class="text-3xl font-bold">{data.info.name}</p>
		{#if data.isOwned}
			<img src="/crown.svg" alt="owned" width="35" title="owned" />
		{/if}
		<div class="ml-auto flex items-center rounded-full bg-gray-500 p-0.5">
			<div
				class={`h-4 w-4 rounded-full bg-${isOnline ? 'green-400' : 'gray-700'} mt-0.5 mr-1`}
			></div>
			<p>{isOnline ? 'Online' : 'Offline'}</p>
		</div>
	</div>
	<br />
	<p class="text-center">
		<span class="text-4xl font-bold">{data.info.playerCount}</span>/{data.info.maxPlayers} players
	</p>
	<div class="h-2 rounded-full bg-gray-500">
		<div
			class="h-full rounded-full bg-green-500"
			style:width="calc({data.info.playerCount} / {data.info.maxPlayers} * 100%)"
		></div>
	</div>
	<br />
	<div class="rounded-xl bg-gray-600 p-1">
		<p>Join code</p>
		<p class="text-xl font-bold">{data.info.joinCode}</p>
	</div>
	{#if data.isOwned}
		<br />
		<form action="?/delete" method="POST">
			<input
				type="submit"
				value="Delete server"
				class="w-full cursor-pointer rounded-xl bg-red-500 duration-300 hover:bg-red-700"
			/>
		</form>
	{/if}
</div>
