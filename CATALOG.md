# Which2Buy handheld catalog

See the [playability audit](PLAYABILITY.md) for game tests, session measurements, software notes and gaps by handheld.

**December 29, 2026**, [Hardware evidence](#hardware-evidence), [Used Market](#used-market), [Published and upcoming devices](#published-and-upcoming-devices), [Brand directory](#brand-directory), [Coverage gaps](#earlier-records-without-a-new-listing), [How to update](INDEX.md#device-updates)

This review covers 17 brands. The [catalog data](catalog.js) contains 169 listing observations, including 68 new configurations. Another 58 handhelds and 16 generic ownership choices have no new store listing. Version 2.2 adds two software targets to the systems lineup without adding new handheld records.

## Version 2.2 system additions

RPGXP means RPG Maker XP games, including Pokémon Essentials fan projects. It is not a console emulator target. The official [RPG Maker XP Steam listing](https://store.steampowered.com/app/235900/RPGMakerXP/) lists a Windows runtime with a Pentium 4 class minimum, so modern Windows handhelds receive a B estimate. Android handhelds receive a C estimate only from compute rank 3 with at least 6 GB RAM, and a D below that. This keeps Odin 1 class hardware out of the confident recommendation path. JoiPlay's [RPGXP guidance](https://joiiplay.com/rpgxp-emulator-android-joiplay/) explains that Android play depends on the game engine, RTP files, plugins and title-specific compatibility.

Switch 2 is represented as a separate system because its games and storage demands are distinct from original Switch. Nintendo lists 256 GB internal UFS storage, 1080p handheld output and microSD Express support in the [official specifications](https://www.nintendo.com/sg/hardware/switch2/specs/index.html). Nintendo's [compatibility support page](https://en-americas-support.nintendo.com/app/answers/detail/a_id/68426/p/1095/c/715) describes the official compatibility layer on Switch 2 hardware. Current Android and ArmadaOS work changes the grade by device: Thor Max receives B, Thor Pro receives C, Thor Base receives D and Thor Lite remains F. Those grades describe selected games and experimental runtimes, not a Switch 2 replacement. Odin 1 class hardware remains outside the positive Switch 2 path.

### System source notes

The December 29 refresh also checked current [Asterwake releases](https://github.com/Link-248/asterwake/releases), [Banana Native releases](https://git.eden-emu.dev/moceure/BananaNative/releases), [Cherry Native 1.2.1](https://github.com/skoghostz/cherry-native/releases), [Hokkaido's Android tracker](https://switch2fan.com/platforms/android/) and the latest [Eden NX2 release](https://github.com/Eden-NX2/Eden-NX2/releases). Facebook pages and groups were checked through public search, but Meta blocks direct access here, so no closed or unverified Facebook post is used as evidence.

| Company | User Reports | Hardware Reports | Other |
| --- | --- | --- | --- |
| [Nintendo Switch 2 specifications](https://www.nintendo.com/sg/hardware/switch2/specs/index.html) and [compatibility support](https://en-americas-support.nintendo.com/app/answers/detail/a_id/68426/p/1095/c/715) | [Thor RPGXP owner report](https://www.reddit.com/r/AynThor/comments/1x9jive/joiplay/) reports Insurgence, Infinite Fusion and Uranium running great. [Thor Switch 2 users](https://www.reddit.com/r/AynThor/comments/1xknvnc/nintendo_switch_2_games_are_now_running_on_the/) report early experimental builds, with graphics and compatibility caveats. | [JoiPlay RPGXP notes](https://joiiplay.com/rpgxp-emulator-android-joiplay/), [Thor fan-game report](https://www.reddit.com/r/AynThor/comments/1v9urw0), [Hokkaido test matrix](https://github.com/pavelgajdo/Hokkaido) and [Eden NX2 Android releases](https://git.eden-emu.dev/moceure/eden-nx2-android/releases) separate runtime support from title results. | [RPG Maker XP system requirements](https://store.steampowered.com/app/235900/RPGMakerXP/), [Aven Thor project status](https://github.com/rigoroso-tyler/Aven), [Eden NX2 continued work](https://github.com/Eden-NX2/Eden-NX2/releases) and [Armada supported devices](https://armadaos.dev/devices/supported-devices/) support the tiered, experimental grading. |

## Reading the tables

- **USD** is the displayed price before shipping, duties or tax. US pages were preferred, then international USD stores. Some pages were cached. Dates reflect the research pass, not a guarantee of stock today.
- **From** is the lowest family price. **N/A** means the field was not verified in this pass. Neither is treated as an exact price.
- **Listed** means a product page, price card or order control was visible. **In stock** requires explicit store wording. **Stock unclear** means page signals conflicted. **Not located** does not establish discontinuation.
- **Buy** marks the 47 configurations eligible for new purchases. Used offers are tracked separately. A listing needs an applicable price, sufficient hardware data and support in the recommendation rules. PC models remain comparison-only. Backorders, launch announcements and uncertain stock are excluded.
- **Hardware** lists newly captured fields. RAM and storage use GB unless labeled. A card is removable storage. Unchanged fields may still come from earlier profiles. Performance tiers and fit scores are app estimates, not manufacturer benchmarks.

## Hardware evidence

Open **Device research** in the app footer and choose a company and model. The same [component sources and reports](hardware.js) appear in results and text exports. Hardware and store checks are independent.

| Company | User Reports | Hardware Reports | Other |
| --- | --- | --- | --- |
| Manufacturer specs and store checks | Individual experiences and issue reports | Review tests, manuals, technical databases and reseller specs | Resale offers, older estimates and remaining gaps |

The December 19 follow-up reviewed 155 partial profiles. We sourced the missing categories for 150 gaming handheld configurations and removed five devices outside the project scope. The 77 previously covered configurations bring the total to 227. Two additional names without confirmed hardware matches were removed from the older estimates. The 16 generic ownership choices remain estimates.

| Coverage | Configurations |
| --- | ---: |
| Catalog including generic ownership choices | 243 |
| Named gaming handheld configurations | 227 |
| A sourced field in each of the eight categories | 227 |
| Linked owner account for the model family | 224 |
| User demonstration without confirmed ownership | 1 |
| Independent review or test | 208 |
| Independent hands-on preview only | 17 |
| Retailer test, counted separately | 28 |
| Every displayed hardware field has a source | 212 |
| Distinct purchase options with a source in each category and an owner discussion | 55 |

The eight categories are processor, memory and storage, displays, controls, power and cooling, connections and audio, software, and build. A category counts when at least one field has a dated source. A sourced screen size, for example, does not establish touch support or refresh rate. Unknown details remain unverified.

Owner reports describe individual experiences. A report may cover another capacity or color in the same model family. A single problem cannot establish a failure rate. Neither reports nor test summaries add or subtract points. Documented component values inform fit.

The December 19 audit separated 28 retailer tests from the 76 previously grouped review notes. Independent coverage now reaches 225 configurations, including 17 with only a preview. Counts refer to configurations, so a shared family review can appear more than once. The [Apex Air buyer](https://notechdad.com/video-g3e-family-feud.html) also published the [comparison video](https://www.youtube.com/watch?v=VLbzPP-Wq-g). Both links describe one person's testing.

Two passes sourced 157 of 172 outstanding fields. All 23 storage gaps involved removable cards. The capacity describes a documented bundle and can vary by seller. The app keeps card capacity separate from internal storage.

An [MOQI i7 owner](https://www.reddit.com/r/EmulationOnAndroid/comments/sioaca) described connecting the powered-on device to a PC. [ITmedia](https://www.itmedia.co.jp/pcuser/articles/2603/06/news024_2.html) tested the Flip 1S KB keyboard. [Mishimasker](https://www.youtube.com/watch?v=UgY7XQ-fcRk) tested emulation on the KONKR FIT HX 470. The HX 370 still needs its own test.

### December 19 follow-up

| Model | Evidence |
| --- | --- |
| Miyoo Mini V4 | [TimeToPlay's teardown](https://www.youtube.com/watch?v=dZn7eB1VPmA&t=554s) shows the fanless design. [Gadgetspotr](https://miyoo-mini-v4.gadgetspotr.com/review) describes passive cooling. The [Mini revision comparison](https://staresback.gg/blog/miyoo-mini-vs-mini-plus-2026-same-chip-35in-screen) specifically rules out wireless updates on the V4. |
| AYANEO Flip 1S KB | A [keyboard model owner](https://www.reddit.com/r/ayaneo/comments/1wfg0c6/loving_this_thing_flip_1s/) reported that reseating the back cover stopped unwanted scrolling. See the September 14 reply in the discussion. |
| MSI Claw 8 EX AI+ G3 | [Retro Handhelds](https://www.youtube.com/watch?v=fkwLXz1VvXA&t=1495s) compares the base G3 with the Extreme at 24:55. A separate [blue G3 owner](https://www.reddit.com/r/MSIClaw/comments/1yn13sg/claw_8_ex_g3_non_extreme_performance_blue/) posted 1200p benchmarks at 30 W. Neither identifies the US retail SKU. |
| OneXPlayer X1 Pro HX 470 | [Mike Seguin](https://www.youtube.com/watch?v=04WtKdfXMoQ) describes gaming tests, controls and thermals in his first look. Counted as a preview. |
| OneXPlayer X2 Air | In a [controller demonstration](https://www.bilibili.com/video/BV1jRhv63E8a/), the presenter identifies the X2 Air at 0:14 and shows a PS5 controller in use. Ownership and storage capacity are unclear. The [WinTab hands-on](https://win-tab.net/imported/onexplayer-x2-air-2610112/) identifies the Core Ultra 7 258V model and its lower launch price. The [store reviews](https://onexplayerstore.com/products/onexplayer-x2-air-portable-3-in-1-gaming-creator-pc-with-expandable-mini-ssd) include feedback about the earlier X1 Air. |

The [RG 47G1 launch announcement](https://weibo.com/2/detail/5377173831551110) covers both memory options. Early review units and orders awaiting delivery do not establish buyer experience. The KONKR FIT HX 370 still needs testing on the [16 GB model](https://shop.ayaneo.com/products/konkr-fit). The 32 GB review covers the HX 470.

### Research still needed

| Evidence | Configurations | Models |
| --- | ---: | --- |
| Owner account | 3 | Anbernic RG 47G1 (both capacities), OneXPlayer X2 Air 258V |
| Independent review or hands-on preview | 0 | None |
| Full review after a preview | 18 | Anbernic RG Vita Pro and RG 47G1, AYANEO KONKR FIT HX 370, Pocket Air Mini and Flip 1S DS, AYN Thor, GPD Win 2 and Win 5, OneXPlayer 1S, Mini, X1 Pro HX 470 and X2 Mini |

All 15 remaining fields concern manufacturer support for over-the-air updates. They appear under **Other** as unverified and carry no penalty. [Miyoo](https://lomiyoo.com/pages/firmware) and [TrimUI](https://github.com/trimui/firmware_brick) document manual downloads. Community firmware, such as [ROCKNIX](https://github.com/ROCKNIX/distribution/releases) or [KNULLI](https://github.com/knulli-cfw/distribution/releases), follows its own release schedule. Neither a download nor a community updater establishes whether a manufacturer offers wireless updates.

| Wireless hardware among the 15 open cases | Models |
| --- | --- |
| Built-in Wi-Fi | Miyoo A30, [Flip](https://retrohandhelds.gg/miyoo-flip-pre-orders/), Mini Plus, [TrimUI Brick](https://trimui.com/blogs/news/introducing-the-trimui-brick-a-retro-inspired-handheld-game-console-coming-soon), Powkiddy RGB20 Pro, RGB20SX, RGB30 and X55 |
| External Wi-Fi adapter | Powkiddy [RGB10 Max 3 Pro](https://powkiddy.com/products/pre-sale-powkiddy-rgb10max3-pro-pocket-handheld-game-console), [RGB10X](https://www.joeysretrohandhelds.com/guides/powkiddy-rgb10x-setup-guide/), [RGB20S](https://manuals.plus/ae/3256811795698975), [V10](https://www.joeysretrohandhelds.com/guides/powkiddy-v10-setup-guide/), [V90S](https://powkiddy.com/en-ca/products/pre-sale-powkiddy-v90s-handheld-game-console) and [X35H](https://techxreviews.com/powkiddy-x35h-review/) |
| No built-in Wi-Fi, adapter results vary | [Powkiddy V20](https://retrohandhelds.gg/powkiddy-v20-setup-guide/). An [early buyer](https://www.reddit.com/r/PowKiddy/comments/1j3244b) reported no USB Wi-Fi support. A [later account](https://4pda.to/forum/index.php?showtopic=1113254) describes updating RetroArch cores and PortMaster with an adapter. |

**Check the OS on the installed card before following an older guide.** [JELOS](https://github.com/JustEnoughLinuxOS) ended in 2024. This affects units running JELOS, including some [RGB30](https://retrohandheldguides.com/powkiddy-rgb30-cfw-guide/), [X55](https://www.reddit.com/r/SBCGaming/comments/1pnbvnu/it_finally_arrived_my_life_just_got_a_whole_lot/) and [RGB10 Max 3 Pro](https://pocket-gaming.org/device/powkiddy-powkiddy-rgb10max3-pro/) units. The [ArkOS maintainers](https://github.com/christianhaitian/arkos/wiki/) also ended development and moved to dArkOS. Check compatibility for the exact handheld before changing systems.

### Selected corrections

| Configuration | Source and correction |
| --- | --- |
| Powkiddy X35H | [Time Extension](https://www.timeextension.com/reviews/powkiddy-x35h-a-horizontal-emulation-handheld-that-struggles-to-stand-out) reports Hall effect sticks on its unit. [Retro Catalog](https://retrocatalog.com/retro-handhelds/x35h) disagrees. The app uses the tested unit and flags the conflict. |
| AYANEO 3, HX 370 OLED | [Launch configurations](https://www.tomshardware.com/video-games/handheld-gaming/zen-5-powered-gaming-handheld-launches-with-modular-controller-design-ayaneo-3-starts-at-usd699) pair 32 GB with a 1 TB drive. |
| AYANEO Flip 1S DS and KB | The [HX 370 configurations](https://liliputing.com/ayaneo-flip-1s-clamshell-handheld-gaming-pcs-hit-indiegogo-with-keyboard-or-dual-screen-options-available/) have 32 GB of RAM and 1 TB of storage. |
| AYANEO Pocket S2 Pro | [AYANEO](https://www.ayaneo.com/product/AYANEO-Pocket-S2.html) lists 439 g for the Pro and 416 g for the standard S2. |
| GPD Win Mini, 2024 | The [8840U version with a 512 GB drive](https://liliputing.com/gpd-win-mini-2024-is-a-mini-gaming-laptop-with-ryzen-7-8840u-and-7-inch-120-hz-vrr-display/) has 32 GB of RAM. |
| Powkiddy RGB20S | The [hardware guide](https://k-tec.uk/docs/kb/user-guides/powkiddy-rgb20s-user-guide/) identifies a vertical case. This changes the fit score for some libraries. |

The [MSI Claw 7 AI+ specification sheet](https://storage-asset.msi.com/specSheet/id/hh/Claw%207%20AI%2B%20A2VM-024ID.pdf#page=1) documents the 512 GB A2VM-024ID configuration. The [ZPG A1 Unicorn review](https://tonchikiroku.com/zpg-a1-unicorn-review/) measured 250 g, while a [specification listing](https://www.retromoons.com/2024/12/zpg-a1-unicorn.html) quotes 225 g. The profile uses the measured weight.

The [AYANEO Kun test](https://www.pcgamer.com/hardware/handheld-gaming-pcs/ayaneo-kun-review/) reported nearly two hours in the PCMark 10 gaming battery test at 30 W. A [Pocket Fit Elite owner](https://www.reddit.com/r/KonkrPocketFit/comments/1stgi1z/battery_in_konkr_pocket_fit_elite/) described rapid drain in lighter modes. The owner account provides context without a repeatable runtime measurement.

First-generation Odin battery figures differ. [Retro Handhelds](https://retrohandhelds.gg/rh-reviews-the-ayn-odin-base-pro-and-lite/) reports 6000 mAh across the family. [DROIX](https://droix.net/product/ayn-odin-pro/) lists 6600 mAh on the Pro and [Retro Handheld DB](https://retrohandhelddb.com/handhelds/ayn-technologies-odin-lite) lists 6600 mAh on the Lite. The app keeps the model-specific figures and leaves the Base capacity unverified. Check the individual unit before buying.

| Device | Finding | Evidence |
| --- | --- | --- |
| Odin2 Portal | Base 8/128, Pro 12/512, Max 16/1024. The original Odin 2 has different capacities. | [Portal manual](https://m.media-amazon.com/images/I/B17SFVP84IL.pdf#page=1), [Portal configurations](https://droix.net/product/ayn-odin2-portal/), [original Odin 2](https://retrogamecorps.com/2022/05/28/ayn-odin-starter-guide/) |
| Thor | Lite uses Snapdragon 865. Base, Pro and Max use Snapdragon 8 Gen 2. The wireless radios and GPUs also differ. | [AYN](https://www.ayntec.com/products/ayn-thor), [DROIX](https://droix.net/product/ayn-thor/) |
| RG 557 | Capacitive sticks and Hall triggers. | [ANBERNIC](https://anbernic.com/products/rg557) |
| Pocket DS | TMR sticks, Hall triggers and two different panel types. | [AYANEO](https://ayaneo.com/article/892) |
| Mini Plus | 128 MB RAM. Miyoo lists NES, SNES and GBA support. For libraries limited to those light system groups the app estimates a 128 MB minimum and keeps the usual recommended target. | [Miyoo](https://lomiyoo.com/products/miyoo-mini-plus), [Controller Nerds](https://www.controllernerds.co.uk/reviews/hardware/miyoo-mini-plus-review/), [GBAtemp](https://gbatemp.net/review/miyoo-mini.2271/) |
| Mini V4 | 128 MB RAM. The review describes a 750x560 panel. An owner reports a discrepancy between visible pixels and the framebuffer. | [Pocketable Gaming](https://www.pocketablegaming.com/articles/miyoo/miyoo-mini-v4-review), [OnionUI report](https://github.com/OnionUI/RetroArch-patch/issues/5) |
| A30 | 512 MB RAM and 2600 mAh battery. | [DROIX review](https://droix.net/blogs/miyoo-a30-review/) |
| Pocket 6 | The 12 GB version includes 128 GB of storage. Published weights vary, so the app leaves weight open. | [Retroid](https://www.goretroid.com/products/retroid-pocket-6-handheld?variant=48076837454048), [DROIX](https://droix.net/blogs/retroid-pocket-6-review/), [Gizmochina](https://www.gizmochina.com/2025/10/27/retroid-pocket-6-launched-specs-price/) |

### Reading review results

[Retro Handhelds](https://retrohandhelds.gg/anbernic-rg406v-review/) ran GameCube in Dolphin on the RG406V for 8 hours 13 minutes with Wi-Fi and full brightness. [DROIX](https://droix.net/blogs/en-ie/ayn-thor-handheld-review/) ran an AnTuTu loop on a Thor for 3 hours 10 minutes with both displays at full brightness. The workloads differ, so those results cannot establish which model lasts longer in the same game.

## Used Market

**Compare completed sales before buying.** Sellers on eBay and other secondhand sites can inflate asking prices. On December 19, an [open-box original Odin Pro](https://www.ebay.com/shop/odin-base?_nkw=odin+base) was listed for $299. AYN listed a [new Odin 3 Base](https://www.ayntec.com/products/ayn-odin-3) at $369. The $70 difference excludes shipping and tax. This example stays outside the offer count.

These 11 fixed asking prices were observed on eBay during the December 19 review. Search links show current offers, which can change or disappear. Condition, included accessories and delivery costs vary. Models can appear in both counts. When used offers are enabled, the lower price for each configuration enters scoring.

| Device | Asking price | Source |
| --- | --- | --- |
| Odin 2 Base | $234.99 | [Used listings](https://www.ebay.com/sch/i.html?_nkw=ayn+odin+2+base+128&LH_ItemCondition=3000&LH_BIN=1) |
| Odin2 Portal Base | $310.00 | [Used listings](https://www.ebay.com/sch/i.html?_nkw=ayn+odin+2+portal+base&LH_ItemCondition=3000&LH_BIN=1) |
| Thor Base | $505.00 | [Used listings](https://www.ebay.com/sch/i.html?_nkw=ayn+thor+base+128&LH_ItemCondition=3000&LH_BIN=1) |
| Pocket 5 | $219.99 | [Listing](https://www.ebay.com/itm/407355390039) |
| Pocket 6 8GB/128GB | $299.99 | [Used listings](https://www.ebay.com/sch/i.html?_nkw=retroid+pocket+6+8gb+128gb&LH_ItemCondition=3000&LH_BIN=1) |
| Pocket Flip 2 | $247.41 | [Used listings](https://www.ebay.com/sch/i.html?_nkw=retroid+pocket+flip+2+865+128gb&LH_ItemCondition=3000&LH_BIN=1) |
| RG406V | $129.99 | [Used listings](https://www.ebay.com/sch/i.html?_nkw=anbernic+rg406v&LH_ItemCondition=3000&LH_BIN=1) |
| Mini Plus | $79.99 | [Used listings](https://www.ebay.com/sch/i.html?_nkw=miyoo+mini+plus+64gb&LH_ItemCondition=3000&LH_BIN=1) |
| X55 | $89.99 | [Used listings](https://www.ebay.com/sch/i.html?_nkw=powkiddy+x55&LH_ItemCondition=3000&LH_BIN=1) |
| Pocket S | $972.09 | [Used listings](https://www.ebay.com/sch/i.html?_nkw=ayaneo+pocket+s+12gb+128gb&LH_ItemCondition=3000&LH_BIN=1) |
| Pocket VERT 8GB/128GB | $540.00 | [Used listings](https://www.ebay.com/sch/i.html?_nkw=ayaneo+pocket+vert+8gb+128gb&LH_ItemCondition=3000&LH_BIN=1) |

## Published and upcoming devices

**Show Future Devices** includes the Acer Predator Atlas 7 announcement, the two GPD announcements and AYANEO Pocket PLAY. The other entries below have published listings or specifications without a confirmed future release.

| Device | Published details | Treatment |
| --- | --- | --- |
| [Acer Predator Atlas 7 PA07-I51](https://news.acer.com/acer-expands-gaming-handheld-portfolio-with-predator-atlas-7) | Windows 11, Intel Arc G3/G3 Extreme, 7-inch 1080p 120Hz, up to 24 GB, up to 1 TB, up to 80 Wh | Announced configuration, regional availability and price pending |
| [GPD WIN Mini Ultra](https://www.gpd.hk/newsinfo/3229186.html?templateId=21804) | Arc G3 Extreme, 8-inch 120 Hz, 56.01 Wh | Announced configuration, comparison only |
| [GPD WIN Max 3](https://www.gpd.hk/newsinfo/3222619.html?templateId=21804) | Ryzen AI Max+ 395, 128 GB, 2 TB, 165 Hz OLED | Crowdfunding configuration, comparison only |
| [AYANEO Pocket PLAY](https://store.ayaneo.com/article/919) | Dimensity 9300, 6.8-inch 2400 × 1080 OLED up to 165 Hz | Research only pending confirmed memory, storage and retail status |
| [KONKR Pocket BLOCK](https://shop.ayaneo.com/products/konkr-pocket-block) | 2/32 or 3/64, [collection](https://shop.ayaneo.com/collections/android-gaming-handhelds) from $79 | Store listing, research only pending a confirmed processor and display |
| [MSI Claw 8 EX AI+ CG3M-072USY](https://storage-asset.msi.com/specSheet/us/hh/Claw%208%20EX%20AI%2B%20CG3M-072USY.pdf#page=1) | Intel Arc G3, 32 GB, 512 GB, 80 Wh | US specification sheet, retail status unconfirmed |

## Brand directory

[Acer Predator](#acer-predator), [ANBERNIC](#anbernic), [ASUS ROG](#asus-rog), [AYANEO & KONKR](#ayaneo--konkr), [AYN](#ayn), [GameForce](#gameforce), [GPD](#gpd)

[Kinhank](#kinhank), [Logitech G](#logitech-g), [Miyoo](#miyoo), [Moqi](#moqi), [MSI](#msi), [ONEXPLAYER](#onexplayer)

[Powkiddy](#powkiddy), [Razer](#razer), [Retroid](#retroid), [Valve](#valve), [ZPG](#zpg)

### Acer Predator

[Predator Atlas 7 announcement](https://news.acer.com/acer-expands-gaming-handheld-portfolio-with-predator-atlas-7)

The Atlas 7 is an announced Windows handheld with published processor, display, memory, storage, cooling and battery options. Acer lists North American availability for Q4 2026 and EMEA availability from November 2026, but gives no universal USD price. It remains outside live and used counts until regional stock is verified.

### ANBERNIC

[Storefront](https://anbernic.com/collections/handheld-game-console), [Older models](https://anbernic.com/collections/handheld-game-console?page=2)

The RG 557 page selected 12/256 at $324.99. The $274.99 collection minimum covers the family. The [RG DDS launch offer](https://anbernic.com/products/rg-dds?variant=50715348566273) showed $349.99 for 12/256 and a December 10 shipping target. That offer is excluded from current pricing. Regional pages disagreed about the RG 47G1 launch, so it stays comparison-only. The RG Rotate supports both orientations. The app uses vertical for its shape filter.

Several XX models now ship with 16 GB OS cards. The RG353V and RG552 include internal storage and a separate Linux card. The RG DS and VITA Pro also support Linux. The RG406H and RG35XX Plus stock observations apply to sampled variants on localized listings.

<details>
<summary>View 47 listings</summary>

| Model and source | Hardware | USD | Status | Buy |
| --- | --- | ---: | --- | :---: |
| [CubeXX](https://anbernic.com/products/rg-cubexx) | 16 GB card | $61.99 | Listed | Yes |
| [RG 35](https://anbernic.com/products/rg-35) | RK3326, 1 / 16 card, 3.5in IPS 640x480, 3200 mAh | $37.99 | Listed | Yes |
| [RG 47G1 4GB/64GB](https://anbernic.com/products/rg-47g1) | Snapdragon G1 Gen 2, 4 / 64, 4.7in LTPS 1280x960 120Hz, 5500 mAh | $139.99 | Launch listing | No |
| [RG 47G1 8GB/128GB](https://anbernic.com/products/rg-47g1) | Snapdragon G1 Gen 2, 8 / 128, 4.7in LTPS 1280x960 120Hz, 5500 mAh | N/A | Variant listed | No |
| [RG 55G1 4GB/64GB](https://anbernic.com/products/rg-55g1) | Snapdragon G1 Gen 2, 4 / 64, 5.5in IPS 1920x1080, 6000 mAh | $149.99 | Listed | Yes |
| [RG 55G1 8GB/128GB](https://anbernic.com/products/rg-55g1) | Snapdragon G1 Gen 2, 8 / 128, 5.5in IPS 1920x1080, 6000 mAh | N/A | Variant listed | No |
| [RG 476H](https://anbernic.com/products/rg476h) | Unisoc T820, 8 / 128, 4.7in LTPS 1280x960 120Hz, 5000 mAh | $159.99 | Listed | Yes |
| [RG 477M 8GB/128GB](https://anbernic.com/products/rg477m) | Dimensity 8300, 8 / 128, 4.7in LTPS 1280x960 120Hz, 5300 mAh | From $264.99 | Variant listed | No |
| [RG 477M 12GB/256GB](https://anbernic.com/products/rg477m) | Dimensity 8300, 12 / 256, 4.7in LTPS 1280x960 120Hz, 5300 mAh | $314.99 | Listed | Yes |
| [RG 477V 8GB/128GB](https://anbernic.com/products/rg477v) | Dimensity 8300, 8 / 128, 4.7in LTPS 1280x960 120Hz, 5500 mAh | $259.99 | Listed | Yes |
| [RG 477V 12GB/256GB](https://anbernic.com/products/rg477v) | Dimensity 8300, 12 / 256, 4.7in LTPS 1280x960 120Hz, 5500 mAh | N/A | Variant listed | No |
| [RG 557 8GB/128GB](https://anbernic.com/products/rg557) | Dimensity 8300, 8 / 128, 5.48in AMOLED 1920x1080, 5500 mAh | From $274.99 | Variant listed | No |
| [RG 557 12GB/256GB](https://anbernic.com/products/rg557) | Dimensity 8300, 12 / 256 | $324.99 | Listed | Yes |
| [RG Cube](https://anbernic.com/products/rg-cube) | N/A | $122.99 | Listed | Yes |
| [RG DDS 8GB/128GB](https://anbernic.com/products/rg-dds) | Snapdragon G2 Gen 2, 8 / 128, 4.7in IPS 1200x720, second 4in, 6000 mAh | $299.99 | Listed | Yes |
| [RG DDS 12GB/256GB](https://anbernic.com/products/rg-dds) | Snapdragon G2 Gen 2, 12 / 256, 4.7in IPS 1200x720, second 4in, 6000 mAh | N/A | Variant listed | No |
| [RG DS](https://anbernic.com/products/rgds) | RK3568, 3 / 32, 4in IPS 640x480, second 4in, 4000 mAh | $94.99 | Listed | No |
| [RG DS Plus](https://anbernic.com/products/rg-ds-plus) | RK3568, 1 / 16 card, 4.3in IPS 1024x768, second 4.3in, 4000 mAh | $94.99 | Listed | No |
| [RG Rotate](https://anbernic.com/products/rg-rotate) | Unisoc T618, 3 / 32, 3.5in IPS 720x720, 2000 mAh | $79.99 | Listed | No |
| [RG Slide](https://anbernic.com/products/rgslide) | N/A | $139.99 | Listed | Yes |
| [RG SP](https://anbernic.com/products/rg-sp) | H700, 1 / 16 card, 3.4in IPS 720x480, 3300 mAh | $64.99 | Listed | Yes |
| [RG VITA](https://anbernic.com/products/rgvita-rgvita-pro) | Unisoc T618, 3 / 64, 5.46in IPS 1280x720, 5000 mAh | $99.99 | Listed | Yes |
| [RG VITA Pro](https://anbernic.com/products/rgvita-rgvita-pro) | RK3576, 4 / 64, 5.5in IPS 1920x1080, 5000 mAh | N/A | Variant listed | No |
| [RG28XX](https://anbernic.com/products/rg28xx) | H700, 1 / 16 card, 2.83in IPS 640x480, 3100 mAh | $36.99 | Listed | Yes |
| [RG34XX](https://anbernic.com/products/rg34xx) | 16 GB card | $56.99 | Listed | Yes |
| [RG34XXSP](https://anbernic.com/products/rg34xxsp) | 16 GB card, 3300 mAh | $64.99 | Listed | Yes |
| [RG35XX (2024)](https://anbernic.com/products/rg35xx-2024-new) | H700, 1 / 16 card, 3.5in IPS 640x480, 2600 mAh | $44.99 | Listed | Yes |
| [RG35XX H](https://anbernic.com/products/rg35xx-h) | 16 GB card | $54.99 | Listed | Yes |
| [RG35XX Plus](https://anbernic.com/en-gb/products/rg35xx-plus?variant=44262704840961) | N/A | $49.99 | Sold out on sampled listing | No |
| [RG35XX Pro](https://anbernic.com/products/rg35xxpro) | H700, 1 / 16 card, 3.5in IPS 640x480, 3200 mAh | $51.99 | Listed | Yes |
| [RG35XX SP](https://anbernic.com/products/rg35xxsp) | 16 GB card | $54.99 | Listed | Yes |
| [RG40XX H](https://anbernic.com/products/rg40xx-h) | 16 GB card | $64.99 | Listed | Yes |
| [RG40XX V](https://anbernic.com/products/rg-40xxv) | 16 GB card | $64.99 | Listed | Yes |
| [RG351V](https://anbernic.com/products/anbernic-new-rg351v) | RK3326, 1 / 16 card, 3.5in IPS 640x480, 3900 mAh | $79.99 | Sold out | No |
| [RG353PS](https://anbernic.com/products/rg353ps) | RK3566, 1 / 16 card, 3.5in IPS 640x480, 3500 mAh | $69.99 | Listed | Yes |
| [RG353V](https://anbernic.com/products/rg353v-rg353vs) | RK3566, 2 / 32, 3.5in IPS 640x480, 3200 mAh | N/A | Variant listed | No |
| [RG353VS](https://anbernic.com/products/rg353v-rg353vs) | RK3566, 1 / 16 card, 3.5in IPS 640x480, 3200 mAh | $77.99 | Listed | Yes |
| [RG405M](https://anbernic.com/products/rg405m) | Unisoc T618, 4 / 128, 4in IPS 640x480, 4500 mAh | $119.99 | Listed | Yes |
| [RG405V](https://anbernic.com/products/rg405v) | Unisoc T618, 4 / 128, 4in IPS 640x480, 5500 mAh | $109.99 | Listed | Yes |
| [RG406H](https://anbernic.com/en-gb/products/rg-406h?variant=45763589439745) | N/A | $149.99 | Sold out on sampled listing | No |
| [RG406V](https://anbernic.com/products/rg-406v) | 5500 mAh | $164.99 | Listed | Yes |
| [RG505](https://anbernic.com/products/rg505) | Unisoc T618, 4 / 128, 4.95in OLED 960x544, 5000 mAh | $109.99 | Sold out | No |
| [RG552](https://anbernic.com/products/anbernic-rg552) | RK3399, 4 / 64, 5.36in IPS 1920x1152 | $111.99 | Listed | No |
| [RG556](https://anbernic.com/products/rg556) | N/A | $179.99 | Listed | Yes |
| [WIN600 3020e 8GB/128GB](https://anbernic.com/products/new-anbernic-win600) | AMD Athlon 3020e, 8 / 128, 5.94in IPS 1280x720 | N/A | Variant listed | No |
| [WIN600 3050e 8GB/256GB](https://anbernic.com/products/new-anbernic-win600) | AMD Athlon 3050e, 8 / 256, 5.94in IPS 1280x720 | $299.99 | Listed | No |
| [WIN600 3050e 16GB/1024GB](https://anbernic.com/products/new-anbernic-win600) | AMD Athlon 3050e, 16 / 1 TB, 5.94in IPS 1280x720 | N/A | Variant listed | No |

</details>

[Back to brands](#brand-directory)

### ASUS ROG

[US ROG Ally lineup](https://rog.asus.com/us/gaming-handhelds/rog-ally-series/)

RC74XA has a 7.4-inch OLED panel. The two RC73 models have 7-inch displays. Store prices exclude bundles. The original Z1 models retain hardware details without a current price.

<details>
<summary>View 6 listings</summary>

| Model and source | Hardware | USD | Status | Buy |
| --- | --- | ---: | --- | :---: |
| [ROG Ally X 1TB](https://rog.asus.com/us/gaming-handhelds/rog-ally/rog-ally-x-2024/) | N/A | $799.99 | Listed | No |
| [ROG Ally Z1 512GB](https://rog.asus.com/gaming-handhelds/rog-ally/rog-ally-2023/) | N/A | N/A | Specs only | No |
| [ROG Ally Z1 Extreme 512GB](https://rog.asus.com/gaming-handhelds/rog-ally/rog-ally-2023/) | N/A | N/A | Specs only | No |
| [ROG Xbox Ally RC73YA](https://rog.asus.com/us/gaming-handhelds/rog-ally/rog-xbox-ally-2025/spec/) | Ryzen Z2 A, 16 / 512, 7in IPS 1920x1080 120Hz, 60 Wh | $599.99 | Listed | No |
| [ROG Xbox Ally X RC73XA](https://rog.asus.com/us/gaming-handhelds/rog-ally/rog-xbox-ally-x-2025/) | Ryzen AI Z2 Extreme, 24 / 1 TB, 7in IPS 1920x1080 120Hz, 80 Wh | $999.99 | Listed | No |
| [ROG Xbox Ally X20 RC74XA](https://rog.asus.com/us/gaming-handhelds/rog-ally/rog-xbox-ally-x20-2026/spec/) | Ryzen AI Z2 Extreme, 24 / 1 TB, 7.4in OLED 1920x1080 120Hz, 80 Wh | $1299.99 | Listed | No |

</details>

[Back to brands](#brand-directory)

### AYANEO & KONKR

[Android store](https://shop.ayaneo.com/collections/android-gaming-handhelds), [More Android models](https://shop.ayaneo.com/collections/android-gaming-handhelds?page=2), [Windows store](https://shop.ayaneo.com/collections/windows-gaming-handhelds)

Pocket DS showed $579 with Shadow Black and 8GB/128GB selected and an active order button. Several product pages default to a higher price than the collection minimum. The Pocket VERT, for example, showed $419 on the product page and $339 in the collection. The table keeps the family floor without guessing a variant price.

- [NEXT 2](https://www.ayaneo.com/article/920) has a 9.06-inch OLED display and 116 Wh battery. The store showed $2,999 and sold out. [Production notes](https://www.ayaneo.com/article/940) distinguish existing orders from new sales.
- [Pocket MICRO 2](https://www.ayaneo.com/article/939) uses a custom chip described as Snapdragon 865 class. [Pocket S2 Pro](https://www.ayaneo.com/product/AYANEO-Pocket-S2) has a 10,000 mAh battery.
- [KONKR Pocket Advance](https://ayaneo.com/article/945), [Pocket FIT](https://ayaneo.com/article/891) and [Windows FIT](https://www.ayaneo.com/article/918) are separate product lines. The shop lists additional Pocket FIT G3 versions at 12/256, 16/512 and 16/1 TB. The Elite offers 12/256, 16/512 and 24/1 TB.
- The Windows collection also showed sold-out starting prices of $899 for the 8840U AYANEO 3, $1,499 for the HX 370 edition, $1,139 for the 8840U 2S, $839 for FLIP KB, $1,479 for Flip 1S KB and $1,499 for Flip 1S DS.

<details>
<summary>View 30 listings</summary>

| Model and source | Hardware | USD | Status | Buy |
| --- | --- | ---: | --- | :---: |
| [2S](https://shop.ayaneo.com/collections/windows-gaming-handhelds) | N/A | N/A | Sold out | No |
| [3](https://shop.ayaneo.com/collections/windows-gaming-handhelds) | N/A | N/A | Sold out | No |
| [Flip 1S DS](https://shop.ayaneo.com/collections/windows-gaming-handhelds) | N/A | N/A | Sold out | No |
| [Flip 1S KB](https://shop.ayaneo.com/collections/windows-gaming-handhelds) | N/A | N/A | Sold out | No |
| [Flip KB](https://shop.ayaneo.com/collections/windows-gaming-handhelds) | N/A | N/A | Sold out | No |
| [KONKR FIT HX 370](https://shop.ayaneo.com/products/konkr-fit) | Ryzen AI 9 HX 370, 16 / 512, 7in OLED 144Hz, 80.85 Wh | From $999 | Variant listed | No |
| [KONKR FIT HX 470](https://shop.ayaneo.com/products/konkr-fit) | Ryzen AI 9 HX 470, 32 / 1 TB, 7in OLED 144Hz, 80.85 Wh | From $999 | Variant listed | No |
| [KONKR Pocket Advance 3GB/32GB](https://shop.ayaneo.com/products/konkr-pocket-advance) | Helio G90T, 3 / 32, 3.5in LCD 960x640, 4000 mAh | From $109 | Variant listed | No |
| [KONKR Pocket Advance 4GB/64GB](https://shop.ayaneo.com/products/konkr-pocket-advance) | Helio G90T, 4 / 64, 3.5in LCD 960x640, 4000 mAh | From $109 | Variant listed | No |
| [KONKR Pocket FIT Elite 8GB/128GB](https://shop.ayaneo.com/products/konkr-pocket-fit-8-elite) | Snapdragon 8 Elite, 8 / 128, 6in LCD 1920x1080 144Hz, 8000 mAh | From $399 | Variant listed | No |
| [KONKR Pocket FIT G3 8GB/128GB](https://shop.ayaneo.com/products/konkr-pocket-fit-g3-gen3) | Snapdragon G3 Gen 3, 8 / 128, 6in LCD 1920x1080 144Hz, 8000 mAh | From $369 | Variant listed | No |
| [NEXT 2 AI 385 32GB](https://shop.ayaneo.com/products/ayaneo-next-2) | Ryzen AI Max 385, 32 / 1 TB, 9.06in OLED 2400x1504 165Hz, 116 Wh | N/A | Sold out | No |
| [NEXT 2 AI 395 64GB](https://shop.ayaneo.com/products/ayaneo-next-2) | Ryzen AI Max+ 395, 64 / 1 TB, 9.06in OLED 2400x1504 165Hz, 116 Wh | N/A | Sold out | No |
| [NEXT 2 AI 395 128GB](https://shop.ayaneo.com/products/ayaneo-next-2) | Ryzen AI Max+ 395, 128 / 2 TB, 9.06in OLED 2400x1504 165Hz, 116 Wh | N/A | Sold out | No |
| [Pocket ACE](https://shop.ayaneo.com/products/ayaneo-pocket-ace-g3x-gen2) | N/A | $459 | Sold out | No |
| [Pocket Air](https://shop.ayaneo.com/collections/android-gaming-handhelds) | N/A | N/A | Not located | No |
| [Pocket AIR Mini 3GB/32GB](https://shop.ayaneo.com/products/ayaneo-pocket-air-mini) | Helio G90T, 3 / 32, 4.2in LCD | From $99.99 | Variant listed | No |
| [Pocket AIR Mini 4GB/64GB](https://shop.ayaneo.com/products/ayaneo-pocket-air-mini) | Helio G90T, 4 / 64, 4.2in LCD | From $99.99 | Variant listed | No |
| [Pocket DMG 8GB/128GB](https://shop.ayaneo.com/products/ayaneo-pocket-dmg) | N/A | From $449 | Variant listed | No |
| [Pocket DS 8GB/128GB](https://shop.ayaneo.com/products/ayaneo-pocket-ds-g3x-gen2) | 8 / 128 | $579 | Listed | Yes |
| [Pocket EVO](https://shop.ayaneo.com/products/ayaneo-pocket-evo) | N/A | $499 | Sold out | No |
| [Pocket Micro](https://shop.ayaneo.com/products/ayaneo-pocket-micro) | N/A | $219 | Sold out | No |
| [Pocket MICRO 2 6GB/128GB](https://shop.ayaneo.com/products/ayaneo-pocket-micro-2) | Custom (865 class), 6 / 128, 3.5in LCD 960x640, 3950 mAh | From $239 | Variant listed | No |
| [Pocket MICRO 2 8GB/256GB](https://shop.ayaneo.com/products/ayaneo-pocket-micro-2) | Custom (865 class), 8 / 256, 3.5in LCD 960x640, 3950 mAh | From $239 | Variant listed | No |
| [Pocket MICRO 2 12GB/128GB](https://shop.ayaneo.com/products/ayaneo-pocket-micro-2) | Custom (865 class), 12 / 128, 3.5in LCD 960x640, 3950 mAh | From $239 | Variant listed | No |
| [Pocket S](https://shop.ayaneo.com/products/ayaneo-pocket-s) | N/A | $559 | Sold out | No |
| [Pocket S Mini](https://shop.ayaneo.com/products/ayaneo-pocket-s-mini) | N/A | $319 | Sold out | No |
| [Pocket S2](https://shop.ayaneo.com/products/ayaneo-pocket-s2-g3-gen3) | N/A | $439 | Sold out | No |
| [Pocket S2 Pro](https://shop.ayaneo.com/products/ayaneo-pocket-s2-pro-g3-gen3) | Snapdragon G3 Gen 3, 16 / 512, 6.3in IPS 2560x1440, 10000 mAh | N/A | Sold out | No |
| [Pocket VERT 8GB/128GB](https://shop.ayaneo.com/products/ayaneo-pocket-vert) | N/A | From $339 | Variant listed | No |

</details>

[Back to brands](#brand-directory)

### AYN

[AYN collection](https://www.ayntec.com/collections/odin), [Store feed](https://www.ayntec.com/products.json)

The [variant feed](https://www.ayntec.com/products.json) showed orderable Odin 3 and Odin3 Portal options. The Thor Lite selector also showed an enabled order button. Other Thor and Odin2 Portal options showed conflicting backorder text. Verify color and dispatch dates before ordering.

<details>
<summary>View 23 listings</summary>

| Model and source | Hardware | USD | Status | Buy |
| --- | --- | ---: | --- | :---: |
| [Loki](https://www.ayntec.com/collections/odin) | N/A | N/A | Not located | No |
| [Odin 2 Base](https://www.ayntec.com/collections/odin) | 8 / 128 | N/A | Not located | No |
| [Odin 2 Max](https://www.ayntec.com/collections/odin) | 16 / 512 | N/A | Not located | No |
| [Odin 2 Pro](https://www.ayntec.com/collections/odin) | 12 / 256 | N/A | Not located | No |
| [Odin 3 Base](https://www.ayntec.com/products/ayn-odin-3) | 8 / 128 | $369 | Listed | Yes |
| [Odin 3 Max](https://www.ayntec.com/products/ayn-odin-3?variant=46971670233280) | 16 / 512 | $529 | Listed | Yes |
| [Odin 3 Pro](https://www.ayntec.com/products/ayn-odin-3?variant=46971670167744) | 12 / 256 | $469 | Listed | Yes |
| [Odin 3 Ultra](https://www.ayntec.com/products/ayn-odin-3) | N/A | N/A | No longer listed | No |
| [Odin Base](https://www.ayntec.com/collections/odin) | N/A | N/A | Not located | No |
| [Odin Lite](https://www.ayntec.com/collections/odin) | N/A | N/A | Not located | No |
| [Odin Pro](https://www.ayntec.com/collections/odin) | N/A | N/A | Not located | No |
| [Odin2 Portal Base](https://www.ayntec.com/products/odin2-portal) | 8 / 128 | $259 | Backorder shown | No |
| [Odin2 Portal Max](https://www.ayntec.com/products/odin2-portal) | 16 / 1024 | $449 | Backorder shown | No |
| [Odin2 Portal Pro](https://www.ayntec.com/products/odin2-portal) | 12 / 512 | $369 | Backorder shown | No |
| [Odin3 Portal Base](https://www.ayntec.com/products/odin3-portal) | Dragonwing Q8, 12 / 128, 7in AMOLED 120Hz, 9000 mAh | $399 | Listed | Yes |
| [Odin3 Portal Max 1TB](https://www.ayntec.com/products/odin3-portal?variant=50562665087168) | Dragonwing Q8, 16 / 1 TB, 7in AMOLED 120Hz, 9000 mAh | $669 | Listed | Yes |
| [Odin3 Portal Max 512GB](https://www.ayntec.com/products/odin3-portal?variant=50552313348288) | Dragonwing Q8, 16 / 512, 7in AMOLED 120Hz, 9000 mAh | $549 | Listed | Yes |
| [Odin3 Portal Pro](https://www.ayntec.com/products/odin3-portal?variant=50552313315520) | Dragonwing Q8, 12 / 256, 7in AMOLED 120Hz, 9000 mAh | $479 | Listed | Yes |
| [Thor Base](https://www.ayntec.com/products/ayn-thor?variant=46692546445504) | Snapdragon 8 Gen 2, 8 / 128 | $329 | Backorder shown | No |
| [Thor Lite](https://www.ayntec.com/products/ayn-thor) | Snapdragon 865, 8 / 128 | $259 | Listed | Yes |
| [Thor Max 1TB](https://www.ayntec.com/products/ayn-thor?variant=46692546838720) | Snapdragon 8 Gen 2, 16 / 1024 | $579 | Backorder shown | No |
| [Thor Max 512GB](https://www.ayntec.com/products/ayn-thor?variant=48160690602176) | Snapdragon 8 Gen 2, 16 / 512 | $479 | Backorder shown | No |
| [Thor Pro](https://www.ayntec.com/products/ayn-thor?variant=46692546609344) | Snapdragon 8 Gen 2, 12 / 256 | $409 | Backorder shown | No |

</details>

[Back to brands](#brand-directory)

### GameForce

The [GameForce storefront](https://gameforce.fun/) could not be retrieved. No fresh manufacturer listing was verified for Chi or ACE. Both remain legacy comparisons.

### GPD

[Product lineup](https://www.gpd.hk/product), [WIN Mini Ultra specifications](https://www.gpd.hk/gpdwinminiultratechspecs)

The WIN Mini Ultra announcement describes an 8-inch 120 Hz display, Intel Arc G3 Extreme, 32 or 64 GB of RAM and a standard 1 TB drive. The [WIN Max 3 announcement](https://www.gpd.hk/newsinfo/3209787.html?templateId=21804) and crowdfunding article document a 9.06-inch OLED and a tested 128 GB / 2 TB configuration. These are published configurations with no verified US retail stock. The [WIN 5 sheet](https://www.gpd.hk/gpdwin5techspecs34524234456) also lists 64 GB memory and 2 TB storage options. An independent [PC Watch prototype test](https://pc.watch.impress.co.jp/docs/column/hothot/2054392.html) measured about 1 hour 3 minutes of gaming battery life at balanced settings, so that result remains marked as an early sample rather than a production guarantee.

<details>
<summary>View 6 listings</summary>

| Model and source | Hardware | USD | Status | Buy |
| --- | --- | ---: | --- | :---: |
| [WIN 4 (2025) HX 370](https://www.gpd.hk/newsinfo/986178.html) | Ryzen AI 9 HX 370, 32 / 2 TB, 6in 1920x1080 60Hz, 45.62 Wh | N/A | Specs only | No |
| [WIN 5 32GB/1TB](https://www.gpd.hk/gpdwin56773453f) | Ryzen AI Max+ 395, 32 / 1 TB, 7in IPS 1920x1080 120Hz, 80 Wh | N/A | Specs only | No |
| [WIN Max 2 (2025) HX 370](https://www.gpd.hk/gpdwinmax22025techspecs) | Ryzen AI 9 HX 370, 32 / 2 TB, 10.1in IPS 2560x1600 60Hz, 67 Wh | N/A | Specs only | No |
| [WIN Max 3 128GB](https://www.gpd.hk/newsinfo/3222619.html?templateId=21804) | Ryzen AI Max+ 395, 128 / 2 TB, 9.06in OLED 2400x1504 165Hz, 97 Wh | N/A | Crowdfunding | No |
| [WIN Mini (2025) HX 370](https://www.gpd.hk/gpdwinmini2025techspecs) | Ryzen AI 9 HX 370, 32 / 2 TB, 7in 1920x1080 120Hz, 44.24 Wh | N/A | Specs only | No |
| [WIN Mini Ultra 32GB](https://www.gpd.hk/newsinfo/3229186.html?templateId=21804) | Intel Arc G3 Extreme, 32 / 1 TB, 8in LTPS IPS 1920x1200 120Hz, 56.01 Wh | N/A | Announced | No |

</details>

[Back to brands](#brand-directory)

### Kinhank

The [K36](https://www.kinhank-retrogame.com/products/k36-retro-handheld-game-console-kinhank) showed $55.50 and an order button. Kinhank lists a 4.3-inch LCD, 3,500 mAh and 180 g. The listing did not establish processor, RAM or bundled capacity. It stays in research only. The [full catalog](https://www.kinhank-retrogame.com/collections/all) mixes TV boxes and handhelds.

### Logitech G

The US page showed $199.99 against a $299.99 regular price. Both [white](https://www.logitechg.com/en-us/shop/p/cloud-handheld-gaming.940-000198) and [black](https://www.logitechg.com/en-us/shop/p/cloud-handheld-gaming.940-000216) listings indicated unavailable in the retrieved views.

<details>
<summary>View 1 listing</summary>

| Model and source | Hardware | USD | Status | Buy |
| --- | --- | ---: | --- | :---: |
| [G Cloud](https://www.logitechg.com/en-us/shop/p/cloud-handheld-gaming) | N/A | $199.99 | Not available | No |

</details>

[Back to brands](#brand-directory)

### Miyoo

[Miyoo collection](https://lomiyoo.com/collections/all)

The Mini Flip and Mini Plus listings include choices with and without cards. Prices here use the selected 64 GB bundle. The Flip V2 collection badge and product button disagreed. Mini Flip has 128 MB RAM, a different device from the 1 GB Flip V2.

<details>
<summary>View 6 listings</summary>

| Model and source | Hardware | USD | Status | Buy |
| --- | --- | ---: | --- | :---: |
| [A30](https://lomiyoo.com/collections/all) | Allwinner A33, 512 MB RAM, 2600 mAh | $52.99 | Sold out | No |
| [Flip](https://lomiyoo.com/collections/all) | N/A | N/A | Not located | No |
| [Flip V2 (64GB card)](https://lomiyoo.com/products/miyoo-flip-v2) | RK3566, 1 / 64 card, 3.5in IPS 640x480, 3000 mAh | $69.99 | Stock unclear | No |
| [Mini Flip (64GB card)](https://lomiyoo.com/products/miyoo-mini-flip) | SigmaStar SSD202D, 128 MB / 64 card, 2.8in IPS 750x560, 2500 mAh | $55.99 | Listed | No |
| [Mini Plus](https://lomiyoo.com/products/miyoo-mini-plus) | SigmaStar SSD202D, 128 MB RAM, 64 GB card | $59.99 | Listed | Yes |
| [Mini V4](https://lomiyoo.com/collections/all) | 128 MB RAM, 750x560, 2000 mAh | $54.99 | Sold out | No |

</details>

[Back to brands](#brand-directory)

### Moqi

No current MOQI handset listing could be verified through [Snail](https://www.snail.com/). The older i7 and i7S remain estimates. No resale price is treated as official.

### MSI

[US Claw series](https://us.msi.com/Handhelds/Products?tag=Claw-Series)

The US store identified the A8 BZ2EM-070US and EX CG3EM-024US as in stock. The CG3M-072USY uses Arc G3 and 512 GB, distinct from the G3 Extreme 1 TB model. The 8 AI+ price refers to A2VM-001US only.

<details>
<summary>View 5 listings</summary>

| Model and source | Hardware | USD | Status | Buy |
| --- | --- | ---: | --- | :---: |
| [Claw 7 AI+ 512GB](https://us-store.msi.com/Claw7-AI-A2VM) | 54.5 Wh | N/A | Specs only | No |
| [Claw 8 AI+ A2VM-001US](https://us-store.msi.com/handheld-gaming/Claw-8-A2VM-001US) | N/A | $1299.99 | In stock | No |
| [Claw 8 EX AI+ CG3EM-024US](https://us-store.msi.com/Claw-8-EX-AI-CG3EM-024US) | Intel Arc G3 Extreme, 32 / 1 TB, 8in IPS-level 1920x1200 120Hz, 80 Wh | $1749 | In stock | No |
| [Claw 8 EX AI+ CG3M-072USY](https://storage-asset.msi.com/specSheet/us/hh/Claw%208%20EX%20AI%2B%20CG3M-072USY.pdf#page=1) | Intel Arc G3, 32 / 512, 8in IPS-level 1920x1200 120Hz, 80 Wh | N/A | Specs only | No |
| [Claw A8 BZ2EM-070US](https://us-store.msi.com/Claw-A8-BZ2EM-070US) | Ryzen Z2 Extreme, 24 / 1 TB, 8in IPS-level 1920x1200 120Hz, 80 Wh | $999 | In stock | No |

</details>

[Back to brands](#brand-directory)

### ONEXPLAYER

[Official store](https://onexplayerstore.com/collections/gaming-consoles)

The selected OneXPlayer 3 configuration showed $1,899 while the collection started at $1,599. X2 Mini Pro and APEX use the 48 GB / 1 TB configuration. The [Sugar 1 hardware FAQ](https://onexplayerstore.com/collections/new-arrival/products/onexsugar-sugar-1-the-world-s-first-transformable-dual-screen-handheld-console) describes two 60 Hz OLED panels. Store bundles and fulfillment can vary.

<details>
<summary>View 9 listings</summary>

| Model and source | Hardware | USD | Status | Buy |
| --- | --- | ---: | --- | :---: |
| [APEX 48GB](https://onexplayerstore.com/products/onexfly-apex-worlds-most-powerful-8-gaming-handheld) | Ryzen AI Max+ 388, 48 / 1 TB, 8in | $2399 | Listed | No |
| [APEX Air](https://onexplayerstore.com/products/onexfly-apex-air-8-gaming-handheld-with-intel-arc-g3-extreme) | Intel Arc G3 Extreme, 32 / 1 TB, 8in, 85 Wh | $1839 | Listed | No |
| [OneXFly F1 Pro HX 370](https://onexplayerstore.com/products/onexfly-f1-pro-wolrd-s-first-amd-ai-370-oled-144hz-gaming-handheld-console) | Ryzen AI 9 HX 370, 32 / 1 TB, 7in OLED 1920x1080 144Hz, 48.5 Wh | $1299 | Listed | No |
| [OneXPlayer 3 G3 Extreme](https://onexplayerstore.com/products/onexplayer-3-next-gen-3-in-1-ai-gaming-and-productivity-handheld?variant=53532253225254) | Intel Arc G3 Extreme, 32 / 1 TB, 8.8in AMOLED 144Hz | $1899 | Listed | No |
| [ONEXSUGAR Sugar 1](https://onexplayerstore.com/collections/new-arrival/products/onexsugar-sugar-1-the-world-s-first-transformable-dual-screen-handheld-console) | Snapdragon G3 Gen 3, 16 / 512, 6.01in OLED 60Hz, second 3.92in, 5600 mAh | $699 | Stock unclear | No |
| [X1 Pro HX 470](https://onexplayerstore.com/products/onexplayer-x1-pro-amd-ryzen%E2%84%A2-ai-9-hx-370-8840u-10-95-3-in-1-gaming-handheld-pc-bundle-onexgpu2) | Ryzen AI 9 HX 470, 32 / 1 TB, 10.95in 120Hz | $1799 | Listed | No |
| [X2 Air 258V](https://onexplayerstore.com/products/onexplayer-x2-air-portable-3-in-1-gaming-creator-pc-with-expandable-mini-ssd) | Core Ultra 7 258V, 32 / 1 TB, 10.95in, 72.77 Wh | $1499 | Listed | No |
| [X2 Mini G3 Extreme](https://onexplayerstore.com/products/onexplayer-x2-mini-with-intel%C2%AE-arc%E2%84%A2-g3-extreme-8-8-oled-3-in-1-gaming-handheld) | Intel Arc G3 Extreme, 32 / 1 TB, 8.8in OLED | $1999 | Listed | No |
| [X2 Mini Pro 48GB](https://onexplayerstore.com/collections/gaming-consoles) | Ryzen AI Max+ 388, 48 / 1 TB, 8.8in OLED | $2499 | Listed | No |

</details>

[Back to brands](#brand-directory)

### Powkiddy

[Handheld collection](https://powkiddy.com/collections/handheld-game-players)

Six listings identified a 16 GB OS card. The [X70](https://powkiddy.com/products/new-powkiddy-x70-handheld-video-game-console-7-inch-hd-screen-retro-cheap-childrens-gifts-support-two-player-game-ps1) showed $49.99 without a card, an ATM7051, 128 MB of RAM, a 7-inch 1024 × 600 panel and a 3,500 mAh battery. No usable storage total was established, so it stays outside scoring. Trimui Brick is a third-party listing in this store.

<details>
<summary>View 13 listings</summary>

| Model and source | Hardware | USD | Status | Buy |
| --- | --- | ---: | --- | :---: |
| [RGB10MAX3 Pro](https://powkiddy.com/collections/handheld-game-players) | N/A | $114.99 | Sold out | No |
| [RGB10X](https://powkiddy.com/products/pre-sale-powkiddy-rgb10x-handheld-game-console) | 16 GB card | $44.99 | Listed | Yes |
| [RGB20 Pro](https://powkiddy.com/products/pre-sale-of-powkiddy-rgb20-pro-handheld-game-console) | 16 GB card | $69.99 | Listed | Yes |
| [RGB20S](https://powkiddy.com/products/powkiddy-rgb10s-3-5-inch-4-3-ips-oga-screen-open-source-handheld-game-console-special-back-button-childrens-gifts) | 16 GB card | $49.99 | Listed | Yes |
| [RGB20SX](https://powkiddy.com/products/pre-sale-powkiddy-rgb20sx-handheld-game-console) | 16 GB card | $69.99 | Listed | Yes |
| [RGB30](https://powkiddy.com/collections/handheld-game-players) | N/A | $69.99 | Sold out | No |
| [Trimui Brick (Powkiddy listing)](https://powkiddy.com/collections/handheld-game-players) | N/A | $64.99 | Sold out | No |
| [V10](https://powkiddy.com/products/powkiddy-v10-handheld-game-console) | 16 GB card | $39.99 | Listed | Yes |
| [V20](https://powkiddy.com/products/pre-sale-powkiddy-v20-handheld-game-console) | 16 GB card | $49.99 | Listed | Yes |
| [V90S](https://powkiddy.com/collections/handheld-game-players) | N/A | $49.99 | Sold out | No |
| [X28](https://powkiddy.com/collections/handheld-game-players) | N/A | $129.99 | Sold out | No |
| [X35H](https://powkiddy.com/collections/handheld-game-players) | N/A | N/A | Not located | No |
| [X55](https://powkiddy.com/collections/handheld-game-players) | N/A | $79.99 | Sold out | No |

</details>

[Back to brands](#brand-directory)

### Razer

Razer distinguishes the 6 GB Wi-Fi model from the 8 GB 5G model. The Wi-Fi figure is MSRP. The 5G price depends on the carrier. Neither is a confirmed retail offer.

<details>
<summary>View 2 listings</summary>

| Model and source | Hardware | USD | Status | Buy |
| --- | --- | ---: | --- | :---: |
| [Edge 5G](https://www.razer.com/mobile-handhelds/razer-edge/choose-your-loadout) | Snapdragon G3x Gen 1, 8 / 128, 6.8in AMOLED 2400x1080 144Hz, 5000 mAh | N/A | Carrier pricing | No |
| [Edge Wi-Fi](https://www.razer.com/mobile-handhelds/razer-edge/choose-your-loadout) | Snapdragon G3x Gen 1, 6 / 128, 6.8in AMOLED 2400x1080 144Hz, 5000 mAh | $399.99 | MSRP only | No |

</details>

[Back to brands](#brand-directory)

### Retroid

[Handheld collection](https://www.goretroid.com/collections/retro-game-system), [Delivery dashboard](https://www.goretroid.com/en-gb/pages/delivery-dashboard)

The [store feed](https://www.goretroid.com/products.json) confirmed Duo and Classic 6GB/128GB. Both Pocket 6 options show an active order button. Flip 2 shows a disabled sale state. The [Pocket 6 variant notice](https://www.goretroid.com/products/retroid-pocket-6-handheld?variant=48076837454048) specifies 128 GB for the 12 GB version. The older ID is preserved for saved links.

The Duo has two AMOLED panels. Duo Lite and Lite Plus use TFT panels. The 12 GB Pocket 5 listing also mentions color-specific 8 GB versions. Classic lists 4/64 and 6/128 options. Expired coupons are excluded.

<details>
<summary>View 18 listings</summary>

| Model and source | Hardware | USD | Status | Buy |
| --- | --- | ---: | --- | :---: |
| [Pocket 4](https://www.goretroid.com/collections/retro-game-system) | N/A | From $139 | Variant listed | No |
| [Pocket 4 Pro](https://www.goretroid.com/collections/retro-game-system) | N/A | From $139 | Variant listed | No |
| [Pocket 5](https://www.goretroid.com/products/retroid-pocket-5-handheld/) | N/A | From $179 | Stock unclear | No |
| [Pocket 5 12GB/128GB](https://www.goretroid.com/products/retroid-pocket-5-handheld/) | Snapdragon 865, 12 / 128, 5.5in AMOLED 1920x1080 60Hz, 5000 mAh | From $179 | Stock unclear | No |
| [Pocket 6 8GB/128GB](https://www.goretroid.com/collections/frontpage/products/retroid-pocket-6-handheld) | 8 / 128 | $244 | Listed | Yes |
| [Pocket 6 12GB/128GB](https://www.goretroid.com/products/retroid-pocket-6-handheld?variant=48076837454048) | 128 GB | $279 | Listed | Yes |
| [Pocket Classic](https://www.goretroid.com/collections/retro-game-system/products/retroid-pocket-classic) | N/A | $99 | Listed | Yes |
| [Pocket Duo 8GB/128GB](https://www.goretroid.com/products/retroid-pocket-duo-handheld) | Dragonwing Q-7790, 8 / 128, 5.5in AMOLED 1920x1080 120Hz, second 4.5in, 6000 mAh | $269 | Listed | Yes |
| [Pocket Duo Lite 4GB/64GB](https://www.goretroid.com/products/retroid-pocket-duo-lite-handheld) | Dragonwing QCS6125, 4 / 64, 5.5in TFT 1920x1080 60Hz, second 4.2in, 6000 mAh | From $149 | Stock unclear | No |
| [Pocket Duo Lite 6GB/128GB](https://www.goretroid.com/products/retroid-pocket-duo-lite-handheld) | Dragonwing QCS6125, 6 / 128, 5.5in TFT 1920x1080 60Hz, second 4.2in, 6000 mAh | From $149 | Stock unclear | No |
| [Pocket Duo Lite Plus 8GB/128GB](https://www.goretroid.com/products/retroid-pocket-duo-lite-handheld) | Dragonwing Q-7790, 8 / 128, 5.5in TFT 1920x1080 60Hz, second 4.2in, 6000 mAh | From $149 | Stock unclear | No |
| [Pocket Flip 2](https://www.goretroid.com/collections/retro-game-system/products/retroid-pocket-flip-2) | N/A | From $149 | Sold out | No |
| [Pocket Flip 2 12GB/128GB](https://www.goretroid.com/collections/retro-game-system/products/retroid-pocket-flip-2) | Snapdragon 865, 12 / 128, 5.5in AMOLED 1920x1080 60Hz, 5000 mAh | $189 | Sold out | No |
| [Pocket G2](https://www.goretroid.com/collections/retro-game-system) | N/A | N/A | Not located | No |
| [Pocket Mini](https://www.goretroid.com/collections/retro-game-system) | N/A | N/A | Not located | No |
| [Pocket Mini V2](https://www.goretroid.com/collections/retro-game-system) | N/A | N/A | Not located | No |
| [Pocket Nova 8GB/128GB](https://www.goretroid.com/products/retroid-pocket-nova-handheld) | QCS8550, 8 / 128, 4.5in AMOLED 960p 120Hz, 5000 mAh | From $239 | Stock unclear | No |
| [Pocket Nova 12GB/128GB](https://www.goretroid.com/products/retroid-pocket-nova-handheld) | QCS8550, 12 / 128, 4.5in AMOLED 960p 120Hz, 5000 mAh | From $239 | Stock unclear | No |

</details>

[Back to brands](#brand-directory)

### Valve

[Valve hardware store](https://store.steampowered.com/hardware/steamdeck), [OLED specifications](https://www.steamdeck.com/en/deck)

The current US price cards show the 512 GB and 1 TB OLED models. The LCD entry remains for comparison without an active purchase price.

<details>
<summary>View 3 listings</summary>

| Model and source | Hardware | USD | Status | Buy |
| --- | --- | ---: | --- | :---: |
| [Steam Deck LCD 256GB](https://www.steamdeck.com/en/deck) | N/A | N/A | No current price | No |
| [Steam Deck OLED 1TB](https://store.steampowered.com/hardware/steamdeck) | N/A | $949 | Listed | No |
| [Steam Deck OLED 512GB](https://store.steampowered.com/hardware/steamdeck) | N/A | $789 | Listed | No |

</details>

[Back to brands](#brand-directory)

### ZPG

A current manufacturer-operated ZPG store could not be authenticated. The [A1 Unicorn review](https://retrohandhelds.gg/zpg-a1-unicorn-review/) and [ZPG Pro review](https://retrododo.com/zpg-pro/) supply hardware evidence. Both remain comparison only.

## Earlier records without a new listing

These 58 gaming handhelds have component sources but no current price or stock status. The 16 generic “Other” selections also have no listing. Absence from a store page does not establish discontinuation.

- Removed the [Kinhank X2 Pro](https://www.kinhank-retrogame.com/products/super-console-x2-pro-1) and [X5 Pro](https://manuals.plus/asin/B0D12LDNB6.pdf#page=4) TV boxes and the [Powkiddy A12 tabletop cabinet](https://liliputing.com/powkiddy-a12-retro-console-is-a-mini-arcade-cabinet-with-a-9-inch-screen/).
- Removed the [GPD MicroPC](https://www.gpd.hk/gpdmicropc) and [MicroPC 2](https://www.gpd.hk/gpdmicropc2techspecs). Their keyboards and pointing devices serve work tasks. The WIN models include game controls.
- **Powkiddy RGB55** and **Kinhank Super Console K** have no confirmed handheld match. Old selections for excluded IDs clear without selecting a different device.
- **Miyoo Mini Plus V3** uses the seller’s label. The board revision remains unconfirmed.

| Brand | Earlier models |
| --- | --- |
| ANBERNIC | RG280V, RG300X, RG351P, RG351M, RG351MP, RG353M, RG353P, RG ARC-D, RG ARC-S, RG35XX |
| AYANEO & KONKR | Air, Air Plus, Air 1S, 2, Geek, Geek 1S, Next, Next Pro, Flip DS, Slide, Kun |
| GameForce | Chi, ACE |
| GPD | XD Plus, XP, XP Plus, WIN, WIN 2, WIN 3, WIN 4, WIN Mini, WIN Max, WIN Max 2 |
| Miyoo | Mini, Mini Plus V3 |
| Moqi | i7, i7S |
| ONEXPLAYER | OneXPlayer 1S, Mini, Mini Pro, 2, 2 Pro, X1, X1 Pro, X1 Air, X1 Mini |
| Powkiddy | RGB10, RGB10 Max, RGB10 Max 2, X18S, X35S |
| Retroid | Pocket 2, Pocket 2+, Pocket 3, Pocket 3+, Pocket Flip |
| ZPG | A1 Unicorn, ZPG Pro |
