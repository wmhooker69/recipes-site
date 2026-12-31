# MCP demo: the AI reaches the RideReady corpus itself

Nothing was pasted in or attached. The AI called the `filesystem` MCP server and read the files from my Mac. The screenshot shows the calls in the app. The two earlier traces below it are written copies.

## Scope

**From my config** (`claude_desktop_config.json`):

```json
{
  "filesystem": {
    "command": "npx",
    "args": [
      "-y",
      "@modelcontextprotocol/server-filesystem",
      "/Users/Eric/Desktop/School /ride-ready-corpus"
    ]
  }
}
```

**What the running server reports**, from `list_allowed_directories` on 2026-12-29 and again on 2026-12-30:

```
Allowed directories:
/Users/Eric/Desktop/School /ride-ready-corpus
```

One folder: 10 files about RideReady, and nothing else. The folder name `School ` really does end in a space.

## The capture (2026-12-30, about 7:46 PM Eastern)

![The tool-call trace, opened, above the answer](mcp-demo.png)

**I asked, in a new chat:** Use the filesystem server to tell me: how long does a RideReady password reset link work?

**What the AI did, in order:**

1. `list_allowed_directories`: checked which folder it may reach
2. `directory_tree` on `ride-ready-corpus`: saw which files are there
3. `read_text_file` on `accounts-passwords-and-privacy.md`: opened the one it needed

**It answered:** 30 minutes, and only once. That matches the file, under "Resetting a forgotten password".

The trace also shows "Read memory: RideReady". That is Claude's own note about my project. The answer cites the file it opened, not that note.

## Trace 1: a question one file answers (2026-12-29, 8:09 PM Eastern)

**Question:** How long does a RideReady password reset link work?

**Tool call:** `filesystem` · `read_text_file`

```json
{ "path": "/Users/Eric/Desktop/School /ride-ready-corpus/accounts-passwords-and-privacy.md" }
```

**Came back** (from the full file, under "Resetting a forgotten password"):

> 2. Open the link in the email. It works once, for 30 minutes.

**Answered:** 30 minutes, and it works only once.

## Trace 2: a question the corpus can't answer (2026-12-29, 8:04 PM Eastern)

**Question:** Using only the files in ride-ready-corpus on the filesystem server, what size battery does a Honda Rebel 500 take?

**Tool calls, in order:**

1. `list_allowed_directories` returned the one folder above
2. `directory_tree` returned 10 files
3. `read_multiple_files` returned all 10 in full

**Answered:** the files don't say, and none lists a battery size for any vehicle.
