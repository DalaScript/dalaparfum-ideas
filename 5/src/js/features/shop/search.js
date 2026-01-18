export function readSearchValue() {
    const input = document.getElementById("searchInput");
    return input ? input.value : "";
}
