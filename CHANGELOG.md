# Changelog

All notable commit-by-commit progressions for this project are documented in this file (most recent first).

---

## [e6e9921] - 2026-12-31 15:03:03 IST

- **Progression**: `c3b10f3` --> `e6e9921`
- **Old Commit Hash**: `c3b10f3`
- **New Commit Hash**: `e6e9921`
- **Timestamp (IST)**: `2026-12-31 15:03:03 IST`
- **Commit Message**: `polish application UI and settings`

### Progression Summary
Rebuilt the student Profile screen with real stars, completed levels and earned badges.
Added persisted sound, music, animation and theme preferences plus account details.
Applied consistent responsive spacing, polished settings controls and a working Forgot Password action.

### Keylogger Report
The latest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__12-00-16.log.
No final UI review comparison could be reconstructed reliably from the available log content.
The polish commit updated Profile, Settings, preferences and Login source files.

---

## [164ad52] - 2026-12-31 14:54:41 IST

- **Progression**: `b046e14` --> `164ad52`
- **Old Commit Hash**: `b046e14`
- **New Commit Hash**: `164ad52`
- **Timestamp (IST)**: `2026-12-31 14:54:41 IST`
- **Commit Message**: `Implement saved projects and class gallery`

### Progression Summary
Added per-student project creation, editing, saving, reopening, publishing and deletion.
Built a local class gallery with concept filters, project details, previews and likes.
Protected children's personal details by showing only usernames in public gallery cards.

### Keylogger Report
The latest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__12-00-16.log.
No projects/gallery comparison could be reconstructed reliably from the available log content.
The gallery commit added src/utils/projectStore.js and replaced project and gallery placeholders.

---

## [927d2bf] - 2026-12-31 14:47:32 IST

- **Progression**: `3e17e73` --> `927d2bf`
- **Old Commit Hash**: `3e17e73`
- **New Commit Hash**: `927d2bf`
- **Timestamp (IST)**: `2026-12-31 14:47:32 IST`
- **Commit Message**: `implemnet achievement and badge system`

### Progression Summary
Added six achievement badges with automatic unlock rules from saved student progress.
Created earned and locked badge states with requirement labels and collection totals.
Added a celebration modal for newly unlocked badges.

### Keylogger Report
The latest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__12-00-16.log.
No achievement comparison could be reconstructed reliably from the available log content.
The achievement commit added src/utils/achievements.js and the badge screen.

---

## [d286a13] - 2026-12-31 14:44:26 IST

- **Progression**: `7b5d93c` --> `d286a13`
- **Old Commit Hash**: `7b5d93c`
- **New Commit Hash**: `d286a13`
- **Timestamp (IST)**: `2026-12-31 14:44:26 IST`
- **Commit Message**: `implement student progress tracking`

### Progression Summary
Kept each student's level completion and star progress in a user-ID-specific AsyncStorage key.
Added a guard preventing progress from being stored without a signed-in student.
Connected saved progress reads and writes to the authenticated student context.

### Keylogger Report
The latest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__12-00-16.log.
No isolated-progress comparison could be reconstructed reliably from the available log content.
The progress commit updated src/utils/levelProgress.js.

---

## [2ced6cc] - 2026-12-31 14:40:28 IST

- **Progression**: `775a73a` --> `2ced6cc`
- **Old Commit Hash**: `775a73a`
- **New Commit Hash**: `2ced6cc`
- **Timestamp (IST)**: `2026-12-31 14:40:28 IST`
- **Commit Message**: `Build student progress tracking`

### Progression Summary
Replaced the progress placeholder with saved per-user level and star metrics.
Added overall progress, learning-path bars, recent activities and learned concepts.
Highlighted the student's best-performing path using actual completed-level data.

### Keylogger Report
The latest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__12-00-16.log.
No progress-screen comparison could be reconstructed reliably from the available log content.
The progress commit updated src/screens/ProgressScreen.js and level progress timestamps.

---

## [fe0597d] - 2026-12-31 14:34:28 IST

