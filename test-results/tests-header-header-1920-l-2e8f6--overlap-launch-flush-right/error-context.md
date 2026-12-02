# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\header.spec.ts >> header >> / @ 1920 light: no scroll, single-line nav, no overlap, launch flush right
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
            - generic [ref=e24]: English
        - button "Switch to light mode" [ref=e27] [cursor=pointer]:
          - generic [ref=e28]: Theme
        - link "Launch Tool" [ref=e33] [cursor=pointer]:
          - /url: /compare
  - main [ref=e36]:
    - generic [ref=e38]:
      - generic [ref=e39]:
        - heading "HIGH PRECISE EXCEL SPREADSHEET DIFFERENTIAL ENGINE" [level=1] [ref=e40]
        - paragraph [ref=e41]: Compare Excel files cell-by-cell with formula awareness, smart fuzzy row alignment, cell annotations, and instant audit exports — all processed strictly inside your local browser.
      - generic [ref=e42]:
        - generic [ref=e43]:
          - generic [ref=e44]:
            - generic [ref=e45]: FORMULA DIFF
            - generic [ref=e46]: Compares Excel formulas, not just values
          - generic [ref=e47]:
            - generic [ref=e48]: SMART ROW MATCH
            - generic [ref=e49]: Fuzzy matches reordered rows
          - generic [ref=e50]:
            - generic [ref=e51]: SYNC SCROLL
            - generic [ref=e52]: Lockstep dual sheet scrolling
          - generic [ref=e53]:
            - generic [ref=e54]: PDF & HTML EXPORT
            - generic [ref=e55]: Auditable report generation
        - link "LAUNCH COMPARISON TOOL" [ref=e57] [cursor=pointer]:
          - /url: /compare
    - generic [ref=e58]:
      - generic [ref=e59]:
        - generic [ref=e60]: INTERACTIVE WORKSPACE
        - heading "TEST LIVE SPREADSHEET DIFFERENTIAL ENGINE" [level=2] [ref=e61]
      - generic [ref=e63]:
        - generic [ref=e64]:
          - generic [ref=e65]:
            - generic [ref=e66]: "TRY DEMO SAMPLES:"
            - button "REGISTER V1/V2" [ref=e67]
            - button "FINANCIAL Q3/Q4" [ref=e68]
            - button "INVENTORY SKU" [ref=e69]
            - button "CLEAR ALL" [ref=e70]
          - generic [ref=e74]:
            - generic [ref=e75]: "WORKER:"
            - button "WORKER" [ref=e76]
        - generic [ref=e80]:
          - generic [ref=e81]:
            - generic [ref=e82]:
              - generic [ref=e83]: FILE 1 (ORIGINAL / BEFORE)
              - generic [ref=e84]:
                - generic [ref=e85]: 1 SHEET(S)
                - button "Remove File 1" [ref=e86]
            - generic [ref=e91]:
              - generic [ref=e92]: register-v1.xlsx
              - generic [ref=e97] [cursor=pointer]: CHANGE
          - generic [ref=e98]:
            - generic [ref=e99]:
              - generic [ref=e100]: FILE 2 (MODIFIED / AFTER)
              - generic [ref=e101]:
                - generic [ref=e102]: 1 SHEET(S)
                - button "Remove File 2" [ref=e103]
            - generic [ref=e108]:
              - generic [ref=e109]: register-v2.xlsx
              - generic [ref=e114] [cursor=pointer]: CHANGE
        - generic [ref=e115]:
          - generic [ref=e116]:
            - generic [ref=e117]:
              - button "Hide Tools Sidebar" [ref=e118]: HIDE TOOLS
              - generic [ref=e121]: "LAYOUT:"
              - button "Stacked layout, active" [ref=e122]: Stacked
              - button "Overlapped layout" [ref=e127]: Overlapped
              - generic [ref=e134] [cursor=pointer]:
                - checkbox "Sync Scroll" [checked] [ref=e135]
                - text: Sync Scroll
            - textbox "Filter cells..." [ref=e138]
            - generic [ref=e139]:
              - button "Appearance Settings" [ref=e140]
              - button "Enter Full View" [ref=e144]: FULL VIEW
              - button "Export" [ref=e150] [cursor=pointer]
              - generic [ref=e154]:
                - button "EXPORT CSV" [ref=e155] [cursor=pointer]
                - button "Export format options" [ref=e160]
              - button "Hide Changes Sidebar" [ref=e164]: HIDE AUDIT
          - generic [ref=e169]:
            - generic [ref=e170]:
              - generic [ref=e171]:
                - generic [ref=e172]: Tools & Options
                - button "Collapse Sidebar" [ref=e175]
              - generic [ref=e178]:
                - generic [ref=e179]: Comparison options
                - generic [ref=e180]:
                  - button "Standard" [ref=e181]
                  - button "Formulas" [ref=e182]
                - generic [ref=e183]:
                  - button "smart" [ref=e184]
                  - button "word" [ref=e185]
                  - button "char" [ref=e186]
              - generic [ref=e187]:
                - generic [ref=e188] [cursor=pointer]:
                  - generic [ref=e189]: Match columns by headers
                  - checkbox "Match columns by headers" [ref=e191]
                - generic [ref=e193] [cursor=pointer]:
                  - generic [ref=e194]: Ignore white space
                  - checkbox "Ignore white space" [ref=e196]
                - generic [ref=e198] [cursor=pointer]:
                  - generic [ref=e199]: Ignore case changes
                  - checkbox "Ignore case changes" [ref=e201]
                - generic [ref=e203] [cursor=pointer]:
                  - generic [ref=e204]: Collapse unchanged blocks
                  - checkbox "Collapse unchanged blocks" [ref=e206]
                - generic [ref=e208] [cursor=pointer]:
                  - generic [ref=e209]: Hide unchanged rows
                  - checkbox "Hide unchanged rows" [ref=e211]
                - generic [ref=e213] [cursor=pointer]:
                  - generic [ref=e214]: Hide unchanged columns
                  - checkbox "Hide unchanged columns" [ref=e216]
              - generic [ref=e218]:
                - generic [ref=e219]: Appearance
                - generic [ref=e220] [cursor=pointer]:
                  - generic [ref=e221]: Preserve formatting
                  - checkbox "Preserve formatting" [checked] [ref=e223]
                - button "🎨 Change appearance" [ref=e225]
              - generic [ref=e229]:
                - generic [ref=e230]: Tools & Normalization
                - generic [ref=e231]:
                  - text: Sort rows
                  - combobox [ref=e232]:
                    - option "Original Order" [selected]
                    - option "Item ID"
                    - option "Workstream"
                    - option "Owner"
                    - option "Priority"
                    - option "Status"
                    - option "Start date"
                    - option "Target date"
                    - option "Budget"
                - generic [ref=e233]:
                  - button "Dates (US)" [ref=e234]
                  - button "Dates (EU)" [ref=e235]
            - generic [ref=e236]:
              - generic [ref=e237]:
                - generic [ref=e238]:
                  - generic [ref=e239]: Register
                  - generic [ref=e240]: 6 ROW(S) DISPLAYED
                - generic [ref=e241]: "FOCUSED: CELL C2 (#1)"
              - generic [ref=e243]:
                - generic [ref=e244]:
                  - generic [ref=e245]: FILE 1 (ORIGINAL / BEFORE)
                  - generic [ref=e247]:
                    - table [ref=e249]:
                      - rowgroup [ref=e260]:
                        - row [ref=e261]:
                          - columnheader "FILE 1" [ref=e262]
                          - columnheader "A" [ref=e263]
                          - columnheader "B" [ref=e264]
                          - columnheader "C" [ref=e265]
                          - columnheader "D" [ref=e266]
                          - columnheader "E" [ref=e267]
                          - columnheader "F" [ref=e268]
                          - columnheader "G" [ref=e269]
                          - columnheader "H" [ref=e270]
                    - generic [ref=e271]:
                      - table:
                        - rowgroup:
                          - row [ref=e272]:
                            - cell "1" [ref=e273]
                            - cell "Item ID" [ref=e274] [cursor=pointer]
                            - cell "Workstream" [ref=e278] [cursor=pointer]
                            - cell "Owner" [ref=e282] [cursor=pointer]
                            - cell "Priority" [ref=e286] [cursor=pointer]
                            - cell "Status" [ref=e290] [cursor=pointer]
                            - cell "Start date" [ref=e294] [cursor=pointer]
                            - cell "Target date" [ref=e298] [cursor=pointer]
                            - cell "Budget" [ref=e302] [cursor=pointer]
                          - row [ref=e306]:
                            - cell "2" [ref=e307]
                            - cell "HZ-001" [ref=e308] [cursor=pointer]
                            - cell "Facilities" [ref=e312] [cursor=pointer]
                            - cell "Avery Singh" [ref=e316] [cursor=pointer]
                            - cell "High" [ref=e320] [cursor=pointer]
                            - cell "Complete" [ref=e324] [cursor=pointer]
                            - cell "2026-07-06" [ref=e328] [cursor=pointer]
                            - cell "2026-07-17" [ref=e332] [cursor=pointer]
                            - cell "$18,050.00" [ref=e336] [cursor=pointer]
                          - row [ref=e340]:
                            - cell "3" [ref=e341]
                            - cell "HZ-002" [ref=e342] [cursor=pointer]
                            - cell "Procurement" [ref=e346] [cursor=pointer]
                            - cell "Leah Morgan" [ref=e350] [cursor=pointer]
                            - cell "Medium" [ref=e354] [cursor=pointer]
                            - cell "In Progress" [ref=e358] [cursor=pointer]
                            - cell "2026-07-06" [ref=e362] [cursor=pointer]
                            - cell "2026-08-07" [ref=e366] [cursor=pointer]
                            - cell "$72,000.00" [ref=e370] [cursor=pointer]
                          - row [ref=e374]:
                            - cell "4" [ref=e375]
                            - cell "HZ-003" [ref=e376] [cursor=pointer]
                            - cell "Communications" [ref=e380] [cursor=pointer]
                            - cell "Maya Chen" [ref=e384] [cursor=pointer]
                            - cell "High" [ref=e388] [cursor=pointer]
                            - cell "In-Review" [ref=e392] [cursor=pointer]
                            - cell "2026-07-08" [ref=e396] [cursor=pointer]
                            - cell "7/24/2026" [ref=e400] [cursor=pointer]
                            - cell "$9,500.00" [ref=e404] [cursor=pointer]
                          - row [ref=e408]:
                            - cell "5" [ref=e409]
                            - cell "HZ-004" [ref=e410] [cursor=pointer]
                            - cell "Data" [ref=e414] [cursor=pointer]
                            - cell "Noah Williams" [ref=e418] [cursor=pointer]
                            - cell "Medium" [ref=e422] [cursor=pointer]
                            - cell "Complete" [ref=e426] [cursor=pointer]
                            - cell "2026-07-01" [ref=e430] [cursor=pointer]
                            - cell "2026-07-15" [ref=e434] [cursor=pointer]
                            - cell "$14,000.00" [ref=e438] [cursor=pointer]
                          - row [ref=e442]:
                            - cell "6" [ref=e443]
                            - cell "HZ-005" [ref=e444] [cursor=pointer]
                            - cell "Engineering" [ref=e448] [cursor=pointer]
                            - cell "Liam Vance" [ref=e452] [cursor=pointer]
                            - cell "Low" [ref=e456] [cursor=pointer]
                            - cell "Pending" [ref=e460] [cursor=pointer]
                            - cell "2026-07-10" [ref=e464] [cursor=pointer]
                            - cell "2026-08-20" [ref=e468] [cursor=pointer]
                            - cell "$32,500.00" [ref=e472] [cursor=pointer]
                - generic [ref=e476]:
                  - generic [ref=e477]: FILE 2 (MODIFIED / AFTER)
                  - generic [ref=e479]:
                    - table [ref=e481]:
                      - rowgroup [ref=e492]:
                        - row [ref=e493]:
                          - columnheader "FILE 2" [ref=e494]
                          - columnheader "A" [ref=e495]
                          - columnheader "B" [ref=e496]
                          - columnheader "C" [ref=e497]
                          - columnheader "D" [ref=e498]
                          - columnheader "E" [ref=e499]
                          - columnheader "F" [ref=e500]
                          - columnheader "G" [ref=e501]
                          - columnheader "H" [ref=e502]
                    - generic [ref=e503]:
                      - table:
                        - rowgroup:
                          - row [ref=e504]:
                            - cell "1" [ref=e505]
                            - cell "Item ID" [ref=e506] [cursor=pointer]
                            - cell "Workstream" [ref=e510] [cursor=pointer]
                            - cell "Owner" [ref=e514] [cursor=pointer]
                            - cell "Priority" [ref=e518] [cursor=pointer]
                            - cell "Status" [ref=e522] [cursor=pointer]
                            - cell "Start date" [ref=e526] [cursor=pointer]
                            - cell "Target date" [ref=e530] [cursor=pointer]
                            - cell "Budget" [ref=e534] [cursor=pointer]
                          - row [ref=e538]:
                            - cell "2" [ref=e539]
                            - cell "HZ-001" [ref=e540] [cursor=pointer]
                            - cell "Facilities" [ref=e544] [cursor=pointer]
                            - cell "Elena Ford" [ref=e548] [cursor=pointer]
                            - cell "High" [ref=e552] [cursor=pointer]
                            - cell "Complete" [ref=e556] [cursor=pointer]
                            - cell "2026-07-06" [ref=e560] [cursor=pointer]
                            - cell "2026-07-17" [ref=e564] [cursor=pointer]
                            - cell "$18,120.00" [ref=e568] [cursor=pointer]
                          - row [ref=e572]:
                            - cell "3" [ref=e573]
                            - cell "HZ-002" [ref=e574] [cursor=pointer]
                            - cell "Finance" [ref=e578] [cursor=pointer]
                            - cell "Leah Morgan" [ref=e582] [cursor=pointer]
                            - cell "High" [ref=e586] [cursor=pointer]
                            - cell "In Progress" [ref=e590] [cursor=pointer]
                            - cell "2026-07-06" [ref=e594] [cursor=pointer]
                            - cell "2026-08-07" [ref=e598] [cursor=pointer]
                            - cell "$72,000.00" [ref=e602] [cursor=pointer]
                          - row [ref=e606]:
                            - cell "4" [ref=e607]
                            - cell "HZ-003" [ref=e608] [cursor=pointer]
                            - cell "Communications" [ref=e612] [cursor=pointer]
                            - cell "Maya Chen" [ref=e616] [cursor=pointer]
                            - cell "High" [ref=e620] [cursor=pointer]
                            - cell "Complete" [ref=e624] [cursor=pointer]
                            - cell "2026-07-08" [ref=e628] [cursor=pointer]
                            - cell "07-24" [ref=e632] [cursor=pointer]
                            - cell "$9,500.00" [ref=e636] [cursor=pointer]
                          - row [ref=e640]:
                            - cell "5" [ref=e641]
                            - cell "HZ-004" [ref=e642] [cursor=pointer]
                            - cell "Data" [ref=e646] [cursor=pointer]
                            - cell "Noah Williams" [ref=e650] [cursor=pointer]
                            - cell "Medium" [ref=e654] [cursor=pointer]
                            - cell "Complete" [ref=e658] [cursor=pointer]
                            - cell "2026-07-01" [ref=e662] [cursor=pointer]
                            - cell "2026-07-15" [ref=e666] [cursor=pointer]
                            - cell "$14,000.00" [ref=e670] [cursor=pointer]
                          - row [ref=e674]:
                            - cell "6" [ref=e675]
                            - cell "HZ-005" [ref=e676] [cursor=pointer]
                            - cell "Engineering" [ref=e680] [cursor=pointer]
                            - cell "Liam Vance" [ref=e684] [cursor=pointer]
                            - cell "Medium" [ref=e688] [cursor=pointer]
                            - cell "In Progress" [ref=e692] [cursor=pointer]
                            - cell "2026-07-10" [ref=e696] [cursor=pointer]
                            - cell "2026-08-20" [ref=e700] [cursor=pointer]
                            - cell "$35,000.00" [ref=e704] [cursor=pointer]
            - generic [ref=e708]:
              - generic [ref=e709]:
                - generic [ref=e710]: Changes
                - button "Collapse Changes Sidebar" [ref=e712]
              - generic [ref=e715]:
                - generic [ref=e716]:
                  - generic "Deletions" [ref=e717]: "- 0"
                  - generic "Additions" [ref=e718]: + 0
                  - generic "Modifications" [ref=e719]: ~ 9
                  - generic "Formula Changes" [ref=e720]: ƒ 0
                - generic [ref=e721]: "TOTAL: 9"
              - generic [ref=e722]:
                - generic [ref=e723]: 1 of 9
                - generic [ref=e724]:
                  - button "Previous Change (Up Arrow)" [ref=e725]
                  - button "Next Change (Down Arrow)" [ref=e728]
              - generic [ref=e731]:
                - generic [ref=e732] [cursor=pointer]:
                  - generic [ref=e733]:
                    - generic [ref=e734]: MODIFIED
                    - generic [ref=e735]:
                      - generic [ref=e736]: C2
                      - generic [ref=e737]: "#1"
                  - generic [ref=e739]:
                    - generic [ref=e740]: Avery
                    - generic [ref=e741]: Elena
                    - generic [ref=e742]: Singh
                    - generic [ref=e743]: Ford
                - generic [ref=e744] [cursor=pointer]:
                  - generic [ref=e745]:
                    - generic [ref=e746]: MODIFIED
                    - generic [ref=e747]:
                      - generic [ref=e748]: H2
                      - generic [ref=e749]: "#2"
                  - generic [ref=e751]:
                    - generic [ref=e752]: $18,050.00
                    - generic [ref=e753]: $18,120.00
                - generic [ref=e754] [cursor=pointer]:
                  - generic [ref=e755]:
                    - generic [ref=e756]: MODIFIED
                    - generic [ref=e757]:
                      - generic [ref=e758]: B3
                      - generic [ref=e759]: "#3"
                  - generic [ref=e761]:
                    - generic [ref=e762]: Procurement
                    - generic [ref=e763]: Finance
                - generic [ref=e764] [cursor=pointer]:
                  - generic [ref=e765]:
                    - generic [ref=e766]: MODIFIED
                    - generic [ref=e767]:
                      - generic [ref=e768]: D3
                      - generic [ref=e769]: "#4"
                  - generic [ref=e771]:
                    - generic [ref=e772]: Medium
                    - generic [ref=e773]: High
                - generic [ref=e774] [cursor=pointer]:
                  - generic [ref=e775]:
                    - generic [ref=e776]: MODIFIED
                    - generic [ref=e777]:
                      - generic [ref=e778]: E4
                      - generic [ref=e779]: "#5"
                  - generic [ref=e781]:
                    - generic [ref=e782]: In-Review
                    - generic [ref=e783]: Complete
                - generic [ref=e784] [cursor=pointer]:
                  - generic [ref=e785]:
                    - generic [ref=e786]: MODIFIED
                    - generic [ref=e787]:
                      - generic [ref=e788]: G4
                      - generic [ref=e789]: "#6"
                  - generic [ref=e791]:
                    - generic [ref=e792]: 7/24/2026
                    - generic [ref=e793]: 07-24
                - generic [ref=e794] [cursor=pointer]:
                  - generic [ref=e795]:
                    - generic [ref=e796]: MODIFIED
                    - generic [ref=e797]:
                      - generic [ref=e798]: D6
                      - generic [ref=e799]: "#7"
                  - generic [ref=e801]:
                    - generic [ref=e802]: Low
                    - generic [ref=e803]: Medium
                - generic [ref=e804] [cursor=pointer]:
                  - generic [ref=e805]:
                    - generic [ref=e806]: MODIFIED
                    - generic [ref=e807]:
                      - generic [ref=e808]: E6
                      - generic [ref=e809]: "#8"
                  - generic [ref=e811]:
                    - generic [ref=e812]: Pending
                    - generic [ref=e813]: In Progress
                - generic [ref=e814] [cursor=pointer]:
                  - generic [ref=e815]:
                    - generic [ref=e816]: MODIFIED
                    - generic [ref=e817]:
                      - generic [ref=e818]: H6
                      - generic [ref=e819]: "#9"
                  - generic [ref=e821]:
                    - generic [ref=e822]: $32,500.00
                    - generic [ref=e823]: $35,000.00
    - generic [ref=e825]:
      - generic [ref=e826]:
        - generic [ref=e827]: ARCHITECTURE & MODES
        - heading "FOUR MODES FOR EVERY SPREADSHEET WORKFLOW" [level=2] [ref=e828]
        - paragraph [ref=e829]: Tailored algorithms built specifically for financial audits, inventory reconciliation, list set logic, and batch processing.
      - generic [ref=e830]:
        - generic [ref=e831]:
          - generic [ref=e832]:
            - generic [ref=e833]: MODE 01
            - generic [ref=e834]: ★ FEATURED
          - heading "VISUAL FILE DIFF & SYNC SCROLL" [level=3] [ref=e835]
          - paragraph [ref=e836]: Full sheet comparison with lockstep synchronized scrolling. Detect modified cells, inserted rows, deleted rows, and altered formulas with dark-tailored high-visibility diff highlights.
          - list [ref=e837]:
            - listitem [ref=e838]: ✓ Side-by-Side, Overlay, & Unified Diff Views
            - listitem [ref=e839]: "✓ Formula difference inspection (`=SUM(...)`)"
            - listitem [ref=e840]: ✓ Click cell to add custom notes & audit flags
          - link "TRY FILE DIFF →" [ref=e842] [cursor=pointer]:
            - /url: /compare
        - generic [ref=e843]:
          - generic [ref=e844]:
            - generic [ref=e845]: MODE 02
            - generic [ref=e846]: SET LOGIC
          - heading "COLUMN SET COMPARISON" [level=3] [ref=e847]
          - paragraph [ref=e848]: Perform mathematical set operations on list columns. Instantly isolate common intersection values, unique left values, and unique right values without row noise.
          - list [ref=e849]:
            - listitem [ref=e850]: ✓ Instant set intersection calculation
            - listitem [ref=e851]: ✓ Single-click CSV export per set breakdown
            - listitem [ref=e852]: ✓ Quick search & filter across datasets
          - link "TRY COLUMN COMPARISON →" [ref=e854] [cursor=pointer]:
            - /url: /compare-columns
        - generic [ref=e855]:
          - generic [ref=e856]:
            - generic [ref=e857]: MODE 03
            - generic [ref=e858]: KEY-VALUE AUDIT
          - heading "ID-BASED DATA RECONCILIATION" [level=3] [ref=e859]
          - paragraph [ref=e860]: Select primary key columns (e.g. SKU, Employee ID, Account Code) and target value columns. Reconcile records across sheets regardless of row order or sorting differences.
          - list [ref=e861]:
            - listitem [ref=e862]: ✓ Key-based mismatch detection
            - listitem [ref=e863]: ✓ Filter by Exact Match, Mismatch, Left Only, Right Only
            - listitem [ref=e864]: ✓ Audit-ready reconciliation report CSV
          - link "TRY RECONCILIATION →" [ref=e866] [cursor=pointer]:
            - /url: /reconcile
        - generic [ref=e867]:
          - generic [ref=e868]:
            - generic [ref=e869]: MODE 04
            - generic [ref=e870]: POWER TOOL
          - heading "BATCH FILE QUEUE ENGINE" [level=3] [ref=e871]
          - paragraph [ref=e872]: Queue multiple pairs of spreadsheets and process them all in a single automated batch run. Generate consolidated audit summary logs across entire workbooks.
          - list [ref=e873]:
            - listitem [ref=e874]: ✓ Multi-file pair queueing
            - listitem [ref=e875]: ✓ Automated batch diff calculation
            - listitem [ref=e876]: ✓ Download aggregated batch report CSV
          - link "TRY BATCH QUEUE →" [ref=e878] [cursor=pointer]:
            - /url: /batch
    - generic [ref=e880]:
      - generic [ref=e881]: ENGINEERED FOR ACCURACY & PRIVACY
      - heading "READY TO RUN YOUR SPREADSHEET AUDIT?" [level=2] [ref=e882]
      - paragraph [ref=e883]: No sign up, no credit card, no software installation required. Drop your files and get instant visual diffs inside your local browser.
      - link "OPEN COMPARISON WORKSPACE NOW" [ref=e885] [cursor=pointer]:
        - /url: /compare
    - generic [ref=e887]:
      - generic [ref=e888]: ABOUT THE TOOL
      - heading "ExcelCompareColumns — The Online Excel Compare Columns & Spreadsheet Comparison Solution" [level=2] [ref=e889]
      - generic [ref=e890]:
        - paragraph [ref=e891]:
          - text: When you need to
          - strong [ref=e892]: excel compare columns
          - text: across two workbooks, find matching values, or spot differences between sheets, ExcelCompareColumns gives you a fast, private, browser-based engine that runs entirely on your device. Whether you are a finance analyst reconciling ledgers, an operations manager checking inventory SKUs, or a data auditor validating customer lists, our online Excel compare tool lets you upload two files, run a cell-by-cell diff, and review every change — all without sending your data to a remote server.
        - heading "What Does It Mean to Excel Compare Columns?" [level=3] [ref=e893]
        - paragraph [ref=e894]:
          - text: To
          - strong [ref=e895]: excel compare columns
          - text: means taking one column from File A and one column from File B and determining which values exist in both, which appear only on the left, and which appear only on the right. ExcelCompareColumns performs this set logic instantly. You can isolate the
          - strong [ref=e896]: excel compare two columns for matches
          - text: (the intersection), the
          - strong [ref=e897]: excel compare two columns for differences
          - text: (unique values), and export each result as a clean CSV for downstream reporting.
        - heading "Excel Compare Two Columns for Matches and Differences" [level=3] [ref=e898]
        - paragraph [ref=e899]:
          - text: Many users arrive looking to
          - strong [ref=e900]: excel compare two columns for matches
          - text: — for example, verifying that a new subscriber list overlaps with a master CRM export. Others need to
          - strong [ref=e901]: excel compare two columns for differences
          - text: ", such as identifying product SKUs that were removed from a price sheet. Our column set comparison mode handles both cases with a single click, showing intersection, left-only, and right-only values side by side."
        - heading "Excel Compare Two Sheets, Two Files, and Two Cells" [level=3] [ref=e902]
        - paragraph [ref=e903]:
          - text: Beyond columns, ExcelCompareColumns supports
          - strong [ref=e904]: excel compare two sheets
          - text: within the same workbook or across separate files. Our
          - strong [ref=e905]: excel compare two files
          - text: mode parses both spreadsheets locally using SheetJS Web Workers, then renders a synchronized, color-coded diff grid. If you only need to
          - strong [ref=e906]: excel compare two cells
          - text: — for example, confirming that a single calculated value did not drift between versions — the cell-level inspector highlights exact value and formula changes at the individual cell level.
        - heading "Excel Compare Dates and Two Lists" [level=3] [ref=e907]
        - paragraph [ref=e908]:
          - text: Working with time-series data? Our engine treats date cells as first-class values, so you can
          - strong [ref=e909]: excel compare dates
          - text: across columns and flag shifted or mismatched timestamps. Likewise, if you are reconciling mailing lists, part numbers, or account codes, the
          - strong [ref=e910]: excel compare two lists
          - text: workflow uses fuzzy row matching to align records even when sort order differs between files.
        - heading "Why Choose an Online Excel Compare Tool?" [level=3] [ref=e911]
        - paragraph [ref=e912]:
          - text: Traditional desktop methods require complex formulas, VLOOKUP helper columns, or manual sorting. An
          - strong [ref=e913]: online excel compare
          - text: utility like ExcelCompareColumns removes that friction. There is no software to install, no account to create, and no file size limit that blocks your audit. Because processing happens client-side, sensitive financial records, payroll sheets, and supplier pricing never leave your browser — a critical advantage over cloud diff services that upload your .xlsx files to third-party servers.
        - heading "Key Capabilities of the Excel Comparison Engine" [level=3] [ref=e914]
        - list [ref=e915]:
          - listitem [ref=e916]:
            - strong [ref=e917]: Cell-by-cell diff
            - text: — Every changed, added, or deleted cell is color-coded (amber for modified, green for added, red for deleted).
          - listitem [ref=e918]:
            - strong [ref=e919]: Formula inspection
            - text: — We compare underlying Excel formulas, not just displayed values, so
            - code [ref=e920]: =SUM(A1:A10)
            - text: vs
            - code [ref=e921]: =SUM(A1:A9)
            - text: is caught immediately.
          - listitem [ref=e922]:
            - strong [ref=e923]: Smart fuzzy row matching
            - text: — Inserted or reordered rows do not cascade into false positives; our algorithm aligns rows by content signature.
          - listitem [ref=e924]:
            - strong [ref=e925]: Synchronized scrolling
            - text: — Lockstep navigation across both sheets keeps related rows in view simultaneously.
          - listitem [ref=e926]:
            - strong [ref=e927]: Cell annotations
            - text: — Click any diff cell to add audit notes, then export the annotated report.
          - listitem [ref=e928]:
            - strong [ref=e929]: Export options
            - text: — Download printable HTML reports, CSV breakdowns, or Excel workbooks.
          - listitem [ref=e930]:
            - strong [ref=e931]: Batch queue
            - text: — Process multiple file pairs in one automated run with a consolidated summary log.
        - heading "Common Use Cases for Excel Compare Columns" [level=3] [ref=e932]
        - paragraph [ref=e933]:
          - text: Finance teams use ExcelCompareColumns to
          - strong [ref=e934]: excel compare two columns
          - text: in monthly close workbooks, catching variance before it hits the general ledger. Supply chain analysts run
          - strong [ref=e935]: excel compare two sheets
          - text: to confirm inbound purchase orders against received goods. HR professionals
          - strong [ref=e936]: excel compare two lists
          - text: of employee IDs across systems to surface headcount discrepancies. IT auditors use
          - strong [ref=e937]: excel compare dates
          - text: to verify change logs and system timestamps. Whatever your scenario, if your task involves
          - strong [ref=e938]: excel compare columns
          - text: or broader spreadsheet diffing, this tool is built for it.
        - heading "Privacy-First Online Excel Compare" [level=3] [ref=e939]
        - paragraph [ref=e940]:
          - text: Unlike many
          - strong [ref=e941]: online excel compare
          - text: services, ExcelCompareColumns does not store your files. Parsing, diff calculation, and rendering all occur inside Web Workers on your machine. You can disconnect from the internet after loading the page and continue comparing spreadsheets offline. Network DevTools confirms zero HTTP upload requests when you load or diff workbooks, making this suitable for confidential business data.
        - heading "Get Started with ExcelCompareColumns Today" [level=3] [ref=e942]
        - paragraph [ref=e943]:
          - text: Ready to
          - strong [ref=e944]: excel compare columns
          - text: ","
          - strong [ref=e945]: excel compare two sheets
          - text: ", or run a full"
          - strong [ref=e946]: excel compare two files
          - text: audit? Open the comparison workspace, drop your workbooks, and review instant visual diffs in your local browser. No sign-up, no credit card, and no installation required — just accurate, private spreadsheet comparison whenever you need it.
    - generic [ref=e947]:
      - link [ref=e948] [cursor=pointer]:
        - /url: https://twelve.tools
        - img "Featured on Twelve Tools" [ref=e949]
      - link [ref=e950] [cursor=pointer]:
        - /url: https://fazier.com/launches/excelcomparecolumns.com
        - img "Fazier badge" [ref=e951]
  - contentinfo [ref=e952]:
    - generic [ref=e953]:
      - generic [ref=e954]:
        - link "EXCELCOMPARECOLUMNS" [ref=e955] [cursor=pointer]:
          - /url: /
        - paragraph [ref=e959]: High-precision client-side spreadsheet diff engine built for zero data compromise, formula awareness, and instant visual reconciliation.
        - generic [ref=e960]: "DOMAIN: EXCELCOMPARECOLUMNS.COM"
      - generic [ref=e961]:
        - heading "COMPARISON MODES" [level=3] [ref=e962]
        - list [ref=e963]:
          - listitem [ref=e964]:
            - link "Visual File Diff" [ref=e965] [cursor=pointer]:
              - /url: /compare
          - listitem [ref=e966]:
            - link "Set Column Compare" [ref=e967] [cursor=pointer]:
              - /url: /compare-columns
          - listitem [ref=e968]:
            - link "ID Reconciliation" [ref=e969] [cursor=pointer]:
              - /url: /reconcile
          - listitem [ref=e970]:
            - link "Batch File Processing" [ref=e971] [cursor=pointer]:
              - /url: /batch
      - generic [ref=e972]:
        - heading "ADVANCED CAPABILITIES" [level=3] [ref=e973]
        - list [ref=e974]:
          - listitem [ref=e975]: ★ Formula Inspection
          - listitem [ref=e976]: ★ Smart Fuzzy Row Match
          - listitem [ref=e977]: ★ Cell Annotations
          - listitem [ref=e978]: ★ PDF & HTML Export
          - listitem [ref=e979]: ★ 100% Offline Browser Diff
      - generic [ref=e980]:
        - heading "PRIVACY GUARANTEE" [level=3] [ref=e981]
        - paragraph [ref=e982]: Your files never leave your computer. Parsing and comparison run entirely inside Web Workers in your local browser window.
        - generic [ref=e983]: ZERO SERVER UPLOADS
    - generic [ref=e985]:
      - paragraph [ref=e986]: © 2026 ExcelCompareColumns. Engineered for privacy & extreme accuracy.
      - generic [ref=e987]:
        - link "About Us" [ref=e988] [cursor=pointer]:
          - /url: /about
        - link "Privacy Policy" [ref=e989] [cursor=pointer]:
          - /url: /privacy
        - link "Terms & Conditions" [ref=e990] [cursor=pointer]:
          - /url: /terms
        - link "Contact Us" [ref=e991] [cursor=pointer]:
          - /url: /contact
        - link "FAQ" [ref=e992] [cursor=pointer]:
          - /url: /faq
        - link "Documentation" [ref=e993] [cursor=pointer]:
          - /url: /help
  - generic [ref=e996]:
    - button "Menu" [ref=e997]
    - button "Inspect" [ref=e1003]
    - button "Audit" [ref=e1007]
    - button "Settings" [ref=e1015]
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