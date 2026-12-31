---
title: "Master 1000 Privacy Policy"
language: "en"
direction: "ltr"
effective_date: "2026-11-29"
last_updated: "2026-11-29"
suggested_route: "/privacy"
---

# Privacy Policy — Master 1000

**Effective date and last updated:** December 31, 2026

This Privacy Policy explains how **Master 1000 — Learn any language, fast!** (“**Master 1000**,” the “**App**,” “**we**,” “**us**,” or “**our**”) collects, uses, stores, discloses, and protects personal information when you use our mobile application, website, support channels, and related services (collectively, the “**Services**”).

Master 1000 is operated by **Shaked Yizhak**, an Israeli sole trader trading as Master 1000.

**Controller / business contact details**

- Legal name: [COMPANY NAME]
- Operator: Shaked Yizhak
- Address: Vardon 75B, [CITY AND POSTAL CODE], Israel
- Privacy and support email: Shaked54321@gmail.com
- Telephone: [PHONE NUMBER]
- Israeli registration number: [COMPANY / BUSINESS REGISTRATION NUMBER]
- EU representative, if legally required: [EU REPRESENTATIVE DETAILS]
- UK representative, if legally required: [UK REPRESENTATIVE DETAILS]

For purposes of the EU General Data Protection Regulation (“GDPR”), the UK GDPR, the Israeli Privacy Protection Law, 1981, and other applicable privacy laws, [COMPANY NAME] is generally the controller of the personal information described in this Policy. Certain providers, such as Apple, Google, and payment-platform operators, may act as independent controllers for information they process under their own terms.

## 1. Scope

This Policy applies to information processed through:

1. the iOS version of Master 1000;
2. any future Android version, unless a platform-specific notice states otherwise;
3. Master 1000 websites and legal pages;
4. customer support and privacy requests; and
5. related account, subscription, learning-progress, certificate, notification, and diagnostic services.

This Policy does not govern third-party services that you access independently, even when linked from the Services. Their own privacy notices apply.

## 2. Summary of our privacy approach

Master 1000 is designed around data minimization:

- We do **not** display third-party advertising.
- We do **not** sell personal information.
- We do **not** share personal information for cross-context behavioral advertising.
- We do **not** track your activity across unrelated apps or websites.
- We do **not** collect precise location, contacts, photo library contents, or camera images.
- When Speak mode is used online, a short recording is sent securely through our Supabase Edge Function to Microsoft Azure AI Speech in the European Union and/or to Groq, Cloudflare or OpenAI in the United States, depending on the language and scoring mode, for transcription and/or pronunciation assessment. Master 1000 does not retain the audio recording after the request. If online checking is unavailable (for example, after the daily online limit is reached), the App may use Apple’s Speech recognition instead; Apple may process that audio on the device or on Apple’s servers under Apple’s own terms. From App version 1.0.14, the speaking practice after a travel scene (answering the staff member’s questions out loud) uses Apple’s Speech recognition for every learner; Apple may process that audio on the device or on Apple’s servers under Apple’s own terms, and Master 1000 does not receive or store it. Only the number of right answers is kept on your device.
- Guest mode uses an anonymous Supabase authentication account. Guest learning data is stored on the device and synchronized to our Supabase database under the anonymous user ID, so it can be carried over if you later create an account. Server-backed features such as online Speak mode and first-party analytics, if enabled, may also process information server-side as described in this Policy.
- Registered-user learning records are stored in the cloud so progress can be synchronized and restored.
- Practice reminders are local notifications scheduled on your device. They are optional and can be turned off at any time; we do not collect a push token.

“Anonymous,” “aggregated,” or “de-identified” information is not treated as personal information where applicable law excludes it and where we do not reasonably attempt to re-identify it.

## 3. Information we collect

### 3.1 Account and profile information

When you create a registered account, we may collect:

- your name (from Apple or Google, the name you type when you sign up with an email code, or — from App version 1.0.6 — the first name you give in the App’s opening questions, which becomes your profile name when sign-in provides none);
- email address;
- internal account identifier;
- selected interface language and target language;
- authentication method;
- account creation and last-login timestamps;
- account status and preferences; and
- information needed to maintain login sessions and protect the account.

Registered accounts are created using Sign in with Apple or Google Sign-In, or, where the App offers it, with a one-time code sent to your email address. Guest mode uses an anonymous authentication account as described in Section 3.3.

### 3.2 Sign in with Apple, Google Sign-In and email code

When you choose Sign in with Apple or Google Sign-In, the provider may send us information permitted by you and needed to create or authenticate your account, such as:

- a provider-specific user identifier;
- your name, where made available;
- your email address or an Apple private relay address; and
- authentication tokens or assertions.

Apple and Google process information under their own privacy terms. We use the information received for authentication, account security, and account linking, and not for advertising.

Where the App offers sign-in with an email code and you use it, you give us your email address (and, when signing up, the name you type). Our authentication provider, Supabase, sends a one-time code to that address. If the code is never entered, the unfinished sign-up is deleted after 7 days.

### 3.3 Guest mode

When you use Master 1000 as a guest, the App creates an anonymous Supabase authentication account so that server-backed features can operate without requiring your name or email address.

Guest learning data — such as per-sentence progress and review schedule, XP, streaks and rest days (called “streak freezes” before App version 1.0.13), daily activity, certificates, native and target language, learning settings and Premium status — is stored on the device and also synchronized to our Supabase database, linked to the anonymous user ID, so it can be carried over to a registered account if you create one. A guest account cannot be recovered after the App is deleted or reinstalled.

