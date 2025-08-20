<script>
	import { germplasm } from '@/stores/brapi';
	import { onMount } from 'svelte';

	let mapContainer;
	let map;

	export let focus = {
		latitude: 51.505,
		longitude: -0.09,
		zoomLevel: 13
	};

	onMount(() => {
		// @ts-ignore
		map = L.map(mapContainer).setView([focus.latitude, focus.longitude], focus.zoomLevel);

		// @ts-ignore
		L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
			attribution: '&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
		}).addTo(map);

		// @ts-ignore
		L.marker([focus.latitude, focus.longitude])
			.addTo(map)
			.bindPopup(`<b>${$germplasm.germplasmName?$germplasm.germplasmName:$germplasm.germplasmDbId}</b>`);
	});
</script>

<head>
	<link
		rel="stylesheet"
		href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
		integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
		crossorigin=""
	/>
</head>

<div id="map" bind:this={mapContainer}></div>

<style>
	#map {
		height: 100%;
		width: 100%;
	}
</style>
