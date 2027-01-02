# Quick Note Mover (Joplin plugin)

Move the current note to another notebook by typing to search, instead of scrolling through a long notebook list.

## Features

- Toolbar button in the note editor
- Filters notebooks as you type, including parent notebook names
- Shows the full notebook path (Parent / Child)
- Tested on Windows 11 and Android

## Installation

1. Download the `.jpl` file from the [Releases](../../releases) page.
2. In Joplin, open the plugin settings (**Options > Plugins** on desktop, **Configuration > Plugins** on Android).
3. Choose **Install from file** (on desktop, behind the gear icon; on Android, it may be under the advanced settings) and select the `.jpl` file.
4. Restart Joplin.
5. Optional: tap the last icon in the editor toolbar (two gears) to move this plugin's button to the beginning of the toolbar, or anywhere else that suits you.

## Usage

1. Open the note you want to move.
2. Tap the **Move note to notebook** button in the editor toolbar.
3. Type part of the notebook name.
4. Select the notebook and press **Move**. If only one notebook matches, it is selected automatically.

## Known limitations

On Android the keyboard does not open automatically. Tap the search field to start typing.

## Building from source

```
npm install
npm run dist
```

The `.jpl` file is created in the `publish` folder.


## Screenshots:
## Android:
<img width="300" alt="Screenshot_20261230-123527+" src="https://github.com/user-attachments/assets/29b1f006-17ac-406f-8d8d-2b40e68db4bf" />
<img width="300" alt="Screenshot_20261230-123557+" src="https://github.com/user-attachments/assets/3afd8532-3aed-46ea-8832-e7c2aa04c0dc" />
<img width="300" alt="Screenshot_20261230-123606+" src="https://github.com/user-attachments/assets/c7c791f9-22bb-4f51-9f62-c5a8509855fa" />

## Windows:
<img width="1126" height="293" alt="Joplin-2026-12-30 13_23_21" src="https://github.com/user-attachments/assets/7e4bea2e-3a61-49be-b42d-eaa96683c01c" />
<img width="450" alt="Joplin-2026-12-30 13_24_51" src="https://github.com/user-attachments/assets/22fab1f4-48f8-4424-8be0-f8ab4534062b" />
<img height="450" alt="Joplin-2026-12-30 13_25_31" src="https://github.com/user-attachments/assets/a842d58b-47d1-4f53-bd87-174591b8b911" />


## Planned To-Dos

### Backlog / Ideas
- [ ] auto recognize Serbian Cyrillic -Latin letters: while typing "zdr" and "здр" are both recognized no matter which letters are typed.
- [ ] add "focus" checkbox next to a desired notebook in "move" dialogue window.

### Completed
- [x] Initial setup
