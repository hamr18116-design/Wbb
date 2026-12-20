# Tech Innovators Club Portal
Web Development I - Level 2 - IT Department - Borg El Arab Technological University

## Structure
- `*.html` - 10 pages (index, events, event-details, members, register, join-club, projects, gallery, about, contact)
- `css/style.css` - all styling (variables at the top control colors)
- `js/data.js` - all sample content (events, members, news, projects, gallery, FAQ)
- `js/main.js` - shared header/footer, mobile menu, and page rendering/search/filter
- `js/forms.js` - validation + success messages for the 3 forms
- `images/` - put real photos here if you replace the placeholders

## Run / deploy
No build step. Open `index.html` in a browser, or upload the whole folder to the server's web root.

## How to change things
- Add an event/member/news item: edit `js/data.js`.
- Add a menu link: edit `NAV_LINKS` in `js/main.js`.
- Change colors: edit `:root` in `css/style.css`.
- Add a validation rule: edit `PATTERNS` in `js/forms.js`, then add `data-rule="name"` to the input.
