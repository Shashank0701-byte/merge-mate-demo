async function fetchData() {
    // This is the legacy data fetching method
    // Conflict: Merged with new async data fetching method
    const isLegacy = false; // Check for legacy mode flag 
    if(isLegacy){
        return "Fetching old data from cache...";
    } else {
        try {
            const data = await fetch("/api/v2/data");
            if (!data.ok) { // Handle HTTP errors
                throw new Error(`HTTP error! status: ${data.status}`);
            }
            return await data.json();
        } catch (error) {
            console.error('Error fetching data:', error);
            //Consider fallback mechanism here for better error handling
            return null; // Or throw error, depending on your error strategy.
        }
    }
}
