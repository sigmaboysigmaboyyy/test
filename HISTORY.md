# Direct messages

Use one Render web service with DATABASE_URL set to its internal PostgreSQL connection string. The server creates whisper_pairs and whisper_dm. It no longer serves the legacy public table. The one-time invitations expire after ten minutes or on restart. Pair membership persists. Only the two paired installation secrets grant access. A copied conversation URL or nickname cannot recover an account. Clearing app data loses access.

Optional migration setting WHISPER_LEGACY_PAIR is a JSON array of three strings identifying the first historical name, its emoji and the second historical name. Configure privately before pairing. A new pairing imports existing messages only when both historical identities uniquely match the participating devices. Other messages stay isolated. Do not place account details or credentials in source control.

Each DM keeps at most 150 rows and 16 MiB of encoded attachments and avatars. This is server-side access control, not end-to-end encryption. Translation sends incoming text to MyMemory when enabled. Remote GIFs contact their hosts.
