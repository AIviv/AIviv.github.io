# Vivek Shanker: personal website

A simple, fast personal site built with **Jekyll**, the system **GitHub Pages** uses to build websites
for free. You write blog posts as plain-text Markdown files, and GitHub turns them into styled pages.

Nothing has been published yet. Everything below is for when you're ready.

---

## What's in this folder

| File / folder | What it is |
|---|---|
| `index.html` | Home page |
| `about.html` | About page |
| `projects.html` | Projects page. Copy a `<article class="card project-card">` block to add one |
| `blog/index.html` | The list of blog posts (fills itself in automatically) |
| `contact.html` | Contact form (opens the visitor's email app) |
| `_posts/` | **Your blog posts.** One `.md` file per post |
| `_drafts/TEMPLATE.md` | A copy-and-fill template for new posts (never published) |
| `_config.yml` | Site settings: name, email, LinkedIn, web address |
| `assets/` | Styles (`css/style.css`), contact form script (`js/`), images (`img/`) |
| `_layouts/`, `_includes/` | Page frame shared by every page (header, footer) |

Your CVs and the original photo sit **outside** this folder on purpose, so they never get published.

---

## Writing a blog post

1. Copy `_drafts/TEMPLATE.md` into `_posts/`.
2. Rename it `YEAR-MONTH-DAY-short-title.md`, for example `2027-01-20-my-first-iot-sensor.md`.
   The date in the name is the post's date.
3. Edit the `title`, `description` and `tags` at the top, then write below the `---` line.
4. Upload it to GitHub (see "Updating the site" below). It appears on the blog in about a minute.

Markdown basics: `## Heading`, `**bold**`, `*italic*`, `- bullet`, `[link text](https://…)`.
The template shows images and code blocks too.

---

## Putting it online for free (GitHub Pages)

You only do this once. No software to install; everything happens in the browser.

1. **Create a free GitHub account** at github.com, if you don't have one. Pick your username carefully:
   it becomes part of your web address.
2. **Create a new repository** (the "+" menu, then "New repository").
   - Name it exactly **`<your-username>.github.io`**, e.g. `vivekshanker.github.io`.
   - Set it to **Public** (free Pages hosting requires this).
   - Click **Create repository**.
3. **Upload the files:** on the new repository page, click **"uploading an existing file"**. Open this
   `website` folder in File Explorer, select **everything inside it** and drag it onto the page.
   Click **Commit changes**.
   - Hidden-looking folders like `_posts` and `_layouts` must be included. If drag-and-drop skips them,
     drag each folder in separately.
4. **Turn on Pages:** go to **Settings, then Pages**. Under "Build and deployment", choose
   **Deploy from a branch**, branch **main**, folder **/ (root)**, and click **Save**.
5. After a minute or two your site is live at **`https://<your-username>.github.io`**.
6. Open `_config.yml` on GitHub (click it, then the pencil icon) and set
   `url: "https://<your-username>.github.io"`. This makes link previews and the RSS feed use the right address.

**Using a different repository name?** If you name it something else, like `website`, the address becomes
`https://<username>.github.io/website`. In that case, also set `baseurl: "/website"` in `_config.yml`.

**Want your own domain later** (like `vivekshanker.com`)? Buy it from any registrar (about US$10–15 a year),
then add it under Settings, Pages, Custom domain. GitHub's guide walks through the DNS settings.

---

## Updating the site

- **In the browser:** open any file on GitHub, click the pencil icon, edit, then **Commit changes**.
  To add a post, open the `_posts` folder, click **Add file, then Upload files**.
- **Or with GitHub Desktop** (a free app): it keeps this folder in sync with GitHub, so you edit locally
  and click "Push".

The site rebuilds automatically after every change. If something breaks, GitHub emails you, and the
**Actions** tab shows the error.

---

## Previewing on your own computer (optional)

You don't need this to publish, but it lets you see posts before they go live.

1. Install **Ruby+Devkit** from rubyinstaller.org (accept the defaults; tick "MSYS2" at the end).
2. In a terminal opened in this `website` folder, run `gem install bundler`, then `bundle install`.
3. Run `bundle exec jekyll serve --drafts`, then open http://localhost:4000

---

## Changing things

- **Name, email, LinkedIn:** `_config.yml`
- **Colours and fonts:** the variables at the top of `assets/css/style.css`
- **Headshot:** replace `assets/img/headshot.jpg` (portrait, about 800 × 1000 px)
- **Navigation links:** `_includes/header.html`

### About the contact form

The form doesn't send anything itself. It opens the visitor's own email app (Outlook, Gmail app, Mail…)
with a message to you already written, so there's no server, account or monthly fee. On a computer with
no email app set up, the page shows your address and a "Copy message" button instead.
