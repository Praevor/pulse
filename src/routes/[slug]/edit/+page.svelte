<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	let { data, form } = $props();
	let server = $derived(data.server);
</script>

<div class="text-center">
	<p class="text-xl font-bold">
		Editing <a href={resolve('/[slug]', { slug: server.slug })} class="text-blue-500 underline">
			{page.url.host}/{server.slug}
		</a>
	</p>
	<p class="text-sm text-gray-500">
		Note: You can request a custom slug at namelesss@thenamelessdev.com if you are a big server
	</p>

	<form action="?/edit" method="POST" use:enhance>
		<p class="font-bold">Edit API key</p>
		<label for="key">New key:</label>
		<br />
		<input type="password" id="key" name="key" class="input" placeholder="New API key" required />
		<br />
		<input
			type="submit"
			value="Update key"
			class="m-3 cursor-pointer rounded-xl bg-green-500 p-1 duration-300 hover:bg-green-600"
		/>

		{#if form?.edit}
			<br />
			{#if 'error' in form.edit}
				<p class="text-red-500">{form.edit.error}</p>
			{:else}
				<p>{form.edit.message}</p>
			{/if}
		{/if}
	</form>
	<br />

	<form action="?/discord" method="post" use:enhance>
		<p class="font-bold">Set Discord invite</p>

		<input
			type="text"
			name="invite"
			class="input"
			placeholder="discord.gg/MQFV52pFAQ"
			value={server.discordInvite}
			required
		/>
		<br />
		<input
			type="submit"
			value="Set invite"
			class="m-3 cursor-pointer rounded-xl bg-green-500 p-1 duration-300 hover:bg-green-600"
		/>

		{#if form?.discord}
			<br />
			{#if 'error' in form.discord}
				<p class="text-red-500">{form.discord.error}</p>
			{:else}
				<p>{form.discord.message}</p>
			{/if}
		{/if}
	</form>

	<br />

	<form action="?/delete" method="POST" use:enhance>
		<input
			type="submit"
			value="Delete server"
			class="cursor-pointer rounded-xl bg-red-500 p-0.5 duration-300 hover:bg-red-700"
		/>
		{#if form?.delete}
			<br />
			{#if 'error' in form.delete}
				<p class="text-red-500">{form.delete.error}</p>
			{/if}
		{/if}
	</form>
</div>
