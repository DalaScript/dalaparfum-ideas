import {
    mountHeaderFooter
} from "./ui.js";

mountHeaderFooter().catch(err => {
    console.error("Failed to mount header/footer. If using file://, run a local server.", err);
});