When you create an account, the progress on this phone moves to the new account. From App version 1.0.6, the earlier guest account and its server copy are then deleted automatically (if the phone is offline at that moment, they remain; email us and we will delete them). With earlier versions they are not removed; email us and we will delete them. From App version 1.0.6, choosing “Erase and sign out” as a guest deletes the guest account and its server copy as well as the phone’s copy; with earlier versions it erased only the phone’s copy. When the earlier guest account is deleted after you create an account, its first-party analytics events (if analytics is enabled) may be kept with the App’s generated device identifier, no longer linked to the deleted guest ID; they are deleted with your account or after the period in Section 10.

From App version 1.0.6, your first lesson can come before you create an account, as part of the App’s opening questions. If you use Speak mode in it, the App creates a temporary anonymous account in the same way as for a guest, only so that your speech can be checked (Section 3.5). When you then create an account or sign in, that temporary account and its server records are deleted automatically, as described above for a guest account. If you stop before creating an account, it is kept and deleted like a guest account (Section 10). If you give a first name in the opening questions and continue as a guest, it is saved as the guest’s profile name and synchronized with the guest data.

If a guest uses online Speak mode, we may process and store speaking-attempt records and technical or rate-limit records linked to the anonymous user ID, as described in Section 3.5.

If first-party analytics is enabled, analytics events are also sent to Supabase with a generated device identifier and the anonymous guest user ID.

Local guest information may be removed when App data is cleared or the App is reset or uninstalled. Server-side information associated with an anonymous guest account can be deleted through the deletion mechanisms described in Section 11.

### 3.4 Learning and performance information

For registered users and guests, we may collect and store:

- exercise answers and whether they were correct;
- word-ordering exercise results;
- listening exercise results;
- recognized speech text and pronunciation or accuracy score;
- mastery score for each sentence, generally from 0 to 100;
- Smart Recall review dates, intervals, and scheduling information;
- XP, streaks, daily goals, completed lessons, levels, and achievements;
- response time, number of attempts, hints, and error patterns;
- mastery-exam responses and results;
- certificates earned after learning milestones;
- personal completion estimates and learning forecasts;
- selected course, source language, target language, and progress status; and
- timestamps and synchronization events needed to preserve progress.

We use this information to provide lessons, personalize review timing, calculate progress, generate statistics and certificates, and estimate course completion.

Certificates are internal learning milestones only. They are not government-issued, academic, professional, immigration, employment, or regulated-language certificates.

### 3.5 Speak mode, microphone, and speech recognition

Speak mode allows you to practise a sentence by recording a short voice clip.

When you use Speak mode online:

1. the App temporarily records a short clip through your device microphone;
2. the recording is transmitted over HTTPS to our Supabase Edge Function;
3. depending on the language and scoring mode, the recording is sent to one of the following providers (if a Premium pronunciation check hears nothing or fails, the same recording may also be sent to a transcription provider for a second check):

   - Microsoft Azure AI Speech, using a Microsoft Azure region in the European Union, for speech recognition and pronunciation assessment where supported; or
   - Groq, using the whisper-large-v3-turbo speech-to-text service in the United States, or OpenAI, using the whisper-1 speech-to-text service in the United States, for speech transcription where Azure pronunciation assessment is not used (if that service is temporarily unavailable, Cloudflare Workers AI, using the same whisper-large-v3-turbo model, or Microsoft Azure AI Speech may transcribe the recording instead);
4. the processor returns a transcript and, where applicable, pronunciation and per-word scoring information; and
5. Master 1000 stores the resulting speaking-attempt information described below.

The audio recording itself is processed only for the request and is not written by Master 1000 to a database or storage bucket. We do not retain the recording after processing. Our speech providers process the recording to return a result; under their own terms they may keep request data for a limited period (for example, up to 30 days) for security, reliability and abuse monitoring.

For each online Speak attempt, we may store a speaking-attempt record linked to your registered or anonymous user ID. Depending on the provider and result, the record may include:

- the language and sentence practised;
- provider, mode, locale and request status;
- recording duration and billable audio duration;
- the resulting transcript;
- accuracy, pronunciation, fluency, completeness and prosody scores;
- per-word pronunciation or accuracy information;
- our App score and pass/fail result;
- provider request identifiers;
- error and technical-failure information;
- technical audio diagnostics calculated by our server, such as sample rate, channel count and loudness measurements; and
- request or cost-related metadata.

Transcripts and per-word details are deleted 30 days after the attempt; other retention periods are listed in Section 10.

We may also store daily provider-usage information linked to your user ID, including the provider used, request count, processed audio seconds, estimated processing cost and technical-failure count. We use these records for rate limiting, service integrity, abuse prevention, troubleshooting and cost control.

If online checking is unavailable (for example, after the daily online-check limit is reached), the App may use Apple’s Speech recognition service instead, which is covered by its own iOS speech-recognition permission. Apple may process that audio on the device or on Apple’s servers under Apple’s own terms. Master 1000 does not receive or store that audio. From App version 1.0.14, the speaking practice after a travel scene also uses Apple’s Speech recognition, for every learner.

We do not create voiceprints, speaker embeddings or reusable biometric templates, and we do not use speech recordings or speech characteristics to identify, authenticate or uniquely distinguish a person.

We do not use Speak-mode audio for advertising or model training.

Microphone permission may be denied or revoked through your device settings. If microphone access is denied, Speak mode may not function, but other available learning features can still be used.

