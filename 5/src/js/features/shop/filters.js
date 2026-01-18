export function buildBrandOptions(products) {
    const brands = Array.from(new Set(products.map(p => p.brand))).sort((a, b) => a.localeCompare(b));
    return ["all", ...brands];
}

export function buildSizeOptions(products) {
    // Only show sizes that exist at least once
    const sizes = new Set();
    products.forEach(p => (p.sizesMl || []).forEach(s => sizes.add(s)));
    const sorted = Array.from(sizes).sort((a, b) => a - b);
    return ["all", ...sorted];
}

export function applyFilters(products, {
    query,
    brand,
    size
}) {
    const q = (query || "").trim().toLowerCase();

    return products.filter(p => {
        const matchesQuery = !q ||
            (p.name?.en || "").toLowerCase().includes(q) ||
            (p.name?.ka || "").toLowerCase().includes(q) ||
            (p.brand || "").toLowerCase().includes(q);

        const matchesBrand = !brand || brand === "all" || p.brand === brand;

        const matchesSize = !size ||
            size === "all" ||
            (p.sizesMl || []).includes(Number(size));

        return matchesQuery && matchesBrand && matchesSize;
    });
}
