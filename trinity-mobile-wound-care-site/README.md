# Trinity Mobile Wound Care website

Plain HTML and CSS, plus one small script that shows reviews. No build step, plugins, cookies or tracking.

| Page | File |
| --- | --- |
| Home | `index.html` |
| Treatments | `treatments/index.html` |
| Home health agencies | `healthcare-partnerships/index.html` |
| Insurance | `insurance/index.html` |
| Reviews | `reviews/index.html` |
| Contact | `contact/index.html` |
| Website privacy | `privacy/index.html` |
| Page not found | `404.html` |

Colors, fonts and layout are in `assets/style.css`.
The phone number, fax, email and referral link appear on every page, so search all files when changing one.

## Reviews

To switch on the "Leave a review" button, paste your Microsoft Forms link into `form_link` in `assets/reviews.json`.
Posting reviews on the site is optional.

Nothing appears on the site until you add it to `assets/reviews.json`.

1. A review arrives in Microsoft Forms.
2. Confirm you have the patient's signed HIPAA authorization to publish it, and remove details it does not cover.
   Apply the same standard to good and bad reviews. Do not hold one back because it is negative.
3. On GitHub, open `assets/reviews.json`, choose Edit, and add it between the square brackets. Put a comma between reviews. Newest goes first.

```json
{
  "form_link": "https://forms.office.com/r/YOUR-FORM",
  "reviews": [
    { "name": "First name or initials", "area": "City", "date": "Month Year", "text": "What they wrote." }
  ]
}
```

The review button opens `form_link`. While that is blank, the button calls the office.
To take a review down, delete its line. Old versions stay visible in the repository history, so never add anything the writer has not agreed to publish.

This repository is public. Never add patient information or passwords.
