<script>
	import Map from '@/components/Map.svelte';
	export let config;

	import { setConfig } from '@/stores/config';
	import { onMount } from 'svelte';
	import { getGermplasm, getObservationUnits } from './lib/brapi';
	import { germplasm, observationunits } from './stores/brapi';
	import GermplasmInfo from './components/GermplasmInfo.svelte';
	import ObservationUnits from './components/ObservationUnits.svelte';
	setConfig(config);

	let focus = undefined;

	onMount(async () => {
		$germplasm = (await getGermplasm(config.server, config.germplasmDbId))[0];
		if ($germplasm.germplasmOrigin) {
			focus = {
				latitude: $germplasm.germplasmOrigin[0].coordinates.geometry.coordinates[0],
				longitude: $germplasm.germplasmOrigin[0].coordinates.geometry.coordinates[1],
				zoomLevel: 5
			};
		}
    $observationunits = await getObservationUnits(config.server, config.germplasmDbId);
		return;
	});
</script>

<main>
  <section class="grid">
    {#if $germplasm}
		<section class="map-container">
			{#if focus}
				<Map bind:focus />
			{:else}
				<p class="centered">No location data available</p>
			{/if}
		</section>
		<section class="germplasm-info">
			<GermplasmInfo />
		</section>
	{/if}
  </section>	
  <section class="observation-units">
	<h2>Observation Units</h2>
    <ObservationUnits/>
  </section>
</main>

<style>
	.map-container {
		height: 30em;
		border: 2px solid black;
	}
	.grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		grid-gap: 1em;
    margin-bottom: 1em;
	}
	.centered {
		text-align: center;
	}
  .observation-units {
    min-height: 5vh;
    width: 100%;
  }
</style>
