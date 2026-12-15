# Samandar Karimov — personal website

A static website (plain HTML, CSS and JavaScript): **Home**, **Projects**, **Robotics internship**, **News**, **Contact** and **Donate**, plus six pages under **More**: **Hobbies**, **Countries**, **Recommendations**, **Studies**, **Thoughts** and **AI experiments**. It needs no installation and can be hosted for free on GitHub Pages.

## What's in this folder

| File | What it is | Edit it? |
|---|---|---|
| `content.js` | **All the text, links and pictures** | **Yes, this is the only file you edit** |
| `images/` | Photo, project pictures, internship videos, link-preview card | Add your own files here |
| `files/` | PDFs people can download (internship documents, CV, certificates) | Add your own files here |
| `CNAME`, `.nojekyll` | The site's domain for GitHub Pages, and a switch that makes GitHub serve the files as they are | `CNAME`, only if the domain changes |
| `index.html`, `projects.html`, `e-tender-ai.html`, `doc-ai.html`, `izb-crm.html`, `restaurant-ms.html`, `tasbih-app.html`, `internship.html`, `news.html`, `contact.html`, `donate.html`, `hobbies.html`, `countries.html`, `recommendations.html`, `studies.html`, `thoughts.html`, `ai-experiments.html` | One small file per page | Only `index.html`, if the site's address changes |
| `sitemap.xml`, `robots.txt` | Help search engines find the pages | Only if the site's address changes |
| `assets/style.css`, `assets/site.js` | The design, and the code that builds pages from `content.js` | No |
| `assets/qrcode.js` | Draws the QR codes on the Contact page (MIT license) | No |
| `404.html` | Shown when a page doesn't exist | No |

## Edit the website

1. Open `content.js` in any text editor (VS Code, gedit, or directly on GitHub).
2. Change the text between the quotes. Keep the quotes, and keep the comma at the end of each line.
3. Save, then refresh the page in your browser.

**Add an item** (a project, a news item, a role): copy one whole `{ ... }` block including the comma after it, paste it next to the others, and change the text. **Remove an item**: delete its whole block.

**Formatting inside any text:** `**bold words**` and `[link text](https://example.com)`. For long text, use backticks `` ` `` instead of quotes; an empty line inside backticks starts a new paragraph.

**News:** put the newest item at the top. The home page shows the first three automatically.

**Projects:** each project on the Projects page has an `id`, so other pages can link straight to it, for example `projects.html#robot-safety`. E-Tender AI and IZB CRM have pages of their own (see below), and their cards on the home page open those. To add a project link (a website, a repository), add it to the `links` list under that project.

## News stories and photos

A news item can be a single line (`date` and `text`) or a **story** people can open. A story has a `title`, a short `text` shown before it's opened, the full story in `details`, and optional `photos`, `videos` and source `links`. The home page shows the three newest items, and a story there gets a "Read more" link that opens it on the News page. Each story also has its own address (for example `news.html#space-fest-2026`) that you can share.

To add photos to a story:

1. Put the pictures in the `images/news` folder (create it if it isn't there), for example `images/news/space-fest-1.jpg`.
2. List them under that story's `photos`, each with a short caption:
   `{ src: "images/news/space-fest-1.jpg", caption: "Our rocket on the launch pad" },`

A short news item (no title or details) can have `photos` too: they show as a small picture beside it, like the September 2026 item, and open full-screen when clicked.

To add a video, put it in `images/news` too and list it under `videos` with a picture to show before it plays (`poster`), a title and a line of text. Add `videoLayout: "portrait"` to the story for videos filmed upright on a phone. The Techstars story shows how. Keep videos short and small (a few MB); Claude can compress them.

Photos open full-screen when clicked; visitors can move between them with the arrows, the keyboard or a swipe. Keep each photo under about 500 KB (around 1600 pixels wide is plenty) so the page loads quickly, or send them to Claude to resize. Photos from phones can contain the location where they were taken, so it's worth removing that before publishing.

## The E-Tender AI demo (`demos/e-tender-ai/`)

The "Try it" block on `e-tender-ai.html` opens `demos/e-tender-ai/`: saved, read-only copies of the real application's pages for four roles (seller, intermediary, buyer, admin), with made-up tenders and companies. Don't edit these files by hand. To refresh them after the application changes, run in the `tender-ai` repository:

```
python tools/build_demo.py path/to/user-samandar.github.io/demos/e-tender-ai
```

and commit the result here. `robots.txt` keeps the folder out of search results.

## The Doc AI demo (`demos/doc-ai/`)

The "Try it" block on `doc-ai.html` opens `demos/doc-ai/`: saved, read-only copies of the web platform's pages for four roles (patient, clinic administrator, operator, admin), with made-up clinics and patients, in English, Uzbek and Russian. The patient's part is one recorded story. Don't edit these files by hand. To refresh them, run in the `doc-ai` repository, into an empty folder, and copy the result here:

```
python tools/build_demo.py path/to/new-folder
```

## The project pages (E-Tender AI, IZB CRM, RestaurantMS and Tasbih)

`e-tender-ai.html`, `doc-ai.html`, `izb-crm.html`, `restaurant-ms.html` and `tasbih-app.html` describe each project in full: why it exists, what it does, screenshots, how it works, where it stands and what it's built with. "Read more" on the Projects page opens them, and so do the cards on the home page. They are the `etender`, `docai`, `izbcrm`, `restaurantms` and `tasbih` blocks in `content.js`, right after the Projects page, and they're built from `sections` like the "More" menu pages. These section types suit projects best:

- **screens:** screenshots with a caption under each, two in a row. `wide: true` gives one a whole row, and `phones` lists phone screenshots, shown smaller in a row of their own (the Tasbih page has only `phones`). A click opens them full size.
- **flow:** boxes joined by arrows (up to four in a row), for how data moves. A step written as a list of boxes shows them together.
- **steps:** numbered boxes with a colored label: `tone: "done"` is green, `"progress"` amber and `"planned"` blue.
- **chips:** a row of short labels, such as the tools used.
- **demo:** a live web app inside the page. It shows a picture (`poster`) with a Start button, and only loads the app (`url`) when the visitor presses it; on a phone the button opens the app in a new tab. RestaurantMS uses it for its web demo, which lives in the RestaurantManagementSystem repository's `docs/` folder and is served by GitHub Pages at `karimov-dev.uz/RestaurantManagementSystem/`.

`buttons` puts buttons under a page's title, like *Try the live demo* and *Source code on GitHub* on the RestaurantMS page.

`description` is the line search engines show for the page. Put screenshots in `images/projects/<project>`, around 1440 pixels wide, as `.webp` or `.jpg`. The screenshots there come from copies of the apps running with made-up data: made-up tenders and a demo company in E-Tender AI, made-up students and parents, with phone numbers that can't exist, in IZB CRM, and the iOS Simulator with demo data in Tasbih (the app's own automatic build on GitHub takes them; phone screenshots are around 600 pixels wide). Keep it that way, and keep server addresses, passwords and links to private repositories off these pages.

To give another project a page: copy one of these blocks with a new name (say `robotics`), copy `izb-crm.html` to a new file and change its `data-page`, and add the name and file to `FILES` at the top of `assets/site.js` (and to `NAV_PARENT` there, so the menu highlights Projects). Then link to it from the project's card and add it to `sitemap.xml`.

## The Internship page

`internship.html` tells the story of the robotics internship: the application task, the G1 safety guide and the Go2 sim2real work. The robotics card on the home page and "About the internship" on the Projects page open it. Everything on it is in the `internship` part of `content.js`:

- **timeline:** the cards at the top. A `url` such as `"#g1-safety"` jumps to the part of the page with that `id`.
- **sections:** one block per stage, top to bottom. To add the next week, copy a whole `{ ... }` block, give it a new `id` and change the text. A block can use any of `text`, `steps`, `callout`, `flow`, `points`, `figures`, `documents`, `videos`, `media`, `tools`, `links` and `note` (they show in that order); leave out what you don't need.
- **media:** photos and videos side by side. A photo has `image`, a video has `src` and `poster`. Add `layout: "portrait"` for pictures taken upright on a phone, which then show three in a row.
- **figures:** charts, two in a row at their own shape, each with `src`, `alt` and `caption`; `wide: true` gives one the whole row. A click opens them full size.
- **status and tone:** the colored label next to a week. `tone: "done"` is green, `tone: "progress"` is amber.
- **documents:** put the PDF in `files/internship` and a picture of its first page in `images/internship`. PDFs open in a new tab.
- **videos:** short MP4 clips in `images/internship`, each with a `poster` picture that shows until it plays. Keep each clip under about 2 MB.