- **Progression**: `accda2e` --> `fe0597d`
- **Old Commit Hash**: `accda2e`
- **New Commit Hash**: `fe0597d`
- **Timestamp (IST)**: `2026-12-31 14:34:28 IST`
- **Commit Message**: `Implement puzzle validation and collision detection`

### Progression Summary
Added puzzle validation for destination, obstacles, collectible stars, invalid instructions and execution limits.
Stopped execution on collisions and display friendly, specific feedback in the Playground.
Required every puzzle completion condition to pass before storing a completed level.

### Keylogger Report
The latest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__12-00-16.log.
No puzzle-validation comparison could be reconstructed reliably from the available log content.
The validation commit added src/engine/puzzleValidator.js and rewired successful completion.

---

## [7410149] - 2026-12-31 13:21:52 IST

- **Progression**: `21be44c` --> `7410149`
- **Old Commit Hash**: `21be44c`
- **New Commit Hash**: `7410149`
- **Timestamp (IST)**: `2026-12-31 13:21:52 IST`
- **Commit Message**: `Implement coding execution controls`

### Progression Summary
Added RUN, STEP, PAUSE, RESET and confirmed CLEAR controls to the Coding Playground.
Animated the executor trace, highlighted active blocks and displayed execution progress.
Preserved robot and workspace state across pause, step, reset and clear actions.

### Keylogger Report
The latest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__12-00-16.log.
No execution-controls comparison could be reconstructed reliably from the available log content.
The controls commit updated the playground, executor trace and draggable block highlight.

---

## [d431d71] - 2026-12-31 13:15:46 IST

- **Progression**: `c9823be` --> `d431d71`
- **Old Commit Hash**: `c9823be`
- **New Commit Hash**: `d431d71`
- **Timestamp (IST)**: `2026-12-31 13:15:46 IST`
- **Commit Message**: `implement programming block execution engine`

### Progression Summary
Created parser, executor and movement engine modules for real block-program interpretation.
Added ordered execution, loops, conditions, function containers, invalid-instruction errors and a 250-command limit.
Replaced playground hardcoded success with puzzle evaluation based on the robot's executed program.

### Keylogger Report
The latest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__12-00-16.log.
No execution-engine comparison could be reconstructed reliably from the available log content.
The engine commit added src/engine modules and rewired the Coding Playground Run action.

---

## [df2bded] - 2026-12-31 13:10:40 IST

- **Progression**: `dc8feb8` --> `df2bded`
- **Old Commit Hash**: `dc8feb8`
- **New Commit Hash**: `df2bded`
- **Timestamp (IST)**: `2026-12-31 13:10:40 IST`
- **Commit Message**: `implemrnt drag and drop coding workspace`

### Progression Summary
Replaced ordinary toolbox clicks with touch-draggable programming blocks.
Added workspace dropping, block reordering, deletion controls and execution-order numbering.
Added nested Loop and IF / ELSE containers using Expo gesture-compatible APIs.

### Keylogger Report
The latest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__12-00-16.log.
No drag-and-drop comparison could be reconstructed reliably from the available log content.
The drag commit added DraggableProgrammingBlock and updated the Coding Playground.

---

## [dcad184] - 2026-12-31 13:03:20 IST

- **Progression**: `6db2516` --> `dcad184`
- **Old Commit Hash**: `6db2516`
- **New Commit Hash**: `dcad184`
- **Timestamp (IST)**: `2026-12-31 13:03:20 IST`
- **Commit Message**: `Create reusable programming blocks`

### Progression Summary
Added reusable interactive ProgrammingBlock components for the Coding Playground.
Centralized unique colours, icons, labels and categories for movement, loop, condition, function and control blocks.
Updated the toolbox and workspace to consume the shared block data registry.

### Keylogger Report
The latest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__12-00-16.log.
No programming-block comparison could be reconstructed reliably from the available log content.
The block commit added src/components/ProgrammingBlock.js and src/data/programmingBlocks.js.

---

## [145f0b6] - 2026-12-31 12:57:43 IST

- **Progression**: `a8beb80` --> `145f0b6`
- **Old Commit Hash**: `a8beb80`
- **New Commit Hash**: `145f0b6`
- **Timestamp (IST)**: `2026-12-31 12:57:43 IST`
- **Commit Message**: `build coding playground interface`

