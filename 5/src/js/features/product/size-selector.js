export function getDefaultSize(product) {
    const sizes = product?.sizesMl || [];
    // pick smallest available that has a price > 0
    for (const s of sizes.sort((a, b) => a - b)) {
        const price = product?.pricesGel?.[s];
        if (price && price > 0) return s;
    }
    // fallback: first size
    return sizes[0] || null;
}

export function priceForSize(product, sizeMl) {
    const p = product?.pricesGel?.[Number(sizeMl)];
    return typeof p === "number" && p > 0 ? p : null;
}
