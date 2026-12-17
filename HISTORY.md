# Shared history

Use a dedicated persistent PostgreSQL database. For Render, choose a database in the same region and set DATABASE_URL on the Whisper web service to its internal connection URL. Keep the URL in the environment only. Stage the variable without redeploying the old app if possible. Deploy the history branch only after configuring it. A database that expires will also lose its history.

The service creates whisper_messages on startup and requires permission to create and update that table. It refuses to start if PostgreSQL is unavailable. A failed save reports an error to the sender. Run one server instance because each process has its own live cache and Socket.IO room.

History is public to every visitor. The server keeps the latest 150 entries, evicting older entries earlier when encoded attachments and avatars together exceed 16 MiB. This includes nickname changes. No browser archive is uploaded. Existing RAM-only messages cannot be migrated by restarting.

To verify on a disposable database, set DATABASE_URL, run npm ci and npm start, then send a text and a GIF. Stop the service, restart PostgreSQL and start the service again. Check the chat from a fresh browser profile with local history disabled. The messages should appear once in their original order.
