export function basePath() {
    // If you're inside /pages/shop/, you need ../../ to reach /src/
    // If you're inside /pages/, you need ../ to reach /src/
    const path = window.location.pathname.replace(/\\/g, "/");
    return path.includes("/pages/shop/") ? "../../" : "../";
}

export function pageHref(relativeFromSrcPages) {
    // relativeFromSrcPages example: "pages/shop/index.html"
    // returns like "../pages/shop/index.html" or "../../pages/shop/index.html" depending on depth
    return basePath() + relativeFromSrcPages;
}