The G1 safety PDFs are public copies of the guide in the team's docs repository, plus the briefing slides. They contain no names or contact details of other people; keep it that way when you add documents, because anyone can download them.

## The Contact page

Each card in the `contact` part of `content.js` has:

- `value`: what the card shows, for example `@krmv_xan`.
- `copy`: what the **Copy** button copies, when it should differ from `value` (LinkedIn and GitHub copy the full link).
- `url`: where the **Open** button goes. Cards with a `url` also get a **QR code** button, so someone on a laptop can scan it with their phone. Leave `url` out for IDs that have no link, like WeChat or 1Fit.
- `action`: the Open button's text, and `note`: the short line under the value.
- `icon`: one of `mail`, `send`, `briefcase`, `code`, `chat`, `dumbbell`, `link`, `globe`.

The **Save contact** button downloads a contact card (`.vcf`) with your name, title, email and links; WeChat and 1Fit go into its notes. It's built from the cards, so it updates when they change. The small clock under the title shows your local time from `timeZone`.

## The "More" menu

To hide a page for a while, add its name to `off` near the top of `content.js` (for example `off: ["projects"]`). It disappears from the menus, buttons and link rows, and its address shows "Page not found"; take it out of the list to bring the page back as it was.

**More** at the top right opens a menu when the mouse moves over it; on phones, tap it. Each page in it is a block at the end of `content.js`, and `moreMenu` near the top lists them in order. In each block, `menuLabel`, `menuText` and `menuIcon` are the page's name, the short line under it and its icon in the menu.

| Page | File | What goes in it |
|---|---|---|
| Hobbies | `hobbies.html` | Cards with an icon or a photo, a title and a line of text. A card can also list `facts`, such as a favorite trail. |
| Countries | `countries.html` | Each country's two-letter code (`UZ`, `CN`, `KR`…), the cities and when. The name, the flag and the totals at the top are filled in from the code. |
| Recommendations | `recommendations.html` | One entry per letter: the writer's name and role, how they know you, one sentence from the letter, the PDF and a picture of its first page. |
| Studies | `studies.html` | Subjects at university (grouped by year) and outside it, each with a list of what you learnt (`learnt`). |
| Thoughts | `thoughts.html` | Short notes, newest first. A longer note adds `more`, shown after "Read more". Each note has its own address, like `thoughts.html#first-note`. |
| AI experiments | `ai-experiments.html` | Cards with a video or picture, "What I tried / What happened / What I learnt", tags and links. |

**Recommendation letters:** ask the writer before you publish their letter, and black out their phone number, email and signature, because anyone can download the PDF. Put the PDF in `files/letters` and a picture of its first page in `images/letters`, or send them to Claude to prepare.

**Add a page of your own** (say, Volunteering):

1. In `content.js`, copy one of the page blocks, paste it below the others and rename it `volunteering`.
2. Add `"volunteering"` to `moreMenu`.
3. Copy `hobbies.html` to `volunteering.html` and change `data-page="hobbies"` in it to `data-page="volunteering"`.
4. Add a line for it to `sitemap.xml`.

The menu, the page and the visitor log pick it up by themselves. A page is made of `sections`, and each section has a `type`: `cards`, `countries`, `letters`, `learning`, `notes`, `gallery` (photos that open full-screen), `text` (paragraphs in `body`), or `screens`, `flow`, `steps` and `chips` from the project pages. The comment above the pages in `content.js` lists them too.

## Meeting requests (Google Meet and coffee)

The Contact page has two request forms, set up in `contact.requests` in `content.js`:

- **Schedule a Google Meet:** name, email, topic, duration, and at least two times. Visitors enter times in their own time zone; you see them in Tashkent time.
- **Grab a coffee together:** name, email or Telegram, topic, place, duration and time. Coffee times are always Tashkent time.

You can change the titles, the durations people choose from (`durations`), and how many times they must suggest (`minTimes`, `maxTimes`).

