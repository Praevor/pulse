<script lang="ts">
	import Navbar from '#lib/components/Navbar.svelte';
	import { page } from '$app/state';
	import './layout.css';

	let { children } = $props();
</script>

<svelte:head>
	<title>Praevor Pulse</title>
	<link rel="icon" type="image/png" href="/logo.png" />
</svelte:head>

<div>
	{#if page.route.id !== '/[slug]'}
		<Navbar />
	{/if}
	<main class="m-3">
		{@render children()}
	</main>
	{#if page.route.id !== '/[slug]'}
		<footer class="m-3 text-center text-sm text-gray-500">
			By using Praevor Pulse you agree to our
			<a
				href="/terms-of-service.pdf"
				target="_blank"
				rel="noopener"
				class="underline duration-300 hover:text-neutral-300"
			>
				Terms of Service
			</a>
			and
			<a
				href="/privacy-policy.pdf"
				target="_blank"
				rel="noopener"
				class="underline duration-300 hover:text-neutral-300"
			>
				Privacy Policy
			</a>.
		</footer>
	{/if}
</div>
