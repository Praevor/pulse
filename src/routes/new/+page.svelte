<script lang="ts">
	let { form } = $props();
</script>

<form
	action="?/new"
	method="POST"
	class="mx-auto rounded-xl border border-gray-500 bg-gray-900 p-3 sm:w-sm lg:w-md"
>
	<p class="text-2xl font-bold">Create your status page</p>

	<label for="key">Server key</label>
	<br />
	<input
		type="password"
		name="key"
		id="key"
		class="input my-2 w-full"
		placeholder="Server key"
		required
	/>
	<p class="text-sm text-gray-500">Stored encrypted</p>

	<input
		type="submit"
		value="Create"
		class="my-2 w-full cursor-pointer rounded-xl bg-green-600 p-2 duration-300 hover:bg-green-700"
	/>

	{#if form?.error}
		<br />
		<p class="text-red-500">{form.error}</p>
	{/if}
</form>