### 3.6 Subscription and purchase information

Purchases are processed through Apple’s in-app purchase system and associated with your Apple ID. We do not receive your full payment-card number.

We and our subscription-management provider, RevenueCat, may receive:

- an App Store transaction or receipt identifier;
- product purchased;
- subscription status;
- trial status and eligibility indicators;
- purchase, renewal, cancellation, refund, grace-period, and expiration events;
- storefront, currency, and regional price information;
- an app-user or entitlement identifier; and
- information needed to restore purchases and prevent subscription fraud.

Apple is responsible for payment processing and may retain financial and transaction information under its own policies. RevenueCat helps us validate purchases and manage feature entitlements.

To check whether Premium is active, the RevenueCat software in the App contacts RevenueCat, Inc. (United States) on every installation, not only for buyers. It sends your Master 1000 user ID together with technical information such as device model, iOS and App version, preferred languages, App Store country, an identifier for vendor (IDFV) and your IP address. From App version 1.0.10, when we compare two versions of the subscription screen, the App also tells RevenueCat which version your device was assigned to (a single letter), so that trials and purchases can be compared between the two versions.

### 3.7 Reminders (local notifications)

Reminders are local notifications that the App schedules on your device; we do not collect a push token. The reminder schedule stays on your device; from App version 1.0.13, if first-party analytics is enabled, the App also records which practice-reminder wordings were scheduled — a short code for each wording and how far ahead it was set — and which of them went out, so we can tell which wording helps learners. The text of the reminder and the sentence in it are not sent. Whether practice reminders are switched on is saved with your learning settings and synced to your account, so it carries over to a new phone. The App may first turn on quiet (provisional) notifications without showing a permission prompt; these appear only in Notification Center until you allow full notifications.

We currently use reminders for optional daily practice reminders (from App version 1.0.9 some of them point to a short story episode in the language you learn), for one reminder before an eligible free trial ends (from App version 1.0.6 it states the price that will be charged and the cancellation deadline, when the App Store has provided the price) and, from App version 1.0.6, for yearly subscriptions where the law requires it (Israel and the United States, as determined from your device’s region or time zone), one reminder about 35 days before each renewal stating the renewal date, the price and how to cancel. Reminders about a charge are not turned off by the practice-reminder setting, but need notification permission on your device. If first-party analytics is enabled, opening a reminder is recorded as an analytics event.

From App version 1.0.6, the wording of a practice reminder may use your answers to the opening questions (for example, the month of your goal or the moment of the day you chose); this is done on your device.

You can turn practice reminders off at any time in the App. The single reminder before a free trial ends stays on unless you turn off notifications for Master 1000 in your device settings.

### 3.8 First-party analytics, diagnostics, and security information

If first-party analytics is enabled, the App sends analytics events to our own Supabase database.

These records may include:

- a generated per-install device identifier;
- your user ID (for guests, the anonymous user ID);
- event name;
- selected language;
- App version;
- timestamp; and
- event properties such as lesson mode, question counts, duration, correct and incorrect answer counts and the reason for an event.

Events currently include App open and close, lesson start, lesson finish, lesson abandonment, hint use, recall-item results, notification opens and, from App version 1.0.6, error reports. From App version 1.0.8 they also include watching an episode, its speaking test and its result, and tapping an episode that needs Premium (and where it was tapped). From App version 1.0.9 they also include: the screens you open; each step of the opening questions you reach and the time spent on it; your choices there, recorded as fixed answer options (such as why you are learning, what usually gets in the way, your pace and whether you want reminders) together with whether — not what — you gave a first name or a goal month; the sign-in method you try and whether it worked; viewing and closing the subscription screen, the plan you select and the result of a purchase or restore; your answer when the App asks to send reminders; whether notifications are allowed on your device and how many reminders are scheduled; and, inside lessons, the seconds spent on each sentence (identified by its number in the course), whether you spoke or tapped, the sentence on screen when you leave a lesson or send the App to the background during one and whether you return to it, the local hour and day of the week a lesson starts; and your first tap on the Home screen’s start button and whether a lesson started. From App version 1.0.10 they also include: App opens before the opening questions are finished, the number of calendar days since the App was first opened on the device and since it was last opened, and how long the App took to start; changes in your subscription status as the App sees them (a free trial started, a trial or renewal turned off, paid, ended) and the store’s product identifier; when we compare two versions of a screen (for example the subscription screen), which version your device was assigned to; whether the store prices and a free trial were shown when you closed the subscription screen; your answer to the microphone, speech-recognition, voice-notice and notification requests; how long the course content took to load and whether it loaded; counts of speaking checks in a lesson that could not be completed (for example no connection, nothing heard, too short or the daily limit reached) and whether the lesson switched to tapping; streak and streak-freeze changes and, when a lesson ends, your current streak and number of streak freezes; an answer of “I don’t remember” as a recall result; and, for episodes, how far you watch and where you stop, the lines you replay, whether the video loaded and how long it took to start, when a new episode unlocks and whether you open it, and how many of our reminders are waiting in Notification Center. From App version 1.0.11 they also include: the goal you set in the opening questions (one of the App’s fixed goals, your pace and the estimated number of days to reach it), opening the goals screen and where it was opened from, continuing from it, reaching a goal, and opening the full list of plans on the subscription screen. From App version 1.0.13 they also include: which streak state the Home screen showed that day (for example “still open tonight” or “covered by a rest day”) with the streak length, rest days held and the next checkpoint; opening the streak screen and where it was opened from; the celebration screens shown (a streak checkpoint, a rest day earned or used, the daily goal) and their button; taps to get a rest day by sharing or with Premium; each step of the level check (the level reached, the level you were placed at, the time it took and whether you left before the end); replaying the greeting sound in the opening questions; in episodes, turning “One sentence at a time” on or off (and where), how many times you tap Next, and your answer to the one-time offer to turn it on; and the reminder wordings scheduled and delivered described in Section 3.7. From App version 1.0.14 they also include the speaking practice after a travel scene: starting it, finishing or leaving it (and at which question), how many questions were answered right, how many times Help was used, whether it was a practice of the missed questions, whether a microphone was available and which answering mode was used — never the audio or the words you said. Your first name, the month you chose, your email address and anything you type are never part of these events. When the App hits a software error, the report contains the screen where it happened, the error type and message, and the first lines of the technical error trace. From App version 1.0.10 error reports also cover errors outside the screen being drawn, and they use a fixed format: the error type, a short code calculated from the message, the message with quoted text, numbers, addresses and non-Latin characters removed, and code locations from the technical trace. If the App closed unexpectedly while it was open on screen (for example a crash, or the system ending it), the next time it starts it reports the screen it was on, the App version and how long it had been open. When the App goes down because of an error, the error report is saved on the device first and sent the next time the App starts.