**How requests reach you.** Each request is sent to `endpoint`: your Telegram bot's address followed by `/api/request` (the bot is the separate `portfolio-bot` project; its README explains the setup). The bot then messages you. While `endpoint` is empty, the form shows the visitor their request with a **Send by email** button instead, so nothing is lost.

If the visitor accepted the privacy popup (see the visitor log below), the request also says which pages they read before sending it, and roughly where it was sent from.

**Never put your bot's token in `content.js`.** The website is public and anyone can read its files; the token stays on the bot's server.

**What the website sends to the bot:** a `POST` request with a JSON body like this:

```json
{
  "type": "google_meet",
  "name": "Li Wei",
  "contact": "li.wei@example.com",
  "topic": "A possible collaboration on E-Tender AI.",
  "duration_minutes": 30,
  "times": [
    { "utc": "2026-10-16T07:00:00.000Z", "host_time": "Fri, 16 Oct, 12:00", "requester_time": "Fri, 16 Oct, 15:00" }
  ],
  "requester_time_zone": "Asia/Shanghai",
  "host_time_zone": "Asia/Tashkent",
  "page": "https://karimov-dev.uz/contact.html",
  "submitted_at": "2026-10-13T18:11:07.803Z",
  "seconds_on_form": 42,
  "website": "",
  "text": "New Google Meet request\n\nFrom: Li Wei (li.wei@example.com)\n...",
  "visit": { "pages": [{ "k": "internship", "t": 140 }, { "k": "contact", "t": 30 }], "active": 170 }
}
```

Coffee requests have `"type": "coffee"` and an extra `"place"`. `visit` is there only when the visitor accepted the privacy popup: the pages they opened (`k`) with the seconds they spent reading each (`t`). The `text` field is the finished message, so the bot can send it to you as-is. The bot should reply with any `2xx` status and allow requests from the website's address (CORS). `website` is a hidden field that only spam bots fill in; the website never sends those requests, and the bot can also ignore any request where it isn't empty.

## Visitor log (Telegram)

When `visits.endpoint` in `content.js` is set to your bot's address followed by `/api/visit`, visitors first see a small **privacy popup** with **Decline** and **Accept**. Nothing is logged until they press Accept. Then your bot sends you one Telegram message per visit:

```
👀 New visitor · Robotics internship
📍 Tashkent, Uzbekistan 🇺🇿 · 100000 · map
🌐 IP 203.0.113.7
🏢 Example Telecom (AS64500)
🔗 LinkedIn · linkedin.com
📱 Samsung SM-A546E · Android 14 · Chrome 131
🗣 Russian (Russia)
🕰 Their time 14:05 · Asia/Tashkent
🕒 Received 24 Nov, 14:05
```

As they read, the same message grows: each page with the reading time and how far they scrolled, what they did, and the total time.

```
📄 Pages
• Robotics internship · 2 min 30 s · 70% scrolled
• Contact · 30 s · 100% scrolled
👆 What they did
• Opened the PDF "Safety briefing"
• Played the video "G1 floor test"
• Opened the link github.com/NewUU-engineering
• Copied your email address
• Opened the Google Meet form (didn't send it)
⏱ 3 min reading · 4 min 5 s on the site
```

- **Reading time** counts only while the tab is in front and the visitor has scrolled, touched or typed in the last two minutes (or a video is playing), so a tab left open in the background doesn't inflate it.
- **What they did:** links to other websites, PDFs (recommendation letters included), videos, news stories and notes they open, copying your email, Telegram or other contact details, QR codes, saving your contact card, opening a meeting form, and sending one.
- **⚠️ maybe a VPN or proxy** appears when the visitor's clock is set to a different time zone than the one their IP address points to.
- **🏢 the network** (internet provider, university or company) needs a free IPinfo token in the bot; without one, that line is left out.
- **The phone model** is shown for Android phones in Chrome and similar browsers. iPhones only say "iPhone".

**The privacy popup** is the only place on the site that explains the log, as you asked. Its text is `visits.popup` in `content.js`, and its details list exactly what the message includes. Keep that list true if you change what's logged: if you don't set up IPinfo in the bot, delete the sentence about IPinfo. Changing the popup's text asks every visitor again; otherwise their choice is remembered for a year. The **Privacy settings** link at the bottom of every page opens the popup again, so people can change their mind; laws like GDPR require that withdrawing is as easy as agreeing. Browsers that send Global Privacy Control or Do Not Track never see the popup and are never logged, and neither are search engines, link previews or automated browsers.

