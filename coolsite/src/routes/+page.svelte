<script lang="ts">
let w = $state(0)
</script>
<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>
  <button onclick={() => w++} class="mt-2 rounded-b-xl bg-sky-600 px-4 py-2 font-medium text-white transform-[20px-2px]">Click {w} </button>