We use this information to understand how the App is used, evaluate functionality and improve the Services.

We do not send these analytics events to a third-party advertising or analytics provider, and we do not use them for advertising or cross-app tracking.

You can disable first-party analytics at any time in Settings; the setting applies to the device where you change it. After analytics is disabled, new analytics events will not be uploaded. Events generated while offline may be buffered locally and uploaded when connectivity returns if analytics remains enabled.

From App version 1.0.6, if your device’s region is set to a country of the European Economic Area, first-party analytics is off until you agree to it: the App asks once, after your first lesson, and before you agree it neither stores the analytics device identifier nor sends analytics events or error reports (from App version 1.0.10 it also does not keep the on-screen record, the saved error report or, for analytics, the first-opened date described in Section 14). You can withdraw your agreement at any time in Settings. Outside the European Economic Area, first-party analytics is on unless you turn it off.

From App version 1.0.6, signing out deletes the analytics device identifier and any unsent analytics events from the device. From App version 1.0.10 the date the App was first opened on the device is kept after signing out, so that day counts stay correct; it is only a date and is not linked to the next account used on the device.

We may also process authentication and security records and the technical or error information described in Section 3.5 as necessary to operate, troubleshoot and protect the Services.

From App version 1.0.12, each time the App starts it asks Expo’s update service (EAS Update) whether a newer version of the App’s code is available and, if there is one, downloads it, so that fixes can reach you without a new App Store version. This request carries the App version, the platform, the identifiers of the App code currently installed and a random installation identifier created by the update component; like any internet request it also reveals your IP address. It contains no account, learning, speaking or analytics data. It is made whether or not first-party analytics is enabled, because it is needed to deliver and repair the App.

We do not use a third-party crash-reporting SDK; the App’s error reports go only to our own Supabase database. If you have chosen in iOS to share analytics with app developers, Apple may also share crash logs with us under Apple’s terms.

### 3.9 Customer support and communications

If you contact us, we may collect:

- your name and email address;
- the content of your request;
- your ID number, if you send us a cancellation notice (Israeli consumer law lets us ask for it);
- screenshots or attachments you voluntarily provide;
- device and App details relevant to troubleshooting; and
- our correspondence and resolution notes.

Do not send sensitive information that is unnecessary for us to address your request.

### 3.10 Information we do not intentionally collect

The Services are not designed to collect:

- precise geolocation;
- address-book contacts;
- photo-library contents or camera images;
- health, medical, financial-account, or government-ID information;
- advertising identifiers for behavioral advertising;
- browsing activity across unrelated services;
- retained raw voice recordings after the transient processing described in Section 3.5;
- voiceprints or biometric identifiers;
- racial or ethnic origin, religion, political opinions, union membership, sex life, or sexual orientation; or
- content from private communications unrelated to a support request.

If a future feature requires a new category of information, we will provide notice and obtain permission where required before collection.

### 3.11 Whether you must provide information

Unless we expressly state otherwise, you are not legally required to provide personal information to Master 1000, and providing it is voluntary.

Some information is necessary to use particular features. For example, authentication information is necessary to use a linked Apple or Google account, microphone input is necessary to use online Speak mode, and notification permission is necessary to receive reminders.

If you choose not to provide information required for a particular feature, we may be unable to provide that feature, but other available parts of the Services may remain usable.

## 4. Sources of information

We obtain information:

- directly from you when you register, learn, speak, purchase, configure reminders, or contact support;
- automatically from your interaction with the App and Services;
- from Apple or Google when you choose their login service;
- from Apple and RevenueCat for purchase and subscription status;
- from the device and operating system for permissions and technical context; and
- from service providers acting on our instructions.

We do not purchase consumer profiles from data brokers.

## 5. Why we use information and our legal bases

Where GDPR or UK GDPR applies, we rely on the following legal bases:

| Purpose | Typical information | Legal basis |
|---|---|---|
| Create and administer an account | Name, email, login identifiers, anonymous or registered user identifier and preferences | Performance of a contract; steps requested before entering a contract |
| Deliver lessons and synchronize progress | Learning records, language selections, progress, Smart Recall schedule | Performance of a contract |
| Provide online Speak mode | Temporary microphone audio, transcript, pronunciation and scoring results and speaking-attempt metadata | Performance of our contract with you where the processing is necessary to provide the Speak feature you request. Device-level microphone permission and any separate permission required by an app-platform rule are obtained separately and are not themselves the GDPR legal basis for this processing |
| Personalize Smart Recall and learning forecasts | Answers, mastery, timing, error patterns and progress | Performance of a contract; legitimate interests in effective product functionality |
| Operate, secure and control use of speech-processing services | Provider usage records, request counts, processed audio duration, errors and technical records | Legitimate interests in service integrity, abuse prevention, troubleshooting, security and cost control |
| Process and restore purchases | Receipt, product, entitlement and status | Performance of a contract; legal obligations; legitimate interests in fraud prevention |
| Send optional reminders | Reminder on/off setting (synced with your learning settings); reminder schedule kept on your device | Performance of a contract; you can turn reminders off at any time |
| Understand product usage and improve the Services | First-party analytics events, generated device ID, user ID where applicable and product-interaction properties | Our legitimate interests in understanding feature usage and improving the Services, subject to necessity and balancing against your rights and interests. You may object to this processing at any time by turning off analytics in Settings. In the European Economic Area, from App version 1.0.6: your consent, which you can withdraw at any time in Settings |
| Provide support | Contact details, messages and troubleshooting data | Performance of a contract; legitimate interests in customer service |
| Protect the Services | Security logs, IP address where technically processed, identifiers and abuse signals | Legitimate interests in security, fraud prevention and service integrity; legal obligations |
| Comply with law and enforce rights | Account, transaction, support and security records | Legal obligation; legitimate interests in legal claims and compliance |
| Send material service or legal notices | Email address and account status | Performance of a contract; legal obligation; legitimate interests |

Our legitimate interests include keeping the App secure, preventing abuse, understanding feature performance, fixing errors, providing support and improving the educational experience. We consider the impact on users and apply data-minimization and opt-out controls where appropriate.

Where we rely on consent, you may withdraw it at any time. Withdrawal does not affect processing already lawfully completed.

## 6. Smart Recall, forecasts, and automated processing

Smart Recall uses learning data to schedule reviews and estimate mastery. The App may also calculate a projected completion date based on your pace and stated goals.

These outputs are educational recommendations and estimates. They do not make decisions that produce legal, employment, credit, insurance, immigration, healthcare, educational-admission, or similarly significant effects. You may continue learning even if a forecast is inaccurate, and you can change your daily goals and practice patterns.

## 7. AI-assisted lesson content and speech processing

Some lesson material may be drafted, translated, edited or quality-checked with the assistance of artificial-intelligence tools and then reviewed by our content team.

AI-assisted lesson-content creation is separate from Speak mode.

When you use Speak mode online, microphone audio may be sent to Microsoft Azure AI Speech, Groq, Cloudflare or OpenAI as described in Sections 3.5 and 8.1.

We do not send Speak-mode audio to any of these providers for advertising, voice identification or model training.

## 8. How we disclose information

We disclose personal information only as reasonably necessary for the following purposes.

### 8.1 Service providers and processors

| Provider | What we use it for | Personal information involved | Main processing location |
|---|---|---|---|
| Supabase | Authentication (including, where offered, sign-in codes by email), PostgreSQL database, Edge Functions and first-party analytics | Account identifiers, email address, profile information, learning data, speaking results and metadata, analytics events and technical records | Stored in the European Union (eu-central-1); Edge Function requests may be handled in the Supabase region nearest to you |
| RevenueCat | Subscription entitlement and purchase-status management | App user identifier, receipt and purchase information, entitlement and subscription status, technical device and request information (including IDFV and IP address) and, from App version 1.0.10, which version of the subscription screen your device was assigned to in a comparison | United States |
| Apple | Sign in with Apple, App Store billing, local notifications, speech recognition and text-to-speech functions | Apple account information authorized by you, purchase information and, when Apple speech recognition is used (as the fallback, or in the travel-scene speaking practice from App version 1.0.14), a voice recording, as applicable | Under Apple’s applicable terms and privacy documentation |
| Google | Google Sign-In; our support mailbox (Gmail), provided under Google’s own terms | Google identifier, name and email address authorized by you; the name, email address and content of messages you send us | Under Google’s applicable terms and privacy documentation |
| Microsoft Azure AI Speech | Online speech-to-text and pronunciation assessment for supported languages, and transcription of a free check when Groq and Cloudflare are unavailable | Short transient voice recording, language/locale and request information; Azure returns transcript and pronunciation/scoring information | European Union |
| Groq | Online speech-to-text using whisper-large-v3-turbo | Short transient voice recording and related language/request information; Groq returns a transcript | United States |
| Cloudflare (Workers AI) | Online speech-to-text using whisper-large-v3-turbo when Groq is temporarily unavailable; Cloudflare does not use the recording to train models | Short transient voice recording and related language/request information; Cloudflare returns a transcript | United States and other countries where Cloudflare operates |
| OpenAI | Online speech-to-text using whisper-1 | Short transient voice recording and related language/request information; OpenAI returns a transcript | United States |
| Expo (EAS Update) | From App version 1.0.12, checking at App start for a newer version of the App’s code and delivering it | IP address, a random installation identifier created by the update component, App version, platform and identifiers of the installed App code; no account, learning, speaking or analytics data | United States, with a global content-delivery network |
| Render | Hosting our website | IP address and browser information in server logs when you visit the website | United States, with a global content-delivery network |

