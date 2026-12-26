# Installed animation skills

Installed for this project on 2026-12-22. These are agent instructions,
references, templates and helper files, not website runtime dependencies.
OpenCode V2 discovers them from `.opencode/skills/`.

| Source | Commit | Skills | Local location |
| --- | --- | ---: | --- |
| [Emil Kowalski](https://github.com/emilkowalski/skills) | `82d613b20ae1ef6e8c1951232d8f8edabf784f95` | 23 | `skills/emil/` |
| [Official GSAP](https://github.com/greensock/gsap-skills) | `aed9cfd3277740755f6bfc1155c7aa645403b760` | 8 | `skills/greensock/` |
| [iArt motion skills](https://github.com/iart-ai/motion-skills) | `eaa73411fc299ef205c89ada88f0d74f018378d1` | 10 | `skills/iart/` |
| [cth9191/animate](https://github.com/cth9191/animate) | `7e5eb56feb2dd573f890e1b7b34748af43d58263` | 1 | `skills/cth9191-animate/` |
| [Artem animation skills](https://github.com/artemnovitckii/claude-animation-skills) | `e225238a715e5533c0c8f1579eb159a2b849760a` | 16 | `skills/artem-animation/skills/` |

## Installation boundaries

- 58 skills, 326 files; copied file contents are unchanged from the pinned sources.
- `.opencode/animation-skills.lock.json` records every installed file's
  SHA-256, source path, source commit and skill entry point.
- Upstream install/setup/render scripts were not executed. Global OpenCode
  settings, app files, `package.json` and `package-lock.json` were not changed.
- The existing application has GSAP `3.14.2` and `@gsap/react` `2.1.2`.
  ScrollToPlugin, ScrollTrigger, CustomEase, Physics2DPlugin, DrawSVGPlugin
  and SplitText resolve from that installation; no extra runtime is needed.
- Skill-file installation is complete. Video rendering environments are
  **not provisioned or tested**: no ffmpeg, Remotion/HyperFrames setup,
  voice-model downloads or local iArt studio setup was performed.
- Optional cross-pack references, such as iArt's separate `soundtrack`
  skill, are not included in the requested five repositories.
- Artem's shared `kit/` retains its expected position relative to `skills/`.
  Its toolchains have platform-specific requirements; copying its instructions
  does not establish Windows rendering compatibility.
- OpenCode uses the directory-derived ID `cth9191-animate` for the canvas-video
  skill, avoiding a collision with Emil's `animate`. Its upstream display name
  remains `animate`. Other IDs retain their upstream directory names.

## Relevant skills for this website

- `choreograph`: one entrance owner, overlap instead of queues, interruption.
- `gsap-plugins`: ScrollToPlugin and the existing footer physics.
- `gsap-scrolltrigger`: scroll-linked progress and optional section motion.
- `gsap-react`: scoped `useGSAP`, `contextSafe`, explicit native-listener cleanup.
- `gsap-performance`: restrained transforms and reusable pointer tweens.
- `motion-art-direction`, `animation-principles`: coherent motion language.

The cth9191 and Artem packs primarily produce offline animation/video assets.
They are installed for reference and optional future artwork, not selected
as the site's navigation system.

The project-local GSAP, Emil and iArt skills were successfully loaded through
OpenCode after installation. Skills marked `disable-model-invocation` upstream
remain installed but are not automatically advertised.

## Proposed next work

Editorial Flow was selected and implemented; the existing footer was kept
unchanged. See [motion-options.md](motion-options.md) for design history,
[editorial-flow-qa.md](editorial-flow-qa.md) for validation, and
[component-opportunities.md](component-opportunities.md) for optional additions
awaiting selection. Portfolio edits remain uncommitted; nothing was pushed
or deployed.

Discovery reference: <https://opencode.ai/docs/skills>
