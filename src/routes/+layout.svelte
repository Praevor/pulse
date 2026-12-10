<script lang="ts">
	import './layout.css';

	let { children } = $props();
</script>

<svelte:head>
	<title>Praevor Pulse</title>
	<link rel="icon" type="image/png" href="/logo.png" />
</svelte:head>

<div>
	<main class="m-3">
		{@render children()}
	</main>
</div>