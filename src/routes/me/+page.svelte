<script lang="ts">
	import { resolve } from '$app/paths';

	let { data } = $props();
	const user = $derived(data.user);
</script>

<div class="items-center text-center">
	{#if user.image}
		<img src={user.image} alt="pfp" class="mx-auto rounded-full" />
	{/if}
	<p class="text-xl font-bold">{user.name}</p>
	<p>Created at {new Date(user.createdAt).toLocaleDateString('en-GB')}</p>
	<br />
	<a
		href={resolve('/logout')}
		data-sveltekit-reload
		class="rounded-xl bg-red-500 p-1 text-black duration-300 hover:bg-red-700"
	>
		Log out
	</a>
	<br />
	<p class="text-xl font-bold">Servers</p>
	{#if data.servers.length === 0}
		<p>No servers</p>
	{/if}

	{#each data.servers as server (server.slug)}
		<div class="mx-auto my-3 w-fit items-center rounded-xl border border-gray-500 p-2">
			<a href={resolve('/[slug]', { slug: server.slug })} class="font-bold text-blue-500 underline">
				{server.slug}
			</a>
			<p>Created at {server.createdAt.toLocaleDateString('en-GB')}</p>
		</div>
	{/each}

	<p class="font-bold">Delete user</p>
	<p class="text-red-500">This will delete all your servers and user</p>
	<br />
	<form action="?/delete" method="POST">
		<input
			type="submit"
			value="Delete"
			class="cursor-pointer rounded-xl bg-red-500 p-1 duration-300 hover:bg-red-700"
		/>
	</form>
</div>
