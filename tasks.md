# Tasks

## Backlog
- [ ] the selectors on the right should react on usage of the arrow up and down keys to navigate through the entries.
- [ ] it should be possible to download multiple files in parallel and the UI should show the download indicator on all files that are currently downloading

## In Progress

## Done
- [x] **Docs:** `requirements.md` and `tasks.md` describe the initial selection step as picking "a cluster," but the app's actual domain term (per `CONTEXT.md`) is Context — a Cluster is a property of a Context, not the thing selected. Update the wording in both docs.
- [x] **Docs:** README.md's "IPC Channels" table lists "Direction" as "main → renderer" for every channel, but the actual flow is renderer → main via `ipcRenderer.invoke`. Fix the table.
- [x] **Docs:** README.md's documented `ErrorCode` list is stale — it's missing `INVALID_PATH` and is ordered differently from `src/shared/types/errors.ts`. Sync it.
- [x] **Improvement:** 6 of 14 `ErrorCode` members (`KUBECONFIG_NOT_FOUND`, `CONTAINER_NOT_FOUND`, `FILE_NOT_FOUND`, `PERMISSION_DENIED`, `NETWORK_ERROR`, `TIMEOUT`) are never actually constructed by `AppError.fromError()`'s substring classifier and always resolve to `UNKNOWN_ERROR` instead. Either wire them up at their real throw sites (e.g. a timeout should produce `TIMEOUT`, a denied `ls`/`cat` should produce `PERMISSION_DENIED`) or remove them from the enum and README.
- [x] **Code Quality:** Remove or actually use the dead types in `src/shared/types/api.ts` (`ApiResponse<T>`, `PageInfo`, `ConnectionStep`) — none are referenced anywhere outside their own declarations.
- [x] **Code Quality:** De-duplicate the hand-maintained type definitions in `electron/kubernetes.ts` and `src/shared/types/kubernetes.ts` (`ContextInfo`, `NamespaceInfo`, `PodInfo`, `PodVolumeMount`, `PodContainerDetail`, `PodDetails`, `FileEntry`) — they've already drifted: `NamespaceInfo.status`/`creationTimestamp`, `PodInfo.node`/`creationTimestamp`/`restartCount`, and `FileEntry.permissions`/`owner`/`group` are declared renderer-side but never populated by any electron-side mapper.
- [x] **Code Quality:** Remove the legacy `src/hooks/{useKubeConfig,useNamespaces,usePods,useFileSystem}.ts` and the `src/types/index.ts` re-export shim — both are superseded by `src/features/**/hooks` and `src/shared/types` and are not imported anywhere.
- [x] **Bugfix:** `FileExplorer.tsx` imports `saveAndDownload`/`saveAndDownloadPodLogs` from `src/utils/api.ts`, which is explicitly labeled "legacy... kept for backward compatibility." This violates the CLAUDE.md rule that components must go through `KubernetesService`, not `window.electronAPI` directly. Route it through `KubernetesService` instead.
- [x] The yellow status is also unreadable in the light mode, use a darker one.
- [x] allow to filter the context list and the namespace list as well
- [x] The green in the status is hard to read on a light theme. Use a darker green in the light theme.
- [x] as a user i want to have thw mount information in a foldable element with the name Mounts.
- [x] As a user i want to have the pod details overlay resizable. 
- [x] Include mount information into the pod details to know which files and folders are from "outside"
- [x] as a user i want to have a button to download the pod log and save it as file. The suggested name of the logfile should be the pods name plus the date and time in the format (year-month-day-houre-minute) and the file ending ".log"
- [x] As a user i want to see more information about the selected pod. Introduce a overlay window that can be triggered by a information button and that shows the main information about the selected pod.
- [x] As a user i want to select the container as well if there are multiple containers in a pod.
- [x] Add tar-based download fallback (like `kubectl cp`) for minimal Linux containers without cat/cmd
- [x] List files in minimal Linux containers via additional fallbacks (find, busybox) and document that distroless/scratch images (e.g. CoreDNS) have no tools to exec
- [x] before trying windows cmd try alternatives to ls, because it may be a linux container without ls
- [x] As a user i want to have a refresh button on all drop down components
- [x] As a user i want to have a refresh button instead of a refresh text
- [x] As a user i want to have a refresh button on the file list to renew the list without changing the pod and navigating to the selected folder again
- [x] remove es-lint and linting from project as it is not supported in typescript 7
* [x] The deployment build should generate an additional license file that contains all the liceneses of the dependencies. The file should always be up to date to the dependencies when the deployment is build.
* [x] Make a more modern looking UI. Use subtle gradients.
* [x] **Improvements:** show application version in the ui next to license information
* [x] **Security:** Harden kubectl input validation to block malformed context, namespace, pod, and container identifiers.
* [x] **Security:** Sanitize container paths before executing kubectl list/download commands to prevent traversal-style access.
* [x] **Security:** Enable Electron sandboxing for the main browser window to reduce renderer-process attack surface.
* [x] **Robustness:** Add a safe renderer-side fallback for the Electron bridge so the app no longer crashes when the preload API is unavailable outside a native Electron runtime.
* [x] **Tests:** Add regression tests for Kubernetes identifier validation, container path sanitization, and the Electron fallback behavior.
* [x] **Quality:** Verify linting, tests, and the production build after the latest hardening changes.
* [x] **Documentation:** Document the new security hardening measures in the README, architecture notes, and requirements.
* [x] **Feature:** remember the last selections in context and namespace and make it persistent over restarts
* [x] **Feature:** Add a 'Select Context' and 'Select Namespace' item in the list and this should be selected first, to avoid connecting to a non existing context or namespace
* [x] **Improvement:** the height of the pod list should use the complete space to support long list of pods
* [x] **Improvement:** Write the log output on every start into an empty file output.log.
* [x] **BugFix:** Update GitHub Actions to use latest versions to avoid Node.js 20 deprecation warnings
* [x] **Improvements:** replace ☸️ with icon.svg
* [x] **Improvement:** Add MIT license to the project
* [x] **Improvement:** Use the icon.svg as icon in the application and as app icon in the OS
* [x] **BugFix:** The error dialogs content section must be scrollable as the text might be too long and the buttons are not visible any more if the screen is too small
* [x] **Bugfix:** The Drop Down looks a bit odd as the left side of thd Drop Down List has a thicker border than the right side
* [x] **Feature 12:** Theme should be selectable via Drop Down
* [x] **Feature 11:** Add a darcula like theme
* [x] **Improvement:** Wrap top-level components with ErrorBoundary to catch render errors gracefully.
* [x] **Tests:** Add component tests (FileExplorer, ContextSelector, NamespaceSelector, PodSelector, ErrorDialog, ThemeToggle, ErrorBoundary) – 10 test files, 104 tests.
* [x] **Feature 10:** Toggle between dark mode and light mode.
* [x] **Feature 9:** Make the sidebar resizable.
* [x] **Feature 8:** Support downloading files from both Linux and Windows pods.
* [x] **Bugfix:** `kubectl cp` "one of src or dest must be a local file specification" error.
* [x] **Improvement:** Add log outputs to all kubernetes functions for debugging.
* [x] **Feature 7:** As a user I want to have an error dialog if some error happens.
* [x] **Feature 6:** As a user I want to download a file from the pod.
* [x] **Feature 5:** As a user I want to navigate through the filesystem like in a file explorer.
* [x] **Feature 4:** As a user I want to see the filesystem of the pod like a file explorer.
* [x] **Feature 3:** As a user I want to select a pod from the available pods in the namespace.
* [x] **Feature 2:** As a user I want to select a namespace from the available namespaces in the context.
* [x] **Feature 1:** As a user that has a kubernetes config on my computer, i want to select a context from the config.
* [x] **Init:** Create an Electron project with git support and a typical .gitignore file.
