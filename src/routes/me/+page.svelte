<script lang="ts">
    let { data } = $props();
    const user = $derived(data.user);
</script>

<div class="items-center text-center">
    {#if user.image}
        <img src={user.image} alt="pfp" class="rounded-full mx-auto">
    {/if}
    <p class="font-bold text-xl">{user.name}</p>
    <p>Created at {new Date(user.createdAt).toLocaleDateString("en-GB")}</p>
</div>
