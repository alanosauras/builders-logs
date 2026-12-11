# B&B Builder Logs

Browse finished B&B boats by design and hull number. The catalog brings together build diaries, photos, videos, builder comments and sea-trial results. GitHub Pages serves a static HTML page that reads JSON files. A maintainer can add a boat entirely through GitHub’s website. No AI, package manager or build step is required.

[Live catalog](https://alanosauras.github.io/builders-logs/) · [Ten recently added logs](https://alanosauras.github.io/builders-logs/?view=recent) · [Builder submission form](https://forms.gle/RQWB4Fr8MJyc5sxDA)

## Catalog layout and editorial rules

The following describes the proposed card layout in Alan’s review preview. The maintenance instructions farther down describe the live catalog and its current JSON fields.

- **Main card.** Use black text. Show the design, hull number or “Hull unknown,” boat name and agreed city-level location when known, and the verified boat photos. Keep the optional **Info box** to two or three sentences of existing builder or B&B copy cleared for public use. Leave unknown optional details blank.
- **About this boat.** Use one expandable section beneath the card and show only groups with material. Use consistent labels for the Messing About forum build log, builder website or blog, B&B articles, outside articles, photo albums, YouTube channels and videos. Keep the verified forum page count and a summary of up to three sentences with the forum link. Point readers to the original material for the full story.
- **Builder reports.** Give performance, finished weight and testimonials their own fields inside **About this boat**. Attribute figures to the builder, state reported test or weighing conditions, and label estimates.
- **Filters.** **With videos** finds boats with a linked video, series or relevant YouTube channel. **Featured builds** is a handpicked selection.
- **Privacy.** Omit builders’ and owners’ personal names from public copy, captions, credits, quotes, link labels and public catalog data fields. Use neutral link labels for outside sources, whose pages may identify their authors. Use names privately when needed to verify the boat. Check legacy copy and captions for identifiers before migrating them.

## Monthly Builder Log review

The **B&B Monthly Builder Log Review** scheduled task runs on the first Monday of each month around 8 a.m. Eastern, beginning January 4, 2027. To change its schedule, sources or email format, edit the task under **Scheduled** in ChatGPT. This README records the workflow. The weekly **B&B Builder Watch** can supply leads for the monthly review.

1. Search the public Messing About B&B forum, YouTube, builder sites and other relevant public sources. Compare finds with the current catalog on GitHub and earlier recommendations. Verify the actual boat by design and hull number where possible, supported by the boat name, thread ID, photos or other evidence. Flag uncertain matches for Alan.
2. Propose a new entry for a verified finished B&B boat missing from the catalog. For existing entries, propose additions that fill a meaningful gap, such as the first verified video or a newly found channel devoted to that specific boat. A later owner’s channel belongs on the original boat’s log. Preserve the existing entry, including its copy and links. Skip routine forum replies, routine uploads from already-linked channels, sale listings and ownership changes.
3. Email Alan a short private review with one section for each proposed new entry or addition. Show the relevant existing fields in **black** and exact proposed additions in **red**. For a new boat, show the full proposed entry in red. Use “Existing” and “Proposed addition” labels so the distinction also works without color. Include the verified design and hull number when available, direct source links and a sentence on why each proposal belongs. Send a short note if nothing qualifies. If email delivery is unavailable, put the review and delivery issue in the scheduled task result.
4. Wait for Alan’s separate approval before changing GitHub or posting publicly. Keep proposed public copy brief and link to the source.

## Start with the private builder spreadsheet

**Alan maintains the B&B builder spreadsheet as the authoritative hull register.** B&B continues to record kit and plan sales and assign hull numbers there. GitHub holds the selected public logs. The two are maintained separately. Serious checks of hull identity, ownership, duplicate entries or conflicting locations require access to the current private spreadsheet. Ask Alan for a lookup if you lack access. An old export is a snapshot.

1. Gather the candidate from a Google Form response, builder email, forum thread or Builder Watch. Confirm the actual boat was finished. A kit sale alone establishes a register entry, not a finished build.
2. Look for the same forum thread ID first. The old forum uses `/topic/10340-…` and the newer forum uses `/threads/….10340/` for the same thread. Then cross-reference **design variant plus hull number** in the current spreadsheet and all three catalog data files. Numbers repeat across designs, and one builder may own several boats.
3. Check the boat name, photos, city and state/province, and launch evidence. Use the builder’s name or email privately to distinguish candidates. A sailing destination may differ from the builder’s location. Leave uncertain fields blank. Bring conflicting hull assignments to Alan before changing them.
4. Confirm the material is suitable for public use. Publish the boat name and agreed city-level location. Keep builders’ and owners’ personal names, personal contact details, street addresses, purchase records, private correspondence and spreadsheet exports out of this public repository, including issues and pull requests.
5. Alan reviews proposed additions before publication. Form responses and Builder Watch findings are leads for manual review. A completion announcement can document a launch; label it as such unless a construction diary is verified.

## Add one finished boat using GitHub

1. Open [additional-builds.json](additional-builds.json) and choose the pencil to edit. Append the new object **at the end of the array**, inserting a comma after the preceding object. Use double quotes and omit the comma after the final object.
2. Use the exact existing design and category spellings. Examples include `Spindrift 10N`, `Core Sound 20 Mk3` and `Jessy 12`. For a genuinely new design, use its official model name. The dropdown and counts populate from the records.
3. Upload approved images to [photos/](photos/) on the same branch. Give each a unique, stable filename and reference its exact spelling and extension. Add the matching data edit to that branch.
4. Preview the changes as described below. Commit with a message that names the design, hull and change. A branch and pull request let another maintainer review the exact data and photos together before merging to `main`.

**Record template.** Replace the example design and hull with the verified values before committing.

```json
{
  "design": "Spindrift 10N",
  "hull": "REPLACE_WITH_VERIFIED_NUMBER",
  "category": "Sailboats",
  "name": null,
  "location": null,
  "comments": null,
  "thread": null,
  "album": null,
  "video": null,
  "photoSlots": [null, null, null],
  "localPhotos": []
}
```

| Field | How to fill it |
| --- | --- |
| `design`, `hull` | Store the hull as a **string**, e.g. `"809"`. If a finished boat has been approved with an unknown hull, follow the existing unique `unkn1`, `unkn2` convention within that design. Check all data files before choosing the key. The page displays it as “Unknown.” |
| `category` | Exactly `Paddle`, `Sailboats` or `Powerboats`. |
| `name`, `location` | Boat name and publishable city, state/province and country when known. Use JSON `null` for missing values. |
| `comments` | Original builder or B&B notes. Preserve existing wording when adding research. |
| `thread`, `album`, `video` | Public HTTP(S) destinations. Test them signed out. A blog, report or launch announcement can occupy the thread field; its preview label can describe the source precisely. |
| `photoSlots` | Three positions, left to right. A local path such as `"photos/marissa-63-framing.webp"` displays an image. `false` draws an outlined rectangle for a known missing photo. `null` reserves a position with no known photo. |
| `localPhotos` | List just the working local paths, in the same order as the occupied slots. The page also uses this field as a fallback on older records. |
| `performance` | Optional. Use a **string** for a separate builder-reported performance note. Use **true** when the original comments already contain the figures. Both display the small propeller. Omit the field when there is no performance data. |

## Edit an existing log

| File | What it controls |
| --- | --- |
| [builds.json](builds.json) | The main imported catalog, including subsequent corrections to those records. |
| [spindrift-updates.json](spindrift-updates.json) | Earlier additions plus photo overrides. An override replaces the matching record’s photo slots and local paths at display time and appends any credit to its comments. |
| [additional-builds.json](additional-builds.json) | Later approved additions. Append new records here in publication order. |
| [log-previews.json](log-previews.json) | Optional source labels, page counts, summaries and alternate working links, keyed by the **exact** thread URL in the record. |
| [index.html](index.html) | Layout, filters, sorting, rendering, propeller legend, submission-form link and mobile styling. |

Find the record in its owning file and edit it there. The page loads the main catalog first, then the Spindrift additions, then the later additions. It skips an added record when an exact design/hull pair already exists. **Appending a duplicate will not update the original.** Some imported entries share a design/hull but point to different sources; inspect both before combining anything.

For a hull or design correction, check for a collision and update any matching photo override. For a thread URL correction, update its preview key too, or set the preview’s optional `url` to a verified working destination. Existing photo filenames can stay stable after a hull correction.

## Photos, previews and performance research

- **Photos.** Aim for three distinct, verified photos per boat. An approved, completed boat can be published with fewer and filled in later. Label video thumbnails separately. Prefer an early construction view, a later build detail and a launch or underway shot. Confirm the boat in the actual post; replies can show someone else’s boat. Use the largest available original, check orientation, and open every saved file at full size. A small forum preview can look fine in the row but disappointing when opened. Preserve resolution, avoid upscaling and record a quality limitation in the change description. For replaced photos, identify the source post and whether each is the original or a substitute.
- **Recovery.** Try the original file, the migrated thread using its numeric ID, the builder’s album and the Wayback Machine. When a lost category page has no capture, look for individual archived diary installments. Verify a capture contains the build itself and its pictures. Save accepted photos locally so future changes on the forum cannot break them.
- **Previews.** Read the relevant posts before writing one short sentence about what a visitor will find. Verify the final page from the forum pagination. Omit the count for blogs, albums and unverified threads. A preview entry can look like `{"label":"Build thread","pages":6,"summary":"The builder documents fitting the nesting bulkheads and testing the nested hull."}` under its source URL. A verified Wayback or migrated destination can go in an optional `url` field. Previews appear automatically.
- **Performance.** Attribute numbers to the boat that was actually tested. Keep knots separate from mph and litres/hour separate from gallons/hour. Include engine, prop, RPM, load, current and test conditions where reported. Distinguish an initial prop trial from later results and an estimate from a measurement. Record direct post links in the review notes. Submit newly found figures to Alan for review before adding them publicly. The performance filter uses the `performance` field.

For a builder-reported finished weight already present in the comments, set `finishedWeight` to `true`. To add a verified figure from the linked log, set it to a sentence with units and weighing conditions. Label estimates explicitly. Update the visible date and the `datetime` on the title’s `<time>` element when publishing changes.

## Sorting, recent entries and links

The catalog groups entries by design, then sorts numbered hulls highest first. Unknown hulls follow. **Recently added** takes the last ten records in combined insertion order and reverses them before the normal design sort. Keep the data arrays in their historical order; reordering them to change the visual sort would also change the recent list. Editing an existing log does not make it a recent addition.

Select a category or design and copy the resulting URL for use on a B&B design page. The Spindrift family option and individual variants appear first in the dropdown; counts are calculated from matching records. [All Spindrifts](https://alanosauras.github.io/builders-logs/?category=Sailboats&design=all-spindrifts) · [Marissa logs](https://alanosauras.github.io/builders-logs/?design=Marissa)

## Preview, publish and recover

From a checkout, run the following in the repository root:

```sh
python -m http.server 8000
```

Open **http://localhost:8000/**. Serving over HTTP allows the page to fetch its JSON. For a quick syntax check, run `python -m json.tool additional-builds.json` or substitute the JSON filename you edited.

Before and after merging, verify:

- The page loads, the affected model’s count is correct, and a new boat appears once under its design and in Recently added.
- Each photo opens, the source links reach the right boat, and named but missing photos have the intended blank rectangles.
- **Read more** appears for overflowing descriptions. Test the finished-weight and performance checkboxes individually and together, tap the expanded note to dismiss it, and check the propeller against the actual performance text.
- On a phone, the three photos share one row above the description. On a tablet or desktop, check the title, three-photo strip, description and the link labels.
- After merging to `main`, check the Pages deployment in GitHub Actions, then open the affected design on the public site. If the old version appears, refresh and check the published JSON and photo paths directly.

If a log disappears, check the category/design filter, JSON syntax, exact design/hull pair and whether an earlier file already contains it. If an image edit seems ignored, check the Spindrift photo overrides and filename case. If preview text disappears after a link repair, compare the preview key with the record’s thread URL character for character.

To undo a published change, revert the relevant commit or merged pull request. For a command-line checkout, use `git revert COMMIT_SHA`, review the resulting change, and publish it through the same branch workflow. For a multi-file repair, revert the data and its associated photo changes together, then recheck the live log.
