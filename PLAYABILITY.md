# Playability audit

Checked December 19, 2026. [System totals](#system-totals) | [Handhelds](#handhelds) | [Source records](playability-data.js)

The catalog has **227 named configurations** across 24 systems. Of 5,448 combinations, **311 have gameplay reports** across 133 configurations. Twelve have both review and owner evidence. Another 3,285 have only chart estimates. Generic ownership choices are excluded.

Hardware predictions cover 1,625 combinations. Another 169 are outside the recorded software environment. Direct verification remains incomplete.

## Reading the grades

| Grade | Meaning |
| --- | --- |
| A | Smooth in the reported workload |
| B | Playable, sometimes with minor changes |
| C | Mixed results, game selection or settings matter |
| D | Significant problems even with concessions |
| F | Poor or unsupported in the source |
| N/A | No native Android environment or no assumed general Windows runtime on retro firmware |
| Blank | Insufficient evidence for that source |

**Chart** includes 203 configurations matched to [Handhelds](https://docs.google.com/spreadsheets/d/1irg60f9qsZOkhp0cwOU7Cy4rJQeyusEUzTNQzhoTYTU/edit?gid=0#gid=0) by family and processor, plus a separate [Thor Lite estimate](https://www.handhelddatabase.com/devices/thor-lite). The [RetroDex chart](https://retrodex.org/chart/) provided a column cross-check. These are estimates, including projections for some upcoming hardware. Model names in the data identify the original rows if the sheet changes order. Plus and minus grades share a letter. The combined Game Boy column takes the weaker of the two chart grades.

**Review** and **Owner** are interpretations of the reported games. Sources include previews and first impressions. A family test can involve different storage or memory. The app does not copy results to every device with that processor. A successful sample cannot establish compatibility for an entire library. PC and Android include native games. The notes identify settings, emulator or driver when available.

**Scoring** multiplies the hardware compatibility ratio by 1, 0.95, 0.65, 0.25 or 0.05 for A through F. Those weights are editorial choices. Only review findings marked `limits` for broader issues can lower a chart grade. This changes 22 combinations. An unknown grade leaves hardware fit intact and lowers confidence. Owner experiences and individual benchmarks provide context only. When models meet the recommended requirements, the app prefers coverage at A or B across the library. With no brand or shape preference and future proofing at 50 or below, a cheaper model within one fit point can win if it covers expected storage and matches or beats each grade.

**Sessions** include power or thermal observations for 46 configurations and software or sleep notes for 24, with some overlap. Workload, brightness, firmware and power limits vary. Battery capacity alone cannot establish runtime. The [hardware records](hardware.js) separately document stock software, updates and community firmware. Missing sleep, throttling, charging or noise measurements remain unknown.

**Hardware predictions** are labeled Est. in the app. They only fill otherwise empty combinations. They do not change scores. For charted consoles, [the estimator](playability.js) uses the weakest matching processor grade, capped at B or at C for demanding Android targets. Other cases use processor class, RAM and OS. A modern handheld PC estimate assumes reduced settings. The early Atom WIN and Core m3 WIN 2 have separate limits. Estimated grades can be wrong for a specific title.

- [Sega CD](https://docs.libretro.com/library/genesis_plus_gx/) assumes working firmware and disc audio. [2D Arcade](https://docs.libretro.com/guides/core-list/) is scoped to classic 2D boards and compatible ROM sets. The RG351MP and RG35XX H reports illustrate how core choice affects results.
- **3D Arcade** targets NAOMI at native resolution in [Flycast](https://github.com/flyinghead/flycast). NAOMI 2 is more demanding. Modern PC arcade games are excluded. A low compute tier, less than 1 GB of RAM or a D/F Dreamcast chart grade gives a D estimate. High or Enthusiast models with at least 4 GB and an A or missing Dreamcast grade get B. Other estimates are C. These are planning assumptions. Only the two linked game samples are direct evidence.
- **Recommendations** use a light workload and D-pad preference for 2D, a medium workload and analog controls for 3D. Storage budgets assume 40 MB per 2D game and 500 MB per 3D game on average. Actual sizes vary. Existing `arcade` counts stay in 2D. The new `arcade-3d` count starts at zero.
- [Vita3K](https://vita3k.org/faq.html), [xemu](https://xemu.app/docs/about/) and [hakuX](https://github.com/rfandango/hakuX/blob/master/README.md) depend on graphics support, emulator build and game. Predictions for Vita and original Xbox are capped at C. The estimates exclude streaming and one-off ports.
- [GameNative](https://gamenative.app/will-it-run/) aggregates actual PC game sessions on Android. The 42 model reports cover 59 configurations. One has a separate user report too. Matching editions share results where RAM and storage are pooled. The dates in [the data](playability-data.js) end each rolling 180-day window. A session counts after more than one minute at 15 fps or higher. Players often choose lighter titles. Our log grade is B if at least 80% of games with sufficient data were rated Great or Works, C from 50% and D below 50%. These thresholds are editorial. Logs never change scores.

## System totals

Chart, review, owner and log counts overlap. Hardware predictions and N/A only appear when the other columns are empty.

| System | Chart | Review | Owner | Logs | Predicted | N/A | Blank |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| NES | 204 | 5 | 0 | 0 | 20 | 0 | 0 |
| SNES | 204 | 9 | 1 | 0 | 20 | 0 | 0 |
| N64 | 204 | 17 | 0 | 0 | 22 | 0 | 0 |
| GB / GBC / GBA | 204 | 6 | 3 | 0 | 20 | 0 | 0 |
| DS | 204 | 8 | 5 | 0 | 22 | 0 | 0 |
| 3DS | 204 | 6 | 5 | 0 | 23 | 0 | 0 |
| GameCube | 204 | 19 | 6 | 0 | 20 | 0 | 0 |
| Wii | 204 | 2 | 5 | 0 | 23 | 0 | 0 |
| Wii U | 199 | 1 | 0 | 0 | 28 | 0 | 0 |
| Switch | 204 | 5 | 3 | 0 | 21 | 0 | 0 |
| Xbox | 0 | 0 | 10 | 0 | 217 | 0 | 0 |
| PS1 | 204 | 14 | 4 | 0 | 20 | 0 | 0 |
| PS2 | 204 | 21 | 7 | 0 | 21 | 0 | 0 |
| PS3 | 199 | 0 | 1 | 0 | 28 | 0 | 0 |
| PSP | 204 | 18 | 3 | 0 | 21 | 0 | 0 |
| Vita | 0 | 3 | 13 | 0 | 211 | 0 | 0 |
| Dreamcast | 204 | 22 | 3 | 0 | 22 | 0 | 0 |
| Saturn | 204 | 4 | 3 | 0 | 22 | 0 | 0 |
| Sega CD | 0 | 1 | 10 | 0 | 216 | 0 | 0 |
| Genesis | 204 | 5 | 1 | 0 | 21 | 0 | 0 |
| 2D Arcade | 0 | 9 | 9 | 0 | 209 | 0 | 0 |
| 3D Arcade | 0 | 1 | 1 | 0 | 225 | 0 | 0 |
| Android | 0 | 19 | 4 | 0 | 85 | 119 | 0 |
| PC | 0 | 28 | 3 | 59 | 88 | 50 | 0 |
| **Total** | 3458 | 223 | 100 | 59 | 1625 | 169 | 0 |

## Handhelds

Open a brand for gameplay, GameNative and session sources. The chart column counts community estimates. See Device research in the app for per-system predictions, reasoning, settings and reports.

<details>
<summary>ANBERNIC (57)</summary>

| Model | Chart | Review | Owner | PC logs | Sessions |
| --- | ---: | --- | --- | --- | --- |
| CubeXX | 17 | [N64 C, Dreamcast C, PSP C](https://www.joeysretrohandhelds.com/reviews/anbernic-rg-cubexx-review/) | [2D Arcade A](https://www.reddit.com/r/ANBERNIC/comments/1gxop52/rg_cube_xx_is_choppy/), [Sega CD B, Genesis B, Saturn C](https://www.reddit.com/r/ANBERNIC/comments/1jml06x) |  |  |
| RG 35 | 17 | [N64 C, Dreamcast C](https://retrododo.com/anbernic-rg-35-review/) |  |  |  |
| RG 476H | 17 | [PSP A, Dreamcast A, N64 A](https://retrohandhelds.gg/anbernic-rg476h-review) |  | [248/311](https://gamenative.app/will-it-run/anbernic-rg-476h/) |  |
| RG 477M 12GB/256GB | 17 | [GameCube B](https://retrododo.com/anbernic-rg477m-review/) | [Vita C](https://www.reddit.com/r/ANBERNIC/comments/1n1esut/psvita_emulator_on_anbernic/), [GameCube B](https://www.reddit.com/r/ANBERNIC/comments/1rd7v69/could_i_get_some_feedback_from_477m/) | [269/331](https://gamenative.app/will-it-run/anbernic-rg477m/) |  |
| RG 477M 8GB/128GB | 17 |  |  | [269/331](https://gamenative.app/will-it-run/anbernic-rg477m/) |  |
| RG 477V 12GB/256GB | 17 |  |  | [244/311](https://gamenative.app/will-it-run/anbernic-rg-477v/) |  |
| RG 477V 8GB/128GB | 17 | [Switch C](https://www.androidauthority.com/anbernic-rg-477v-review-3634194/) | [PC B](https://www.reddit.com/r/SBCGaming/comments/1q3idwr/rg477v_a_unique_feel/), [PS2 A, 3DS B, Switch B](https://www.reddit.com/r/SBCGaming/comments/1q1aq3e/anbernic_rg_477v_first_impressions/) | [244/311](https://gamenative.app/will-it-run/anbernic-rg-477v/) | [Power](https://www.androidauthority.com/anbernic-rg-477v-review-3634194/) |
| RG 47G1 4GB/64GB | 17 |  |  |  |  |
| RG 47G1 8GB/128GB | 17 |  |  |  |  |
| RG 557 12GB/256GB | 17 | [Android A](https://www.journaldugeek.com/test/test-console-anbernic-rg-557-une-alternative-moins-chere-au-retroid-pocket-5/), [GameCube B, PS2 B](https://retrohandhelds.gg/anbernic-rg557-review/) |  | [214/276](https://gamenative.app/will-it-run/anbernic-rg557/) |  |
| RG 557 8GB/128GB | 17 |  |  | [214/276](https://gamenative.app/will-it-run/anbernic-rg557/) |  |
| RG 55G1 4GB/64GB | 17 |  | [GameCube B, Wii B](https://www.reddit.com/r/ANBERNIC/comments/1yiubhf/the_rg55g1_is_honestly_quite_underrated_mini/) |  |  |
| RG 55G1 8GB/128GB | 17 |  |  |  |  |
| RG ARC-D | 17 | [Saturn C](https://gbatemp.net/review/anbernic-rg-arc-d.2415/) |  |  |  |
| RG ARC-S | 17 | [2D Arcade A](https://www.timeextension.com/reviews/anbernic-rg-arc-six-months-on-the-dream-becomes-a-nightmare), [Saturn C](https://www.timeextension.com/reviews/anbernic-rg-arc-six-months-on-the-dream-becomes-a-nightmare) | [Sega CD B](https://www.reddit.com/r/RG35XX/comments/10vgy08/neogeo_cd_games_working_for_anyone/), [Saturn C](https://www.reddit.com/r/ANBERNIC/comments/1u57066/streets_of_rage_2_on_the_rg_arc_s/) |  |  |
| RG Cube | 17 | [Android C](https://gbatemp.net/review/anbernic-rg-cube.2523/), [PS2 B, GameCube B](https://retrohandhelds.gg/anbernic-rg-cube-review) |  | [126/167](https://gamenative.app/will-it-run/anbernic-rgcube/) |  |
| RG DDS 12GB/256GB | 17 |  |  |  |  |
| RG DDS 8GB/128GB | 17 | [3DS B](https://www.geeky-gadgets.com/anbernic-rg-dds-console-review/) | [3DS B](https://www.reddit.com/r/ANBERNIC/comments/1yon3o8/my_initial_thoughts_on_rg_dds_vs_the_retroid/) |  |  |
| RG DS | 17 | [DS B](https://www.androidauthority.com/anbernic-rg-ds-review-3623951/) | [DS B, Dreamcast D](https://www.reddit.com/r/SBCGaming/comments/1poysj3/rg_ds_first_impressions/) |  | [Power and Software](https://www.androidauthority.com/anbernic-rg-ds-review-3623951/) |
| RG DS Plus | 17 | [N64 C, Dreamcast C, PSP C](https://retrohandhelds.gg/anbernic-rg-ds-plus-review/) |  |  |  |
| RG Rotate | 17 |  | [2D Arcade B](https://www.reddit.com/r/SBCGaming/comments/1tiwyct/my_impressions_of_the_anbernic_rg_rotate_metal/) | [63/113](https://gamenative.app/will-it-run/anbernic-rg-rotate/) |  |
| RG Slide | 17 | [PS2 B](https://retrododo.com/anbernic-rg-slide-review-in-progress-a-psp-go-like-android-handheld/) |  | [210/279](https://gamenative.app/will-it-run/anbernic-rg-slide/) |  |
| RG SP | 17 | [2D Arcade A, 3D Arcade A](https://gbatemp.net/review/anbernic-rg-sp.2742/) |  |  |  |
| RG VITA | 17 |  |  |  |  |
| RG VITA Pro | 17 | [Vita B](https://retrohandhelds.gg/anbernic-rg-vita-pro-first-impressions/) | [PS2 C](https://www.reddit.com/r/ANBERNIC/comments/1tjw1we/new_rg_vita_pro_busted_screen/) | [11/42](https://gamenative.app/will-it-run/anbernic-rg-vita-pro/) |  |
| RG280V | 17 | [PS1 B](https://retrododo.com/rg280v/) |  |  |  |
| RG28XX | 17 | [N64 B, Dreamcast B](https://www.timeextension.com/reviews/anbernic-rg28xx-a-delightfully-dinky-emulation-handheld) |  |  |  |
| RG300X | 17 |  |  |  |  |
| RG34XX | 17 |  |  |  |  |
| RG34XXSP | 17 |  |  |  | [Software](https://retrohandhelds.gg/anbernic-rg34xxsp-review/) |
| RG351M | 17 | [N64 B, PS1 A](https://gbatemp.net/review/anbernic-rg351m.1794/) | [GB / GBC / GBA A](https://www.reddit.com/r/ANBERNIC/comments/1vd5uei/the_rg351m_is_still_my_favorite_handheld_for_gba/) |  |  |
| RG351MP | 17 | [2D Arcade B](https://retrohandhelds.gg/rg351mp-review/) | [Sega CD B](https://www.reddit.com/r/RG351/comments/rkyvqy), [PS1 A](https://www.reddit.com/r/SBCGaming/comments/1qfx6mp/is_the_anbernic_rg351mp_still_worth_it_in_2026/) |  |  |
| RG351P | 17 | [2D Arcade B](https://retrohandhelds.gg/rg351p-rg351m-review/), [SNES A, Genesis A, GB / GBC / GBA A](https://retrohandhelds.gg/rg351p-rg351m-review/) |  |  | [Power](https://retrohandhelds.gg/rg351p-rg351m-review/) |
| RG351V | 17 | [Dreamcast D, DS D](https://retrododo.com/rg351v/) | [Sega CD B](https://www.reddit.com/r/rg351v/comments/n1akl4) |  | [Power](https://retrododo.com/rg351v/) |
| RG353M | 17 | [PSP B](https://retrododo.com/rg353m/) | [Sega CD C](https://www.reddit.com/r/ANBERNIC/comments/zplpqp), [Vita B](https://www.reddit.com/r/ANBERNIC/comments/1n1esut/psvita_emulator_on_anbernic/), [2D Arcade B](https://www.reddit.com/r/RG353M/comments/18zye1l) |  |  |
| RG353P | 17 | [N64 A, Dreamcast B, PS1 A, PSP B](https://retrododo.com/anbernic-rg353p/) |  |  | [Power](https://retrododo.com/anbernic-rg353p/) |
| RG353PS | 17 | [DS B](https://www.timeextension.com/news/2023/06/review-anbernic-rg353ps-decent-emulation-for-under-usd100) |  |  | [Software](https://www.timeextension.com/news/2023/06/review-anbernic-rg353ps-decent-emulation-for-under-usd100) |
| RG353V | 17 |  |  |  |  |
| RG353VS | 17 |  |  |  |  |
| RG35XX | 17 |  | [2D Arcade C](https://www.reddit.com/r/RG35XX/comments/1aeliks) |  |  |
| RG35XX (2024) | 17 | [PSP C](https://retrohandhelds.gg/anbernic-rg35xx-2024-review/) |  |  |  |
| RG35XX H | 17 | [Dreamcast C, PSP C, PS1 B](https://www.timeextension.com/reviews/anbernic-rg35xx-h-third-times-a-charm) | [Sega CD C](https://www.reddit.com/r/RG35XX_H/comments/1sssvfz/3_metre_hdmi/) |  |  |
| RG35XX Plus | 17 | [Dreamcast B](https://retrododo.com/anbernic-rg35xx-plus-review/) | [Sega CD B](https://www.reddit.com/r/RG35XX_Plus/comments/1q0bns3/dont_starve_working_on_the_plus/) |  | [Software](https://retrododo.com/anbernic-rg35xx-plus-review/) |
| RG35XX Pro | 17 |  |  |  | [Software](https://retrohandhelds.gg/anbernic-rg35xx-pro-review/) |
| RG35XX SP | 17 | [SNES A, Genesis A](https://www.timeextension.com/reviews/anbernic-rg35xx-sp-superb-gba-sp-clone-thats-worth-every-penny-at-usd70) |  |  | [Software](https://github.com/knulli-cfw/distribution/issues/226), [Software](https://github.com/knulli-cfw/distribution/issues/115), [Power](https://www.timeextension.com/reviews/anbernic-rg35xx-sp-superb-gba-sp-clone-thats-worth-every-penny-at-usd70) |
| RG405M | 17 | [GameCube C, PS2 C](https://retrohandhelds.gg/rh-reviews-the-anbernic-rg405m/) | [Vita B](https://www.reddit.com/r/SBCGaming/comments/19f0z0x) |  |  |
| RG405V | 17 |  |  |  |  |
| RG406H | 17 | [GameCube B](https://retrohandhelds.gg/anbernic-rg406h-review/) |  | [91/110](https://gamenative.app/will-it-run/anbernic-rg-406h/) | [Power](https://retrohandhelds.gg/anbernic-rg406h-review/) |
| RG406V | 17 |  | [Sega CD B](https://www.reddit.com/r/ANBERNIC/comments/1i7808h), [Vita C, GameCube B, PS2 B](https://www.reddit.com/r/ANBERNIC/comments/1hvrrnk/406v_experience_from_the_first_two_weeks_and/) | [157/197](https://gamenative.app/will-it-run/anbernic-rg406v/) | [Software](https://retrohandhelds.gg/anbernic-rg406v-review/) |
| RG40XX H | 17 | [PSP C](https://retrododo.com/anbernic-rg40xx-h-review/) | [2D Arcade B](https://www.reddit.com/r/ANBERNIC/comments/1wmz6gq/just_flashed_knulli_os_on_my_anbernic_rg40xx_h/) |  |  |
| RG40XX V | 17 | [Dreamcast B, N64 B](https://retrododo.com/anbernic-rg40xx-v-review/) |  |  |  |
| RG505 | 17 |  | [Vita B](https://www.reddit.com/r/SBCGaming/comments/1c9gnsf/getting_the_most_out_of_my_rg505_or_retroid_3/) |  |  |
| RG552 | 17 | [Sega CD A](https://retrohandhelds.gg/rh-reviews-the-anbernic-rg552/) | [Android B](https://www.reddit.com/r/SBCGaming/comments/uuc9y8) |  | [Power](https://retrohandhelds.gg/rh-reviews-the-anbernic-rg552/) |
| RG556 | 17 | [NES A, SNES A, N64 A, PS1 A, Dreamcast A](https://retrododo.com/anbernic-rg556-review/), [Vita C](https://www.youtube.com/watch?v=t_CLMisO1zI) | [Xbox B](https://www.reddit.com/r/retroid/comments/1xj2x3f/xbox_on_retroid_pocket_6/) | [231/287](https://gamenative.app/will-it-run/anbernic-rg556/) |  |
| WIN600 3020e 8GB/128GB | 17 |  |  |  |  |
| WIN600 3050e 16GB/1024GB | 17 |  |  |  |  |
| WIN600 3050e 8GB/256GB | 17 |  |  |  | [Power](https://retrohandhelds.gg/rh-reviews-the-anbernic-win600/) |

</details>

<details>
<summary>ASUS ROG (6)</summary>

| Model | Chart | Review | Owner | PC logs | Sessions |
| --- | ---: | --- | --- | --- | --- |
| ROG Ally X 1TB | 17 | [PC A](https://www.tomshardware.com/video-games/console-gaming/asus-rog-ally-x-review) |  |  | [Power](https://www.notebookcheck.net/Asus-ROG-Ally-X-Review-The-best-gaming-handheld-thanks-to-faster-RAM-and-a-huge-80-Wh-battery.865721.0.html) |
| ROG Ally Z1 512GB | 0 | [PC C](https://www.laptopmag.com/reviews/asus-rog-ally-z1) |  |  |  |
| ROG Ally Z1 Extreme 512GB | 17 | [PC B](https://www.tomshardware.com/reviews/asus-rog-ally-ryzen-z1-extreme) |  |  | [Power](https://www.notebookcheck.net/Asus-ROG-Ally-Z1-Extreme-Review-Gaming-handheld-with-120-Hz-display-and-AMD-Zen4.716680.0.html) |
| ROG Xbox Ally RC73YA | 17 | [PC C](https://www.windowscentral.com/hardware/asus/asus-rog-xbox-ally-review) |  |  |  |
| ROG Xbox Ally X RC73XA | 17 | [PC B](https://www.connect.de/testbericht/asus-rog-xbox-ally-x-test-handheld-review-3210887.html) | [Xbox D](https://www.reddit.com/r/ROGAllyX/comments/1x2btf5/xbox_rog_ally_x_and_xemu/) |  | [Power](https://www.notebookcheck.net/Full-screen-Xbox-experience-for-gaming-handhelds-Asus-ROG-Xbox-Ally-X-review.1139045.0.html) |
| ROG Xbox Ally X20 RC74XA | 17 |  |  |  | [Power](https://www.notebookcheck.net/A-stunning-OLED-screen-Asus-ROG-Xbox-Ally-X20-Gaming-Handheld-Review.1425337.0.html) |

</details>

<details>
<summary>AYANEO (41)</summary>

| Model | Chart | Review | Owner | PC logs | Sessions |
| --- | ---: | --- | --- | --- | --- |
| 2 | 17 |  | [Xbox B](https://www.reddit.com/r/ayaneo/comments/1162j4b) |  |  |
| 2S | 17 | [PC B](https://www.reviewed.com/gaming/content/ayaneo-2s-review) |  |  | [Power](https://www.tomsguide.com/reviews/ayaneo-2s) |
| 3 | 17 | [PC A](https://www.pcgamer.com/hardware/handheld-gaming-pcs/ayaneo-3-review/) |  |  |  |
| Air | 17 | [PC B](https://www.jeuxvideo.com/high-tech/tests/test-1628240.htm) |  |  | [Power](https://www.gadgetbytenepal.com/ayaneo-air-review/) |
| Air 1S | 0 |  | [PC B](https://www.reddit.com/r/Handhelds/comments/1jlsz4s) |  |  |
| Air Plus | 17 |  |  |  |  |
| Flip 1S DS | 17 | [PC B](https://www.geeky-gadgets.com/ayaneo-flip-1s-ds-dual-screen-console/) |  |  | [Power](https://www.geeky-gadgets.com/ayaneo-flip-1s-ds-dual-screen-console/) |
| Flip 1S KB | 0 |  |  |  |  |
| Flip DS | 17 | [DS B, 3DS B](https://www.timeextension.com/reviews/ayaneo-flip-ds-a-great-but-costly-way-to-play-3ds-and-wii-u-in-2024) | [3DS B, DS C](https://www.reddit.com/r/ayaneo/comments/1ctc8qz) |  |  |
| Flip KB | 17 | [PC C](https://www.notebookcheck.net/Ayaneo-Flip-KB-review-handheld-console-with-great-functionality-powered-by-the-less-efficient-AMD-Ryzen-7-8840U.902381.0.html) |  |  |  |
| Geek | 0 | [PC B](https://gizmodo.com/ayaneo-geek-steam-deck-amd-ryzen-6800u-handheld-gaming-1850238859/) |  |  | [Power](https://gizmodo.com/ayaneo-geek-steam-deck-amd-ryzen-6800u-handheld-gaming-1850238859/) |
| Geek 1S | 17 |  |  |  |  |
| KONKR FIT HX 370 | 17 |  |  |  |  |
| KONKR FIT HX 470 | 0 |  | [PC B](https://www.reddit.com/r/ayaneo/comments/1ujlxug/ayaneo_konkr_fit_vs_onexplayer_f1_pro/) |  |  |
| KONKR Pocket Advance 3GB/32GB | 17 |  |  |  |  |
| KONKR Pocket Advance 4GB/64GB | 17 |  |  |  |  |
| KONKR Pocket FIT Elite 8GB/128GB | 17 | [Android A](https://retrohandhelds.gg/konkr-pocket-fit-8-elite-an-exercise-in-excessive-excellence/) |  | [414/470](https://gamenative.app/will-it-run/ayaneo-pocket-fit-elite/) |  |
| KONKR Pocket FIT G3 8GB/128GB | 17 |  |  | [877/987](https://gamenative.app/will-it-run/ayaneo-pocket-fit/) |  |
| Kun | 17 | [PC B](https://www.notebookcheck.net/Ayaneo-Kun-gaming-handheld-in-review-Performance-beast-for-individualists.797526.0.html) |  |  | [Power](https://www.pcgamer.com/hardware/handheld-gaming-pcs/ayaneo-kun-review/) |
| Next | 17 |  |  |  |  |
| NEXT 2 AI 385 32GB | 0 |  |  |  |  |
| NEXT 2 AI 395 128GB | 17 |  |  |  |  |
| NEXT 2 AI 395 64GB | 17 |  |  |  |  |
| Next Pro | 17 |  |  |  |  |
| Pocket ACE | 17 | [SNES A](https://www.androidauthority.com/ayaneo-pocket-ace-review-3563152/) |  | [168/191](https://gamenative.app/will-it-run/ayaneo-pocket-ace/) | [Power](https://www.androidauthority.com/ayaneo-pocket-ace-review-3563152/) |
| Pocket Air | 17 | [Android A](https://www.timeextension.com/reviews/ayaneo-pocket-air-the-new-handheld-emulation-king), [PS2 B](https://www.timeextension.com/reviews/ayaneo-pocket-air-the-new-handheld-emulation-king) |  |  |  |
| Pocket AIR Mini 3GB/32GB | 17 | [PS1 A](https://retrohandhelds.gg/ayaneo-pocket-air-mini-first-impressions) |  |  |  |
| Pocket AIR Mini 4GB/64GB | 17 |  |  |  |  |
| Pocket DMG 8GB/128GB | 16 | [GameCube A, PS2 A](https://retrododo.com/ayaneo-pocket-dmg-review/) |  | [110/123](https://gamenative.app/will-it-run/ayaneo-pocket-dmg/) | [Power](https://retrododo.com/ayaneo-pocket-dmg-review/) |
| Pocket DS 8GB/128GB | 17 | [PS2 B, GameCube B, Dreamcast B](https://www.timeextension.com/reviews/ayaneo-pocket-ds-dual-screen-gaming-comes-to-android) | [Android B](https://note.com/yohta07/n/n33105289a8e8?hl=en) | [300/347](https://gamenative.app/will-it-run/ayaneo-pocket-ds/) |  |
| Pocket EVO | 16 |  |  | [90/100](https://gamenative.app/will-it-run/ayaneo-pocket-evo/) |  |
| Pocket Micro | 17 | [Android B](https://www.siliconera.com/review-ayaneo-pocket-micro-calls-to-mind-gba-micro-gaming/), [GameCube B, PS2 C](https://retrohandhelds.gg/ayaneo-pocket-micro-review) |  | [50/65](https://gamenative.app/will-it-run/ayaneo-pocket-micro/) | [Software](https://www.reddit.com/r/ayaneo/comments/1tiinr4/ayaneo_pocket_micro_thoughts/) |
| Pocket MICRO 2 12GB/128GB | 17 |  |  |  |  |
| Pocket MICRO 2 6GB/128GB | 17 | [GameCube B, PS2 B](https://retrohandhelds.gg/ayaneo-pocket-micro-2-review) | [PS2 B](https://www.reddit.com/r/SBCGaming/comments/1yhwi1v/pocket_micro_2_the_best/) |  | [Software](https://www.reddit.com/r/SBCGaming/comments/1yhwi1v/pocket_micro_2_the_best/) |
| Pocket MICRO 2 8GB/256GB | 17 |  |  |  |  |
| Pocket S | 16 | [Android A](https://gbatemp.net/review/ayaneo-pocket-s.2519/) |  | [128/155](https://gamenative.app/will-it-run/ayaneo-pocket-s/) |  |
| Pocket S Mini | 17 |  |  | [88/104](https://gamenative.app/will-it-run/ayaneo-pocket-s-mini/) |  |
| Pocket S2 | 17 | [Android B](https://www.notebookcheck.net/Ayaneo-Pocket-S2-survives-100-hour-stress-test-here-s-what-happened-to-thermals-and-wear.1061933.0.html) |  |  | [Power](https://www.notebookcheck.net/Ayaneo-Pocket-S2-survives-100-hour-stress-test-here-s-what-happened-to-thermals-and-wear.1061933.0.html) |
| Pocket S2 Pro | 0 | [Switch B](https://www.androidauthority.com/ayaneo-pocket-s2-pro-review-3581468/) | [GameCube C](https://www.reddit.com/r/ayaneo/comments/1n5x9h3/pocket_s2_pro_disappointing_so_far/) | [154/170](https://gamenative.app/will-it-run/ayaneo-pocket-s2-pro/) | [Power](https://www.androidauthority.com/ayaneo-pocket-s2-pro-review-3581468/) |
| Pocket VERT 8GB/128GB | 15 | [PSP A, PS2 C, Switch D](https://retrohandhelds.gg/ayaneo-pocket-vert-review/) |  | [27/30](https://gamenative.app/will-it-run/ayaneo-pocket-vert/) |  |
| Slide | 17 | [PC B](https://www.windowscentral.com/gaming/ayaneo-slide-review) |  |  |  |

</details>

<details>
<summary>AYN (23)</summary>

| Model | Chart | Review | Owner | PC logs | Sessions |
| --- | ---: | --- | --- | --- | --- |
| Loki | 17 | [PC B](https://tonchikiroku.com/ayn-loki-review/) |  |  |  |
| Odin 2 Base | 17 | [Android A](https://www.timeextension.com/reviews/ayn-odin-2-one-of-2023s-best-emulation-handhelds), [GameCube A, PS2 A, Wii A](https://www.timeextension.com/reviews/ayn-odin-2-one-of-2023s-best-emulation-handhelds) | [Vita B, Wii B](https://www.reddit.com/r/OdinHandheld/comments/1syww84/about_the_odin_3/) | [1512/1697](https://gamenative.app/will-it-run/ayn-odin2/) | [Power](https://www.timeextension.com/reviews/ayn-odin-2-one-of-2023s-best-emulation-handhelds) |
| Odin 2 Max | 17 |  |  | [1512/1697](https://gamenative.app/will-it-run/ayn-odin2/) |  |
| Odin 2 Pro | 17 | [Android A](https://handheldboss.de/reviews/ayn-odin-2-pro-test/) | [Vita C](https://www.reddit.com/r/OdinHandheld/comments/1ecfx21) | [1512/1697](https://gamenative.app/will-it-run/ayn-odin2/) |  |
| Odin 3 Base | 17 |  | [Vita D, Wii C](https://www.reddit.com/r/OdinHandheld/comments/1syww84/about_the_odin_3/) | [3931/4567](https://gamenative.app/will-it-run/ayn-odin3/) |  |
| Odin 3 Max | 17 |  | [PS3 B](https://www.reddit.com/r/OdinHandheld/comments/1q7k4qn/testing_games_on_odin_3_max_part_2_this_time_ps3/) | [3931/4567](https://gamenative.app/will-it-run/ayn-odin3/) |  |
| Odin 3 Pro | 17 |  |  | [3931/4567](https://gamenative.app/will-it-run/ayn-odin3/) |  |
| Odin 3 Ultra | 17 |  |  |  | [Power](https://www.reddit.com/r/OdinHandheld/comments/1qmqng2/odin_3_charging_separation_doesnt_work/) |
| Odin Base | 16 |  |  |  |  |
| Odin Lite | 17 |  |  |  |  |
| Odin Pro | 16 |  | [GameCube B, PS2 B, Wii C](https://www.reddit.com/r/OdinHandheld/comments/1g6v1o4) |  |  |
| Odin2 Portal Base | 17 |  |  | [3446/4011](https://gamenative.app/will-it-run/ayn-odin2-portal/) | [Power and Software](https://www.joeysretrohandhelds.com/reviews/ayn-odin-2-portal-review/) |
| Odin2 Portal Max | 17 |  |  | [3446/4011](https://gamenative.app/will-it-run/ayn-odin2-portal/) |  |
| Odin2 Portal Pro | 17 |  |  | [3446/4011](https://gamenative.app/will-it-run/ayn-odin2-portal/) |  |
| Odin3 Portal Base | 17 |  |  |  |  |
| Odin3 Portal Max 1TB | 17 |  |  |  |  |
| Odin3 Portal Max 512GB | 17 |  |  |  |  |
| Odin3 Portal Pro | 17 |  |  |  |  |
| Thor Base | 17 | [PS2 A, GameCube A, Wii A, 3DS A, PSP A, Switch C](https://www.joeysretrohandhelds.com/reviews/ayn-thor-review/) |  | [7547/8699](https://gamenative.app/will-it-run/ayn-thor/) | [Power and Software](https://www.joeysretrohandhelds.com/reviews/ayn-thor-review/) |
| Thor Lite | 17 |  | [DS A, 3DS B, Switch C](https://www.reddit.com/r/AynThor/comments/1xntctr/the_lite_is_fine_actually/) | [502/575](https://gamenative.app/will-it-run/ayn-thor-lite/) |  |
| Thor Max 1TB | 17 |  |  | [7547/8699](https://gamenative.app/will-it-run/ayn-thor/) |  |
| Thor Max 512GB | 17 |  |  | [7547/8699](https://gamenative.app/will-it-run/ayn-thor/) |  |
| Thor Pro | 17 |  | [Xbox D](https://www.reddit.com/r/AynThor/comments/1rlph1u/tested_original_xbox_emulation_on_the_thor_so_you/) | [7547/8699](https://gamenative.app/will-it-run/ayn-thor/) |  |

</details>

<details>
<summary>GPD (16)</summary>

| Model | Chart | Review | Owner | PC logs | Sessions |
| --- | ---: | --- | --- | --- | --- |
| WIN | 0 | [GameCube C, PS2 C](https://www.336gamereviews.com/gpd-win-review/), [PC C](https://www.ultrabookreview.com/14380-gpd-win-review/) |  |  | [Power](https://www.ultrabookreview.com/14380-gpd-win-review/) |
| WIN 2 | 0 | [PC B](https://liliputing.com/gpd-win-2-handheld-gaming-pc-preview/) |  |  |  |
| WIN 3 | 17 | [PC A](https://boilingsteam.com/gpd-win-3-review/) |  |  | [Software](https://www.notebookcheck.net/GPD-Win-3-Review-The-Unofficial-Microsoft-Switch.514859.0.html) |
| WIN 4 | 17 |  |  |  |  |
| WIN 4 (2025) HX 370 | 17 |  |  |  |  |
| WIN 5 32GB/1TB | 17 |  |  |  |  |
| WIN Max | 17 | [PC C](https://www.notebookcheck.net/GPD-Win-Max-delivers-praiseworthy-FPS-rates-in-thorough-gaming-test-Up-to-55-FPS-in-Call-of-Duty-Modern-Warfare-and-57-FPS-for-Borderlands-3.458417.0.html) |  |  | [Power](https://liliputing.com/gpd-win-max-keyboard-buttons-and-touchpad-review/) |
| WIN Max 2 | 17 |  |  |  | [Power](https://www.club386.com/gpd-win-max-2-review/) |
| WIN Max 2 (2025) HX 370 | 17 |  |  |  |  |
| WIN Max 3 128GB | 17 |  |  |  |  |
| WIN Mini | 17 |  |  |  |  |
| WIN Mini (2025) HX 370 | 17 |  |  |  |  |
| WIN Mini Ultra 32GB | 17 |  |  |  | [Power](https://techxreviews.com/gpd-win-mini-ultra-review/) |
| XD Plus | 17 |  |  |  |  |
| XP | 17 |  |  |  |  |
| XP Plus | 17 |  |  |  |  |

</details>

<details>
<summary>GameForce (2)</summary>

| Model | Chart | Review | Owner | PC logs | Sessions |
| --- | ---: | --- | --- | --- | --- |
| ACE | 17 | [GameCube B](https://retroready.nl/2024/03/05/gameforce-ace-review/) |  |  | [Software](https://www.reddit.com/r/SBCGaming/comments/1l0egdy/gameforce_ace_suuuuuuucks/) |
| Chi | 17 |  |  |  |  |

</details>

<details>
<summary>Logitech G (1)</summary>

| Model | Chart | Review | Owner | PC logs | Sessions |
| --- | ---: | --- | --- | --- | --- |
| G Cloud | 17 | [Android B](https://www.pcgamer.com/logitech-g-cloud-review-performance/) | [PSP B, PS2 B](https://www.reddit.com/r/SBCGaming/comments/123qx5f) |  | [Power](https://www.pcgamer.com/logitech-g-cloud-review-performance/) |

</details>

<details>
<summary>MSI (5)</summary>

| Model | Chart | Review | Owner | PC logs | Sessions |
| --- | ---: | --- | --- | --- | --- |
| Claw 7 AI+ 512GB | 17 |  |  |  |  |
| Claw 8 AI+ A2VM-001US | 17 | [PC B](https://droidsans.com/review-msi-claw-8-ai/) |  |  |  |
| Claw 8 EX AI+ CG3EM-024US | 17 | [PC B](https://www.notebookcheck.net/Intel-s-Arc-G3-Extreme-changes-the-handheld-game-MSI-Claw-8-EX-AI-Review.1325574.0.html) |  |  | [Power](https://www.notebookcheck.net/Intel-s-Arc-G3-Extreme-changes-the-handheld-game-MSI-Claw-8-EX-AI-Review.1325574.0.html) |
| Claw 8 EX AI+ CG3M-072USY | 0 |  |  |  |  |
| Claw A8 BZ2EM-070US | 17 | [PC A](https://www.notebookcheck.net/The-MSI-Claw-A8-s-GPU-is-slightly-less-powerful-than-an-RTX-2050-here-s-how-it-runs-Cyberpunk-2077-at-17-W.1066332.0.html) |  |  | [Power](https://www.notebookcheck.net/8-inch-gaming-handheld-now-also-with-AMD-MSI-Claw-A8-review.1185107.0.html) |

</details>

<details>
<summary>Miyoo (8)</summary>

| Model | Chart | Review | Owner | PC logs | Sessions |
| --- | ---: | --- | --- | --- | --- |
| A30 | 17 | [2D Arcade B](https://www.kelleherbros.com/blog/2025/10/22/miyoo-a30-review), [PS1 B, N64 D, Dreamcast D, PSP D](https://www.kelleherbros.com/blog/2025/10/22/miyoo-a30-review) |  |  |  |
| Flip | 17 | [PS1 A, N64 C, Dreamcast C](https://theretrojoypad.blogspot.com/2025/03/miyoo-mini-flip-review.html) |  |  | [Software](https://www.reddit.com/r/SBCGaming/comments/1huaq8v) |
| Flip V2 (64GB card) | 0 | [PSP C, Saturn C](https://www.timeextension.com/reviews/miyoo-flip-v2-another-great-imitation-of-nintendos-iconic-gba-sp), [NES A, SNES A, GB / GBC / GBA A, PS1 A, N64 B, Dreamcast B](https://handheldgamingcommunity.com/miyooflipv2/) |  |  | [Power and Software](https://www.timeextension.com/reviews/miyoo-flip-v2-another-great-imitation-of-nintendos-iconic-gba-sp) |
| Mini | 17 |  |  |  |  |
| Mini Flip (64GB card) | 17 |  |  |  | [Power](https://retrododo.com/miyoo-mini-flip-review/) |
| Mini Plus | 17 | [2D Arcade A](https://gbatemp.net/review/miyoo-mini.2271/) | [GB / GBC / GBA B, SNES B, PS1 B](https://www.reddit.com/r/SBCGaming/comments/1ya2n9v/is_the_miyoo_mini_plus_still_good/) |  | [Power](https://gbatemp.net/review/miyoo-mini.2271/) |
| Mini Plus V3 | 0 | [NES A, SNES A, GB / GBC / GBA A, Genesis A, 2D Arcade A, PS1 A](https://videogame-console-reviews.com/miyoo-mini-plus-v3-review-portable-retro-console-2025) |  |  |  |
| Mini V4 | 0 | [NES A, SNES A, Genesis A, GB / GBC / GBA A, PS1 A](https://www.pocketablegaming.com/articles/miyoo/miyoo-mini-v4-review), [DS C](https://www.pocketablegaming.com/articles/miyoo/miyoo-mini-v4-review) |  |  |  |

</details>

<details>
<summary>Moqi (2)</summary>

| Model | Chart | Review | Owner | PC logs | Sessions |
| --- | ---: | --- | --- | --- | --- |
| i7 | 17 |  |  |  |  |
| i7S | 17 | [2D Arcade B](https://www.gsmarena.com/moqi_i7s-review-1952p4.php) |  |  |  |

</details>

<details>
<summary>ONEXPLAYER (18)</summary>

| Model | Chart | Review | Owner | PC logs | Sessions |
| --- | ---: | --- | --- | --- | --- |
| 2 | 17 |  |  |  |  |
| 2 Pro | 0 | [PC B](https://www.notebookcheck.net/OneXPlayer-2-Pro-gaming-handheld-tablet-or-detachable-in-review-multifaceted-device-with-strong-Ryzen-7.798258.0.html) |  |  |  |
| APEX 48GB | 0 |  |  |  |  |
| APEX Air | 0 |  |  |  |  |
| Mini | 17 |  |  |  |  |
| Mini Pro | 17 | [PC B](https://www.notebookcheck.net/ONEXPLAYER-mini-Pro-AMD-Ryzen-7-6800U-model-announced-from-US-919-with-up-to-32-GB-of-RAM.654313.0.html) |  |  |  |
| OneXFly F1 Pro HX 370 | 17 | [PC B](https://gametechplanet.com/articles/onexfly-f1-pro-hx-370-review) |  |  |  |
| OneXPlayer 1S | 17 | [PC B](https://www.nerdsheaven.de/onexplayer-1s/) |  |  |  |
| OneXPlayer 3 G3 Extreme | 17 | [PC B](https://news.17173.com/content/10222026/200958709.shtml) |  |  |  |
| ONEXSUGAR Sugar 1 | 16 |  |  | [75/83](https://gamenative.app/will-it-run/onexsugar-sugar-1/) | [Power](https://www.cgmagonline.com/review/hardware/onexsugar-sugar-1-handled/) |
| X1 | 17 |  |  |  | [Software](https://www.pcgamer.com/hardware/handheld-gaming-pcs/onexplayer-x1-review/) |
| X1 Air | 0 |  |  |  | [Power](https://www.pcgamer.com/hardware/handheld-gaming-pcs/onexplayer-x1-air-review/) |
| X1 Mini | 17 |  |  |  |  |
| X1 Pro | 17 |  |  |  |  |
| X1 Pro HX 470 | 0 |  |  |  |  |
| X2 Air 258V | 0 |  |  |  |  |
| X2 Mini G3 Extreme | 0 |  |  |  |  |
| X2 Mini Pro 48GB | 0 | [PC A](https://www.notebookcheck.net/OneXPlayer-X2-Mini-Pro-handheld-console-with-SteamOS-tested-in-AAA-games.1388362.0.html) |  |  |  |

</details>

<details>
<summary>Powkiddy (18)</summary>

| Model | Chart | Review | Owner | PC logs | Sessions |
| --- | ---: | --- | --- | --- | --- |
| RGB10 | 17 |  |  |  |  |
| RGB10 Max | 17 | [2D Arcade A](https://retrododo.com/rgb10-max/) |  |  |  |
| RGB10 Max 2 | 17 |  | [2D Arcade B](https://forums.overclockers.com.au/threads/powkiddy-rgb10-max2.1321174/) |  |  |
| RGB10MAX3 Pro | 17 | [N64 A, Dreamcast A, PSP A](https://retrododo.com/powkiddy-rgb10max3-pro-review/) |  |  |  |
| RGB10X | 17 |  |  |  |  |
| RGB20 Pro | 17 | [SNES A](https://www.joeysretrohandhelds.com/reviews/powkiddy-rgb20-pro-review/) |  |  | [Software](https://www.reddit.com/r/SBCGaming/comments/1ji3n8t/rgb20_pro_battery_drain_when_off/) |
| RGB20S | 17 | [Dreamcast C, N64 C](https://www.timeextension.com/reviews/powkiddy-rgb20s-cheap-design-impressive-performance) |  |  |  |
| RGB20SX | 17 |  | [Dreamcast B, Saturn B, DS B](https://www.reddit.com/r/PowKiddy/comments/1s7m6y0/rgb20sx_and_darkos/) |  |  |
| RGB30 | 17 | [DS C, PSP C](https://www.timeextension.com/reviews/powkiddy-rgb30-a-usd90-analogue-pocket-rival-youd-better-believe-it) | [Sega CD B](https://www.reddit.com/r/SBCGaming/comments/173wqvh), [2D Arcade C](https://www.reddit.com/r/PowKiddy/comments/18umg1q) |  |  |
| Trimui Brick (Powkiddy listing) | 17 |  |  |  | [Software](https://retrohandhelds.gg/trimui-brick-review/) |
| V10 | 17 | [GB / GBC / GBA B](https://www.joeysretrohandhelds.com/reviews/powkiddy-v10-review/) |  |  |  |
| V20 | 17 |  |  |  |  |
| V90S | 17 | [PS1 A, PSP B, Dreamcast B, N64 B](https://techtactician.com/powkiddy-v90s-clamshell-handheld-hands-on-review/) |  |  |  |
| X18S | 17 | [N64 A, PSP A](https://retrododo.com/powkiddy-x18s/) |  |  | [Software](https://retrododo.com/powkiddy-x18s/) |
| X28 | 17 |  |  |  |  |
| X35H | 17 | [PS1 B, N64 C, Dreamcast C](https://www.timeextension.com/reviews/powkiddy-x35h-a-horizontal-emulation-handheld-that-struggles-to-stand-out) |  |  |  |
| X35S | 17 |  |  |  |  |
| X55 | 17 | [Dreamcast C, NES A, Genesis A](https://androidpctv.com/powkiddy-x55-review/) | [PSP C](https://www.reddit.com/r/SBCGaming/comments/1bfay9c) |  | [Power](https://androidpctv.com/powkiddy-x55-review/) |

</details>

<details>
<summary>Razer (2)</summary>

| Model | Chart | Review | Owner | PC logs | Sessions |
| --- | ---: | --- | --- | --- | --- |
| Edge 5G | 15 | [Android B](https://9to5google.com/2023/02/18/razer-edge-5g-review-who-needs-a-handheld/) |  | [77/100](https://gamenative.app/will-it-run/razer-edge-5g/) |  |
| Edge Wi-Fi | 0 | [PSP A, GameCube B, Vita B, PS2 B](https://archive.overkill.wtf/razor-edge-review/), [Android B](https://www.notebookcheck.net/Razer-Edge-review-Small-tablet-that-transforms-into-a-gaming-handheld.828929.0.html) |  | [66/88](https://gamenative.app/will-it-run/razer-edge-wifi/) | [Power](https://www.notebookcheck.net/Razer-Edge-review-Small-tablet-that-transforms-into-a-gaming-handheld.828929.0.html) |

</details>

<details>
<summary>Retroid (23)</summary>

| Model | Chart | Review | Owner | PC logs | Sessions |
| --- | ---: | --- | --- | --- | --- |
| Pocket 2 | 17 | [Dreamcast C, DS B](https://retrogamecorps.com/2020/10/18/retroid-pocket-2-in-depth-review/) |  |  | [Software](https://retrogamecorps.com/2020/10/18/retroid-pocket-2-in-depth-review/) |
| Pocket 2+ | 17 | [Android B](https://www.reviewed.com/gaming/content/retroid-pocket-2-plus-review), [GB / GBC / GBA A, PS1 A, SNES A](https://www.reviewed.com/gaming/content/retroid-pocket-2-plus-review) |  |  |  |
| Pocket 3 | 17 | [Android B](https://retrohandhelds.gg/rh-reviews-the-retroid-pocket-3) |  |  |  |
| Pocket 3+ | 17 | [PS2 C, GameCube C](https://www.reviewed.com/gaming/content/retroid-pocket-3-plus-review/) | [Android B](https://www.youtube.com/watch?v=XrqAjo2bqrI), [2D Arcade A](https://www.tgfcer.com/nostalgic-handheld-gaming-a-non-professional-review-of-the-retroid-pocket-3-plus/) | [54/78](https://gamenative.app/will-it-run/retroid-pocket-3-plus/) | [Power](https://www.reviewed.com/gaming/content/retroid-pocket-3-plus-review/) |
| Pocket 4 | 17 |  |  |  |  |
| Pocket 4 Pro | 17 | [PS2 B, GameCube B](https://retrododo.com/retroid-pocket-4-pro-review/) | [Android A](https://www.youtube.com/watch?v=AZgrDUydg3o), [Sega CD B](https://www.reddit.com/r/retroid/comments/1hdl3eq), [Xbox B](https://www.reddit.com/r/retroid/comments/1xj2x3f/xbox_on_retroid_pocket_6/), [PS2 B, PS1 A, Dreamcast B, GameCube B](https://www.reddit.com/r/retroid/comments/1sg9t8m/rp4_pro_2_years_later/), [Vita D](https://www.reddit.com/r/vita3k/comments/1qwlzqq/vita3k_much_less_stable_on_rp4_pro/) | [318/517](https://gamenative.app/will-it-run/retroid-pocket-4-pro/) |  |
| Pocket 5 | 17 | [3DS B, GameCube B, PS2 B, Wii U B, Switch C](https://www.joeysretrohandhelds.com/reviews/retroid-pocket-5-review/) | [3D Arcade A](https://www.reddit.com/r/retroid/comments/1qo8m8m/retroid_pocket_5_asian_dynamite_aka_dynamite_cop/), [Xbox A](https://www.reddit.com/r/retroid/comments/1xfrpic/the_new_releaseoverhaul_of_hakux_has_made_xbox/), [2D Arcade C](https://www.mediavida.com/foro/hard-soft/consolas-portatiles-retro-712711/42), [Vita B](https://www.reddit.com/r/retroid/comments/1t5dyis/which_ps_vita_games_are_you_playing_which_work/) | [2841/3481](https://gamenative.app/will-it-run/retroid-pocket-5/) | [Power and Software](https://www.joeysretrohandhelds.com/reviews/retroid-pocket-5-review/) |
| Pocket 5 12GB/128GB | 0 |  | [Switch B](https://www.reddit.com/r/retroid/comments/1xtn1n0/retroid_pocket_5_or_6/) | [2841/3481](https://gamenative.app/will-it-run/retroid-pocket-5/) |  |
| Pocket 6 12GB/128GB | 17 |  | [Xbox D](https://www.reddit.com/r/retroid/comments/1r9b5qs/news_xemu_has_been_ported_to_android_x1_box/) | [4057/4770](https://gamenative.app/will-it-run/retroid-pocket-6/) |  |
| Pocket 6 8GB/128GB | 17 | [PS2 B](https://retrododo.com/retroid-pocket-6-review/) | [Xbox B](https://www.reddit.com/r/retroid/comments/1xj2x3f/xbox_on_retroid_pocket_6/), [Vita C](https://www.reddit.com/r/retroid/comments/1u4s77x/vita3k_updated_uncharted_golden_abyss_playable/), [Vita C](https://www.reddit.com/r/retroid/comments/1rh5g9r/vita_on_rpg2_or_rp6/) | [4057/4770](https://gamenative.app/will-it-run/retroid-pocket-6/) | [Power](https://www.reddit.com/r/retroid/comments/1rrteye/rp6_charging_separation/), [Power](https://retrododo.com/retroid-pocket-6-review/) |
| Pocket Classic | 17 | [Dreamcast B, PSP B, DS B, GameCube C, PS2 C](https://www.androidauthority.com/retroid-pocket-classic-review-3557622/) |  | [281/360](https://gamenative.app/will-it-run/retroid-pocket-classic/) | [Power](https://www.androidauthority.com/retroid-pocket-classic-review-3557622/) |
| Pocket Duo 8GB/128GB | 17 | [Android B](https://retrododo.com/retroid-pocket-duo-review/), [3DS B](https://retrododo.com/retroid-pocket-duo-review/) |  | [37/46](https://gamenative.app/will-it-run/retroid-pocket-duo/) | [Power](https://retrododo.com/retroid-pocket-duo-review/) |
| Pocket Duo Lite 4GB/64GB | 17 | [3DS B](https://retrohandhelds.gg/retroid-pocket-duo-lite-review) | [DS B, 3DS B, PSP B, PS1 B, GB / GBC / GBA B](https://www.reddit.com/r/retroid/comments/1wuaia2/retroid_pocket_duo_lite/) | [31/63](https://gamenative.app/will-it-run/retroid-pocket-duo-lite/) |  |
| Pocket Duo Lite 6GB/128GB | 17 |  |  | [31/63](https://gamenative.app/will-it-run/retroid-pocket-duo-lite/) |  |
| Pocket Duo Lite Plus 8GB/128GB | 17 |  |  |  |  |
| Pocket Flip | 17 | [Android B](https://retrododo.com/retroid-pocket-flip/) |  |  |  |
| Pocket Flip 2 | 17 | [Android B](https://www.androidauthority.com/retroid-pocket-flip-2-review-3555562/), [GameCube B, PS2 B](https://www.joeysretrohandhelds.com/reviews/retroid-pocket-flip-2-review/) | [Xbox B](https://www.reddit.com/r/retroid/comments/1xfrpic/the_new_releaseoverhaul_of_hakux_has_made_xbox/) | [2104/2520](https://gamenative.app/will-it-run/retroid-pocket-flip2/) |  |
| Pocket Flip 2 12GB/128GB | 17 |  |  | [2104/2520](https://gamenative.app/will-it-run/retroid-pocket-flip2/) |  |
| Pocket G2 | 17 | [Android B](https://steamdeckhq.com/news/retroid-pocket-g2-review) | [Vita B](https://www.reddit.com/r/retroid/comments/1rh5g9r/vita_on_rpg2_or_rp6/) | [939/1134](https://gamenative.app/will-it-run/retroid-pocket-g2/) |  |
| Pocket Mini | 17 | [Saturn B](https://retrohandhelds.gg/retroid-pocket-mini-a-linux-review) |  | [77/112](https://gamenative.app/will-it-run/retroid-pocket-mini/) |  |
| Pocket Mini V2 | 17 |  | [Vita B, Wii B](https://www.reddit.com/r/OdinHandheld/comments/1syww84/about_the_odin_3/) | [324/377](https://gamenative.app/will-it-run/retroid-pocket-mini-v2/) |  |
| Pocket Nova 12GB/128GB | 17 |  |  | [2457/2887](https://gamenative.app/will-it-run/retroid-pocket-nova/) |  |
| Pocket Nova 8GB/128GB | 17 | [Android C](https://www.timeextension.com/reviews/retroid-pocket-nova-the-new-retro-emulation-handheld-to-beat), [PS2 A](https://www.timeextension.com/reviews/retroid-pocket-nova-the-new-retro-emulation-handheld-to-beat) |  | [2457/2887](https://gamenative.app/will-it-run/retroid-pocket-nova/) | [Power](https://www.timeextension.com/reviews/retroid-pocket-nova-the-new-retro-emulation-handheld-to-beat) |

</details>

<details>
<summary>Valve (3)</summary>

| Model | Chart | Review | Owner | PC logs | Sessions |
| --- | ---: | --- | --- | --- | --- |
| Steam Deck LCD 256GB | 17 |  | [Xbox C](https://www.reddit.com/r/SteamDeck/comments/13mc1np/i_tested_a_bunch_of_xemu_og_xbox_games_on_steam/) |  | [Software](https://www.steamdeck.com/en/news/?p=19) |
| Steam Deck OLED 1TB | 17 | [PC B](https://www.tomshardware.com/video-games/handheld-gaming/steam-deck-oled) |  |  | [Software](https://www.steamdeck.com/en/news/?p=19) |
| Steam Deck OLED 512GB | 17 |  |  |  | [Software](https://www.steamdeck.com/en/news/?p=19) |

</details>

<details>
<summary>ZPG (2)</summary>

| Model | Chart | Review | Owner | PC logs | Sessions |
| --- | ---: | --- | --- | --- | --- |
| A1 Unicorn | 17 |  |  |  |  |
| ZPG Pro | 17 |  |  |  |  |

</details>