**Where people found you.** Browsers name the site that linked to yours (Google, LinkedIn, GitHub…), and some apps name themselves (Instagram, LinkedIn, Facebook, WeChat, TikTok). Telegram and WhatsApp usually hide it, so those visits show as "Direct". To know for sure, add a tag at the end of the links you share:

- LinkedIn profile: `https://karimov-dev.uz/?from=linkedin`
- Telegram bio or channel: `https://karimov-dev.uz/?from=telegram`
- GitHub profile: `https://karimov-dev.uz/?from=github`
- CV: `https://karimov-dev.uz/?from=cv`
- A QR code on a poster: `https://karimov-dev.uz/?from=qr`

Tags work on any page, for example `https://karimov-dev.uz/internship.html?from=linkedin`. If a link already has a `?` in it, add the tag with `&` instead: `https://karimov-dev.uz/news.html?lang=ru&from=telegram`. A tag says where the link was posted, never who clicked it.

**Your own visits.** Open the site once on each of your devices with `?notrack=1` at the end, for example `https://karimov-dev.uz/?notrack=1`. That device then never sees the popup and is never logged. `?notrack=0` undoes it.

**What it can't tell you.** A visitor's name or Telegram account. City and country are approximate, especially on mobile networks and VPNs, and people who decline or ignore the popup aren't logged at all.

## The Donate page

Linked from the bottom of every page. Visitors can **buy you a coffee** (they pick 1, 3 or 5 coffees and see the total) or send any amount with **Click** or **Payme** to your card. Everything is in the `donate` part of `content.js`:

