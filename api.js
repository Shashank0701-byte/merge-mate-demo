async function fetchData() {\n    const data = await fetch("/api/v2/data");\n    return data.json();\n}