We require processors acting on our instructions to protect personal information and process it only for authorized purposes, subject to applicable contractual and legal requirements.

Some providers, including Apple or Google for certain activities, may process information as independent controllers under their own terms.

### 8.2 Legal, safety, and rights-protection disclosures

We may disclose information where reasonably necessary to:

- comply with applicable law, court orders, or lawful government requests;
- investigate fraud, security incidents, abuse, or violations;
- protect users, the public, our rights, or the security of the Services;
- establish, exercise, or defend legal claims; or
- enforce our Terms of Use.

We assess requests and disclose only information we reasonably believe is required.

### 8.3 Business transfers

If we are involved in a merger, acquisition, financing, reorganization, insolvency, or sale of all or part of the business, information may be disclosed under appropriate confidentiality and privacy safeguards. We will provide notice where required before information becomes subject to materially different practices.

### 8.4 No sale, targeted advertising, or cross-app tracking

We do not sell personal information for money or other valuable consideration as those concepts are defined by applicable privacy law. We do not share personal information for cross-context behavioral advertising, and we do not use third-party advertising SDKs.

Because we do not sell or share personal information for those purposes, we do not currently provide a “Do Not Sell or Share My Personal Information” link. If our practices change, we will update this Policy and provide legally required controls before beginning the new practice.

**Do Not Track.** We do not track you across third-party websites or apps, and no third party collects information about your online activities over time and across sites through our Services. We therefore do not respond differently to browser Do Not Track or Global Privacy Control signals.

## 9. International data transfers

We are based in Israel and serve users globally. Personal information may therefore be processed in Israel and in countries where our providers or their subprocessors operate.

Our primary Supabase project is configured in the European Union in eu-central-1. Requests to our Edge Functions may be handled in the Supabase region nearest to you before data is stored there.

Microsoft Azure AI Speech processing described in Section 3.5 is configured in a European Union region.

Speech audio sent to Groq, Cloudflare or OpenAI for transcription may be processed in the United States (Cloudflare may also process it in other countries where it operates). RevenueCat processes subscription and related device information in the United States, our website host, Render, may process website visitors’ technical information in the United States, and Expo processes the technical information of the update check described in Section 3.8 in the United States and through its global content-delivery network.

Where EEA or Swiss personal data is transferred to a recipient in the United States or another country outside the EEA or Switzerland, the transfer is protected by the European Commission’s Standard Contractual Clauses incorporated into the applicable Data Processing Addendum or, where applicable, by a valid adequacy decision.

For UK personal data, the Standard Contractual Clauses as amended by the UK International Data Transfer Addendum apply where required.

Where Israeli or other applicable law imposes additional international-transfer requirements, we apply the legally required contractual, organizational or technical safeguards.

You may contact us to obtain further information about, or a copy of, the applicable transfer safeguards, subject to appropriate confidentiality and security limitations.

## 10. Data retention

We retain personal information only for as long as reasonably necessary for the purposes described in this Policy, including to provide the Services, comply with legal duties, resolve disputes, prevent fraud and enforce agreements.

Our current retention approach is:

| Information | Typical retention |
|---|---|
| Registered account and active learning records | While the account remains active and until deletion is requested or otherwise required |
| Anonymous guest authentication and guest server records | Until the guest account is deleted (in the App or on request), subject to limited legal or security exceptions; we may delete guest accounts that have been inactive for an extended period |
| Local guest learning records | On the device until App data is cleared, reset, overwritten or removed |
| Speak-mode audio recording | Processed transiently for the request and not retained by Master 1000 as an audio recording |
| Speaking-attempt transcripts and per-word details | Deleted 30 days after the attempt |
| Failed or technical speaking attempts | Deleted 180 days after the attempt |
| Passed speaking attempts (sentence, date, scores, recording length, provider, request ID and cost metadata) | Until the account is deleted; they make up your “said out loud” count |
| Daily speech-usage counters | 90 days |
| First-party analytics records, including error reports | 400 days after the event, or earlier when the account is deleted |
| Email sign-ups whose code was never entered | Deleted after 7 days |
| Purchase and entitlement records | For as long as needed to provide access, restore purchases, prevent fraud and meet applicable tax, accounting or legal requirements |
| Reminder settings | On/off setting: with your account’s learning settings until the account is deleted. Schedule: on your device until you change it or delete the App (from App version 1.0.13 the wording codes and times described in Section 3.7 are kept as analytics events) |
| Support correspondence | For the time reasonably needed to resolve, document and defend the request or claim |
| Security logs | For a limited period based on security, abuse-prevention and legal needs |
| Backups | Until overwritten through the ordinary backup cycle |
| Aggregated or irreversibly de-identified information | May be retained without a fixed period where legally permitted |

After account deletion, limited information may remain where retention is required or permitted for legal compliance, transaction records, fraud prevention, dispute resolution or security.

Apple, Google and other independent controllers may retain information under their own privacy policies.

Deleting a Master 1000 account does not automatically cancel an Apple subscription. You must separately cancel the subscription through your Apple ID subscription settings.

## 11. Account deletion

Registered users and users with an anonymous guest authentication account can initiate deletion through the in-App account-deletion flow:

Profile → Settings → Delete account

When deletion completes, we delete the authentication user and the associated user-linked rows in our database, including the first-party analytics events linked to the account, from the active service, except for limited information that we are legally required or permitted to retain for legal, security, fraud-prevention or similar purposes.

Deletion may permanently remove learning progress, certificates, Speak-mode records and other information linked to the account and generally cannot be reversed.

