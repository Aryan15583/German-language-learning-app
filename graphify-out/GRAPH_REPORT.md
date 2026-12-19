# Graph Report - German-language-learning-app  (2026-12-19)

## Corpus Check
- 207 files · ~131,609 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 20 file(s) not represented in the graph (top: .xml 11, (none) 4, .properties 2)

## Summary
- 1596 nodes · 5489 edges · 84 communities (55 shown, 29 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 26 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d106f023`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- web/progress.tsx
- media.ts
- logic.ts
- cx
- AppShell
- ProgressProvider
- GallerySaverPlugin.java
- with
- ui.tsx
- Button
- crypto.ts
- chat.ts
- Ctx
- listen.tsx
- berlin.ts
- InstallCard.tsx
- devDependencies
- index.tsx
- relay-sql
- DuoLesson.tsx
- chatStore.ts
- useProgress
- us.tsx
- link.ts
- account.tsx
- index.ts
- messages.tsx
- WeeklyChallenges.tsx
- profile.tsx
- _app.tsx
- extras.ts
- ChatRow.tsx
- dependencies
- learning.test.ts
- codeql.yml
- compilerOptions
- levels.ts
- newId
- AppShell.tsx
- path.ts
- loginThrottle.ts
- ExampleInstrumentedTest.java
- public.push_subs
- updates
- unit.tsx
- presence.ts
- Ctx
- package.json
- scripts
- vercel.json
- theme.ts
- MainActivity.java
- @capacitor/cli
- eslint-config-next
- jest.config.mjs
- email-templates.test.ts
- public.push_take_due_reminders
- Props
- public.relay
- 0002_accounts.sql
- @fontsource/dancing-script
- lenis
- postcss.config.mjs
- sw.js
- 0008_presence.sql
- 0009_android_app.sql
- fake-indexeddb

## God Nodes (most connected - your core abstractions)
1. `useProgress()` - 116 edges
2. `Button()` - 108 edges
3. `Card()` - 104 edges
4. `cx()` - 98 edges
5. `ProgressProvider()` - 97 edges
6. `AppShell()` - 89 edges
7. `Script()` - 76 edges
8. `react` - 66 edges
9. `partnerName()` - 65 edges
10. `meaning()` - 50 edges

## Surprising Connections (you probably didn't know these)
- `public.relay_ping()` --writes_to--> `target`  [EXTRACTED]
  supabase/migrations/0004_push_notifications.sql → tsconfig.json
- `m()` --calls--> `meaning()`  [EXTRACTED]
  src/core/lib/duo.ts → src/core/content/levels.ts
- `statsFor()` --indirect_call--> `levelUnits()`  [INFERRED]
  src/core/state/couple.ts → src/core/content/levels.ts
- `hash()` --calls--> `toBase64Url()`  [EXTRACTED]
  src/core/lib/relay.ts → src/core/lib/crypto.ts
- `play()` --calls--> `speakGerman()`  [EXTRACTED]
  src/pages/listen.tsx → src/web/speech.ts

## Import Cycles
- None detected.

## Communities (84 total, 29 thin omitted)

### Community 0 - "web/progress.tsx"
Cohesion: 0.05
Nodes (72): @capacitor/local-notifications, @capacitor/push-notifications, submit(), isInstalled(), isIos(), NotifyCard(), turnOff(), turnOn() (+64 more)

### Community 1 - "media.ts"
Cohesion: 0.13
Nodes (33): MediaView(), MediaRef, sendFiles(), sendPrepared(), startRecording(), stopRecording(), baseMime(), cache (+25 more)

### Community 2 - "logic.ts"
Cohesion: 0.08
Nodes (46): levelIndex(), bump(), freshMission(), LABELS, Mission, MISSION_GOALS, MISSION_XP, missionFor() (+38 more)

### Community 3 - "cx"
Cohesion: 0.23
Nodes (16): AuthForm(), Mode, Step, LangPicker(), describe(), levelIndex(), Setup(), Chip() (+8 more)

### Community 4 - "AppShell"
Cohesion: 0.13
Nodes (25): AppShell(), PageHeader(), levelWords(), partnerName(), Scene(), Duel(), DuelPage(), Result() (+17 more)

### Community 5 - "ProgressProvider"
Cohesion: 0.08
Nodes (59): isReaction(), CoupleContext, makeEnvelope(), openEnvelope(), Payload, sealEnvelope(), Stats, coupleKeyFromDh() (+51 more)

### Community 6 - "GallerySaverPlugin.java"
Cohesion: 0.06
Nodes (13): GallerySaverPlugin, UpdaterPlugin, background_color, description, display, icons, lang, name (+5 more)

### Community 7 - "with"
Cohesion: 0.04
Nodes (42): env, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, ANDROID_KEYSTORE_BASE64 (+34 more)

### Community 8 - "ui.tsx"
Cohesion: 0.15
Nodes (21): lucide-react, react, PRESETS, pretty(), ReminderCard(), save(), fieldClass, Meaning() (+13 more)

### Community 9 - "Button"
Cohesion: 0.18
Nodes (27): KeepGoing(), Missing(), Results(), Button(), findLevel(), Level, Topic, questionKey() (+19 more)

### Community 10 - "crypto.ts"
Cohesion: 0.10
Nodes (38): @noble/hashes, decoder, encoder, fromBase64Url(), hashPin(), isValidPin(), KEY_BYTES, keyBytes() (+30 more)

### Community 11 - "chat.ts"
Cohesion: 0.10
Nodes (32): update(), check(), choose(), settle(), Chat, CHATS, ChatStep, Explained (+24 more)

### Community 13 - "listen.tsx"
Cohesion: 0.05
Nodes (85): DuelRun(), since(), SentenceBuilder(), check(), Dialogue, Lang, LEVEL_IDS, ARTICLE_TIPS (+77 more)

### Community 14 - "berlin.ts"
Cohesion: 0.13
Nodes (22): BERLIN_READY, findStop(), journeyWords(), Postcard, READY_LEVEL, ReadyDay, ReadyPrompt, SecretPhrase (+14 more)

### Community 15 - "InstallCard.tsx"
Cohesion: 0.11
Nodes (29): AndroidAppCard(), InstallCard(), NativeAppCard(), check(), update(), Step(), UpdateButton(), check() (+21 more)

### Community 16 - "devDependencies"
Cohesion: 0.11
Nodes (19): devDependencies, eslint@^9.0.0, jest@^30.5.2, jest-environment-jsdom@30.5.2, tailwindcss@4.3.5, @testing-library/react@16.3.3, @types/jest@^30.0.0, @types/node@^22 (+11 more)

### Community 17 - "index.tsx"
Cohesion: 0.06
Nodes (59): LearnerSwitch(), Mascot(), Ring(), TogetherArt(), JourneyStop, dailyConversation(), dailyPick(), dailySurprise() (+51 more)

### Community 18 - "relay-sql"
Cohesion: 0.07
Nodes (29): runs-on, steps, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, jobs, check (+21 more)

### Community 19 - "DuoLesson.tsx"
Cohesion: 0.07
Nodes (47): Build(), Checker, Choice(), DuoLesson(), check(), wordOf(), DuoResult, Exercise() (+39 more)

### Community 20 - "chatStore.ts"
Cohesion: 0.13
Nodes (14): archiveDiff(), ArchiveStats, CHAT_LIMITS, itemBytes(), overLimit(), trimmedEnough(), ChatItem, archiveName() (+6 more)

### Community 21 - "useProgress"
Cohesion: 0.15
Nodes (27): Activity(), INSTRUCTION, Quiz(), UMLAUTS, Recorder(), Card(), ProgressBar(), Script() (+19 more)

### Community 22 - "us.tsx"
Cohesion: 0.13
Nodes (21): useFallback(), Spinner(), Achievement, AchievementContext, ACHIEVEMENTS, CoupleAchievement, HEART_TITLES, heartLevel() (+13 more)

### Community 23 - "link.ts"
Cohesion: 0.14
Nodes (26): CODE_ITERATIONS, CODE_TTL_MS, dateStr(), DuelMove, Envelope, fail(), idStr(), int() (+18 more)

### Community 24 - "account.tsx"
Cohesion: 0.12
Nodes (25): relayConfig(), cloudIsNewer(), openBackup(), Account, AccountContext, AccountProvider(), AuthUser, BackupStatus (+17 more)

### Community 25 - "index.ts"
Cohesion: 0.16
Nodes (24): RFC-8291, ALLOWED_ORIGINS, b64u(), cleanupMedia(), concat(), encrypt(), endpointOk(), fcmAccessToken() (+16 more)

### Community 26 - "messages.tsx"
Cohesion: 0.19
Nodes (18): markChatSeen(), safetyCode(), Avatar(), Chat(), goTo(), loadEarlier(), submit(), ChatInfo() (+10 more)

### Community 27 - "WeeklyChallenges.tsx"
Cohesion: 0.22
Nodes (14): useWeekly(), WeeklyLine(), isoWeek(), daysThisWeek(), WEEKLY_POOL, WEEKLY_XP, WeeklyChallenge, weeklyChallenges() (+6 more)

### Community 28 - "profile.tsx"
Cohesion: 0.26
Nodes (18): Toggle(), formatMB(), earnedAchievements(), AccountCard(), Appearance(), ChatStorage(), LockAfterPicker(), MyColor() (+10 more)

### Community 29 - "_app.tsx"
Cohesion: 0.23
Nodes (9): AuthScreen(), ErrorBoundary, LoadingScreen(), Lock(), App(), Gate(), Ready(), stateKey() (+1 more)

### Community 30 - "extras.ts"
Cohesion: 0.06
Nodes (30): JOURNEY, SECRET_PHRASES, Comparison, COMPARISONS, GRAMMAR_BITES, GrammarBite, GUESS_QUESTIONS, GuessQuestion (+22 more)

### Community 31 - "ChatRow.tsx"
Cohesion: 0.17
Nodes (11): ChatRow(), Marked(), QUICK, VANISH_OPTIONS, usePageTransitions(), VTDocument, DEFAULT_PREFS, getPrefs() (+3 more)

### Community 32 - "dependencies"
Cohesion: 0.10
Nodes (21): dependencies, @capacitor/android@8.6.3, @capacitor/app@8.1.2, @capacitor/core@8.6.3, @capacitor/local-notifications@8.3.1, @capacitor/push-notifications@8.1.3, lucide-react@1.87.0, next@16.5.0 (+13 more)

### Community 33 - "learning.test.ts"
Cohesion: 0.19
Nodes (14): readyAnswerOk(), addDays(), daysBetween(), INTERVALS, isDue(), MAX_BOX, meet(), Memory (+6 more)

### Community 34 - "codeql.yml"
Cohesion: 0.11
Nodes (18): runs-on, steps, jobs, analyze, name, on, pull_request, push (+10 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 36 - "levels.ts"
Cohesion: 0.09
Nodes (23): config, next, LevelPicker(), DialogueLine, DIALOGUES, LANGS, LevelId, LEVELS (+15 more)

### Community 37 - "newId"
Cohesion: 0.24
Nodes (11): isLang(), cleanMemory(), newId(), addMemory(), freshCounts(), freshState(), migrate(), partner() (+3 more)

### Community 38 - "AppShell.tsx"
Cohesion: 0.26
Nodes (10): isActive(), SearchBox(), SIDEBAR, TABS, ThemeToggle(), TopBar(), useHideOnScroll(), useUnread() (+2 more)

### Community 39 - "path.ts"
Cohesion: 0.22
Nodes (20): levelUnits(), NextStep, nextStep(), REVIEW_NUDGE, UnitState, unitState(), dueKeys(), achievementContext() (+12 more)

### Community 40 - "loginThrottle.ts"
Cohesion: 0.38
Nodes (9): run(), submit(), Fails, lockoutMs(), loginFailed(), loginSucceeded(), loginWaitSeconds(), read() (+1 more)

### Community 42 - "public.push_subs"
Cohesion: 0.19
Nodes (11): public.push_config, public.push_keys, public.push_subs, public.push_subscribe(), public.push_unsubscribe(), public.relay_ping(), push_subs_mailbox_idx, public.push_learned() (+3 more)

### Community 43 - "updates"
Cohesion: 0.18
Nodes (10): patterns, expo, interval, updates, directory, groups, open-pull-requests-limit, package-ecosystem (+2 more)

### Community 44 - "unit.tsx"
Cohesion: 0.38
Nodes (8): findTopic(), levelOfTopic(), subLevelOfTopic(), stage(), REMOTE_QUESTIONS, resolveTopic(), Fold(), Unit()

### Community 45 - "presence.ts"
Cohesion: 0.31
Nodes (8): dayStart(), HEARTBEAT_MS, hm(), isOnline(), openPresence(), Presence, presenceLabel(), sealPresence()

### Community 47 - "package.json"
Cohesion: 0.17
Nodes (11): @fontsource-variable/inter@5.3.0, @tailwindcss/postcss@4.3.5, @types/react-dom@~19.3.0, name, overrides, tar, private, version (+3 more)

### Community 48 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:web, dev, lint, start, test, typecheck

### Community 49 - "vercel.json"
Cohesion: 0.25
Nodes (7): buildCommand, cleanUrls, framework, headers, installCommand, outputDirectory, $schema

### Community 50 - "theme.ts"
Cohesion: 0.36
Nodes (8): applyTheme(), listeners, readPref(), setThemePref(), subscribe(), systemDark(), ThemePref, useTheme()

### Community 52 - "@capacitor/cli"
Cohesion: 0.50
Nodes (3): config, @capacitor/cli@8.6.3, @capacitor/cli

### Community 53 - "eslint-config-next"
Cohesion: 0.50
Nodes (3): config, eslint-config-next@16.5.0, eslint-config-next

### Community 54 - "jest.config.mjs"
Cohesion: 0.67
Nodes (3): base, config(), createJestConfig

### Community 56 - "public.push_take_due_reminders"
Cohesion: 0.36
Nodes (5): public.zh_auto_confirm(), zh_auto_confirm, public.push_take_due_reminders(), public.relay_clear(), public.push_set_reminder()

### Community 58 - "public.relay"
Cohesion: 0.39
Nodes (6): public.relay, public.relay_fetch(), public.relay_send(), relay_created_at_idx, relay_mailbox_id_idx, relay_ping

### Community 59 - "0002_accounts.sql"
Cohesion: 0.38
Nodes (4): public.user_data, public.user_data_touch(), user_data_touch, auth.users

### Community 71 - "0008_presence.sql"
Cohesion: 0.70
Nodes (4): public.presence, public.presence_clear(), public.presence_get(), public.presence_set()

## Knowledge Gaps
- **1 isolated node(s):** `RFC-8291`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 426 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **29 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `ui.tsx` to `web/progress.tsx`, `media.ts`, `cx`, `AppShell`, `Button`, `listen.tsx`, `berlin.ts`, `InstallCard.tsx`, `index.tsx`, `DuoLesson.tsx`, `useProgress`, `us.tsx`, `account.tsx`, `messages.tsx`, `profile.tsx`, `_app.tsx`, `ChatRow.tsx`, `dependencies`, `levels.ts`, `AppShell.tsx`, `unit.tsx`, `package.json`, `theme.ts`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **What connects `RFC-8291` to the rest of the system?**
  _1 weakly-connected nodes found - possible missing edges._
- **Should `web/progress.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05418227215980025 - nodes in this community are weakly interconnected._
- **Why does `Ctx` connect `Ctx` to `web/progress.tsx`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `media.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13363363363363365 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `ui.tsx` to `web/progress.tsx`, `media.ts`, `cx`, `Button`, `listen.tsx`, `berlin.ts`, `InstallCard.tsx`, `index.tsx`, `DuoLesson.tsx`, `useProgress`, `us.tsx`, `messages.tsx`, `WeeklyChallenges.tsx`, `profile.tsx`, `_app.tsx`, `dependencies`, `levels.ts`, `AppShell.tsx`, `unit.tsx`, `package.json`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `logic.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08078231292517007 - nodes in this community are weakly interconnected._