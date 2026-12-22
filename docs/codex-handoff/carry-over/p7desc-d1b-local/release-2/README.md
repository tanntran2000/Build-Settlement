Release 2 ended in HOLD at committed head 73fc2d05236ae49373d0367765bf58d9a475b289. Start with REPORT.md and RESULTS.json, then runner/d1b-gates.txt and runner/HOLD.txt.

This folder is the delivery payload for add/overwrite relay to carry-over/p7desc-d1b-local/release-2/. package-hold.mjs collected the observed HOLD evidence; it ran no test, build or product edit. package-delivery.mjs is an unexecuted draft for a successful delivery; its template is not an observed outcome. The shared runner is copied byte-for-byte; its hash is in RESULTS.json.

FINAL.patch is the base-to-head patch except the already-relayed immutable generator-v18.json. That file and RED.patch are deliberately omitted by the Release 2 brief. All prior artifacts and both historical HOLD.txt files remain in place. runner/tested-head.json identifies the committed head; remote-refs.txt records that the feature ref was absent at packaging time.

SHA256SUMS.txt covers every other delivery file. Every file is below 5,000,000 bytes. No trace.zip or repeated snapshot is included. No PR was opened and no push was attempted.