<script lang="ts">
	import Navbar from '#lib/components/Navbar.svelte';
import './layout.css';

	let { children } = $props();
</script>

<svelte:head>
	<title>Praevor Pulse</title>
	<link rel="icon" type="image/png" href="/logo.png" />
</svelte:head>

<div>
	<Navbar />
	<main class="m-3">
		{@render children()}
	</main>
</div>