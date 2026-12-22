/* MERIDIAN · config */
(function(M){
'use strict';

/* ── Where check-ins go ────────────────────────────────────────────────
   Paste your Apps Script Web-app URL here after deploying server/Code.gs.
   Empty string = everything stays on the device. The app works either way. */
M.CHECKIN_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxkNKQxr-SrVrt1PqY-ZQ1LPGFvkwOFeyc-YtZRIERqfvoIg2REJ0zJNa7NqxHA2by2/exec';

/* Optional: your Google Sheet, linked from the admin screen. */
M.SHEET_URL = '';

/* ── Live roster ───────────────────────────────────────────────────────
   Paste the PUBLISHED CSV url of your access-code sheet here and codes
   become something you edit in a spreadsheet instead of in code — add a
   row, someone can sign in; delete a row, they cannot. No redeploy.

   In the sheet:  File → Share → Publish to web → the "Codes" tab → CSV.
   Columns:       Code | Role | Seat | Name (optional) | Active
   Role is participant / recruiter / admin. Active is TRUE or FALSE.

   The baked-in M.ROSTER below stays as the offline fallback, so a
   dropped connection never locks the room out mid-session.

   Same caveat as everything else here: a published sheet is public.
   This gates content; it does not secure it. */
M.ROSTER_CSV = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQptExgi0IFtQuDtywHgaws8Kn4tA1ZOWWuFGoABd4PKWe-6axrBcW9xHWlrN7_VEvp8oiiqLbot8Ze/pub?output=csv';

/* ── Access codes ──────────────────────────────────────────────────────
   The workshop is over, so its twenty participant seats and the facilitator
   seat are switched off. One viewer code stays, for anyone who wants to look
   at the work. It unlocks all seven cities immediately, and activity is
   tagged separately.

   To run a cohort again, issue NEW codes in the access-code sheet. The old
   ones are in this repository's history, so treat them as public.

   This gates content. It does not secure it: there is no server, so the
   list below is readable in this file by anyone who opens it. Nothing
   confidential belongs behind it. */
M.ROSTER = [
  { code:'MERIDIAN-TOUR', role:'recruiter' }
];

M.XP = { city:60, correct:12, checkin:10, note:40 };

M.TIERS = [
  { rank:'Clerk',            min:0 },
  { rank:'Analyst',          min:150 },
  { rank:'Underwriter',      min:420 },
  { rank:'Chief Risk Officer', min:820 }
];

/* Where this copy of Meridian lives. It appears on the shared passport
   card, which is the one place the app has to name itself to someone who
   has never seen it — so set it to the real URL before you hand the link
   out, or the card will advertise wherever you happened to run it.
   Left empty, the card falls back to the address in the browser bar. */
M.SITE_URL = 'https://mrrexter101.github.io/meridian/';

/* Must match POST_TOKEN in server/Code.gs. It stops the endpoint accepting
   writes from anyone who merely finds the URL — but it IS in this file, and
   this file ships to the browser, so treat it as a lock on the front door
   rather than a secret. Anything genuinely sensitive must not go through it. */
M.POST_TOKEN = 'Meridianismy2ndprojectyayy#';

})(window.M = window.M || {});
