import fs from "node:fs";
import assert from "node:assert/strict";

const read = (path) => fs.readFileSync(path, "utf8");
const archive = read("src/content/esther-story-archive.ts");
const listing = read("src/components/story-index-editorial.tsx");
const article = read("src/components/esther-story-article.tsx");
const ko = read("src/app/ko/stories/page.tsx");
const en = read("src/app/stories/page.tsx");
const recorded = [...archive.matchAll(/number:\s*"(\d{2})",\s*slug:\s*"([^"]+)"/g)];
const numberSet = new Set(recorded.map(m => m[1]));
const slugs = new Set(recorded.map(m => m[2]));
assert.equal(recorded.length, 17, "17 source stories plus standalone Story 02 expected");
assert.equal(numberSet.size, 17, "No duplicated numbered source stories");
assert.equal(slugs.size, 17, "No duplicate slugs");
assert.ok(!numberSet.has("02"), "Story 02 uses its separately maintained photo gallery");
assert.match(archive, /number:\s*"02",[\s\S]*?three-meals-a-day/);
const canonical = Array.from({length:18}, (_,i) => String(i+1).padStart(2, "0"));
assert.deepEqual([...numberSet, "02"].sort(), canonical, "Complete Story 01–18 numbering required");

const orderMatch = archive.match(/recommendedReadingOrder\s*=\s*\[([^\]]+)\]/);
assert.ok(orderMatch, "Recommended reading route missing");
const recommended = [...orderMatch[1].matchAll(/"(\d{2})"/g)].map(m=>m[1]);
assert.deepEqual([...recommended].sort(), canonical, "Recommended route must include all stories once");
assert.equal(recommended.at(-1), "08", "Happiness Collector stays last");

const selectedBlock = listing.split("const selected = [")[1]?.split("const remaining = [")[0];
const remainingBlock = listing.split("const remaining = [")[1]?.split("export function StoryIndexEditorial")[0];
assert.ok(selectedBlock && remainingBlock, "Featured and archive groups must exist");
const featured = [...selectedBlock.matchAll(/number:\s*"(\d{2})"/g)].map(m=>m[1]);
const other = [...remainingBlock.matchAll(/"(\d{2})"/g)].map(m=>m[1]);
assert.deepEqual(featured, ["10", "07", "16"], "Keep exactly three distinct featured memories");
assert.equal(other.length, 14, "Reader-first catalog shows remaining fourteen");
assert.deepEqual(["01",...featured,...other].sort(), canonical, "Landing page shows 18 distinct story destinations");
assert.match(ko, /StoryIndexEditorial locale="ko"/);
assert.match(en, /StoryIndexEditorial locale="en"/);

const exactSonWords = "I dream of becoming a big black doggy.";
assert.ok(archive.includes(exactSonWords) && listing.includes(exactSonWords), "Son's original English words must not drift");
const julyStart = archive.indexOf('number: "07"');
const julyEnd = archive.indexOf('number: "08"', julyStart);
const july = archive.slice(julyStart,julyEnd);
assert.ok(july.length > 1000, "Story 07 not found");
assert.ok(!july.includes("eating breakfast"), "Story 07 must not invent breakfast timing");
assert.ok(july.includes("지금까지도 엄마를 돌봐야") && july.includes("Even now"), "Restore author's ongoing care for mother");
assert.ok(article.includes("BEFORE THAT JULY") && article.includes("초등학교 4학년"), "Navigation must preserve chronology");
console.log("Story source-and-route guard passed: 18 unique stories, 3 featured, 14 further, exact quote and chronology preserved.");

const originalEdition = read("src/components/first-edition-record.tsx");
const storySixteen = read("src/components/esther-story-article.tsx");
const bookLaunch = read("src/components/book-launch.tsx");
assert.ok(originalEdition.includes("2017") && originalEdition.includes("너는 꿈이 뭐니?"), "Preserve 2017 first-edition provenance");
const originalPhysicalPhotos = [
  "original-2017-front-cover.jpg",
  "original-2017-back-cover.jpg",
  "original-2017-interior-spread.jpg",
];
const firstEditionDir = "public/media/books/big-dreams";
assert.ok(originalPhysicalPhotos.every(name => fs.existsSync(`${firstEditionDir}/${name}`)), "Preserve all three genuine 2017 source photographs");
const displayedPhotos = [
  "original-2017-front-cover-clean.webp",
  "original-2017-back-cover-clean.webp",
  "original-2017-interior-spread.jpg",
];
assert.ok(displayedPhotos.every(name => originalEdition.includes(name) && fs.existsSync(`${firstEditionDir}/${name}`)), "Display the approved clean covers alongside the genuine interior photograph");
assert.ok(
  !originalEdition.includes('src: "/media/books/big-dreams/original-2017-front-cover.jpg"') &&
  !originalEdition.includes('src: "/media/books/big-dreams/original-2017-back-cover.jpg"'),
  "Do not accidentally restore black-chair cover photographs to the live UI"
);
assert.ok(originalEdition.includes("not untouched archival photos"), "Distinguish presentation edits from original photo evidence");
assert.ok(!originalEdition.includes("first-edition-author-note-2017.jpg") && !originalEdition.includes("first-edition-imprint-2017.jpg"), "Do not display the two withdrawn pink-page photographs");
assert.ok(originalEdition.includes("엄마라고 불릴 때 젤 행복한") && originalEdition.includes("아들,") && originalEdition.includes("2017년"), "Keep source-grounded first-edition author words as accessible text");
assert.ok(storySixteen.includes('placement="story"') && bookLaunch.includes('placement="books"'), "Show source pages in Story 16 and preview on Books");
assert.ok(archive.includes("개정한 책의 한국어 제목은") && archive.includes("The revised Korean title"), "Distinguish 2017 first edition from current revised book");