Deleting your Master 1000 account does not itself cancel an Apple App Store subscription. Subscription cancellation must be managed separately through Apple.

Subscription records that RevenueCat holds for us are not deleted automatically; email us and we will ask RevenueCat to delete them. If you used Sign in with Apple, you can also stop using it for Master 1000 in your iPhone’s Settings (your name → Sign-In & Security → Apps Using Your Apple Account).

Information independently controlled by Apple, Google or other third parties remains subject to those providers’ own retention obligations and privacy practices.

You may also contact us at Shaked54321@gmail.com regarding a deletion or privacy request. We may take reasonable steps to verify the request.

## 12. Your privacy rights

Depending on your location and applicable law, you may have the right to:

- receive information about our processing;
- access personal information we hold about you;
- correct inaccurate or incomplete information;
- delete personal information;
- restrict certain processing;
- object to processing based on legitimate interests;
- withdraw consent;
- receive certain information in a portable, machine-readable format;
- lodge a complaint with a data-protection authority;
- appeal certain privacy-request decisions where applicable; and
- not be discriminated against for exercising privacy rights.

These rights may be subject to legal exceptions. We may ask for information needed to verify identity and protect your account. We will not request more verification information than reasonably necessary.

To exercise a right, use available in-App controls or email **Shaked54321@gmail.com** with the subject “Privacy Request.” Describe the right you wish to exercise and the account email involved. We may need to confirm control of that account.

You may use an authorized agent where applicable. We may require proof of authorization and may verify your identity directly.

### 12.1 EEA, Switzerland, and United Kingdom

You may complain to the supervisory authority in the country where you live, work, or believe a violation occurred. Before doing so, we welcome the opportunity to address your concern directly.

Where processing relies on legitimate interests, you may object based on your particular situation. Where processing is for direct marketing, you may object at any time. Master 1000 does not currently use personal information for third-party behavioral advertising.

### 12.2 Israel

Subject to Israeli law, you may request access to personal information about you in a database and request correction or deletion where information is inaccurate, incomplete, unclear, outdated, or processed contrary to applicable requirements. Rights and procedures may be subject to the Israeli Privacy Protection Law, regulations, and lawful exceptions.

### 12.3 California notice and rights

This section applies to California residents to the extent Master 1000 is subject to the California Consumer Privacy Act, as amended (“CCPA”).

During the preceding 12 months, or as reasonably anticipated for initial operation, we may have collected the following categories:

| CCPA category | Examples we process | Main purposes | Recipients / processors |
|---|---|---|---|
| Identifiers | Name, email address, internal user ID, Apple/Google provider identity, anonymous-account identifier, generated per-install device ID and authentication-related identifiers | Account creation, authentication, security, functionality and first-party analytics | Supabase; RevenueCat (user ID, IDFV); Apple or Google where their sign-in service is used |
| Commercial information | App purchase, receipt, entitlement, subscription and trial status, and the subscription-screen version assigned in a comparison | Providing and managing paid access, and comparing subscription screens | Apple and RevenueCat |
| Internet or other electronic activity | App open/close, screens opened, lesson start/finish/abandon, time spent on each sentence and where a lesson is left, episode views and tests, opening-question steps and fixed answer options, sign-in method and result, subscription-screen views, plan selection and purchase result, reminder-permission answers and notification status, hint use, recall results, notification opens, error reports, taps on episodes that need Premium, from App version 1.0.11 goal setting, goals-screen views and goals reached and opening the full plan list, and from App version 1.0.10 subscription-status changes, the screen version assigned in a comparison, microphone, speech, voice-notice and notification permission answers, loading times, speaking-check failure counts, streak changes, from App version 1.0.13 the streak state shown, streak-screen and celebration views, rest-day taps, level-check steps, the reminder wordings scheduled and delivered and the episode “One sentence at a time” setting and offer, episode watching and loading details, and unexpected-exit reports, selected language, App version, interaction duration, question counts and correct/incorrect counts | First-party analytics, functionality and product improvement | Supabase |
| Audio and related electronic information | A short voice recording used during an online Speak request; recording duration; resulting transcript; pronunciation, accuracy, fluency, completeness, prosody and per-word scores; technical audio diagnostics | Speech transcription, pronunciation assessment and operation of Speak mode | Supabase, Microsoft Azure AI Speech, Groq, Cloudflare and/or OpenAI |
| Learning and profile information | Native and target language, daily goal, settings, XP, streaks, progress, review schedule, lesson activity, certificates and scores | Providing and personalizing the learning service | Supabase |
| Inferences relating to learning | Mastery state, review timing, learning-performance and pronunciation results derived from activity | Spaced repetition, personalization and Speak-mode feedback | Supabase |
| Technical and service-integrity information | Speaking provider, request counts, processed audio duration, estimated provider cost, errors, technical failures and provider request IDs | Rate limiting, troubleshooting, abuse prevention, service integrity and cost control | Supabase and the relevant speech processor |

We do not sell personal information and we do not share personal information for cross-context behavioral advertising.

California residents may have the right, subject to applicable law and exceptions, to:

- know and access personal information;
- request deletion;
- request correction;
- opt out of a sale or sharing of personal information, where such activity occurs;
- limit certain uses or disclosures of sensitive personal information where the statutory right applies;
- use an authorized agent; and
- receive non-discriminatory treatment for exercising applicable privacy rights.

Because we do not currently sell personal information or share it for cross-context behavioral advertising, we do not currently provide a sale/sharing opt-out mechanism for those activities.

