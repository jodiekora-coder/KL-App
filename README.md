# KL App

Home-screen web app for Kora Lawler Aesthetics: make a branded skincare routine video after a skin consultation.

- Runs entirely on the device. No patient details are entered or stored.
- Product photos stay in the browser on that device.
- Install: open the site in Safari, tap Share, then Add to Home Screen.

## Invoices (invoice.html)

Tap-to-add invoice maker in the KL Invoices style. Numbers continue from KL-2026-0419. No client details go on the invoice.

- The price list is NOT in this repo. It is loaded once on the iPad by pasting a private price list code, and can be edited in Settings.
- Invoices made are logged on the device only (localStorage). Nothing is uploaded.
- "Send or save PDF" opens the iPad share sheet (WhatsApp, Mail, Files).

## Clinic policies (policies.html)

Folders for each section of the KL Clinic Compliance Checklist. Upload a photo or PDF into any folder to keep it there.

- Uploaded documents are stored on the device only (IndexedDB). Nothing is uploaded or added to this public repo.
- "Back up all" opens the iPad share sheet to save copies to Files, iCloud Drive or Google Drive. Deleting the app deletes its stored documents, so back up regularly.

## Stock (stock.html) and order forms (orders.html)

Stock opens a small hub: the Stock list (the shared stock tracker) and Order forms.

Order forms: tap products and amounts, then the app makes a finished PDF order form to send.

- Health Exchange: their own blank order form (`ord/hx-form.png`) is filled in at the right lines, with the delivery option, the unlicensed medicine statement and the prescriber's signature. The product list (`ord/hx-catalogue.js`) has codes and names from the April 2026 price list only.
- SkinPen (Crown Aesthetics): no supplier form exists, so the app makes a Kora Lawler branded purchase order.
- Account code, delivery address, prescriber name and all prices are NOT in this repo. They load once on the iPad from a private setup code and are stored on the device only (localStorage). Signatures are only kept if the user ticks "Keep my signature on this iPad".

## Clinical notes (notes.html)

Dictated clinic-only notes in the KL "Addendum to clinical record" layout, saved as an A4 PDF for Clever Clinic.

- Dictate the whole note in one go; spoken headings sort the words into sections. Each section also has its own Dictate button.
- Clinical photos, consent ticks, skincare-video tick, optional Content and paid partnership section, next appointment box.
- Signature, name, role and Medical Council number are saved on the iPad (localStorage). Patient notes and photos are kept only on the iPad (IndexedDB) until "Start new note", and an unfinished note is wiped after 3 days. Nothing is uploaded and no patient details are in this repo.

## Treatment forms (forms.html)

Per-treatment documents (SkinPen, skin boosters, anti-wrinkle, skin consultation) and a tick-through suitability checklist (SkinPen). Add a treatment by adding an entry to `TREATMENTS` in forms.html and its PDFs under `forms/<treatment>/`.

- Documents (aftercare, information leaflet, consent form, blank checklist) open or send from the iPad. They hold no client details.
- Private handouts that name prescription medicines (anti-wrinkle leaflet and consent, skin consultation take-home sheet) are NOT in this repo. They are added once on the iPad with "Add from Files" and kept on the device only (IndexedDB).
- The suitability checklist makes a KL-branded PDF with the practitioner's saved name, IMC number and signature (from Clinical notes). Use the client number, never the name. Answers stay on the iPad only (IndexedDB) until "Start new checklist", or 3 days. The outcome can be added to today's clinical note.

Invoices can now be made as a Receipt (paid in clinic, with date and method).

## Referral letter (referral.html)

Forms › Letters › Referral letter. Makes an A4 letter on KL letterhead (logo, navy and gold, Instrument Serif) to share or save as a PDF.

- Name, qualification, IMC number, the date and the clinic address fill in by themselves. Name, qualification and IMC can be changed under "Your details on the letter" (saved on the iPad). The signature comes from Clinical notes; without one, the letter has a line to sign by hand.
- Fields for the doctor or clinic and their address, Re: patient name and date of birth, and the letter itself (Dictate, or the keyboard mic in the home-screen app). A blank line starts a new paragraph; **stars** highlight words.
- **Paste whole letter**: paste (or dictate) a full letter and tap "Sort into the letter". It finds the doctor or clinic and address, the date, the greeting, the Re: line (patient name and DOB) and the letter, and fills the boxes. A pasted sign-off ("Yours sincerely" onwards) is dropped, because your details are added by themselves.
- The letter stays on the iPad only (IndexedDB) until "Start new letter", or 3 days. Recently used doctors and clinics (no patient details) are remembered on the iPad for quick picking. Nothing is uploaded and no patient details are in this repo.
