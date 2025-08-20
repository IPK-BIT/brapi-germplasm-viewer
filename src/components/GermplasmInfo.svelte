<script>
	import { germplasm } from '@/stores/brapi';
	import { onMount } from 'svelte';

	/**
	 * @param {string} iso3Code
	 */
	async function resolveIso3ToCountry(iso3Code) {
		try {
			const response = await fetch(`https://restcountries.com/v3.1/alpha/${iso3Code}`);
			if (!response.ok) {
				throw new Error(`HTTP error! status: ${response.status}`);
			}
			const countryData = await response.json();
			const countryName = countryData[0]?.name?.official || undefined;
			return countryName;
		} catch (error) {
			console.error('Failed to fetch country name:', error);
		}
	}

	let countryOfOrigin = '';
	onMount(async () => {
		if ($germplasm.countryOfOriginCode) {
			countryOfOrigin = await resolveIso3ToCountry($germplasm.countryOfOriginCode);
		}
	});
</script>

<section>
	<h1>
		{$germplasm.germplasmName
			? $germplasm.germplasmName
			: $germplasm.germplasmDbId}{#if $germplasm.accessionNumber}: ({$germplasm.accessionNumber}){/if}
	</h1>
	<div class="table-container">
		<table>
			<tr>
				<th>Acquisition Date</th>
				<td>
					{#if $germplasm.acquisitionDate}
						{$germplasm.acquisitionDate}
					{/if}
				</td>
			</tr>
			<tr>
				<th>Biological Status</th>
				<td>
					{#if $germplasm.biologicalStatusOfAccessionCode}
						{$germplasm.biologicalStatusOfAccessionCode} - {$germplasm.biologicalStatusOfAccessionDescription}
					{/if}
				</td>
			</tr>
			<tr>
				<th>Breeding Method</th>
				<td>
					{#if $germplasm.breedingMethodDbId || $germplasm.breedingMethodName}
						{$germplasm.breedingMethodName
							? $germplasm.breedingMethodName
							: $germplasm.breedingMethodDbId}
					{/if}
				</td>
			</tr>
			<tr>
				<th>Collection</th>
				<td>
					{#if $germplasm.collection}
						{$germplasm.collection}
					{/if}
				</td>
			</tr>
			<tr>
				<th>Common Crop Name</th>
				<td>
					{#if $germplasm.commonCropName}
						{$germplasm.commonCropName}
					{/if}
				</td>
			</tr>
			<tr>
				<th>Country of Origin</th>
				<td>
					{#if $germplasm.countryOfOriginCode}
						{countryOfOrigin ? countryOfOrigin : $germplasm.countryOfOriginCode}
					{/if}
				</td>
			</tr>
			<tr>
				<th>Default Display Name</th>
				<td>
					{#if $germplasm.defaultDisplayName}
						{$germplasm.defaultDisplayName}
					{/if}
				</td>
			</tr>
			<tr>
				<th>Donors</th>
				<td>
					{#if $germplasm.donors}
						<ul>
							{#each $germplasm.donors as donor}
								<li>
									<a target="_blank" href={donor.germplasmPUI}>
										{donor.donorInstituteCode} - {donor.donorAccessionNumber}
									</a>
								</li>
							{/each}
						</ul>
					{/if}
				</td>
			</tr>
			<tr>
				<th>Genus</th>
				<td>
					{#if $germplasm.genus}
						{$germplasm.genus}
					{/if}
				</td>
			</tr>
			<tr>
				<th>Germplasm PUI</th>
				<td>
					{#if $germplasm.germplasmPUI}
						{$germplasm.germplasmPUI}
					{/if}
				</td>
			</tr>
			<tr>
				<th>Germplasm Preprocessing</th>
				<td>
					{#if $germplasm.germplasmPreprocessing}
						{$germplasm.germplasmPreprocessing}
					{/if}
				</td>
			</tr>
			<tr>
				<th>Institute</th>
				<td>
					{#if $germplasm.instituteCode}
						{$germplasm.instituteCode} - {$germplasm.instituteName}
					{/if}
				</td>
			</tr>
			<tr>
				<th>Pedigree</th>
				<td>
					{#if $germplasm.pedigree}
						{$germplasm.pedigree}
					{/if}
				</td>
			</tr>
			<tr>
				<th>Seed Source</th>
				<td>
					{#if $germplasm.seedSource}
						{$germplasm.seedSource}
						{#if $germplasm.seedSourceDescription}- {$germplasm.seedSourceDescription}{/if}
					{/if}
				</td>
			</tr>
			<tr>
				<th>Species</th>
				<td>
					{#if $germplasm.species}
						{$germplasm.species}
						{#if $germplasm.speciesAuthority}({$germplasm.speciesAuthority}){/if}
					{/if}
				</td>
			</tr>
			<tr>
				<th>Storage Types</th>
				<td>
					{#if $germplasm.storageTypes}
						<ul>
							{#each $germplasm.storageTypes as storageType}
								<li>{storageType.code} - {storageType.description}</li>
							{/each}
						</ul>
					{/if}
				</td>
			</tr>
			<tr>
				<th>Subtaxa</th>
				<td>
					{#if $germplasm.subtaxa}
						{$germplasm.subtaxa}
						{#if $germplasm.subtaxaAuthority}({$germplasm.subtaxaAuthority}){/if}
					{/if}
				</td>
			</tr>
			<tr>
				<th>Synonyms</th>
				<td>
					{#if $germplasm.synonyms}
						{#each $germplasm.synonyms as synonym, i}
							{synonym.synonym}
							{#if i < $germplasm.synonyms.length - 1},
							{/if}
						{/each}
					{/if}
				</td>
			</tr>
			<tr>
				<th>Taxons Identifiers</th>
				<td>
					{#if $germplasm.taxonIds}
						{#each $germplasm.taxonIds as taxonId, i}
							{taxonId.sourceName}:{taxonId.taxonId}
							{#if i < $germplasm.taxonIds.length - 1},
							{/if}
						{/each}
					{/if}
				</td>
			</tr>
		</table>
	</div>
</section>

<style>
	section {
		padding: 0 1em;
		border: 1px solid black;
	}
	.table-container {
		padding: 0 1em 1em;
	}
    table {
        width: 100%;
        border-collapse: collapse;
    }
    tr {
        border-bottom: 1px solid lightgrey;
    }
    th {
        text-align: left;
    }
    ul {
        list-style-type: none;
        padding-left: 0;
    }
    li {
        margin-bottom: 0.5em;
    }
    a {
        text-decoration: none;
    }
    a:hover {
        text-decoration: underline;
    }
    h1 {
        margin: .5em;
    }
</style>
