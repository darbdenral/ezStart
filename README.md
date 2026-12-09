# ezStart

A customizable new tab page for Chrome, made of small tools called widgets. See which of your favorite Twitch, Kick and YouTube streamers are live, check the weather, keep your tasks and bookmarks handy, and more. Free and open source.

![ezStart with a dark theme and wallpaper, showing a clock, search, live streamers, weather, moon phase and bookmarks](docs/screenshot.png)

## What it does

- **72 widgets**: clocks, weather, calendar, tasks, notes, bookmarks, live streamers (Twitch, Kick and YouTube), news, stocks, radio, calculators and more
- **Pages** to keep different widgets apart, each laid out as Grid, Columns or List
- **Your look**: Light, Dim or Dark theme, 8 accent colors, your own wallpaper or Bing's photo of the day, and see-through widgets
- **No account**: your settings and notes are saved in your browser. Export a backup from Preferences at any time.
- **A short walkthrough** the first time you open it

### Example: the live streamer widgets

See which of your favorite streamers are live without opening each site.

**Supported platforms:** Twitch, Kick and YouTube, with one widget for each.

- Add up to 20 channels to each widget. You don't need to sign in.
- See who's live, what they're streaming and how many people are watching. Live channels are listed first.
- Click a streamer to go straight to their channel.
- The list updates by itself while ezStart is on screen. You can choose every 1, 2 or 5 minutes.
- Turn on **Sound when live** to hear a chime when someone goes live while ezStart is on screen.
- The YouTube widget also shows upcoming scheduled streams.

To set one up, click **Add widget** and choose **Twitch live**, **Kick live** or **YouTube live** under Info. Then click **Edit** and the gear on the widget to add your channels.

## Install

ezStart isn't in the Chrome Web Store, so you add it by hand:

1. Under **Releases** on the right of this page, open the latest release and download its **ezStart** ZIP file. Unzip it somewhere you'll keep it.
2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and choose the unzipped **ezStart** folder.
5. Open a new tab.

You can also click **Code**, then **Download ZIP**, and choose the `dist` folder in step 4. That gets the newest changes, which may not be in a release yet.

Keep the folder where it is, because Chrome loads ezStart from there.

**To update:** export a backup from Preferences first. Then replace the files in the same folder with the new ones and click the reload button on ezStart at `chrome://extensions`. Don't remove the extension, because that deletes your saved data.

**See ezStart in more places:** ezStart replaces the new tab page, and Chrome can show that page in other places too. Open Chrome's **Settings**, then:

- **Home button:** under **Appearance**, turn on **Show home button** and choose **New Tab page**.
- **When Chrome starts:** under **On startup**, choose **Open the New Tab page**.

## How to use it

Open a new tab and ezStart is there. A short walkthrough runs the first time. To see it again, open **Preferences** (the gear at the top) and click **Show walkthrough**.

- **Add a widget:** click **Add widget** and pick one. It goes on the page you're on.
- **Move, change or remove widgets:** click **Edit**. Drag a widget to move it, or use the buttons on it: the arrows move it, the gear opens its options (if it has any), and the X removes it. Click **Done** when you're finished.
- **Resize a widget:** click **Edit**, then drag its bottom-right corner on a Grid page. It snaps to the grid, so you can stretch it to fill a gap. On Columns and List pages, drag the bottom edge to change the height.
- **Fill a gap:** in Edit mode, empty spaces on a Grid page are outlined. Click one to add a widget sized to fit it.
- **Add a bookmark:** click **Edit**, then **+ Add** on the Bookmarks widget, and paste a link.
- **Pages:** click **+ Page** to make a new one. Double-click a page's name to rename it. To delete the page you're on, click **Edit**, then the X on its tab.
- **Page style:** choose **Grid**, **Columns** or **List** at the top. Each page remembers its own.
- **Colors and background:** click the paint icon at the top to change the theme, accent color, wallpaper (including Bing Daily), opacity and blur.
- **Backups:** open **Preferences** and click **Export** to save everything to a file, or **Import** to bring it back. Importing replaces what you have now.

| Shortcut | What it does |
|---|---|
| `1` to `9` | Go to that page |
| `/` | Jump to the search box |
| `Ctrl+E` | Turn Edit mode on or off |
| `Ctrl+K` | Open Add widget |

On a Mac, use `Cmd` instead of `Ctrl`. Shortcuts work only when you aren't typing in a box, so click an empty part of the page first.

## Privacy

ezStart has no server of its own, no analytics and no ads. Widgets that show live information contact other websites directly, and those sites can see your IP address, as with any website you visit. In particular:

- **Fonts** load from Google Fonts.
- **Site icons** may be requested from DuckDuckGo, then Google, so they can see the names of sites you've linked to.
- **The Audacy radio widget** looks up your approximate location from your IP address to suggest local stations. It uses freeipapi.com, or ipapi.co and ipwho.is if that fails. This happens whenever the widget loads.
- **Hacker News, Stocks, Crypto, RSS and GitHub trending** fall back to api.allorigins.win when a direct request fails. That service can see what was requested.
- **Weather** sends the city you enter to Open-Meteo.

Chrome will say ezStart can "read and change all your data on all websites". It asks for this so widgets can load feeds from any site you choose, and so the Bookmarks widget can take a picture of a page when you click its screenshot button. It does not run code on the pages you visit.

## Build it yourself

You need [Node.js](https://nodejs.org).

```
npm install
npm run build
```

This compiles `src/` into `dist/`. Use `npm run watch` while you work. [CLAUDE.md](CLAUDE.md) explains how the code is organized and how to add a widget.

## License and warranty

ezStart is released under the [MIT License](LICENSE). It's free to use, change and share, and it comes **as is, with no warranty of any kind**.

The ezStart [icons](icons) are free for anyone to use for anything, with no credit needed ([CC0](https://creativecommons.org/publicdomain/zero/1.0/)).

ezStart includes other open source software, listed in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

ezStart is not affiliated with or endorsed by any of the companies or services its widgets connect to. Their names and logos belong to their owners. Some widgets use data sources that aren't official public APIs, so they may stop working without notice.