- `cardNumber`: your card number. Until you add it, the page says the card details are coming soon.
- `cardType` (Uzcard or Humo) and `cardName` (the name on the card, so people can check they're paying the right person).
- `price`, `currency` and `options` under `coffee`: the price of one coffee and the choices people see.

Only the card number goes on the website. Nobody needs the expiry date, the CVV or SMS codes to send you money, so never put those anywhere.

## Your photo

The photo is `images/samandar.webp`: a 600×800 portrait (3:4, from the top of the head to the chest), with the camera details removed. The home page shows it in a 3:4 frame with rounded corners, and Google gets it as your picture. To change it:

1. Copy a photo in the same 3:4 shape (at least 600×800 pixels) into the `images` folder, for example `images/samandar-2026.jpg`. A photo of another shape is cropped to fit, so keep your face in the middle.
2. In `content.js`, change `photo: "images/samandar.webp"` to the new file's name.

File names are case-sensitive once the site is online: `Samandar.JPG` and `samandar.jpg` are different files. Phone and camera photos carry hidden details such as the camera model, the date and sometimes the location; save a copy without them (for example with "Remove properties and personal information" in Windows) before you add it.

Under "Where I study and work" on the Projects page, the two cards show photos of New Uzbekistan University (`images/newuu-building.webp`, also used in the September 2026 news item) and IZB School (`images/izb-school-building.webp`). To change one, put the new picture in `images` and change its `image` under `places` in `content.js`. The cards crop the picture to fit; `focus` picks the part that stays in view, for example `focus: "center top"`.

To offer your CV, put `cv.pdf` in the `files` folder and add `{ label: "CV", url: "files/cv.pdf" },` to `links` at the top of `content.js`.

## Footer links

The links at the bottom of every page are the `links` list at the top of `content.js`. Your contact details appear only on the Contact page, so the footer just links there. While the visitor log is on, a **Privacy settings** link is added after them; it only reopens the privacy popup.

## More pages

The site can also build a **Writing** page (a blog, with a page for each article), **Publications**, **Talks**, **Teaching** (with full course pages), a **Services** page in several languages, and more. Ask Claude to add one: it needs a new block in `content.js` and one small HTML file.

## Change colors and fonts

In `content.js`, edit the `theme` block. Colors are hex codes like `#2558e5`; pick one at [htmlcolorcodes.com](https://htmlcolorcodes.com). Fonts can be any name from [fonts.google.com](https://fonts.google.com), written exactly as it appears there.

## Preview on your computer

Double-click `index.html`. That's it.

Or run a small local server from this folder, which behaves exactly like the online site:

```
python3 -m http.server
```

and open http://localhost:8000.

## Before you publish: connect the Telegram bot

The meeting forms and the visitor log only reach you once the bot is connected. Do this before you share the site:

1. Deploy the `portfolio-bot` project on Vercel, following its README. Open `https://<your bot's address>/api/visit`: it should say `"telegram":true`.
2. In `content.js`, set `visits.endpoint` to `https://<your bot's address>/api/visit` and `contact.requests.endpoint` to `https://<your bot's address>/api/request`. Never put the bot's token in `content.js`.
3. Optional: add a free IPinfo token to the bot to see each visitor's network. If you skip it, delete the IPinfo sentence from the popup in `content.js`.
4. Open the site once with `?notrack=1` on each of your own devices.
5. Test it from a private window: accept the popup, open a page or two, and check Telegram. Send yourself a coffee request too.

## Publish free on GitHub Pages, at karimov-dev.uz

The site is set up for its own domain, **https://karimov-dev.uz**. GitHub Pages hosts it for free, with HTTPS, so no paid hosting is needed. The `CNAME` file tells GitHub the domain, and `.nojekyll` makes GitHub serve the files exactly as they are.

1. **Claim the domain on GitHub first**, so nobody else can use it with GitHub Pages: on GitHub, open your account's *Settings → Pages → Add a domain*, enter `karimov-dev.uz`, and add the TXT record GitHub shows at your domain's DNS (step 4). Then press *Verify*.
2. Create a public repository named exactly **`user-samandar.github.io`** and put everything in this folder in it (including `CNAME` and `.nojekyll`).
3. In the repository, open *Settings → Pages*: *Deploy from a branch*, branch `main`, folder `/ (root)`. Under *Custom domain*, make sure it says `karimov-dev.uz` (type it and press *Save* if not). Do this before step 4, so the domain is already yours on GitHub when it starts pointing there.
4. At ahost (the domain's DNS management), add these records:

   | Type | Name | Value |
   |---|---|---|
   | A | `@` (the domain itself) | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | CNAME | `www` | `user-samandar.github.io` |
   | TXT | the name GitHub gives in step 1 | the value GitHub gives |

   If the DNS screen also takes IPv6 (AAAA) records, add `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153` and `2606:50c0:8003::153` for `@` too.
5. Wait until *Settings → Pages* says the DNS check passed, then tick **Enforce HTTPS**. DNS changes can take up to 24 hours to show up, and so can the HTTPS option. Keep the TXT record afterwards: it keeps the domain verified. `www.karimov-dev.uz` and `user-samandar.github.io` then lead to `https://karimov-dev.uz` by themselves.

From then on, to update the site, open `content.js` on GitHub, click the pencil icon, edit and commit. The site updates within a minute.

**If the address ever changes**, replace `https://karimov-dev.uz/` with the new one in five places: `url` in `content.js`, the `LINK PREVIEWS` lines in `index.html`, `sitemap.xml`, `robots.txt` and `CNAME`. Add the new address to the bot's `ALLOWED_ORIGINS` too.

## Search engines and link previews

When someone shares your link in Telegram or LinkedIn, the preview uses `images/og-image.png` and the `LINK PREVIEWS` lines in `index.html`. Once the site is online at the address in `content.js`, every page also tells Google its official address and who you are.

To get into Google sooner, add the site to [Google Search Console](https://search.google.com/search-console), paste the verification line it gives you into `index.html` where the comment says so, and submit `sitemap.xml`.

## If something goes wrong

- **A red box appears instead of the website:** there is a typo in `content.js`. The box names the line to check; it's usually a missing comma, quote or bracket on that line or the one above. (When you open the file by double-clicking, some browsers hide the line number; press F12 and look at the Console tab, or use the local server above.)
- **A picture doesn't show:** check that the file is in the `images` folder and the name in `content.js` matches exactly, including capital letters and the extension.
- **A change doesn't show up online:** wait a minute, then refresh with Ctrl+Shift+R to skip the browser's cache.
