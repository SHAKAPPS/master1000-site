---
title: "Master 1000 Privacy Policy"
language: "en"
direction: "ltr"
effective_date: "2026-08-11"
last_updated: "2026-08-11"
suggested_route: "/privacy"
---

# Privacy Policy — Master 1000

**Effective date and last updated:** August 11, 2026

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
- When Speak mode is used online, a short recording is sent securely through our Supabase Edge Function to Microsoft Azure AI Speech in the European Union or OpenAI in the United States, depending on the language and scoring mode, for transcription and/or pronunciation assessment. The audio recording is not retained after the request. When offline speech processing is available, the App falls back to Apple’s on-device Speech framework and the audio does not leave the device.
- Guest mode uses an anonymous Supabase authentication account. Core guest learning progress remains on the device, while server-backed features such as online Speak mode and first-party analytics, if enabled, may process information server-side as described in this Policy.
- Registered-user learning records are stored in the cloud so progress can be synchronized and restored.
- Push notifications are optional and may be disabled at any time.

“Anonymous,” “aggregated,” or “de-identified” information is not treated as personal information where applicable law excludes it and where we do not reasonably attempt to re-identify it.

## 3. Information we collect

### 3.1 Account and profile information

When you create a registered account, we may collect:

- your name;
- email address;
- internal account identifier;
- selected interface language and target language;
- authentication method;
- account creation and last-login timestamps;
- account status and preferences; and
- information needed to maintain login sessions and protect the account.

Registered accounts are created using Sign in with Apple or Google Sign-In. Guest mode uses an anonymous authentication account as described in Section 3.3.

### 3.2 Sign in with Apple and Google Sign-In

When you choose Sign in with Apple or Google Sign-In, the provider may send us information permitted by you and needed to create or authenticate your account, such as:

- a provider-specific user identifier;
- your name, where made available;
- your email address or an Apple private relay address; and
- authentication tokens or assertions.

Apple and Google process information under their own privacy terms. We use the information received for authentication, account security, and account linking, and not for advertising.

### 3.3 Guest mode

When you use Master 1000 as a guest, the App creates an anonymous Supabase authentication account so that server-backed features can operate without requiring your name or email address.

Core guest learning progress is stored locally on the device and is not synchronized to the registered-account learning tables.

If a guest uses online Speak mode, we may process and store speaking-attempt records and technical or rate-limit records linked to the anonymous user ID, as described in Section 3.5.

If first-party analytics is enabled, analytics events may also be sent to Supabase with a generated device identifier. The analytics user ID may be null for guest activity.

Local guest information may be removed when App data is cleared or the App is reset or uninstalled. Server-side information associated with an anonymous guest account can be deleted through the deletion mechanisms described in Section 11.

### 3.4 Learning and performance information

For registered users, we may collect and store:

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
3. depending on the language and scoring mode, the recording is sent to either:

   - Microsoft Azure AI Speech, using the Germany West Central region in the European Union, for speech recognition and pronunciation assessment where supported; or
   - OpenAI, using the whisper-1 speech-to-text service in the United States, for speech transcription where Azure pronunciation assessment is not used;
4. the processor returns a transcript and, where applicable, pronunciation and per-word scoring information; and
5. Master 1000 stores the resulting speaking-attempt information described below.

The audio recording itself is processed only for the request and is not written by Master 1000 to a database or storage bucket. We do not retain the recording after processing.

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
- technical audio diagnostics returned by the provider, such as sample rate, channel count and loudness measurements; and
- request or cost-related metadata.

We may also store daily provider-usage information linked to your user ID, including the provider used, request count, processed audio seconds, estimated processing cost and technical-failure count. We use these records for rate limiting, service integrity, abuse prevention, troubleshooting and cost control.

When compatible offline speech recognition is available, the App may fall back to Apple’s on-device Speech framework. In that case, the recording does not leave the device.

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

### 3.7 Push notifications

If you allow push notifications, we may process:

- a device push token;
- notification permission status;
- reminder preferences;
- locally or server-managed notification scheduling information; and
- notification-open events where available.

We currently use push notifications for optional daily practice reminders and for one reminder relating to the end of an eligible free trial.

