<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	const description =
		'Praevor Pulse gives your ER:LC server a live status page with player count, online status and join code.';

	const features = [
		{
			title: 'Live player count',
			text: 'See how full your server is at a glance, with a progress bar that fills as players join.',
			icon: 'M17 20h5v-2a4 4 0 00-5-3.87M9 20H4v-2a4 4 0 015-3.87m6-5.13a4 4 0 11-8 0 4 4 0 018 0zm6 2a3 3 0 11-6 0 3 3 0 016 0zM9 10a3 3 0 11-6 0 3 3 0 016 0z'
		},
		{
			title: 'Online or offline',
			text: 'A clear status badge tells your community whether the server is up before they try to join.',
			icon: 'M5 12.55a11 11 0 0114.08 0M1.42 9a16 16 0 0121.16 0M8.53 16.11a6 6 0 016.95 0M12 20h.01'
		},
		{
			title: 'Join code, front and center',
			text: 'Your join code sits right on the page so players never have to ask for it.',
			icon: 'M15 7a2 2 0 012 2m4 0a6 6 0 01-7.74 5.74L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.59a1 1 0 01.3-.7l5.96-5.97A6 6 0 1121 9z'
		}
	];

	const steps = [
		{ title: 'Sign in', text: 'Log in with your account.' },
		{ title: 'Add your server key', text: 'Paste your ER:LC server key. It is stored encrypted.' },
		{ title: 'Share your page', text: 'Send the link to your community.' }
	];
</script>

<svelte:head>
	<meta name="description" content={description} />
	<meta property="og:site_name" content="Praevor Pulse" />
	<meta property="og:type" content="website" />
	<meta property="og:title" content="Praevor Pulse" />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={`${page.url.origin}/logo.png`} />
</svelte:head>

<section class="mx-auto grid max-w-5xl items-center gap-10 px-2 py-12 md:grid-cols-2 md:py-20">
	<div>
		<p
			class="mb-4 inline-flex items-center gap-2 rounded-full border border-gray-600 bg-gray-900 px-3 py-1 text-sm"
		>
			<span class="h-2 w-2 rounded-full bg-green-400"></span>
			Status pages for ER:LC servers
		</p>
		<h1 class="text-4xl leading-tight font-bold text-white sm:text-5xl">
			Show your community that your server is <span class="text-green-400">live</span>.
		</h1>
		<p class="mt-5 text-lg text-neutral-300">
			Praevor Pulse turns your ER:LC server into a simple public status page with the player count,
			online status and join code.
		</p>
		<div class="mt-8 flex flex-wrap gap-3">
			<a
				href={resolve('/new')}
				class="inline-flex min-h-11 items-center rounded-xl bg-green-600 px-6 font-bold text-white duration-300 hover:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
			>
				Create your status page
			</a>
			<a
				href="#how-it-works"
				class="inline-flex min-h-11 items-center rounded-xl border border-gray-500 px-6 duration-300 hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
			>
				How it works
			</a>
		</div>
	</div>

	<!-- Sample card, mirrors the real status page -->
	<div
		class="mx-auto w-full max-w-sm rounded-xl border border-gray-500 bg-gray-900 p-4 shadow-2xl shadow-black/40"
		role="img"
		aria-label="Example status page: Example Roleplay, online, 24 of 40 players"
	>
		<div class="flex items-center">
			<p class="text-2xl font-bold">Example Roleplay</p>
			<div class="ml-auto flex items-center rounded-full bg-gray-500 p-0.5">
				<div class="mt-0.5 mr-1 h-4 w-4 rounded-full bg-green-400"></div>
				<p>Online</p>
			</div>
		</div>
		<p class="my-4 text-center">
			<span class="text-4xl font-bold">24</span>/40 players
		</p>
		<div class="h-2 rounded-full bg-gray-500">
			<div class="h-full w-[60%] rounded-full bg-green-500"></div>
		</div>
		<div class="mt-4 rounded-xl bg-gray-600 p-2">
			<p>Join code</p>
			<p class="text-xl font-bold">EXAMPLE</p>
		</div>
	</div>
</section>

<section class="mx-auto max-w-5xl px-2 py-8">
	<div class="grid gap-4 md:grid-cols-3">
		{#each features as f (f.title)}
			<div class="rounded-xl border border-gray-600 bg-gray-900 p-5">
				<svg
					class="mb-3 h-7 w-7 text-green-400"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d={f.icon} />
				</svg>
				<h2 class="text-lg font-bold text-white">{f.title}</h2>
				<p class="mt-1 text-neutral-400">{f.text}</p>
			</div>
		{/each}
	</div>
</section>

<section id="how-it-works" class="mx-auto max-w-5xl scroll-mt-4 px-2 py-14">
	<h2 class="text-2xl font-bold text-white">Set up in under a minute</h2>
	<ol class="mt-6 grid gap-4 md:grid-cols-3">
		{#each steps as s, i (s.title)}
			<li class="flex gap-4 rounded-xl border border-gray-600 p-5">
				<span
					class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-600 font-bold text-white"
				>
					{i + 1}
				</span>
				<div>
					<h3 class="font-bold text-white">{s.title}</h3>
					<p class="text-neutral-400">{s.text}</p>
				</div>
			</li>
		{/each}
	</ol>
	<div class="mt-10 text-center">
		<a
			href={resolve('/new')}
			class="inline-flex min-h-11 items-center rounded-xl bg-green-600 px-6 font-bold text-white duration-300 hover:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
		>
			Create your status page
		</a>
	</div>
</section>