### Progression Summary
Built the responsive four-area Coding Playground interface for Android devices.
Added puzzle grid rendering with the robot, start, destination, obstacles and collectible stars.
Added a colourful block toolbox, coding workspace, reset/run controls and hints.

### Keylogger Report
The latest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__12-00-16.log.
No playground comparison could be reconstructed reliably from the available log content.
The playground commit updated src/screens/CodingPlaygroundScreen.js.

---

## [431908a] - 2026-12-31 12:54:24 IST

- **Progression**: `1f99af1` --> `431908a`
- **Old Commit Hash**: `1f99af1`
- **New Commit Hash**: `431908a`
- **Timestamp (IST)**: `2026-12-31 12:54:24 IST`
- **Commit Message**: `Create interactive puzzle level data`

### Progression Summary
Added 20 unique, solvable puzzle configurations across all four learning paths.
Each puzzle includes grid dimensions, positions, obstacles, stars, blocks, hints and completion rules.
The data uses varied layouts and difficulties for the Coding Playground.

### Keylogger Report
The latest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__12-00-16.log.
No puzzle-data comparison could be reconstructed reliably from the available log content.
The puzzle commit added src/data/levels.js.

---

## [404e1df] - 2026-12-31 12:49:29 IST

- **Progression**: `0ae668a` --> `404e1df`
- **Old Commit Hash**: `0ae668a`
- **New Commit Hash**: `404e1df`
- **Timestamp (IST)**: `2026-12-31 12:49:29 IST`
- **Commit Message**: `implement level selection and unlocking`

### Progression Summary
Implemented persistent level completion and star ratings for each learning path.
Locked levels until the previous level is completed and used three difficulty categories.
Added level status, rewards, completion feedback and a return-to-levels flow.

### Keylogger Report
The latest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__12-00-16.log.
No level unlocking comparison could be reconstructed reliably from the available log content.
The unlock commit added level progress storage and updated level and playground screens.

---

## [9ae46cf] - 2026-12-31 12:43:14 IST

- **Progression**: `6b31851` --> `9ae46cf`
- **Old Commit Hash**: `6b31851`
- **New Commit Hash**: `9ae46cf`
- **Timestamp (IST)**: `2026-12-31 12:43:14 IST`
- **Commit Message**: `Create level selection screen`

### Progression Summary
Created 20 level cards across Coding Basics, Loops, Conditions and Functions.
Added level titles, objectives, difficulty, star rewards and lock states.
Connected unlocked levels to the Coding Playground and path tabs to the level map.

### Keylogger Report
The latest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__12-00-16.log.
No level-selection comparison could be reconstructed reliably from the available log content.
The level commit updated src/screens/LevelSelectionScreen.js.

---

## [6b31851] - 2026-12-31 12:42:23 IST

- **Progression**: `12e4535` --> `6b31851`
- **Old Commit Hash**: `12e4535`
- **New Commit Hash**: `6b31851`
- **Timestamp (IST)**: `2026-12-31 12:42:23 IST`
- **Commit Message**: `Create programming learning paths`

### Progression Summary
Created four colourful programming learning paths with illustrations and descriptions.
Added topics, difficulty, level counts and completion percentages for every path.
Connected Start Learning actions to level selection.

### Keylogger Report
The latest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__12-00-16.log.
No learning-path comparison could be reconstructed reliably from the available log content.
The learning-path commit updated src/screens/LearningPathsScreen.js.

---

## [1606aa2] - 2026-12-31 12:39:59 IST

- **Progression**: `a79b7cf` --> `1606aa2`
- **Old Commit Hash**: `a79b7cf`
- **New Commit Hash**: `1606aa2`
- **Timestamp (IST)**: `2026-12-31 12:39:59 IST`
- **Commit Message**: `build student dashboard`

### Progression Summary
Rebuilt the student dashboard with a personalized greeting, avatar and welcome message.
Added a daily challenge, learning stats, progress display and Continue Learning action.
Added a friendly robot motivation card and six dashboard navigation cards.

