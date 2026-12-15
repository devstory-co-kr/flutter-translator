# [Change Log](http://keepachangelog.com/)

All notable changes to the [flutter-translator extension](https://marketplace.visualstudio.com/items?itemName=DevStory.flutter-translator) will be documented in this file.

## [2.7.0] - 26.12.15

### Added

- `ARB - Check` now reports keys whose source value changed since the last translation, keys missing from the translation history (with a `Keep current translation` action that records the current source value in the history), and keys that exist only in a target ARB file (with a `Delete` action) — the same cases `ARB - Translate` updates or deletes.
- Add the `keep_translation` and `delete_unused_keys` Claude Code MCP tools. `start_translation` returns the previous source and the current translations for an edited source string, so Claude keeps the translations of a minor edit and re-translates a change of meaning, and `list_targets` lists the unused keys of each target ARB file.

## [2.6.5] - 26.10.26

### Fixed

- Fix the Claude Code MCP ARB tools (`list_targets`, `start_translation`) ignoring edited source strings: a key whose source value changed since the last translation is now detected as untranslated in every target language, using the same history file as `ARB - Translate`. Finished keys are recorded in the history.

## [2.6.4] - 26.07.14

### Fixed

- Fix the MCP bridge discovery file being written into `<workspace>/.vscode/flutter-translator/`: it now lives in the per-user tmp dir, named after a hash of the workspace path, so the extension never creates files inside user projects. Leftover files from older versions are cleaned up automatically.

## [2.6.3] - 26.07.13

### Added

- Add changelog (store release notes) translation through the bundled Claude Code MCP server (`start_changelog_translation`, `finish_changelog_translation`, `check_changelog_translations` tools), translating the current build number's changelog into every store locale with store length limits enforced.

### Fixed

- Fix the extension creating `.vscode/flutter-translator` files in workspaces that never use it: the MCP bridge now auto-starts only in workspaces already using the extension, and the history file is created lazily on first write. The `Register Claude Code MCP` command still starts the bridge for first-time workspaces without a reload.
- Add a nested `.gitignore` so the per-session `mcp-bridge.json` (port and token) is never committed.

## [2.6.2] - 26.07.05

### Added

- Add IAP translation through the bundled Claude Code MCP server (`list_iap_targets`, `start_iap_translation`, `finish_iap_translation`, `check_iap_translations` tools), reusing the extension's IAP services for config, validation, and file writing.
- Add Android plan `benefits` translation and validation (each benefit up to 40 chars, up to 4 benefits per plan).
- Add untranslated-locale detection to the `IAP - Check` command and to `check_iap_translations`.
- Add support for IAP plan files placed in subfolders under `in_app_purchases`.

## [2.6.1] - 26.06.30

### Fixed

- Fix `Register Claude Code MCP` command to overwrite the existing MCP server entry, keeping the server path current after extension updates.

## [2.6.0] - 26.06.15

### Added

- Add `Register Claude Code MCP` command to translate ARB files with Claude Code (using your Claude subscription) through a bundled MCP server.
- Add `ARB - Cache update` command to overwrite or create the translation cache from local ARB files.

## [2.5.1] - 26.04.27

### Added

- Add iOS subscription group support in `IAP - Translate` command.
- Add iOS subscription group validation in `IAP - Check` command.

## [2.5.0] - 26.04.24

### Added

- Add `IAP - Translate` command.
- Add `IAP - Check` command.

### Fixed

- Fix incorrect path resolution on Windows by using uri.fsPath.

## [2.4.9] - 24.06.03

### Added

- Add `Changelog - Rename` command.

## [2.4.7] - 24.04.15

### Changed

- Change Dogri language text direction to LTR.

## [2.4.6] - 24.04.13

### Added

- Add logic to check whether ARB parameter names match.
- Add translation option.

### Fixed

- Fix Languages incorrectly declared as LTR to RTL.

## [2.4.5] - 24.03.29

### Added

- Add `Changelog - Delete` command.

## [2.4.4] - 24.03.23

### Updated

- Update not to save cache when translating text.

## [2.4.2] - 24.03.17

### Fixed

- Fix the url files can be selected when translating meatadata.

### Changed

- Change default cache application to off when text translating.

## [2.4.1] - 24.03.15

### Added

- Add batch to ARB translation.
- Add encoding function for HTML tags and parentheses.

## [2.4.0] - 24.03.14

### Added

- Add `Translation - Use Cache` command.
- Add re-translation function when checking ARB
- Add translation batch.

### Updated

- Update to ignore case in string translation exclusions and make exclusions even for substrings.
- Update to change the encoding key and retry if the number of encodings does not match after translation.
- Improve translation performance by adding translation evaluation function.

## [2.3.3] - 24.03.13

### Added

- Add `Google Translation - Open Web` command.

## [2.3.2] - 24.03.13

### Updated

- Update to check exclusion keywords starting from longest length.
- Update to handle translation exclusions by cutting strings based on spacing.

## [2.3.0] - 24.03.13

### Added

- Add `Translation - Exclude` command.
- Add `translationConfig.exclude` configuration.
- Add line break symbol count check logic to ARB check command.
- Add retranslate all items option to ARB check command.

### Updated

- Update to check whether translation exceptions apply when checking ARB and Metadata.

### Deleted

- Delete paid translation feature.

## [2.2.1] - 24.02.27

### Updated

- Update to select a language when accessing files that languages are not verified.

## [2.2.0] - 24.02.27

### Added

- Add `Text - Translate` command.

## [2.1.5] - 24.02.27

### Changed

- Change the source ARB file path input method.

### Fixed

- Fix config updates to be processed synchronously.

## [2.1.4] - 24.02.24

### Fixed

- Fix text direction for `Amharic(LTR)`, `Arabic(RTL)`, and `Yiddish(RTL)`.

## [2.1.3] - 24.02.20

### Added

- Add `Metadata - Delete` command.
- Add `LTR` & `RTL` indication when translating metadata.

## [2.1.2] - 24.02.20

### Added

- Add `metadataConfig.exclude` configuration.
- Add `changelogConfig.exclude` configuration.

## Changed

- Rename `xcodeConfig.custom` configuration to `xcode.projectLanguageCode`.

## [2.1.0] - 24.02.19

### Added

- Add `Xcode Strings - Translate` command.

## [2.0.0] - 24.02.13

### Changed

- Change extension name from `arb-translator` to `flutter-translator`
- Change configuration.
  - When updating, settings from version 1.3.11 will be automatically migrated.
  - Instead of `targetLanguageCodeList`, the target language for translation is detected by the list of files that accompany the `sourceARB` file.

### Added

- Add `Metadata - Create` command.
- Add `Metadata - Translate` command.
- Add `Metadata - Check` command.
- Add `Metadata - Open` command.
- Add `Changelog - Create` command.
- Add `Changelog - Translate` command.
- Add `Changelog - Check` command.
- Add `Changelog - Open` command.

## Removed

- Remove `Initialize` command.
- Remove `Configure Target Language Code` command.
- Remove `targetLanguageCodeList` from configuration.
- Remove `validateLanguageCodeList` from configuration.

## [1.3.11] - 24.01.30

### Updated

- Update to create @@locale during translation if it does not exist.
- Update to check the existence of @@locale.

## [1.3.10] - 24.01.29

### Fixed

- Fix an invalid url encoding problem.

## [1.3.8] - 24.01.24

### Updated

- Update to validate `Change Arb Keys` command.

## [1.3.6] - 24.01.24

### Updated

- Update `Change key` command to support multiple changes.
- Update `Delete key` command to support multiple deletion.

## [1.3.5] - 24.01.23

### Added

- Add `Delete key` command.

### Updated

- Update history when key changings.

## [1.3.4] - 24.01.23

### Added

- Add `Change key` command.

## [1.3.3] - 24.01.23

### Added

- Add `validateLanguageCodeList` setting.

## [1.3.2] - 24.01.18

### Added

- Add notification of progress in translation.

### Updated

- Update logic for inspecting settings in the `Upload To Google Sheet` command.

## [1.3.1] - 24.01.18

### Added

- Add `googleSheet.uploadLanguageCodeList` setting.
- Add `Open Google Sheet` command.

## [1.3.0] - 24.01.18

### Added

- Add `Upload To Google Sheet` command.

## [1.2.1] - 24.01.14

### Removed

- Remove unused HTML files.

### Fixed

- Fix command not found issue by adding a dependency.

## [1.2.0] - 24.01.14

### Added

- Add `Decode All HTML Entities` command.
- Add a check for the decoding HTML entities to the `Validate Translation` command.
- Add eslint-watch.

## [1.1.1] - 24.01.12

### Updated

- Update preview picker UI.

### Fixed

- Fix `Validation Translation` command broken issue.

## [1.1.0] - 24.01.12

### Added

- Add validation result preview.

### Updated

- Update quick pick UI.

### Fixed

- Fix the highlight remaining issue.

## [1.0.0] - 24.01.12

### Added

- Add `Initialize` command.
- Add `Translate` command.
- Add `Translation Preview` command.
- Add `Validate Translation` command.
- Add `Exclude Translation` command.
- Add `Configure Target Language Code` command.
- Add `customArbFileName` setting to customize arb file name.
- Add translation caching feature.

## [0.1.15] - 24.01.03

### Updated

- Update Chinese arb name from "zh_Hans" and "zh_Hant" to "zh_CN" and "zh_TW".

## [0.1.14] - 24.01.03

### Fixed

- Replace "&#39;" to "'".

## [0.1.13] - 24.01.03

### Updated

- Update Hebrew arb name from "iw" to "he".

## [0.1.12] - 24.01.02

### Updated

- Update Chinese arb name from "zh_CN" and "zh_TW" to "zh_Hans" and "zh_Hant".

## [0.1.11] - 24.01.02

### Updated

- Update Meiteilon arb name from "mni_Mtei" to "mni".

## [0.1.10] - 23.12.29

### Rmoved

- Filipino & Tagalog deduplication

## [0.1.9] - 23.12.29

### Fixed

- Fix so that keys containing "@" are not translated when arb file is first created.

## [0.1.8] - 23.12.27

### Added

- Support html tag.

## [0.1.7] - 23.12.19

### Added

- Support line break.
