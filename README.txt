============================================================
VOW NOIR — by ALVOR
A dark, editorial one-page website for wedding photographers
============================================================

Thank you for buying VOW Noir. This file walks you through
everything, step by step. You do not need to know how to code.
Take it slowly — most people are done in under an hour.


WHAT YOU RECEIVED
------------------------------------------------------------
  index.html    your page (the words live here)
  style.css     the design (colours and spacing live here)
  script.js     the CONFIG — where you edit names and photos
  images/       the photographs (yours replace these)
  README.txt    this guide

The demo photographs are placeholders. The site becomes yours
when your words and your photos are in.


STEP 1 — SEE YOUR SITE (2 minutes)
------------------------------------------------------------
1. Open the folder you downloaded.
2. Double-click "index.html".
3. It opens in your browser. That is your website, working.

Keep this tab open. After every change below, go back to the
tab and press Ctrl+R (Windows) or Cmd+R (Mac) to refresh
and see what changed.


STEP 2 — YOUR PHOTOS (the important one)
------------------------------------------------------------
The demo photos have names like gallery-1.jpg, gallery-2.jpg,
up to gallery-18.jpg, plus hero.jpg and about.jpg.

The easiest method — no code at all:
1. Open the "images" folder.
2. For each photo you want to replace, rename YOUR photo to
   exactly the same name (for example: gallery-3.jpg).
3. Copy your photo into the folder and let it replace the old
   one when the computer asks.
4. Refresh the page. Your photo is in, in the right place,
   already cropped to fit.

Keep the names exactly as they are — same spelling, same
".jpg" ending. That is the whole trick.

The gallery has 18 photos, in three moods: Couples, Details
and Night. The buttons above the gallery filter them.


STEP 3 — THE GALLERY LIST (in script.js)
------------------------------------------------------------
Open "script.js" in any text editor (Notepad works; a free
app like VS Code is nicer). At the top you will find the
CONFIG — the control panel of your site.

There is a list called "photos". Each line is one photo:

  { file: "gallery-1.jpg", category: "couples", caption: "Ines & Robbe — Antwerp, November" },

  file     — the photo's name in the images folder
  category — "couples", "details" or "night"
             (this is what the filter buttons use)
  caption  — the line of text under the photo

THE SAFETY RULES — read once, they save you:
* Change only the words inside the "quotes".
* Keep every comma and every bracket exactly as it is.
* If you misspell a photo's name, that photo simply does
  not appear — nothing breaks, no error shows. Check the
  spelling and refresh.

You can have fewer photos: delete a whole line (from { to },)
and the gallery closes the gap by itself.


STEP 4 — YOUR NAME AND YOUR WORDS (in index.html)
------------------------------------------------------------
Your name appears at the very top of script.js:

  photographerName: "Sofia Almeida",

Change the name inside the quotes and it updates in the
menu, in the big title and in the browser tab — all at once.

The other texts — your story, your packages and prices, the
questions and answers — live in "index.html":
1. Open "index.html" in your text editor.
2. Press Ctrl+F and search for a word you see on the page
   (for example: Essential).
3. Type your words in its place, between the > and < signs.
4. Save the file and refresh the browser tab.

Change one thing at a time and refresh after each change.
If anything ever looks wrong, press Ctrl+Z to undo, save,
and refresh again.


STEP 5 — THE BOOKING FORM
------------------------------------------------------------
The form at the bottom is where couples enquire. As
delivered, it does not send emails yet — when a couple
submits it, it shows a thank-you note on the page.

To receive real enquiries (free, about 10 minutes):
1. Create a free account at formspree.io.
2. Create a new form there and copy the address it gives you
   (it looks like https://formspree.io/f/xxxxxxx).
3. In "index.html", search for:  id="bookingForm"
4. In that line, add this, just before the closing > :
      action="https://formspree.io/f/xxxxxxx" method="POST"
   (with YOUR address inside the quotes).
5. Save and refresh. Send yourself a test enquiry from
   the page — it should arrive in your email.

Other services work the same way (Netlify Forms, Basin,
Getform) — the idea is always: the form points to the
address the service gives you.


STEP 6 — PUT IT ONLINE (free)
------------------------------------------------------------
Your site is three files and a folder of images. Any static
host carries it for free. The easiest:

NETLIFY DROP (2 minutes, no account needed to try)
1. Go to app.netlify.com/drop
2. Drag the WHOLE folder (not the zip) onto the page.
3. You get a live address like your-site.netlify.app
4. Create the free account to keep it and rename the address.

GITHUB PAGES (if you already use GitHub)
1. Create a repository and upload the files.
2. Settings → Pages → publish from the main branch.

Your domain (www.yourname.com) can be connected afterwards
in the host's settings — every host has a short guide for it.


QUESTIONS PEOPLE ASK
------------------------------------------------------------
Q: A photo does not appear. What happened?
A: The name in the CONFIG list and the name in the images
   folder are not identical. Check the spelling letter by
   letter, including ".jpg". The site hides a photo it
   cannot find instead of showing a broken square.

Q: I changed something and the page looks broken.
A: Press Ctrl+Z in the editor until the last change is
   undone, save, refresh. One change at a time is the rule.

Q: Can I change the colours?
A: Yes. Open "style.css" and look at the very top, in the
   block that starts with :root — four colours run the
   whole design:
      --background   the warm black of the page
      --text         the ivory of the words
      --gold         the aged gold of details
      --surface      the slightly lighter black of borders
   Change a value there and it changes everywhere at once.

Q: Why "Noir"? Can I make it light?
A: VOW Noir is the dark edition of VOW, designed for
   night, candlelight and evening weddings. If you prefer
   the light, airy original, that is VOW — the same site
   in ivory and daylight. Many photographers keep both:
   one look per season.

Q: Do I pay anything monthly?
A: No. The template is yours, once. The free hosting above
   is enough for most photographers; a domain, if you want
   one, costs a few euros a year at any registrar.


SUPPORT AND GUARANTEE
------------------------------------------------------------
Stuck after following this guide? Email ALVOR with a
screenshot of what you see and the step where it happened.
You will get an answer from the person who built the site.

Every ALVOR template comes with a 14-day guarantee:
if it is not for you, write within 14 days of buying
and you will be refunded. No forms, no interrogation.

------------------------------------------------------------
Swap in your words, swap in your photos, publish.
— ALVOR, designed and built in Brussels
============================================================
