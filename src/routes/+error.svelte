<script lang="ts">
	import { page } from "$app/state";
</script>

<div class="flex items-center justify-center">
    <p class="text-xl font-bold">{page.error?.message}</p>
</div>