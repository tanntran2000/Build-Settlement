import { edit, note } from './edit.mjs';
edit('packages/simulation/src/__tests__/npc-interaction-imports.test.ts', text => text.replace(/import \{([^}]+)\} from '@haven\/core\/testing\/npcs';/, (_, names) => "import { " + [...new Set(names.split(',').map(name => name.trim()))].join(', ') + " } from '@haven/core/testing/npcs';"));
note('Script typing correction: addImport appended withoutV21 twice in npc-interaction-imports.test.ts. Removed the duplicate name; no expectation or runtime behavior changed. Preflight lint passed; typecheck rerun follows.');
