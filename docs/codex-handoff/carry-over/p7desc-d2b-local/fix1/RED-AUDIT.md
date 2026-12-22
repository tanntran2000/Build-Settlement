# Fix-1 RED

At 0c57d0d6, only the released tests patch was applied. No build ran at RED. Exactly 2 failed and 32 passed (34), exit 1. Both D2_Y10 failures are retained warning rows for the cancelled NPC. One compares [null, null, []]; one expects only the other NPC warning. The other 32 cases already pass because D2b is implemented at the released base. No fixture, timeout or threshold changed. See RED-results.json and runner/fix1-red.txt.
