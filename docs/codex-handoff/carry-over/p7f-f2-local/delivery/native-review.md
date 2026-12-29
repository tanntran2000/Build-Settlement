# Fresh read-only review

Head 14e4e11ec91905d95e859ff20d5eca738fc83f87. No Critical or Important findings. Ordinary RNG calls remain equivalent; replay overrides the environment; preview cache retains its session key across worker drafts; Captain selection stays within four rows and preserves Security. Source and artifact reads only, no tests/builds by the reviewer. Reviewer diff --check exit 0.

Minor (deferred): PostTeam.svelte:47 has an empty selected-row paragraph if a draft points to a post removed by replacement. This is an existing stale-draft edge beyond the newly specified valid/full-row cases. No speculative copy or lifecycle change is added to this release. Cost if left: that stale draft has no repeated text until it is changed or refused by the command. The normal free/full selected rows are covered by the new browser test.
