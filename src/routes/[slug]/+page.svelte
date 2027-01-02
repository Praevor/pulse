<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	let { data } = $props();
	const isOnline = data.info.playerCount !== '0';
	const description = `${isOnline ? 'Online' : 'Offline'} - Players: ${data.info.playerCount}/${data.info.maxPlayers} - Join code: ${data.info.joinCode} ${data.discordInvite ? `- Discord Invite: discord.gg/${data.discordInvite}` : ''}`;
</script>

<svelte:head>
	<title>{data.info.name} | Praevor Pulse</title>
	<meta name="description" content={description} />
	<meta property="og:site_name" content="Praevor Pulse" />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={data.info.name} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={`${page.url.origin}/logo.png`} />
	<meta name="theme-color" content={isOnline ? '#4ade80' : '#6b7280'} />
</svelte:head>

<a href={resolve('/')} class="absolute m-2 flex rounded-full bg-gray-900 p-2 font-bold">
	<img src="logo.png" alt="logo" class="mr-2 w-6" />
	Pulse
</a>
<div class="mx-auto items-center rounded-xl border border-gray-500 bg-gray-900 p-3 sm:w-sm lg:w-md">
	<div class="flex items-center">
		<p class="text-3xl font-bold">{data.info.name}</p>
		{#if data.isOwned}
			<a href={resolve('/[slug]/edit', { slug: page.params.slug! })}>
				<img
					src="/edit.svg"
					alt="edit"
					width="30"
					class="ml-2 cursor-pointer"
					title="Edit server"
					style="filter: brightness(0) invert(1);"
				/>
			</a>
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
	{#if data.discordInvite}
		<br />
		<a
			href={`https://discord.gg/${data.discordInvite}`}
			class="block w-full rounded-xl bg-blue-600 p-1 text-center duration-300 hover:bg-blue-800"
			target="_blank"
		>
			Join Discord
		</a>
	{/if}
</div>
<br />
<div class="mx-auto flex w-fit space-x-2 rounded-full bg-gray-900 p-2 text-center">
	<a href={resolve('/')}>Powered by <span class="font-bold">Praevor Pulse</span></a>
	|
	<a href="/terms-of-service.pdf" target="_blank" class="ml-2 underline">Terms</a>
	<a href="/privacy-policy.pdf" target="_blank" class="underline">Privacy</a>
</div>
