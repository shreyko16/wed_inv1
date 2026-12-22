# Shrey & Subhrima

Open index.html to preview the invitation. Keep the directories together. The pearl accepts a pull, a tap or keyboard activation. Skip jumps directly to the invitation. The navigation menu opens the full section list.

## Publish on GitHub Pages

1. Extract the ZIP. Create your repository. Upload the contents of wedding-invitation so index.html, config.js, css, js, vendor and assets sit at the root. Keep asset filenames and case unchanged.
2. In Settings → Pages, select Deploy from a branch, main, / (root), and Save.
3. Copy the HTTPS address GitHub displays after deployment. Test the address on your phone. The share buttons use the page address automatically. For a custom domain set links.website in config.js.
4. In index.html change the og:image value to the full public address ending in /assets/social-preview/preview.jpg. For example, append assets/social-preview/preview.jpg to the GitHub Pages URL ending in a slash. Commit before the first WhatsApp share. Crawlers read static metadata and may cache it.
5. Check Maps, RSVP, sound, calendar downloads and native sharing from the published link. Copy the URL into a regular browser if an in-app browser blocks downloads.

## Personalise in config.js

- Keep quotes and commas. Event dates are YYYY-MM-DD and start and end are 24-hour HH:MM in India. The third event is the Muhurat. The times export as UTC for correct international display, with one-hour ICS reminders. Calendar providers control their own web reminders.
- Add a private Google Form URL under links.wishes to show the separate blessings button. Keep responses private in the form settings. No submissions are stored by the website.
- Story rows use [year, heading, story text, optional photo index]. Photo numbers start at zero. Replace the short headings and empty stories when ready. The current story contains no invented anecdotes.
- The six Drive photographs are local display-size copies. To replace a photo, add the new file in assets/photographs and update its filename and caption. Entries 4 and 5 are the shared family photos. The gallery links to the supplied album. Clear links.album to hide the link. Published photos and a public repository are accessible to anyone with the URL.
- Guest palettes and attire are suggestions. Change dress and colors in each event. Art names point to WebP files in assets/illustrations. Update music.source for your own licensed audio. The included original synthesized instrumental uses struck-string tones, a drone and a flute-like melody. It is not a live santoor recording.
- After date, name or venue changes, reopen stationery.html and print to PDF with backgrounds enabled and no margins. Save to assets/documents/Shrey-Subhrima.pdf. Capture stationery.html?social at 1200 × 630 for the social image. Refresh the title and Open Graph text in index.html.
- The mobile artwork and animations are interpretations of the video. The ribbon, curtains and envelope use layers and browser animation. The location panel uses verified pin links in place of an embedded map. No contact details, hashtag or venue photograph are included.

## Checks and credits

Tested locally with Chromium under a repository subpath. Actual iOS, Android, WhatsApp, Instagram, external calendar accounts, cab bookings and the future public URL need live device checks. No form was submitted. Fonts are bundled with licenses. GSAP and ScrollTrigger retain their distribution headers. The photographs are personal and are not licensed for reuse by others.
