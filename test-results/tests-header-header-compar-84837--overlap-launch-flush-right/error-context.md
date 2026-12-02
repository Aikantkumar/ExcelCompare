# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\header.spec.ts >> header >> /compare @ 1024 dark: no scroll, single-line nav, no overlap, launch flush right
- Location: tests\header.spec.ts:16:9

# Error details

```
Error: locator.boundingBox: Error: strict mode violation: locator('header div.shrink-0 > a') resolved to 2 elements:
    1) <a href="/" class="inline-flex items-center gap-3 no-underline group ">…</a> aka getByRole('banner').getByRole('link', { name: 'EXCELCOMPARECOLUMNS' })
    2) <a href="/compare" class="btn-primary btn-header-launch hidden sm:inline-flex h-9 px-5 text-[12px] tracking-[2px] whitespace-nowrap min-w-[120px] justify-center items-center group focus-visible-ring">…</a> aka getByRole('link', { name: 'Launch Tool' })

Call log:
  - waiting for locator('header div.shrink-0 > a')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e3]:
      - link "EXCELCOMPARECOLUMNS" [ref=e5] [cursor=pointer]:
        - /url: /
      - navigation "Main Navigation" [ref=e9]:
        - link "Home" [ref=e10] [cursor=pointer]:
          - /url: /
        - link "Compare Files" [ref=e11] [cursor=pointer]:
          - /url: /compare
        - link "Compare Columns" [ref=e12] [cursor=pointer]:
          - /url: /compare-columns
        - link "Reconcile" [ref=e13] [cursor=pointer]:
          - /url: /reconcile
        - link "Batch Diff" [ref=e14] [cursor=pointer]:
          - /url: /batch
        - link "Help" [ref=e15] [cursor=pointer]:
          - /url: /help
        - link "FAQ" [ref=e16] [cursor=pointer]:
          - /url: /faq
      - generic [ref=e17]:
        - group [ref=e19]:
          - button "Feature Matrix" [ref=e20] [cursor=pointer]:
            - generic [ref=e24]: EN
        - button "Switch to light mode" [ref=e27] [cursor=pointer]:
          - generic [ref=e28]: Theme
        - link "Launch Tool" [ref=e33] [cursor=pointer]:
          - /url: /compare
  - main [ref=e36]:
    - generic [ref=e37]:
      - generic [ref=e38]:
        - generic [ref=e39]: MODE 01
        - heading "VISUAL FILE COMPARISON ENGINE" [level=1] [ref=e40]
        - paragraph [ref=e41]: Top-bottom stacked & side-by-side synchronized scrolling Excel spreadsheet comparison with formula detection, overlapped merge view & annotations.
      - generic [ref=e43]:
        - generic [ref=e44]:
          - generic [ref=e45]:
            - generic [ref=e46]: "TRY DEMO SAMPLES:"
            - button "REGISTER V1/V2" [ref=e47]
            - button "FINANCIAL Q3/Q4" [ref=e48]
            - button "INVENTORY SKU" [ref=e49]
            - button "CLEAR ALL" [ref=e50]
          - generic [ref=e54]:
            - generic [ref=e55]: "WORKER:"
            - button "WORKER" [ref=e56]
        - generic [ref=e60]:
          - generic [ref=e61]:
            - generic [ref=e62]:
              - generic [ref=e63]: FILE 1 (ORIGINAL / BEFORE)
              - generic [ref=e64]:
                - generic [ref=e65]: 1 SHEET(S)
                - button "Remove File 1" [ref=e66]
            - generic [ref=e71]:
              - generic [ref=e72]: register-v1.xlsx
              - generic [ref=e77] [cursor=pointer]: CHANGE
          - generic [ref=e78]:
            - generic [ref=e79]:
              - generic [ref=e80]: FILE 2 (MODIFIED / AFTER)
              - generic [ref=e81]:
                - generic [ref=e82]: 1 SHEET(S)
                - button "Remove File 2" [ref=e83]
            - generic [ref=e88]:
              - generic [ref=e89]: register-v2.xlsx
              - generic [ref=e94] [cursor=pointer]: CHANGE
        - generic [ref=e95]:
          - generic [ref=e96]:
            - generic [ref=e97]:
              - button "Hide Tools Sidebar" [ref=e98]: HIDE TOOLS
              - generic [ref=e101]: "LAYOUT:"
              - button "Stacked layout, active" [ref=e102]: Stacked
              - button "Overlapped layout" [ref=e107]: Overlapped
              - generic [ref=e114] [cursor=pointer]:
                - checkbox "Sync Scroll" [checked] [ref=e115]
                - text: Sync Scroll
            - textbox "Filter cells..." [ref=e118]
            - generic [ref=e119]:
              - button "Appearance Settings" [ref=e120]
              - button "Enter Full View" [ref=e124]: FULL VIEW
              - button "Export" [ref=e130] [cursor=pointer]
              - generic [ref=e134]:
                - button "EXPORT CSV" [ref=e135] [cursor=pointer]
                - button "Export format options" [ref=e140]
              - button "Hide Changes Sidebar" [ref=e144]: HIDE AUDIT
          - generic [ref=e149]:
            - generic [ref=e150]:
              - generic [ref=e151]:
                - generic [ref=e152]: Tools & Options
                - button "Collapse Sidebar" [ref=e155]
              - generic [ref=e158]:
                - generic [ref=e159]: Comparison options
                - generic [ref=e160]:
                  - button "Standard" [ref=e161]
                  - button "Formulas" [ref=e162]
                - generic [ref=e163]:
                  - button "smart" [ref=e164]
                  - button "word" [ref=e165]
                  - button "char" [ref=e166]
              - generic [ref=e167]:
                - generic [ref=e168] [cursor=pointer]:
                  - generic [ref=e169]: Match columns by headers
                  - checkbox "Match columns by headers" [ref=e171]
                - generic [ref=e173] [cursor=pointer]:
                  - generic [ref=e174]: Ignore white space
                  - checkbox "Ignore white space" [ref=e176]
                - generic [ref=e178] [cursor=pointer]:
                  - generic [ref=e179]: Ignore case changes
                  - checkbox "Ignore case changes" [ref=e181]
                - generic [ref=e183] [cursor=pointer]:
                  - generic [ref=e184]: Collapse unchanged blocks
                  - checkbox "Collapse unchanged blocks" [ref=e186]
                - generic [ref=e188] [cursor=pointer]:
                  - generic [ref=e189]: Hide unchanged rows
                  - checkbox "Hide unchanged rows" [ref=e191]
                - generic [ref=e193] [cursor=pointer]:
                  - generic [ref=e194]: Hide unchanged columns
                  - checkbox "Hide unchanged columns" [ref=e196]
              - generic [ref=e198]:
                - generic [ref=e199]: Appearance
                - generic [ref=e200] [cursor=pointer]:
                  - generic [ref=e201]: Preserve formatting
                  - checkbox "Preserve formatting" [checked] [ref=e203]
                - button "🎨 Change appearance" [ref=e205]
              - generic [ref=e209]:
                - generic [ref=e210]: Tools & Normalization
                - generic [ref=e211]:
                  - text: Sort rows
                  - combobox [ref=e212]:
                    - option "Original Order" [selected]
                    - option "Item ID"
                    - option "Workstream"
                    - option "Owner"
                    - option "Priority"
                    - option "Status"
                    - option "Start date"
                    - option "Target date"
                    - option "Budget"
                - generic [ref=e213]:
                  - button "Dates (US)" [ref=e214]
                  - button "Dates (EU)" [ref=e215]
            - generic [ref=e216]:
              - generic [ref=e217]:
                - generic [ref=e218]:
                  - generic [ref=e219]: Register
                  - generic [ref=e220]: 6 ROW(S) DISPLAYED
                - generic [ref=e221]: "FOCUSED: CELL C2 (#1)"
              - generic [ref=e223]:
                - generic [ref=e224]:
                  - generic [ref=e225]: FILE 1 (ORIGINAL / BEFORE)
                  - generic [ref=e227]:
                    - table [ref=e229]:
                      - rowgroup [ref=e240]:
                        - row [ref=e241]:
                          - columnheader "FILE 1" [ref=e242]
                          - columnheader "A" [ref=e243]
                          - columnheader "B" [ref=e244]
                          - columnheader "C" [ref=e245]
                          - columnheader "D" [ref=e246]
                          - columnheader "E" [ref=e247]
                          - columnheader "F" [ref=e248]
                          - columnheader "G" [ref=e249]
                          - columnheader "H" [ref=e250]
                    - generic [ref=e251]:
                      - table:
                        - rowgroup:
                          - row [ref=e252]:
                            - cell "1" [ref=e253]
                            - cell "Item ID" [ref=e254] [cursor=pointer]
                            - cell "Workstream" [ref=e258] [cursor=pointer]
                            - cell "Owner" [ref=e262] [cursor=pointer]
                            - cell "Priority" [ref=e266] [cursor=pointer]
                            - cell "Status" [ref=e270] [cursor=pointer]
                            - cell "Start date" [ref=e274] [cursor=pointer]
                            - cell "Target date" [ref=e278] [cursor=pointer]
                            - cell "Budget" [ref=e282] [cursor=pointer]
                          - row [ref=e286]:
                            - cell "2" [ref=e287]
                            - cell "HZ-001" [ref=e288] [cursor=pointer]
                            - cell "Facilities" [ref=e292] [cursor=pointer]
                            - cell "Avery Singh" [ref=e296] [cursor=pointer]
                            - cell "High" [ref=e300] [cursor=pointer]
                            - cell "Complete" [ref=e304] [cursor=pointer]
                            - cell "2026-07-06" [ref=e308] [cursor=pointer]
                            - cell "2026-07-17" [ref=e312] [cursor=pointer]
                            - cell "$18,050.00" [ref=e316] [cursor=pointer]
                          - row [ref=e320]:
                            - cell "3" [ref=e321]
                            - cell "HZ-002" [ref=e322] [cursor=pointer]
                            - cell "Procurement" [ref=e326] [cursor=pointer]
                            - cell "Leah Morgan" [ref=e330] [cursor=pointer]
                            - cell "Medium" [ref=e334] [cursor=pointer]
                            - cell "In Progress" [ref=e338] [cursor=pointer]
                            - cell "2026-07-06" [ref=e342] [cursor=pointer]
                            - cell "2026-08-07" [ref=e346] [cursor=pointer]
                            - cell "$72,000.00" [ref=e350] [cursor=pointer]
                          - row [ref=e354]:
                            - cell "4" [ref=e355]
                            - cell "HZ-003" [ref=e356] [cursor=pointer]
                            - cell "Communications" [ref=e360] [cursor=pointer]
                            - cell "Maya Chen" [ref=e364] [cursor=pointer]
                            - cell "High" [ref=e368] [cursor=pointer]
                            - cell "In-Review" [ref=e372] [cursor=pointer]
                            - cell "2026-07-08" [ref=e376] [cursor=pointer]
                            - cell "7/24/2026" [ref=e380] [cursor=pointer]
                            - cell "$9,500.00" [ref=e384] [cursor=pointer]
                          - row [ref=e388]:
                            - cell "5" [ref=e389]
                            - cell "HZ-004" [ref=e390] [cursor=pointer]
                            - cell "Data" [ref=e394] [cursor=pointer]
                            - cell "Noah Williams" [ref=e398] [cursor=pointer]
                            - cell "Medium" [ref=e402] [cursor=pointer]
                            - cell "Complete" [ref=e406] [cursor=pointer]
                            - cell "2026-07-01" [ref=e410] [cursor=pointer]
                            - cell "2026-07-15" [ref=e414] [cursor=pointer]
                            - cell "$14,000.00" [ref=e418] [cursor=pointer]
                          - row [ref=e422]:
                            - cell "6" [ref=e423]
                            - cell "HZ-005" [ref=e424] [cursor=pointer]
                            - cell "Engineering" [ref=e428] [cursor=pointer]
                            - cell "Liam Vance" [ref=e432] [cursor=pointer]
                            - cell "Low" [ref=e436] [cursor=pointer]
                            - cell "Pending" [ref=e440] [cursor=pointer]
                            - cell "2026-07-10" [ref=e444] [cursor=pointer]
                            - cell "2026-08-20" [ref=e448] [cursor=pointer]
                            - cell "$32,500.00" [ref=e452] [cursor=pointer]
                - generic [ref=e456]:
                  - generic [ref=e457]: FILE 2 (MODIFIED / AFTER)
                  - generic [ref=e459]:
                    - table [ref=e461]:
                      - rowgroup [ref=e472]:
                        - row [ref=e473]:
                          - columnheader "FILE 2" [ref=e474]
                          - columnheader "A" [ref=e475]
                          - columnheader "B" [ref=e476]
                          - columnheader "C" [ref=e477]
                          - columnheader "D" [ref=e478]
                          - columnheader "E" [ref=e479]
                          - columnheader "F" [ref=e480]
                          - columnheader "G" [ref=e481]
                          - columnheader "H" [ref=e482]
                    - generic [ref=e483]:
                      - table:
                        - rowgroup:
                          - row [ref=e484]:
                            - cell "1" [ref=e485]
                            - cell "Item ID" [ref=e486] [cursor=pointer]
                            - cell "Workstream" [ref=e490] [cursor=pointer]
                            - cell "Owner" [ref=e494] [cursor=pointer]
                            - cell "Priority" [ref=e498] [cursor=pointer]
                            - cell "Status" [ref=e502] [cursor=pointer]
                            - cell "Start date" [ref=e506] [cursor=pointer]
                            - cell "Target date" [ref=e510] [cursor=pointer]
                            - cell "Budget" [ref=e514] [cursor=pointer]
                          - row [ref=e518]:
                            - cell "2" [ref=e519]
                            - cell "HZ-001" [ref=e520] [cursor=pointer]
                            - cell "Facilities" [ref=e524] [cursor=pointer]
                            - cell "Elena Ford" [ref=e528] [cursor=pointer]
                            - cell "High" [ref=e532] [cursor=pointer]
                            - cell "Complete" [ref=e536] [cursor=pointer]
                            - cell "2026-07-06" [ref=e540] [cursor=pointer]
                            - cell "2026-07-17" [ref=e544] [cursor=pointer]
                            - cell "$18,120.00" [ref=e548] [cursor=pointer]
                          - row [ref=e552]:
                            - cell "3" [ref=e553]
                            - cell "HZ-002" [ref=e554] [cursor=pointer]
                            - cell "Finance" [ref=e558] [cursor=pointer]
                            - cell "Leah Morgan" [ref=e562] [cursor=pointer]
                            - cell "High" [ref=e566] [cursor=pointer]
                            - cell "In Progress" [ref=e570] [cursor=pointer]
                            - cell "2026-07-06" [ref=e574] [cursor=pointer]
                            - cell "2026-08-07" [ref=e578] [cursor=pointer]
                            - cell "$72,000.00" [ref=e582] [cursor=pointer]
                          - row [ref=e586]:
                            - cell "4" [ref=e587]
                            - cell "HZ-003" [ref=e588] [cursor=pointer]
                            - cell "Communications" [ref=e592] [cursor=pointer]
                            - cell "Maya Chen" [ref=e596] [cursor=pointer]
                            - cell "High" [ref=e600] [cursor=pointer]
                            - cell "Complete" [ref=e604] [cursor=pointer]
                            - cell "2026-07-08" [ref=e608] [cursor=pointer]
                            - cell "07-24" [ref=e612] [cursor=pointer]
                            - cell "$9,500.00" [ref=e616] [cursor=pointer]
                          - row [ref=e620]:
                            - cell "5" [ref=e621]
                            - cell "HZ-004" [ref=e622] [cursor=pointer]
                            - cell "Data" [ref=e626] [cursor=pointer]
                            - cell "Noah Williams" [ref=e630] [cursor=pointer]
                            - cell "Medium" [ref=e634] [cursor=pointer]
                            - cell "Complete" [ref=e638] [cursor=pointer]
                            - cell "2026-07-01" [ref=e642] [cursor=pointer]
                            - cell "2026-07-15" [ref=e646] [cursor=pointer]
                            - cell "$14,000.00" [ref=e650] [cursor=pointer]
                          - row [ref=e654]:
                            - cell "6" [ref=e655]
                            - cell "HZ-005" [ref=e656] [cursor=pointer]
                            - cell "Engineering" [ref=e660] [cursor=pointer]
                            - cell "Liam Vance" [ref=e664] [cursor=pointer]
                            - cell "Medium" [ref=e668] [cursor=pointer]
                            - cell "In Progress" [ref=e672] [cursor=pointer]
                            - cell "2026-07-10" [ref=e676] [cursor=pointer]
                            - cell "2026-08-20" [ref=e680] [cursor=pointer]
                            - cell "$35,000.00" [ref=e684] [cursor=pointer]
            - generic [ref=e688]:
              - generic [ref=e689]:
                - generic [ref=e690]: Changes
                - button "Collapse Changes Sidebar" [ref=e692]
              - generic [ref=e695]:
                - generic [ref=e696]:
                  - generic "Deletions" [ref=e697]: "- 0"
                  - generic "Additions" [ref=e698]: + 0
                  - generic "Modifications" [ref=e699]: ~ 9
                  - generic "Formula Changes" [ref=e700]: ƒ 0
                - generic [ref=e701]: "TOTAL: 9"
              - generic [ref=e702]:
                - generic [ref=e703]: 1 of 9
                - generic [ref=e704]:
                  - button "Previous Change (Up Arrow)" [ref=e705]
                  - button "Next Change (Down Arrow)" [ref=e708]
              - generic [ref=e711]:
                - generic [ref=e712] [cursor=pointer]:
                  - generic [ref=e713]:
                    - generic [ref=e714]: MODIFIED
                    - generic [ref=e715]:
                      - generic [ref=e716]: C2
                      - generic [ref=e717]: "#1"
                  - generic [ref=e719]:
                    - generic [ref=e720]: Avery
                    - generic [ref=e721]: Elena
                    - generic [ref=e722]: Singh
                    - generic [ref=e723]: Ford
                - generic [ref=e724] [cursor=pointer]:
                  - generic [ref=e725]:
                    - generic [ref=e726]: MODIFIED
                    - generic [ref=e727]:
                      - generic [ref=e728]: H2
                      - generic [ref=e729]: "#2"
                  - generic [ref=e731]:
                    - generic [ref=e732]: $18,050.00
                    - generic [ref=e733]: $18,120.00
                - generic [ref=e734] [cursor=pointer]:
                  - generic [ref=e735]:
                    - generic [ref=e736]: MODIFIED
                    - generic [ref=e737]:
                      - generic [ref=e738]: B3
                      - generic [ref=e739]: "#3"
                  - generic [ref=e741]:
                    - generic [ref=e742]: Procurement
                    - generic [ref=e743]: Finance
                - generic [ref=e744] [cursor=pointer]:
                  - generic [ref=e745]:
                    - generic [ref=e746]: MODIFIED
                    - generic [ref=e747]:
                      - generic [ref=e748]: D3
                      - generic [ref=e749]: "#4"
                  - generic [ref=e751]:
                    - generic [ref=e752]: Medium
                    - generic [ref=e753]: High
                - generic [ref=e754] [cursor=pointer]:
                  - generic [ref=e755]:
                    - generic [ref=e756]: MODIFIED
                    - generic [ref=e757]:
                      - generic [ref=e758]: E4
                      - generic [ref=e759]: "#5"
                  - generic [ref=e761]:
                    - generic [ref=e762]: In-Review
                    - generic [ref=e763]: Complete
                - generic [ref=e764] [cursor=pointer]:
                  - generic [ref=e765]:
                    - generic [ref=e766]: MODIFIED
                    - generic [ref=e767]:
                      - generic [ref=e768]: G4
                      - generic [ref=e769]: "#6"
                  - generic [ref=e771]:
                    - generic [ref=e772]: 7/24/2026
                    - generic [ref=e773]: 07-24
                - generic [ref=e774] [cursor=pointer]:
                  - generic [ref=e775]:
                    - generic [ref=e776]: MODIFIED
                    - generic [ref=e777]:
                      - generic [ref=e778]: D6
                      - generic [ref=e779]: "#7"
                  - generic [ref=e781]:
                    - generic [ref=e782]: Low
                    - generic [ref=e783]: Medium
                - generic [ref=e784] [cursor=pointer]:
                  - generic [ref=e785]:
                    - generic [ref=e786]: MODIFIED
                    - generic [ref=e787]:
                      - generic [ref=e788]: E6
                      - generic [ref=e789]: "#8"
                  - generic [ref=e791]:
                    - generic [ref=e792]: Pending
                    - generic [ref=e793]: In Progress
                - generic [ref=e794] [cursor=pointer]:
                  - generic [ref=e795]:
                    - generic [ref=e796]: MODIFIED
                    - generic [ref=e797]:
                      - generic [ref=e798]: H6
                      - generic [ref=e799]: "#9"
                  - generic [ref=e801]:
                    - generic [ref=e802]: $32,500.00
                    - generic [ref=e803]: $35,000.00
  - contentinfo [ref=e804]:
    - generic [ref=e805]:
      - generic [ref=e806]:
        - link "EXCELCOMPARECOLUMNS" [ref=e807] [cursor=pointer]:
          - /url: /
        - paragraph [ref=e811]: High-precision client-side spreadsheet diff engine built for zero data compromise, formula awareness, and instant visual reconciliation.
        - generic [ref=e812]: "DOMAIN: EXCELCOMPARECOLUMNS.COM"
      - generic [ref=e813]:
        - heading "COMPARISON MODES" [level=3] [ref=e814]
        - list [ref=e815]:
          - listitem [ref=e816]:
            - link "Visual File Diff" [ref=e817] [cursor=pointer]:
              - /url: /compare
          - listitem [ref=e818]:
            - link "Set Column Compare" [ref=e819] [cursor=pointer]:
              - /url: /compare-columns
          - listitem [ref=e820]:
            - link "ID Reconciliation" [ref=e821] [cursor=pointer]:
              - /url: /reconcile
          - listitem [ref=e822]:
            - link "Batch File Processing" [ref=e823] [cursor=pointer]:
              - /url: /batch
      - generic [ref=e824]:
        - heading "ADVANCED CAPABILITIES" [level=3] [ref=e825]
        - list [ref=e826]:
          - listitem [ref=e827]: ★ Formula Inspection
          - listitem [ref=e828]: ★ Smart Fuzzy Row Match
          - listitem [ref=e829]: ★ Cell Annotations
          - listitem [ref=e830]: ★ PDF & HTML Export
          - listitem [ref=e831]: ★ 100% Offline Browser Diff
      - generic [ref=e832]:
        - heading "PRIVACY GUARANTEE" [level=3] [ref=e833]
        - paragraph [ref=e834]: Your files never leave your computer. Parsing and comparison run entirely inside Web Workers in your local browser window.
        - generic [ref=e835]: ZERO SERVER UPLOADS
    - generic [ref=e837]:
      - paragraph [ref=e838]: © 2026 ExcelCompareColumns. Engineered for privacy & extreme accuracy.
      - generic [ref=e839]:
        - link "About Us" [ref=e840] [cursor=pointer]:
          - /url: /about
        - link "Privacy Policy" [ref=e841] [cursor=pointer]:
          - /url: /privacy
        - link "Terms & Conditions" [ref=e842] [cursor=pointer]:
          - /url: /terms
        - link "Contact Us" [ref=e843] [cursor=pointer]:
          - /url: /contact
        - link "FAQ" [ref=e844] [cursor=pointer]:
          - /url: /faq
        - link "Documentation" [ref=e845] [cursor=pointer]:
          - /url: /help
  - generic [ref=e848]:
    - button "Menu" [ref=e849]
    - button "Inspect" [ref=e855]
    - button "Audit" [ref=e859]
    - button "Settings" [ref=e867]
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | 
  3   | const BASE = process.env.BASE_URL || 'http://localhost:4321';
  4   | const PAGES = ['/', '/compare', '/de', '/fr/compare', '/ja'];
  5   | const WIDTHS = [360, 768, 1024, 1280, 1366, 1440, 1920];
  6   | const THEMES: ('dark' | 'light')[] = ['dark', 'light'];
  7   | 
  8   | function initTheme(theme: string): string {
  9   |   return `window.localStorage.setItem('theme', '${theme}'); document.documentElement.setAttribute('data-theme', '${theme}');`;
  10  | }
  11  | 
  12  | test.describe('header', () => {
  13  |   for (const pageName of PAGES) {
  14  |     for (const width of WIDTHS) {
  15  |       for (const theme of THEMES) {
  16  |         test(`${pageName} @ ${width} ${theme}: no scroll, single-line nav, no overlap, launch flush right`, async ({ page }) => {
  17  |           await page.addInitScript(initTheme(theme));
  18  |           await page.setViewportSize({ width, height: 900 });
  19  |           await page.goto(`${BASE}${pageName}`, { waitUntil: 'networkidle' });
  20  |           await page.waitForTimeout(1000);
  21  | 
  22  |           // 1. no horizontal page scroll
  23  |           const overflow = await page.evaluate(() => ({
  24  |             iw: window.innerWidth,
  25  |             sw: document.documentElement.scrollWidth,
  26  |           }));
  27  |           expect(overflow.sw).toBeLessThanOrEqual(overflow.iw + 1);
  28  | 
  29  |           // 2. every desktop nav link is a single line
  30  |           if (width >= 1024) {
  31  |             const links = page.locator('nav[aria-label="Main Navigation"] a');
  32  |             await expect(links).toHaveCount(7);
  33  |             const metrics = await links.evaluateAll((els) =>
  34  |               els.map((el) => {
  35  |                 const b = el.getBoundingClientRect();
  36  |                 const cs = getComputedStyle(el);
  37  |                 const lineH = parseFloat(cs.fontSize) * parseFloat(cs.lineHeight);
  38  |                 return { h: Math.round(b.height * 100) / 100, lineH: Math.round(lineH * 100) / 100 };
  39  |               })
  40  |             );
  41  |             for (const m of metrics) {
  42  |               expect(m.h).toBeLessThanOrEqual(m.lineH + 2);
  43  |             }
  44  |           }
  45  | 
  46  |           // 3. wordmark, nav, actions do not overlap (desktop)
  47  |           if (width >= 1024) {
  48  |             const wordmark = page.locator('header div.shrink-0 > a');
  49  |             const nav = page.locator('nav[aria-label="Main Navigation"]');
  50  |             const actions = page.locator('header .ml-auto');
> 51  |             const wBox = await wordmark.boundingBox();
      |                                         ^ Error: locator.boundingBox: Error: strict mode violation: locator('header div.shrink-0 > a') resolved to 2 elements:
  52  |             const nBox = await nav.boundingBox();
  53  |             const aBox = await actions.boundingBox();
  54  |             expect(wBox).not.toBeNull();
  55  |             expect(nBox).not.toBeNull();
  56  |             expect(aBox).not.toBeNull();
  57  |             if (wBox && nBox) expect(wBox.x + wBox.width).toBeLessThanOrEqual(nBox.x + 1);
  58  |             if (nBox && aBox) expect(nBox.x + nBox.width).toBeLessThanOrEqual(aBox.x + 1);
  59  |           }
  60  | 
  61  |           // 4. LAUNCH TOOL: hidden below sm, flush right at >= 1366
  62  |           const btn = page.locator('.btn-header-launch');
  63  |           if (width < 640) {
  64  |             await expect(btn).not.toBeVisible();
  65  |           } else {
  66  |             await expect(btn).toBeVisible();
  67  |             if (width >= 1366) {
  68  |               const container = page.locator('header > div');
  69  |               const cBox = await container.boundingBox();
  70  |               const bBox = await btn.boundingBox();
  71  |               expect(bBox).not.toBeNull();
  72  |               if (cBox && bBox) {
  73  |                 // container right padding edge = content-box right edge (px-8 = 32px at lg+)
  74  |                 expect(bBox.x + bBox.width).toBeGreaterThanOrEqual(cBox.x + cBox.width - 32 - 3);
  75  |               }
  76  |             }
  77  |           }
  78  | 
  79  |           // 5. language dropdown: opens, stays in viewport, closes on Escape and outside click
  80  |           if (pageName === '/' && theme === 'dark') {
  81  |             const trigger = page.locator('.header-lang-trigger');
  82  |             await expect(trigger).toBeVisible();
  83  |             await trigger.click();
  84  |             const dropdown = page.locator('header div.absolute');
  85  |             await expect(dropdown).toBeVisible();
  86  |             const dBox = await dropdown.boundingBox();
  87  |             expect(dBox).not.toBeNull();
  88  |             if (dBox) {
  89  |               expect(dBox.x).toBeGreaterThanOrEqual(0);
  90  |               expect(dBox.y).toBeGreaterThanOrEqual(0);
  91  |               expect(dBox.x + dBox.width).toBeLessThanOrEqual(width + 1);
  92  |               expect(dBox.y + dBox.height).toBeLessThanOrEqual(900 + 1);
  93  |             }
  94  |             await page.keyboard.press('Escape');
  95  |             await expect(dropdown).not.toBeVisible();
  96  | 
  97  |             await trigger.click();
  98  |             await expect(dropdown).toBeVisible();
  99  |             await page.evaluate(() => document.dispatchEvent(new PointerEvent('pointerdown', { target: document.body })));
  100 |             await expect(dropdown).not.toBeVisible();
  101 |           }
  102 |         });
  103 |       }
  104 |     }
  105 |   }
  106 | });
  107 | 
  108 | test.describe('header screenshots @ 1366', () => {
  109 |   const CASES: { page: string; label: string; theme: string }[] = [
  110 |     { page: '/', label: 'en', theme: 'dark' },
  111 |     { page: '/', label: 'en', theme: 'light' },
  112 |     { page: '/de', label: 'de', theme: 'dark' },
  113 |     { page: '/de', label: 'de', theme: 'light' },
  114 |   ];
  115 | 
  116 |   for (const c of CASES) {
  117 |     test(`screenshot ${c.label} ${c.theme}`, async ({ page }) => {
  118 |       await page.addInitScript(initTheme(c.theme));
  119 |       await page.setViewportSize({ width: 1366, height: 900 });
  120 |       await page.goto(`${BASE}${c.page}`, { waitUntil: 'networkidle' });
  121 |       await page.waitForTimeout(1000);
  122 |       const header = page.locator('header');
  123 |       const box = await header.boundingBox();
  124 |       expect(box).not.toBeNull();
  125 |       if (box) {
  126 |         await page.screenshot({
  127 |           path: `test-results/header-1366-${c.label}-${c.theme}.png`,
  128 |           clip: { x: box.x, y: box.y, width: box.width, height: box.height },
  129 |         });
  130 |       }
  131 |     });
  132 |   }
  133 | });
  134 | 
```