### Keylogger Report
The latest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__12-00-16.log.
No dashboard comparison could be reconstructed reliably from the available log content.
The dashboard commit updated src/screens/DashboardScreen.js and preserved existing feature routes.

---

## [d05e410] - 2026-12-31 12:34:40 IST

- **Progression**: `0c00747` --> `d05e410`
- **Old Commit Hash**: `0c00747`
- **New Commit Hash**: `d05e410`
- **Timestamp (IST)**: `2026-12-31 12:34:40 IST`
- **Commit Message**: `Implement persistent authentication session`

### Progression Summary
Added a startup loading screen while AsyncStorage restores the saved session.
Logged-in users now reopen directly in the MainStack and Dashboard flow.
Stale or malformed sessions are cleared so logged-out users see the Welcome screen.

### Keylogger Report
The latest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__12-00-16.log.
No persistent-session comparison could be reconstructed reliably from the available log content.
The session commit added App startup routing and a dedicated loading screen.

---

## [8837354] - 2026-12-31 12:22:45 IST

- **Progression**: `a8de5f4` --> `8837354`
- **Old Commit Hash**: `a8de5f4`
- **New Commit Hash**: `8837354`
- **Timestamp (IST)**: `2026-12-31 12:22:45 IST`
- **Commit Message**: `create authentication local storage`

### Progression Summary
Added an AsyncStorage-backed authentication context for registration, login and logout.
Persisted registered users and the current session while preventing duplicate usernames and emails.
Connected login, registration, profile and settings to stored per-user information.

### Keylogger Report
The latest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__12-00-16.log.
No authentication storage comparison could be reconstructed reliably from the available log content.
The authentication commit added the AuthContext and wired it through Expo navigation and screens.

---

## [e1afa01] - 2026-12-31 12:15:13 IST

- **Progression**: `04ef350` --> `e1afa01`
- **Old Commit Hash**: `04ef350`
- **New Commit Hash**: `e1afa01`
- **Timestamp (IST)**: `2026-12-31 12:15:13 IST`
- **Commit Message**: `implement authentication validation`

### Progression Summary
Configured AuthStack, MainStack and BottomTab navigation for the LittleCoders app.
Added dashboard, learning, profile and settings destinations with working navigation links.
Implemented live login and registration validation with confirm-password matching and disabled submit buttons.

### Keylogger Report
The newest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__12-00-16.log.
No validation comparison could be reconstructed reliably from the available log content.
The validation commit added Expo navigation, authentication utilities and requested app screens.

---

## [eff2b51] - 2026-12-31 12:06:53 IST

- **Progression**: `2fd89cd` --> `eff2b51`
- **Old Commit Hash**: `2fd89cd`
- **New Commit Hash**: `eff2b51`
- **Timestamp (IST)**: `2026-12-31 12:06:53 IST`
- **Commit Message**: `Setup Expo React Navigation`

### Progression Summary
Converted the project shell to an Expo React Native application.
Added Expo-compatible React Navigation and native-stack route configuration.
Created Welcome, Login and Registration screens with reusable mobile components.

### Keylogger Report
The newest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__12-00-16.log.
No navigation setup comparison could be reconstructed reliably from the available log content.
The navigation commit added Expo configuration, package metadata and mobile screen files.

---

## [d756b0e] - 2026-12-31 11:54:52 IST

- **Progression**: `8186118` --> `d756b0e`
- **Old Commit Hash**: `8186118`
- **New Commit Hash**: `d756b0e`
- **Timestamp (IST)**: `2026-12-31 11:54:52 IST`
- **Commit Message**: `create login screen ui`

### Progression Summary
Created the responsive LittleCoders login screen with email or username and password fields.
Added reusable AppTextInput and AppButton components plus password visibility controls.
Connected login, registration, forgot-password and welcome-screen navigation.

### Keylogger Report
The newest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__11-30-53.log.
No login-screen comparison could be reconstructed reliably from the available log content.
The login commit was limited to the web entrypoint, styles and reusable components.

---

## [c1eae57] - 2026-12-31 11:43:42 IST

