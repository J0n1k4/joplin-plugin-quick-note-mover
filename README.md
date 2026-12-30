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
