export default async function getRandomQuote() {
	try {
		const res = await fetch(
			"https://api.api-ninjas.com/v2/randomquotes?categories=success,wisdom",
			{
				headers: {
					"X-Api-Key": "QeHwb9rs833gtvLXPABNRg==D6KOrbwtwnwUtGCt",
				},
			}
		);

		if (!res.ok) {
			throw new Error(`HTTP error! status: ${res.status}`);
		}

		// Properly await the JSON parsing
		const data = await res.json();
		return data;
	} catch (error) {
		console.error("Error fetching quote:", error);
		throw error;
	}
}
