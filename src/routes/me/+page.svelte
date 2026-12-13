<script lang="ts">
	import { resolve } from '$app/paths';

    let { data } = $props();
    const user = $derived(data.user);
</script>

<div class="items-center text-center">
    {#if user.image}
        <img src={user.image} alt="pfp" class="rounded-full mx-auto">
    {/if}
    <p class="font-bold text-xl">{user.name}</p>
    <p>Created at {new Date(user.createdAt).toLocaleDateString("en-GB")}</p>
    <br>
    <a href={resolve("/logout")} data-sveltekit-reload class="p-1 bg-red-500 hover:bg-red-700 duration-300 text-black rounded-xl">Log out</a>
    <br>
    <p class="font-bold text-xl">Servers</p>
    {#if data.servers.length === 0}
        <p>No servers</p>
    {/if}

    {#each data.servers as server (server.slug)}
        <div class="border border-gray-500 my-3 w-fit items-center mx-auto p-2 rounded-xl">
            <a href={resolve('/[slug]', { slug: server.slug })} class="font-bold text-blue-500 underline">{server.slug}</a>
            <p>Created at {server.createdAt.toLocaleDateString("en-GB")}</p>
        </div>
    {/each}

    <p class="font-bold">Delete user</p>
    <p class="text-red-500">This will delete all your servers and user</p>
    <br>
    <form action="?/delete" method="POST">
        <input type="submit" value="Delete" class="rounded-xl p-1 bg-red-500 cursor-pointer hover:bg-red-700 duration-300">
    </form>
</div>
