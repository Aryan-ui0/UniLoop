// Used by run-server.bat: exits with code 1 if any package listed in the
// root, server or client package.json is not installed yet (for example
// after pulling a version that added a new package), so the batch file
// knows it has to run "npm run install-all".
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const missing = [];

for (const folder of [".", "server", "client"]) {
    const dir = path.join(root, folder);
    const pkg = JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8"));
    const names = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies });

    for (const name of names) {
        if (!fs.existsSync(path.join(dir, "node_modules", name, "package.json"))) {
            missing.push(path.join(folder, name));
        }
    }
}

if (missing.length > 0) {
    console.log("  [..] Missing packages: " + missing.join(", "));
    process.exit(1);
}
