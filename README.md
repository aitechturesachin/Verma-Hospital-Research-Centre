# Verma Hospital — digital healthcare demonstration

A local, dependency-free client prototype. No backend, accounts, deployment or internet access required.

## Run
Open `index.html` in Chrome or Edge after extracting the ZIP. If your browser restricts local file storage, run `python -m http.server 8000` from this directory and visit `http://localhost:8000`. Alternatively open the included `Verma_Hospital_With_Doctor_Portraits.html` for the fully self-contained demo. Browser storage is best effort; the demo still works in memory when storage is unavailable.

## Present to the client
1. Open the public website. Show the Hindi toggle, services, doctor directory, AI-generated conceptual exterior and facility visuals and Ayushman information.
2. Request an appointment using a fictional patient name.
3. Open Staff portal, choose Reception, then Appointments. Confirm the request and check in the patient by registering a new fictional record or choosing an existing one.
4. Switch role to Doctor, open OPD queue, complete a sample consultation, and view its printable record.
5. Switch role to Admin, open Billing, create a sample invoice and mark it paid. View the updated dashboard.
6. Reset demo data from the desktop sidebar to restore the original records.

## Source
- `index.html`: entry point
- `style.css`: responsive visual system and print styles
- `app.js`: UI rendering, demo records, workflows and browser storage
- `assets/`: five optimized AI-generated facility concepts (WebP): exterior, reception, consultation, ward and maternity care; eight fictional passport-style clinician portraits (one per public doctor card)
- `Verma_Hospital_With_Doctor_Portraits.html`: complete offline single-file version of the updated site
- `build_standalone.py`: rebuilds the self-contained HTML using Python 3; run `python build_standalone.py path/to/output.html` from the extracted source folder.

## Limitations
This is a prototype, not a production clinical system. Use fictional records only. Role switching is not authentication or authorization; browser storage is not suitable for medical records. No real bookings, payments, prescriptions, SMS, WhatsApp, PM-JAY or ABDM integrations. Public Hindi support is partial: hospital name, some doctor information, times and staff screens remain English. Doctor names, service categories, contact numbers and duty timings are derived from supplied photographs and need client verification. The five facility images are AI-generated concepts inspired by the reference photos. The eight clinician portraits are fictional illustrations, not photographs or claimed likenesses of the named doctors. The exterior is an architectural interpretation; interiors and people are fictional, not evidence of actual facilities, staffing or equipment. The original photos are excluded from these deliverables. Keep the visible AI disclosure and verify all factual hospital information with the client before any public use. No live deployment has been made.

## Visual update
The original page layout, typography, palette, stylesheet, animation behavior and management workflow code are retained. The two-column gallery has been extended from two to four images to show the requested interiors. The hero and each card carry a localized conceptual-visual disclosure.

## QA for the previous conceptual-image update
- All five WebP assets decode successfully at 1448 × 1086 and match the five embedded image bytes in the generated standalone HTML.
- In the facility-image update, original `index.html` and `style.css` were unchanged, including desktop/mobile breakpoints, reduced-motion behavior and print styling. All JavaScript outside the public-page template is unchanged.
- `node --check app.js` and dependency-free logic regression checks passed for both the editable source and the standalone build. Checks cover five AI-labeled images, Hindi toggle, booking, reception confirmation and new patient check-in, doctor consultation, invoice creation, marking paid, invoice preview, search and demo data reset.
- Run the logic tests with `node test_demo.js` (Node.js required for testing only). To test a rebuilt HTML, run `node test_demo.js path/to/output.html`.
- The logic tests use a minimal DOM mock, not a real browser. The installed browser could not launch, and cloud-browser policy blocked file navigation. This update therefore does not include fresh desktop/mobile pixel-level rendering, real localStorage persistence across reloads, or actual print testing. Open the supplied standalone HTML in your desktop browser and a mobile-sized window to verify those behaviors before the client presentation.

## Doctor portrait update
Eight different AI-generated fictional passport-style portraits replace the initial avatars in the public medical team cards. The roster and booking interactions are unchanged. Each portrait is individually disclosed in English and Hindi, and the section explicitly states that these are not actual photographs of the doctors. Replace the illustrative images with consented, verified doctor photographs if needed for public use. The prior stylesheet is retained with only new scoped rectangular portrait rules and a mobile size adjustment.

The logic test now covers all 13 images (including eight unique, labeled doctor portraits), as well as the existing functional checks. This is not a fresh browser-rendering or clinical validation test.
