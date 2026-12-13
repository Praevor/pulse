<script lang="ts">
	import { authClient } from '#lib/authClient.ts';
	import { resolve } from '$app/paths';

	const session = authClient.useSession();
</script>

<nav class="flex items-center space-x-3 border-b border-b-white p-2">
	<a href={resolve('/')} class="text-xl font-bold duration-300 hover:font-normal">Praevor Pulse</a>

	<a href={resolve('/new')} class="font-bold duration-300 hover:font-normal">New</a>
	{#if !$session.data?.user}
		<a
			href={resolve('/signin')}
			data-sveltekit-reload
			class="ml-auto font-bold duration-300 hover:font-normal"
		>
			Sign in
		</a>
	{:else}
		<a
			href={resolve('/me')}
			data-sveltekit-reload
			class="ml-auto font-bold duration-300 hover:font-normal"
		>
			{$session.data.user.name}
		</a>
	{/if}
</nav>
