<script>
    import { observationunits } from '../stores/brapi';

    let displayedKeys = ['observationUnitName', 'locationName', 'programName', 'studyName', 'trialName', 'treatments'];
</script>

<table>
    <thead>
        {#if $observationunits.length > 0}
        <tr>
            {#each Object.keys($observationunits[0]).filter((key)=>{return displayedKeys.includes(key)}) as key}
            <th>{key.replace(/([A-Z])/g, ' $1').trim().replace(/^\w/, c => c.toUpperCase())}</th>
            {/each}
        </tr>
        {/if}
    </thead>
    <tbody>
            {#each $observationunits as observationUnit}
            <tr>
                {#each Object.keys(observationUnit).filter((key)=>{return displayedKeys.includes(key)}) as key}
                {#if key === 'treatments'}
                <td>
                    {#if observationUnit[key]}
                    {#each observationUnit[key] as treatment}
                    {treatment.factor}: {treatment.modality}
                    {/each}
                    {/if}
                </td>
                {:else if key === 'observationUnitName'}
                <td>{observationUnit[key]?observationUnit[key]:observationUnit['observationUnitDbId']}</td>
                {:else if key === 'studyName'}
                <td>{observationUnit[key]?observationUnit[key]:observationUnit['studyDbId']}</td>
                {:else}
                <td>
                    {#if observationUnit[key]}
                    {observationUnit[key]}
                    {/if}
                </td>
                {/if}
                {/each}
            </tr>
            {/each}
    </tbody>
</table>

<style>
    table {
        width: 100%;
        border-collapse: collapse;
    }

    th, td {
        border: 1px solid black;
        padding: 0.5em;
    }

    th {
        text-align: left;
    }
</style>