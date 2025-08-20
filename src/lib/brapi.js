export async function getGermplasm(serverConfig, germplasmDbId) {
	let headers = new Headers();
	if (serverConfig.authorization) {
		headers.append('Authorization', serverConfig.authorization.toString());
	}
	let prefix = getVersionPrefix(serverConfig.brapiVersion);
	const response = await fetch(
		serverConfig.baseURL + prefix + '/germplasm?germplasmDbId=' + germplasmDbId,
		{
			headers
		}
	);
	const data = await response.json();
	return data.result.data;
}

export async function getObservationUnits(serverConfig, germplasmDbId) {
	let headers = new Headers();
	if (serverConfig.authorization) {
		headers.append('Authorization', serverConfig.authorization.toString());
	}
	let prefix = getVersionPrefix(serverConfig.brapiVersion);
	const response = await fetch(
		serverConfig.baseURL + prefix + '/observationunits?germplasmDbId=' + germplasmDbId,
		{
			headers
		}
	);
	const data = await response.json();
	return data.result.data;
}

function getVersionPrefix(brapiVersion) {
	if (brapiVersion.includes('v2')) return '/brapi/v2';
	else return '/brapi/v1';
}