Requests may be sent to Shaked54321@gmail.com. We may use reasonable methods to verify the request and the authority of an authorized agent.

We do not offer a financial incentive in exchange for personal information.

## 13. Security

We use reasonable administrative, technical, and organizational measures intended to protect information, such as:

- encrypted network transmission where supported;
- access controls and authentication;
- role-based database permissions;
- secure development and dependency-management practices;
- logging, monitoring, and incident response;
- data minimization and separation of duties;
- provider due diligence and contractual controls; and
- backups and recovery procedures.

No system is completely secure. You are responsible for protecting your device, email account, Apple/Google account, and Master 1000 credentials. Notify us promptly if you suspect unauthorized access.

## 14. Local storage, device permissions, and cookies

The App stores certain information locally on your device, including:

- selected native and target languages;
- App settings and preferences;
- cached account information such as user ID, name, email address and guest status;
- onboarding state and, from App version 1.0.6, your answers to the opening questions (such as why you are learning, the month of your goal, what usually gets in the way, the moment of the day that suits you and whether you can speak aloud); they are used on the device to shape your plan, your reminders and how you answer at first. They are not uploaded, except your first name if you give it (Section 3.1) and, from App version 1.0.9 and only if first-party analytics is enabled, your choices recorded as fixed answer options in an analytics event (Section 3.8);
- learning progress;
- Premium and trial status;
- paywall-display state and lesson counts;
- a generated per-install device identifier;
- from App version 1.0.12, a random installation identifier created by the update component, sent only with the update check described in Section 3.8, and the downloaded App code;
- from App version 1.0.13, the list of practice reminders currently planned (the wording code and time of each, used to tell which went out — Section 3.7) and which streak states the Home screen has already shown today (so each is recorded once); and whether you chose “One sentence at a time” for stories and for travel scenes in each course, and whether its one-time offer was already shown;
- from App version 1.0.14, your best result in each travel scene’s speaking practice (right answers, number of questions, date);
- analytics events temporarily buffered while offline;
- from App version 1.0.10, the calendar date the App was first opened on the device and the date it was last opened, used to count days for analytics; and, from App version 1.0.10, the date the App version 1.0.10 or later was first opened on the device and which episodes you have opened, used only on the device to unlock free episodes day by day in your first 30 days;
- from App version 1.0.10 and only if first-party analytics is enabled, a small record that the App is open on screen (the screen, the App version and the time), deleted when the App goes to the background, and the report of an error that closed the App; both are kept only until the App next starts;
- your most recent Speak recordings, kept in the App’s cache so you can replay them (from version 1.0.6 only the last two, cleared when the App starts; earlier versions may keep them until iOS clears the cache or the App is deleted); they are not uploaded except as described in Section 3.5; and
- cached educational content.

The App also maintains a local 24-hour practice-hours profile reflecting the times of day at which you practise.

This practice-hours profile is used on the device to help determine suitable times for practice reminders and is not uploaded to our servers.

The generated device identifier and buffered analytics events may be transmitted to our Supabase analytics database when first-party analytics is enabled and an internet connection is available.

Cached lesson content, sentence content and similar educational resources do not themselves contain personal information about you.

The App requests microphone and speech-recognition permission only for Speak mode, and notification permission only for optional reminders. You may change these permissions in your device settings, although the related feature may stop working.

Our website does not use cookies, analytics or advertising, and its fonts are served from our own site. Our host, Render, may keep standard server logs (such as IP address and browser type) to deliver and secure the website.

## 15. Children and teenagers

Master 1000 is not directed to children under 13, and users under 13 may not create an account or use the Services.

If you are between 13 and the age at which you can validly consent or enter a contract in your jurisdiction, you may use the Services only with permission from a parent or legal guardian where required by law.

We do not knowingly collect personal information from a child under 13. If we learn that we have done so, we will take reasonable steps to delete it. A parent or guardian may contact us at **Shaked54321@gmail.com**.

The App is not intended for Apple’s Kids Category unless separately configured and reviewed for all applicable child-privacy requirements.

## 16. Your choices

You may:

- use guest mode without providing your name or email address;
- decline microphone access and use non-speaking exercises;
- decline online Speak processing where the App provides that choice;
- disable first-party analytics in Settings;
- turn off reminders;
- use Sign in with Apple or Google Sign-In (or an email code, where offered) for a registered account;
- ask us by email to correct your name or email address;
- change course and daily-goal preferences;
- request access, correction, export or deletion; and
- stop using the Services at any time.

Disabling first-party analytics will not affect core paid functionality.

## 17. Changes to this Policy

We may update this Policy to reflect changes in the Services, providers, law, or security practices. We will post the updated version and revise the “last updated” date. Where required, we will provide additional notice in the App, by email, or through another appropriate method and obtain consent if the change requires it.

Material changes will not be applied retroactively in a manner that unlawfully reduces your rights.

## 18. Language

This Policy may be provided in English, Hebrew, and other languages. The versions are intended to be equivalent. If there is a conflict, the English version will control to the extent permitted by law, except where mandatory local law requires another version or interpretation to control.

## 19. Contact us

Questions, requests, and complaints may be sent to:

**[COMPANY NAME] — Master 1000**  
Attn: Privacy  
Vardon 75B, [CITY AND POSTAL CODE], Israel  
Email: **Shaked54321@gmail.com**  
Telephone: **[PHONE NUMBER]**

Please do not send passwords or unnecessary sensitive information by email.
