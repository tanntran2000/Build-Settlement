# File thêm so với files.tsv đã duyệt

| File | Lý do / alternative |
|---|---|
| `packages/content/package.json` | Clarification 2 yêu cầu đúng một cờ sideEffects:false; không có alternative đáp ứng yêu cầu nếu bỏ file. |
| `packages/core/package.json` | Clarification 2 yêu cầu đúng một cờ sideEffects:false; không có alternative đáp ứng yêu cầu nếu bỏ file. |
| `packages/core/src/__tests__/camp-clarifications.test.ts` | RED được brief yêu cầu; nếu bỏ thì mất chứng minh regression. |
| `packages/core/src/camp/worn-out.ts` | Clarification 4 yêu cầu leaf helper chung; bỏ file sẽ giữ các bản sao hoặc kéo import cycle qua camp rules. |
| `packages/persistence/package.json` | Clarification 2 yêu cầu đúng một cờ sideEffects:false; không có alternative đáp ứng yêu cầu nếu bỏ file. |
| `packages/simulation/package.json` | Clarification 2 yêu cầu đúng một cờ sideEffects:false; không có alternative đáp ứng yêu cầu nếu bỏ file. |
| `packages/simulation/src/__tests__/camp-guard-provenance.test.ts` | RED được brief yêu cầu; nếu bỏ thì mất chứng minh regression. |
