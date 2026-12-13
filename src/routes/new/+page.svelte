<script lang="ts">
    let {form} = $props()
</script>

<form action="?/new" method="POST" class="border border-gray-500 p-3 mx-auto rounded-xl bg-gray-900 lg:w-md sm:w-sm">
    <p class="text-2xl font-bold">Create your status page</p>
    
    <label for="key">Server key</label>
    <br>
    <input type="password" name="key" id="key" class="input w-full my-2" placeholder="Server key" required>
    <p class="text-sm text-gray-500">Stored encrypted</p>

    <input type="submit" value="Create" class="w-full p-2 bg-green-600 rounded-xl my-2 cursor-pointer hover:bg-green-700 duration-300">

    {#if form?.error}
        <br>
        <p class="text-red-500">{form.error}</p>
    {/if}
</form>