// The repository's own Vitest settings, with scene.enabled read as true. No file of the checkout changes.
export default { root: '/home/user/haven-c15',
  plugins: [{ name: 'scenes-on', enforce: 'pre', transform(code, id) {
    if (!id.split('?')[0].endsWith('/core/src/data/npc-lipstick.json')) return;
    const next = code.replace('"enabled": false', '"enabled": true'); if (next === code) throw Error('switch not found'); return next; } }],
  test: { include: ['packages/**/*.test.ts'], exclude: ['tests/e2e/**', 'node_modules/**', 'dist/**'] } };
