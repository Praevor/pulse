<script>
	import { resolve } from "$app/paths";

</script>
<nav class="border-b border-b-white p-2 flex space-x-3 items-center">
    <a href={resolve("/")} class="text-xl font-bold hover:font-normal duration-300">Praevor Pulse</a>

    <a href={resolve("/new")} class="font-bold hover:font-normal duration-300">New</a>
    <a href={resolve("/signin")} data-sveltekit-reload class="font-bold hover:font-normal duration-300 ml-auto">Sign in</a>
</nav>