You can disable notifications at any time through the App or your device settings.

### 3.8 First-party analytics, diagnostics, and security information

If first-party analytics is enabled, the App sends analytics events to our own Supabase database.

These records may include:

- a generated per-install device identifier;
- a user ID for signed-in users, where applicable;
- event name;
- selected language;
- App version;
- timestamp; and
- event properties such as lesson mode, question counts, duration, correct and incorrect answer counts and the reason for an event.

Events currently include App open and close, lesson start, lesson finish, lesson abandonment, hint use, recall-item results and notification opens.

We use this information to understand how the App is used, evaluate functionality and improve the Services.

We do not send these analytics events to a third-party advertising or analytics provider, and we do not use them for advertising or cross-app tracking.

You can disable first-party analytics at any time in Settings. After analytics is disabled, new analytics events will not be uploaded. Events generated while offline may be buffered locally and uploaded when connectivity returns if analytics remains enabled.

We may also process authentication and security records and the technical or error information described in Section 3.5 as necessary to operate, troubleshoot and protect the Services.

We do not use a third-party crash-reporting SDK.

### 3.9 Customer support and communications

If you contact us, we may collect:

- your name and email address;
- the content of your request;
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

Some information is necessary to use particular features. For example, authentication information is necessary to use a linked Apple or Google account, microphone input is necessary to use online Speak mode, and a push-notification token is necessary to receive reminders.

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
| Send optional reminders | Push token and reminder preferences | Consent |
| Understand product usage and improve the Services | First-party analytics events, generated device ID, user ID where applicable and product-interaction properties | Our legitimate interests in understanding feature usage and improving the Services, subject to necessity and balancing against your rights and interests. You may object to this processing by disabling analytics in Settings. Consent is used instead where applicable law requires consent |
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

When you use Speak mode online, microphone audio may be sent to Microsoft Azure AI Speech or OpenAI as described in Sections 3.5 and 8.1.

We do not send Speak-mode audio to either provider for advertising, voice identification or model training.

## 8. How we disclose information

We disclose personal information only as reasonably necessary for the following purposes.

### 8.1 Service providers and processors

| Provider | What we use it for | Personal information involved | Main processing location |
|---|---|---|---|
| Supabase | Authentication, PostgreSQL database, Edge Functions and first-party analytics | Account identifiers, profile information, learning data, speaking results and metadata, analytics events and technical records | European Union; our project is configured in eu-central-1 |
| RevenueCat | Subscription entitlement and purchase-status management | App user identifier, receipt and purchase information, entitlement and subscription status | As described by RevenueCat’s applicable terms and privacy documentation |
| Apple | Sign in with Apple, App Store billing, push-notification infrastructure and on-device speech/TTS functions | Apple account information authorized by you, purchase information and push tokens, as applicable | Under Apple’s applicable terms and privacy documentation |
| Google | Google Sign-In | Google identifier, name and email address authorized by you | Under Google’s applicable terms and privacy documentation |
| Microsoft Azure AI Speech | Online speech-to-text and pronunciation assessment for supported languages | Short transient voice recording, language/locale and request information; Azure returns transcript and pronunciation/scoring information | Germany West Central, European Union |
| OpenAI | Online speech-to-text fallback using whisper-1 | Short transient voice recording and related language/request information; OpenAI returns a transcript | United States |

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

## 9. International data transfers

We are based in Israel and serve users globally. Personal information may therefore be processed in Israel and in countries where our providers or their subprocessors operate.

Our primary Supabase project is configured in the European Union in eu-central-1.

Microsoft Azure AI Speech processing described in Section 3.5 is configured in the Germany West Central region in the European Union.