- **Progression**: `0741ab0` --> `c1eae57`
- **Old Commit Hash**: `0741ab0`
- **New Commit Hash**: `c1eae57`
- **Timestamp (IST)**: `2026-12-31 11:43:42 IST`
- **Commit Message**: `Create LittleCoders welcome screen`

### Progression Summary
Created the LittleCoders welcome experience and browser entrypoint.
Added a playful robot illustration, gradients, round cards and responsive animations.
Rendered the welcome content from src/app.js with an interactive login button.

### Keylogger Report
The newest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__11-30-53.log.
No welcome-screen comparison could be reconstructed reliably from the available log content.
The screen commit was limited to index.html and the src/app.js and src/app.css files.

---

## [c356854] - 2026-12-31 11:25:12 IST

- **Progression**: `a95a8d8` --> `c356854`
- **Old Commit Hash**: `a95a8d8`
- **New Commit Hash**: `c356854`
- **Timestamp (IST)**: `2026-12-31 11:25:12 IST`
- **Commit Message**: `Create LittleCoders theme system`

### Progression Summary
Created a centralized JavaScript theme module for the LittleCoders application.
Added playful pastel purple, blue, yellow, turquoise and orange design tokens.
Included reusable colours, spacing, radius, typography, shadows and programming-block styles.

### Keylogger Report
The newest keylogger log is present at setup/keylogger/Windows/logs/2026-12-31__11-01-18.log.
No theme-file comparison could be reconstructed reliably from the available log content.
The theme commit was limited to src/theme/theme.js and did not alter keylogger artifacts.

---

## [a2b4a70] - 2026-12-10 23:51:22 IST

- **Progression**: `a46535e` --> `57bde24` --> `a2b4a70`
- **Old Commit Hash**: `a46535e`
- **New Commit Hash**: `a2b4a70`
- **Timestamp (IST)**: `2026-12-10 23:51:22 IST`
- **Commit Message**: `chore(template): single-copy agent layout and 5-step build prompt`

### Progression Summary
Removed the duplicate root .agents/, keylogger/ and .opencode/commands copies so setup/ is the single home for the agent.
Added a root opencode.json that registers the nested skill, loads setup/AGENTS.md and defines /commit from setup/COMMIT_COMMAND.md.
Renamed the app folder SRC/ to Source-Code/ and rewrote PROMPT.md as a five-step build plan with commit checkpoints, screenshots, APK and AAB output.
Deleted the 53.63 MB apk/app-release.apk artifact and repointed setup docs, SKILL.md and update_changelog.py to setup/ paths.

### Keylogger Report
setup/keylogger/Windows/logs/2026-12-10__22-20-26.log (6.8 KB) covers this session in VS Code on application-02.
It records the OpenCode chat asking which files matter, the request to stop duplicating the agent, and the SRC to Source-Code rename.
It also shows edits to PROMPT.md, README.md and COMMIT_COMMAND.md, plus typing /commit.
A newer log, 2026-12-10__23-00-00.log, is empty, and no root keylogger/ logs exist because that folder was removed.

---

## [a46535e] - 2026-12-10 22:34:40 IST

- **Progression**: `None (Initial Commit)` --> `a46535e`
- **Old Commit Hash**: `None (Initial Commit)`
- **New Commit Hash**: `a46535e`
- **Timestamp (IST)**: `2026-12-10 22:34:40 IST`
- **Commit Message**: `first commit on the opencode`

### Progression Summary
Added the commit-progression-changelog-builder skill and the /commit slash command.
Documented the mandatory two-commit changelog workflow in AGENTS.md and PROMPT.md.
Promoted the keylogger to keylogger/ with logs/.gitkeep tracked and binaries/logs ignored.
Captured the initial project template (docs, assets, APK) in the repository's first commit.

### Keylogger Report
keylogger/Windows/logs/ contains only .gitkeep; no promoted-keylogger .log exists for this session.
The active keylogger is klog_main.exe (pid 11636) running from setup/keylogger/Windows/, writing to setup logs.
Its newest log, 2026-12-10__22-20-26.log, records the VS Code edits and git add/commit typing behind this commit.
No root-path keylog matched this commit; start the promoted keylogger/Windows copy to populate that folder.

---