Speech audio sent to OpenAI for transcription may be processed in the United States.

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
| Anonymous guest authentication and guest server records | While the anonymous guest account remains in use and until deletion, subject to limited legal or security exceptions |
| Local guest learning records | On the device until App data is cleared, reset, overwritten or removed |
| Speak-mode audio recording | Processed transiently for the request and not retained by Master 1000 as an audio recording |
| Speaking-attempt results and metadata | Transcripts, scores and speaking-attempt records are retained as part of registered or anonymous user records until deletion or earlier deletion under our retention practices |
| Daily speech-provider usage and technical records | Only for as long as reasonably necessary for rate limiting, troubleshooting, abuse prevention, service integrity and cost control |
| First-party analytics records | Only for as long as reasonably necessary for the analytics purposes described in this Policy and deleted or de-identified when no longer necessary |
| Purchase and entitlement records | For as long as needed to provide access, restore purchases, prevent fraud and meet applicable tax, accounting or legal requirements |
| Push token and reminder settings | Until notifications are disabled, the token expires, the account is deleted or the information is otherwise no longer needed |
| Support correspondence | For the time reasonably needed to resolve, document and defend the request or claim |
| Security logs | For a limited period based on security, abuse-prevention and legal needs |
| Backups | Until overwritten through the ordinary backup cycle |
| Aggregated or irreversibly de-identified information | May be retained without a fixed period where legally permitted |

After account deletion, limited information may remain where retention is required or permitted for legal compliance, transaction records, fraud prevention, dispute resolution or security.

Apple, Google and other independent controllers may retain information under their own privacy policies.

Deleting a Master 1000 account does not automatically cancel an Apple subscription. You must separately cancel the subscription through your Apple ID subscription settings.

## 11. Account deletion

Registered users and users with an anonymous guest authentication account can initiate deletion through the in-App account-deletion flow:

Settings → Delete account

When deletion completes, we delete the authentication user and associated user-linked rows under our control from the active service, except for limited information that we are legally required or permitted to retain for legal, security, fraud-prevention or similar purposes.

Deletion may permanently remove learning progress, certificates, Speak-mode records and other information linked to the account and generally cannot be reversed.

Deleting your Master 1000 account does not itself cancel an Apple App Store subscription. Subscription cancellation must be managed separately through Apple.

Information independently controlled by Apple, Google or other third parties remains subject to those providers’ own retention obligations and privacy practices.

You may also contact us at [Shaked54321@gmail.com](mailto:Shaked54321@gmail.com) regarding a deletion or privacy request. We may take reasonable steps to verify the request.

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
| Identifiers | Name, email address, internal user ID, Apple/Google provider identity, anonymous-account identifier, generated per-install device ID and authentication-related identifiers | Account creation, authentication, security, functionality and first-party analytics | Supabase; Apple or Google where their sign-in service is used |
| Commercial information | App purchase, receipt, entitlement, subscription and trial status | Providing and managing paid access | Apple and RevenueCat |
| Internet or other electronic activity | App open/close, lesson start/finish/abandon, hint use, recall results, notification opens, selected language, App version, interaction duration, question counts and correct/incorrect counts | First-party analytics, functionality and product improvement | Supabase |
| Audio and related electronic information | A short voice recording used during an online Speak request; recording duration; resulting transcript; pronunciation, accuracy, fluency, completeness, prosody and per-word scores; technical audio diagnostics | Speech transcription, pronunciation assessment and operation of Speak mode | Supabase, Microsoft Azure AI Speech and/or OpenAI |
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

Requests may be sent to [Shaked54321@gmail.com](mailto:Shaked54321@gmail.com). We may use reasonable methods to verify the request and the authority of an authorized agent.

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
- onboarding state;
- learning progress;
- Premium and trial status;
- paywall-display state and lesson counts;
- a generated per-install device identifier;
- analytics events temporarily buffered while offline; and
- cached educational content.

The App also maintains a local 24-hour practice-hours profile reflecting the times of day at which you practise.

This practice-hours profile is used on the device to help determine suitable times for practice reminders and is not uploaded to our servers.

The generated device identifier and buffered analytics events may be transmitted to our Supabase analytics database when first-party analytics is enabled and an internet connection is available.

Cached lesson content, sentence content and similar educational resources do not themselves contain personal information about you.

The App requests microphone permission only for Speak mode and notification permission only for optional push notifications. You may change these permissions in your device settings, although the related feature may stop working.

Our website may use strictly necessary cookies or local storage for security, language selection, session handling and legal-page functionality. We do not currently use advertising cookies.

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
- disable push notifications;
- use Sign in with Apple or Google Sign-In for a registered account;
- review or update available account information in Settings;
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
