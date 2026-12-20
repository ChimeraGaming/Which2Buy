# Playability audit

Checked December 19, 2026. [System totals](#system-totals) | [Handhelds](#handhelds) | [Source records](playability-data.js)

The catalog has **227 named configurations** across 23 systems. Of 5,221 combinations, **219 have gameplay reports** across 101 configurations. Twelve have both a review and a user report. Another 3,285 have only a chart estimate. The remaining 1,717 have no grade. Generic ownership choices are excluded.

## Reading the grades

| Grade | Meaning |
| --- | --- |
| A | Smooth in the reported workload |
| B | Playable, sometimes with minor changes |
| C | Mixed results, game selection or settings matter |
| D | Significant problems even with concessions |
| F | Poor or unsupported in the source |
| Blank | Insufficient evidence |

**Chart** includes 203 configurations matched to [Handhelds](https://docs.google.com/spreadsheets/d/1irg60f9qsZOkhp0cwOU7Cy4rJQeyusEUzTNQzhoTYTU/edit?gid=0#gid=0) by family and processor, plus a separate [Thor Lite estimate](https://www.handhelddatabase.com/devices/thor-lite). The [RetroDex chart](https://retrodex.org/chart/) provided a column cross-check. These are estimates, including projections for some upcoming hardware. Model names in the data identify the original rows if the sheet changes order. Plus and minus grades share a letter. The combined Game Boy column takes the weaker of the two chart grades.

**Review** and **Owner** are interpretations of the reported games. Sources include previews and first impressions. A family test can involve different storage or memory. The app does not copy results to every device with that processor. A successful sample cannot establish compatibility for an entire library. PC and Android include native games. The notes identify settings, emulator or driver when available.

**Scoring** multiplies the hardware compatibility ratio by 1, 0.95, 0.65, 0.25 or 0.05 for A through F. Those weights are editorial choices. Only review findings marked `limits` for broader issues can lower a chart grade. This changes 22 combinations. An unknown grade leaves hardware fit intact and lowers confidence. Owner experiences and individual benchmarks provide context only. When models meet the recommended requirements, the app prefers coverage at A or B across the library. With no brand or shape preference and future proofing at 50 or below, a cheaper model within one fit point can win if it covers expected storage and matches or beats each grade.

**Sessions** include power or thermal observations for 46 configurations and software or sleep notes for 24, with some overlap. Workload, brightness, firmware and power limits vary. Battery capacity alone cannot establish runtime. The [hardware records](hardware.js) separately document stock software, updates and community firmware. Missing sleep, throttling, charging or noise measurements remain unknown.

## System totals

The three evidence columns overlap. Blank counts a combination once when all three sources are missing.

| System | Chart | Review | Owner | Blank |
| --- | ---: | ---: | ---: | ---: |
| NES | 204 | 4 | 0 | 21 |
| SNES | 204 | 8 | 1 | 21 |
| N64 | 204 | 17 | 0 | 22 |
| GB / GBC / GBA | 204 | 5 | 3 | 21 |
| DS | 204 | 8 | 5 | 22 |
| 3DS | 204 | 6 | 5 | 23 |
| GameCube | 204 | 17 | 5 | 23 |
| Wii | 204 | 2 | 5 | 23 |
| Wii U | 199 | 1 | 0 | 28 |
| Switch | 204 | 5 | 3 | 21 |
| Xbox | 0 | 0 | 5 | 222 |
| PS1 | 204 | 13 | 4 | 21 |
| PS2 | 204 | 19 | 7 | 23 |
| PS3 | 199 | 0 | 1 | 28 |
| PSP | 204 | 16 | 3 | 23 |
| Vita | 0 | 1 | 8 | 218 |
| Dreamcast | 204 | 22 | 3 | 22 |
| Saturn | 204 | 3 | 3 | 23 |
| Sega CD | 0 | 0 | 2 | 225 |
| Genesis | 204 | 4 | 1 | 22 |
| Arcade | 0 | 3 | 2 | 222 |
| Android | 0 | 1 | 0 | 226 |
| PC | 0 | 8 | 2 | 217 |
| **Total** | 3458 | 163 | 68 | 1717 |

## Handhelds

Open a brand for the sample grades and session sources. The chart column counts systems with a community estimate. Use Device research in the app to see the full grade table, test conditions and component sources.

<details>
<summary>ANBERNIC (57)</summary>

| Model | Chart | Review | Owner | Sessions |
| --- | ---: | --- | --- | --- |
| CubeXX | 17 | [N64 C, Dreamcast C, PSP C](https://www.joeysretrohandhelds.com/reviews/anbernic-rg-cubexx-review/) | [Sega CD B, Genesis B, Saturn C](https://www.reddit.com/r/ANBERNIC/comments/1jml06x) |  |
| RG 35 | 17 | [N64 C, Dreamcast C](https://retrododo.com/anbernic-rg-35-review/) |  |  |
| RG 476H | 17 | [PSP A, Dreamcast A, N64 A](https://retrohandhelds.gg/anbernic-rg476h-review) |  |  |
| RG 477M 12GB/256GB | 17 | [GameCube B](https://retrododo.com/anbernic-rg477m-review/) | [GameCube B](https://www.reddit.com/r/ANBERNIC/comments/1rd7v69/could_i_get_some_feedback_from_477m/) |  |
| RG 477M 8GB/128GB | 17 |  |  |  |
| RG 477V 12GB/256GB | 17 |  |  |  |
| RG 477V 8GB/128GB | 17 | [Switch C](https://www.androidauthority.com/anbernic-rg-477v-review-3634194/) | [PS2 A, 3DS B, Switch B](https://www.reddit.com/r/SBCGaming/comments/1q1aq3e/anbernic_rg_477v_first_impressions/) | [Power](https://www.androidauthority.com/anbernic-rg-477v-review-3634194/) |
| RG 47G1 4GB/64GB | 17 |  |  |  |
| RG 47G1 8GB/128GB | 17 |  |  |  |
| RG 557 12GB/256GB | 17 | [GameCube B, PS2 B](https://retrohandhelds.gg/anbernic-rg557-review/) |  |  |
| RG 557 8GB/128GB | 17 |  |  |  |
| RG 55G1 4GB/64GB | 17 |  | [GameCube B, Wii B](https://www.reddit.com/r/ANBERNIC/comments/1yiubhf/the_rg55g1_is_honestly_quite_underrated_mini/) |  |
| RG 55G1 8GB/128GB | 17 |  |  |  |
| RG ARC-D | 17 | [Saturn C](https://gbatemp.net/review/anbernic-rg-arc-d.2415/) |  |  |
| RG ARC-S | 17 | [Saturn C](https://www.timeextension.com/reviews/anbernic-rg-arc-six-months-on-the-dream-becomes-a-nightmare) | [Saturn C](https://www.reddit.com/r/ANBERNIC/comments/1u57066/streets_of_rage_2_on_the_rg_arc_s/) |  |
| RG Cube | 17 | [PS2 B, GameCube B](https://retrohandhelds.gg/anbernic-rg-cube-review) |  |  |
| RG DDS 12GB/256GB | 17 |  |  |  |
| RG DDS 8GB/128GB | 17 | [3DS B](https://www.geeky-gadgets.com/anbernic-rg-dds-console-review/) | [3DS B](https://www.reddit.com/r/ANBERNIC/comments/1yon3o8/my_initial_thoughts_on_rg_dds_vs_the_retroid/) |  |
| RG DS | 17 | [DS B](https://www.androidauthority.com/anbernic-rg-ds-review-3623951/) | [DS B, Dreamcast D](https://www.reddit.com/r/SBCGaming/comments/1poysj3/rg_ds_first_impressions/) | [Power and Software](https://www.androidauthority.com/anbernic-rg-ds-review-3623951/) |
| RG DS Plus | 17 | [N64 C, Dreamcast C, PSP C](https://retrohandhelds.gg/anbernic-rg-ds-plus-review/) |  |  |
| RG Rotate | 17 |  | [Arcade B](https://www.reddit.com/r/SBCGaming/comments/1tiwyct/my_impressions_of_the_anbernic_rg_rotate_metal/) |  |
| RG Slide | 17 | [PS2 B](https://retrododo.com/anbernic-rg-slide-review-in-progress-a-psp-go-like-android-handheld/) |  |  |
| RG SP | 17 |  |  |  |
| RG VITA | 17 |  |  |  |
| RG VITA Pro | 17 |  | [PS2 C](https://www.reddit.com/r/ANBERNIC/comments/1tjw1we/new_rg_vita_pro_busted_screen/) |  |
| RG280V | 17 | [PS1 B](https://retrododo.com/rg280v/) |  |  |
| RG28XX | 17 | [N64 B, Dreamcast B](https://www.timeextension.com/reviews/anbernic-rg28xx-a-delightfully-dinky-emulation-handheld) |  |  |
| RG300X | 17 |  |  |  |
| RG34XX | 17 |  |  |  |
| RG34XXSP | 17 |  |  | [Software](https://retrohandhelds.gg/anbernic-rg34xxsp-review/) |
| RG351M | 17 | [N64 B, PS1 A](https://gbatemp.net/review/anbernic-rg351m.1794/) | [GB / GBC / GBA A](https://www.reddit.com/r/ANBERNIC/comments/1vd5uei/the_rg351m_is_still_my_favorite_handheld_for_gba/) |  |
| RG351MP | 17 |  | [PS1 A](https://www.reddit.com/r/SBCGaming/comments/1qfx6mp/is_the_anbernic_rg351mp_still_worth_it_in_2026/) |  |
| RG351P | 17 | [SNES A, Genesis A, GB / GBC / GBA A](https://retrohandhelds.gg/rg351p-rg351m-review/) |  | [Power](https://retrohandhelds.gg/rg351p-rg351m-review/) |
| RG351V | 17 | [Dreamcast D, DS D](https://retrododo.com/rg351v/) |  | [Power](https://retrododo.com/rg351v/) |
| RG353M | 17 | [PSP B](https://retrododo.com/rg353m/) | [Arcade B](https://www.reddit.com/r/RG353M/comments/18zye1l) |  |
| RG353P | 17 | [N64 A, Dreamcast B, PS1 A, PSP B](https://retrododo.com/anbernic-rg353p/) |  | [Power](https://retrododo.com/anbernic-rg353p/) |
| RG353PS | 17 | [DS B](https://www.timeextension.com/news/2023/06/review-anbernic-rg353ps-decent-emulation-for-under-usd100) |  | [Software](https://www.timeextension.com/news/2023/06/review-anbernic-rg353ps-decent-emulation-for-under-usd100) |
| RG353V | 17 |  |  |  |
| RG353VS | 17 |  |  |  |
| RG35XX | 17 |  |  |  |
| RG35XX (2024) | 17 | [PSP C](https://retrohandhelds.gg/anbernic-rg35xx-2024-review/) |  |  |
| RG35XX H | 17 | [Dreamcast C, PSP C, PS1 B](https://www.timeextension.com/reviews/anbernic-rg35xx-h-third-times-a-charm) |  |  |
| RG35XX Plus | 17 | [Dreamcast B](https://retrododo.com/anbernic-rg35xx-plus-review/) | [Sega CD B](https://www.reddit.com/r/RG35XX_Plus/comments/1q0bns3/dont_starve_working_on_the_plus/) | [Software](https://retrododo.com/anbernic-rg35xx-plus-review/) |
| RG35XX Pro | 17 |  |  | [Software](https://retrohandhelds.gg/anbernic-rg35xx-pro-review/) |
| RG35XX SP | 17 | [SNES A, Genesis A](https://www.timeextension.com/reviews/anbernic-rg35xx-sp-superb-gba-sp-clone-thats-worth-every-penny-at-usd70) |  | [Software](https://github.com/knulli-cfw/distribution/issues/226), [Software](https://github.com/knulli-cfw/distribution/issues/115), [Power](https://www.timeextension.com/reviews/anbernic-rg35xx-sp-superb-gba-sp-clone-thats-worth-every-penny-at-usd70) |
| RG405M | 17 | [GameCube C, PS2 C](https://retrohandhelds.gg/rh-reviews-the-anbernic-rg405m/) |  |  |
| RG405V | 17 |  |  |  |
| RG406H | 17 | [GameCube B](https://retrohandhelds.gg/anbernic-rg406h-review/) |  | [Power](https://retrohandhelds.gg/anbernic-rg406h-review/) |
| RG406V | 17 |  | [Vita C, GameCube B, PS2 B](https://www.reddit.com/r/ANBERNIC/comments/1hvrrnk/406v_experience_from_the_first_two_weeks_and/) | [Software](https://retrohandhelds.gg/anbernic-rg406v-review/) |
| RG40XX H | 17 | [PSP C](https://retrododo.com/anbernic-rg40xx-h-review/) |  |  |
| RG40XX V | 17 | [Dreamcast B, N64 B](https://retrododo.com/anbernic-rg40xx-v-review/) |  |  |
| RG505 | 17 |  |  |  |
| RG552 | 17 |  |  | [Power](https://retrohandhelds.gg/rh-reviews-the-anbernic-rg552/) |
| RG556 | 17 | [NES A, SNES A, N64 A, PS1 A, Dreamcast A](https://retrododo.com/anbernic-rg556-review/), [Vita C](https://www.youtube.com/watch?v=t_CLMisO1zI) |  |  |
| WIN600 3020e 8GB/128GB | 17 |  |  |  |
| WIN600 3050e 16GB/1024GB | 17 |  |  |  |
| WIN600 3050e 8GB/256GB | 17 |  |  | [Power](https://retrohandhelds.gg/rh-reviews-the-anbernic-win600/) |

</details>

<details>
<summary>ASUS ROG (6)</summary>

| Model | Chart | Review | Owner | Sessions |
| --- | ---: | --- | --- | --- |
| ROG Ally X 1TB | 17 |  |  | [Power](https://www.notebookcheck.net/Asus-ROG-Ally-X-Review-The-best-gaming-handheld-thanks-to-faster-RAM-and-a-huge-80-Wh-battery.865721.0.html) |
| ROG Ally Z1 512GB | 0 | [PC C](https://www.laptopmag.com/reviews/asus-rog-ally-z1) |  |  |
| ROG Ally Z1 Extreme 512GB | 17 |  |  | [Power](https://www.notebookcheck.net/Asus-ROG-Ally-Z1-Extreme-Review-Gaming-handheld-with-120-Hz-display-and-AMD-Zen4.716680.0.html) |
| ROG Xbox Ally RC73YA | 17 |  |  |  |
| ROG Xbox Ally X RC73XA | 17 |  | [Xbox D](https://www.reddit.com/r/ROGAllyX/comments/1x2btf5/xbox_rog_ally_x_and_xemu/) | [Power](https://www.notebookcheck.net/Full-screen-Xbox-experience-for-gaming-handhelds-Asus-ROG-Xbox-Ally-X-review.1139045.0.html) |
| ROG Xbox Ally X20 RC74XA | 17 |  |  | [Power](https://www.notebookcheck.net/A-stunning-OLED-screen-Asus-ROG-Xbox-Ally-X20-Gaming-Handheld-Review.1425337.0.html) |

</details>

<details>
<summary>AYANEO (41)</summary>

| Model | Chart | Review | Owner | Sessions |
| --- | ---: | --- | --- | --- |
| 2 | 17 |  | [Xbox B](https://www.reddit.com/r/ayaneo/comments/1162j4b) |  |
| 2S | 17 |  |  | [Power](https://www.tomsguide.com/reviews/ayaneo-2s) |
| 3 | 17 |  |  |  |
| Air | 17 |  |  | [Power](https://www.gadgetbytenepal.com/ayaneo-air-review/) |
| Air 1S | 0 |  | [PC B](https://www.reddit.com/r/Handhelds/comments/1jlsz4s) |  |
| Air Plus | 17 |  |  |  |
| Flip 1S DS | 17 | [PC B](https://www.geeky-gadgets.com/ayaneo-flip-1s-ds-dual-screen-console/) |  | [Power](https://www.geeky-gadgets.com/ayaneo-flip-1s-ds-dual-screen-console/) |
| Flip 1S KB | 0 |  |  |  |
| Flip DS | 17 | [DS B, 3DS B](https://www.timeextension.com/reviews/ayaneo-flip-ds-a-great-but-costly-way-to-play-3ds-and-wii-u-in-2024) | [3DS B, DS C](https://www.reddit.com/r/ayaneo/comments/1ctc8qz) |  |
| Flip KB | 17 | [PC C](https://www.notebookcheck.net/Ayaneo-Flip-KB-review-handheld-console-with-great-functionality-powered-by-the-less-efficient-AMD-Ryzen-7-8840U.902381.0.html) |  |  |
| Geek | 0 | [PC B](https://gizmodo.com/ayaneo-geek-steam-deck-amd-ryzen-6800u-handheld-gaming-1850238859/) |  | [Power](https://gizmodo.com/ayaneo-geek-steam-deck-amd-ryzen-6800u-handheld-gaming-1850238859/) |
| Geek 1S | 17 |  |  |  |
| KONKR FIT HX 370 | 17 |  |  |  |
| KONKR FIT HX 470 | 0 |  | [PC B](https://www.reddit.com/r/ayaneo/comments/1ujlxug/ayaneo_konkr_fit_vs_onexplayer_f1_pro/) |  |
| KONKR Pocket Advance 3GB/32GB | 17 |  |  |  |
| KONKR Pocket Advance 4GB/64GB | 17 |  |  |  |
| KONKR Pocket FIT Elite 8GB/128GB | 17 |  |  |  |
| KONKR Pocket FIT G3 8GB/128GB | 17 |  |  |  |
| Kun | 17 |  |  | [Power](https://www.pcgamer.com/hardware/handheld-gaming-pcs/ayaneo-kun-review/) |
| Next | 17 |  |  |  |
| NEXT 2 AI 385 32GB | 0 |  |  |  |
| NEXT 2 AI 395 128GB | 17 |  |  |  |
| NEXT 2 AI 395 64GB | 17 |  |  |  |
| Next Pro | 17 |  |  |  |
| Pocket ACE | 17 | [SNES A](https://www.androidauthority.com/ayaneo-pocket-ace-review-3563152/) |  | [Power](https://www.androidauthority.com/ayaneo-pocket-ace-review-3563152/) |
| Pocket Air | 17 | [PS2 B](https://www.timeextension.com/reviews/ayaneo-pocket-air-the-new-handheld-emulation-king) |  |  |
| Pocket AIR Mini 3GB/32GB | 17 | [PS1 A](https://retrohandhelds.gg/ayaneo-pocket-air-mini-first-impressions) |  |  |
| Pocket AIR Mini 4GB/64GB | 17 |  |  |  |
| Pocket DMG 8GB/128GB | 16 | [GameCube A, PS2 A](https://retrododo.com/ayaneo-pocket-dmg-review/) |  | [Power](https://retrododo.com/ayaneo-pocket-dmg-review/) |
| Pocket DS 8GB/128GB | 17 | [PS2 B, GameCube B, Dreamcast B](https://www.timeextension.com/reviews/ayaneo-pocket-ds-dual-screen-gaming-comes-to-android) |  |  |
| Pocket EVO | 16 |  |  |  |
| Pocket Micro | 17 | [GameCube B, PS2 C](https://retrohandhelds.gg/ayaneo-pocket-micro-review) |  | [Software](https://www.reddit.com/r/ayaneo/comments/1tiinr4/ayaneo_pocket_micro_thoughts/) |
| Pocket MICRO 2 12GB/128GB | 17 |  |  |  |
| Pocket MICRO 2 6GB/128GB | 17 | [GameCube B, PS2 B](https://retrohandhelds.gg/ayaneo-pocket-micro-2-review) | [PS2 B](https://www.reddit.com/r/SBCGaming/comments/1yhwi1v/pocket_micro_2_the_best/) | [Software](https://www.reddit.com/r/SBCGaming/comments/1yhwi1v/pocket_micro_2_the_best/) |
| Pocket MICRO 2 8GB/256GB | 17 |  |  |  |
| Pocket S | 16 |  |  |  |
| Pocket S Mini | 17 |  |  |  |
| Pocket S2 | 17 |  |  | [Power](https://www.notebookcheck.net/Ayaneo-Pocket-S2-survives-100-hour-stress-test-here-s-what-happened-to-thermals-and-wear.1061933.0.html) |
| Pocket S2 Pro | 0 | [Switch B](https://www.androidauthority.com/ayaneo-pocket-s2-pro-review-3581468/) |  | [Power](https://www.androidauthority.com/ayaneo-pocket-s2-pro-review-3581468/) |
| Pocket VERT 8GB/128GB | 15 | [PSP A, PS2 C, Switch D](https://retrohandhelds.gg/ayaneo-pocket-vert-review/) |  |  |
| Slide | 17 |  |  |  |

</details>

<details>
<summary>AYN (23)</summary>

| Model | Chart | Review | Owner | Sessions |
| --- | ---: | --- | --- | --- |
| Loki | 17 |  |  |  |
| Odin 2 Base | 17 | [GameCube A, PS2 A, Wii A](https://www.timeextension.com/reviews/ayn-odin-2-one-of-2023s-best-emulation-handhelds) | [Vita B, Wii B](https://www.reddit.com/r/OdinHandheld/comments/1syww84/about_the_odin_3/) | [Power](https://www.timeextension.com/reviews/ayn-odin-2-one-of-2023s-best-emulation-handhelds) |
| Odin 2 Max | 17 |  |  |  |
| Odin 2 Pro | 17 |  |  |  |
| Odin 3 Base | 17 |  | [Vita D, Wii C](https://www.reddit.com/r/OdinHandheld/comments/1syww84/about_the_odin_3/) |  |
| Odin 3 Max | 17 |  | [PS3 B](https://www.reddit.com/r/OdinHandheld/comments/1q7k4qn/testing_games_on_odin_3_max_part_2_this_time_ps3/) |  |
| Odin 3 Pro | 17 |  |  |  |
| Odin 3 Ultra | 17 |  |  | [Power](https://www.reddit.com/r/OdinHandheld/comments/1qmqng2/odin_3_charging_separation_doesnt_work/) |
| Odin Base | 16 |  |  |  |
| Odin Lite | 17 |  |  |  |
| Odin Pro | 16 |  | [GameCube B, PS2 B, Wii C](https://www.reddit.com/r/OdinHandheld/comments/1g6v1o4) |  |
| Odin2 Portal Base | 17 |  |  | [Power and Software](https://www.joeysretrohandhelds.com/reviews/ayn-odin-2-portal-review/) |
| Odin2 Portal Max | 17 |  |  |  |
| Odin2 Portal Pro | 17 |  |  |  |
| Odin3 Portal Base | 17 |  |  |  |
| Odin3 Portal Max 1TB | 17 |  |  |  |
| Odin3 Portal Max 512GB | 17 |  |  |  |
| Odin3 Portal Pro | 17 |  |  |  |
| Thor Base | 17 | [PS2 A, GameCube A, Wii A, 3DS A, PSP A, Switch C](https://www.joeysretrohandhelds.com/reviews/ayn-thor-review/) |  | [Power and Software](https://www.joeysretrohandhelds.com/reviews/ayn-thor-review/) |
| Thor Lite | 17 |  | [DS A, 3DS B, Switch C](https://www.reddit.com/r/AynThor/comments/1xntctr/the_lite_is_fine_actually/) |  |
| Thor Max 1TB | 17 |  |  |  |
| Thor Max 512GB | 17 |  |  |  |
| Thor Pro | 17 |  | [Xbox D](https://www.reddit.com/r/AynThor/comments/1rlph1u/tested_original_xbox_emulation_on_the_thor_so_you/) |  |

</details>

<details>
<summary>GPD (16)</summary>

| Model | Chart | Review | Owner | Sessions |
| --- | ---: | --- | --- | --- |
| WIN | 0 | [PC C](https://www.ultrabookreview.com/14380-gpd-win-review/) |  | [Power](https://www.ultrabookreview.com/14380-gpd-win-review/) |
| WIN 2 | 0 | [PC B](https://liliputing.com/gpd-win-2-handheld-gaming-pc-preview/) |  |  |
| WIN 3 | 17 |  |  | [Software](https://www.notebookcheck.net/GPD-Win-3-Review-The-Unofficial-Microsoft-Switch.514859.0.html) |
| WIN 4 | 17 |  |  |  |
| WIN 4 (2025) HX 370 | 17 |  |  |  |
| WIN 5 32GB/1TB | 17 |  |  |  |
| WIN Max | 17 |  |  | [Power](https://liliputing.com/gpd-win-max-keyboard-buttons-and-touchpad-review/) |
| WIN Max 2 | 17 |  |  | [Power](https://www.club386.com/gpd-win-max-2-review/) |
| WIN Max 2 (2025) HX 370 | 17 |  |  |  |
| WIN Max 3 128GB | 17 |  |  |  |
| WIN Mini | 17 |  |  |  |
| WIN Mini (2025) HX 370 | 17 |  |  |  |
| WIN Mini Ultra 32GB | 17 |  |  | [Power](https://techxreviews.com/gpd-win-mini-ultra-review/) |
| XD Plus | 17 |  |  |  |
| XP | 17 |  |  |  |
| XP Plus | 17 |  |  |  |

</details>

<details>
<summary>GameForce (2)</summary>

| Model | Chart | Review | Owner | Sessions |
| --- | ---: | --- | --- | --- |
| ACE | 17 | [GameCube B](https://retroready.nl/2024/03/05/gameforce-ace-review/) |  | [Software](https://www.reddit.com/r/SBCGaming/comments/1l0egdy/gameforce_ace_suuuuuuucks/) |
| Chi | 17 |  |  |  |

</details>

<details>
<summary>Logitech G (1)</summary>

| Model | Chart | Review | Owner | Sessions |
| --- | ---: | --- | --- | --- |
| G Cloud | 17 |  | [PSP B, PS2 B](https://www.reddit.com/r/SBCGaming/comments/123qx5f) | [Power](https://www.pcgamer.com/logitech-g-cloud-review-performance/) |

</details>

<details>
<summary>MSI (5)</summary>

| Model | Chart | Review | Owner | Sessions |
| --- | ---: | --- | --- | --- |
| Claw 7 AI+ 512GB | 17 |  |  |  |
| Claw 8 AI+ A2VM-001US | 17 |  |  |  |
| Claw 8 EX AI+ CG3EM-024US | 17 |  |  | [Power](https://www.notebookcheck.net/Intel-s-Arc-G3-Extreme-changes-the-handheld-game-MSI-Claw-8-EX-AI-Review.1325574.0.html) |
| Claw 8 EX AI+ CG3M-072USY | 0 |  |  |  |
| Claw A8 BZ2EM-070US | 17 |  |  | [Power](https://www.notebookcheck.net/8-inch-gaming-handheld-now-also-with-AMD-MSI-Claw-A8-review.1185107.0.html) |

</details>

<details>
<summary>Miyoo (8)</summary>

| Model | Chart | Review | Owner | Sessions |
| --- | ---: | --- | --- | --- |
| A30 | 17 | [PS1 B, N64 D, Dreamcast D, PSP D](https://www.kelleherbros.com/blog/2025/10/22/miyoo-a30-review) |  |  |
| Flip | 17 | [PS1 A, N64 C, Dreamcast C](https://theretrojoypad.blogspot.com/2025/03/miyoo-mini-flip-review.html) |  | [Software](https://www.reddit.com/r/SBCGaming/comments/1huaq8v) |
| Flip V2 (64GB card) | 0 | [NES A, SNES A, GB / GBC / GBA A, PS1 A, N64 B, Dreamcast B](https://handheldgamingcommunity.com/miyooflipv2/) |  | [Power and Software](https://www.timeextension.com/reviews/miyoo-flip-v2-another-great-imitation-of-nintendos-iconic-gba-sp) |
| Mini | 17 |  |  |  |
| Mini Flip (64GB card) | 17 |  |  | [Power](https://retrododo.com/miyoo-mini-flip-review/) |
| Mini Plus | 17 | [Arcade A](https://gbatemp.net/review/miyoo-mini.2271/) | [GB / GBC / GBA B, SNES B, PS1 B](https://www.reddit.com/r/SBCGaming/comments/1ya2n9v/is_the_miyoo_mini_plus_still_good/) | [Power](https://gbatemp.net/review/miyoo-mini.2271/) |
| Mini Plus V3 | 0 | [NES A, SNES A, GB / GBC / GBA A, Genesis A, Arcade A, PS1 A](https://videogame-console-reviews.com/miyoo-mini-plus-v3-review-portable-retro-console-2025) |  |  |
| Mini V4 | 0 | [DS C](https://www.pocketablegaming.com/articles/miyoo/miyoo-mini-v4-review) |  |  |

</details>

<details>
<summary>Moqi (2)</summary>

| Model | Chart | Review | Owner | Sessions |
| --- | ---: | --- | --- | --- |
| i7 | 17 |  |  |  |
| i7S | 17 | [Arcade B](https://www.gsmarena.com/moqi_i7s-review-1952p4.php) |  |  |

</details>

<details>
<summary>ONEXPLAYER (18)</summary>

| Model | Chart | Review | Owner | Sessions |
| --- | ---: | --- | --- | --- |
| 2 | 17 |  |  |  |
| 2 Pro | 0 | [PC B](https://www.notebookcheck.net/OneXPlayer-2-Pro-gaming-handheld-tablet-or-detachable-in-review-multifaceted-device-with-strong-Ryzen-7.798258.0.html) |  |  |
| APEX 48GB | 0 |  |  |  |
| APEX Air | 0 |  |  |  |
| Mini | 17 |  |  |  |
| Mini Pro | 17 |  |  |  |
| OneXFly F1 Pro HX 370 | 17 |  |  |  |
| OneXPlayer 1S | 17 |  |  |  |
| OneXPlayer 3 G3 Extreme | 17 |  |  |  |
| ONEXSUGAR Sugar 1 | 16 |  |  | [Power](https://www.cgmagonline.com/review/hardware/onexsugar-sugar-1-handled/) |
| X1 | 17 |  |  | [Software](https://www.pcgamer.com/hardware/handheld-gaming-pcs/onexplayer-x1-review/) |
| X1 Air | 0 |  |  | [Power](https://www.pcgamer.com/hardware/handheld-gaming-pcs/onexplayer-x1-air-review/) |
| X1 Mini | 17 |  |  |  |
| X1 Pro | 17 |  |  |  |
| X1 Pro HX 470 | 0 |  |  |  |
| X2 Air 258V | 0 |  |  |  |
| X2 Mini G3 Extreme | 0 |  |  |  |
| X2 Mini Pro 48GB | 0 | [PC A](https://www.notebookcheck.net/OneXPlayer-X2-Mini-Pro-handheld-console-with-SteamOS-tested-in-AAA-games.1388362.0.html) |  |  |

</details>

<details>
<summary>Powkiddy (18)</summary>

| Model | Chart | Review | Owner | Sessions |
| --- | ---: | --- | --- | --- |
| RGB10 | 17 |  |  |  |
| RGB10 Max | 17 |  |  |  |
| RGB10 Max 2 | 17 |  |  |  |
| RGB10MAX3 Pro | 17 | [N64 A, Dreamcast A, PSP A](https://retrododo.com/powkiddy-rgb10max3-pro-review/) |  |  |
| RGB10X | 17 |  |  |  |
| RGB20 Pro | 17 | [SNES A](https://www.joeysretrohandhelds.com/reviews/powkiddy-rgb20-pro-review/) |  | [Software](https://www.reddit.com/r/SBCGaming/comments/1ji3n8t/rgb20_pro_battery_drain_when_off/) |
| RGB20S | 17 | [Dreamcast C, N64 C](https://www.timeextension.com/reviews/powkiddy-rgb20s-cheap-design-impressive-performance) |  |  |
| RGB20SX | 17 |  | [Dreamcast B, Saturn B, DS B](https://www.reddit.com/r/PowKiddy/comments/1s7m6y0/rgb20sx_and_darkos/) |  |
| RGB30 | 17 | [DS C, PSP C](https://www.timeextension.com/reviews/powkiddy-rgb30-a-usd90-analogue-pocket-rival-youd-better-believe-it) |  |  |
| Trimui Brick (Powkiddy listing) | 17 |  |  | [Software](https://retrohandhelds.gg/trimui-brick-review/) |
| V10 | 17 | [GB / GBC / GBA B](https://www.joeysretrohandhelds.com/reviews/powkiddy-v10-review/) |  |  |
| V20 | 17 |  |  |  |
| V90S | 17 | [PS1 A, PSP B, Dreamcast B, N64 B](https://techtactician.com/powkiddy-v90s-clamshell-handheld-hands-on-review/) |  |  |
| X18S | 17 | [N64 A, PSP A](https://retrododo.com/powkiddy-x18s/) |  | [Software](https://retrododo.com/powkiddy-x18s/) |
| X28 | 17 |  |  |  |
| X35H | 17 | [PS1 B, N64 C, Dreamcast C](https://www.timeextension.com/reviews/powkiddy-x35h-a-horizontal-emulation-handheld-that-struggles-to-stand-out) |  |  |
| X35S | 17 |  |  |  |
| X55 | 17 | [Dreamcast C, NES A, Genesis A](https://androidpctv.com/powkiddy-x55-review/) | [PSP C](https://www.reddit.com/r/SBCGaming/comments/1bfay9c) | [Power](https://androidpctv.com/powkiddy-x55-review/) |

</details>

<details>
<summary>Razer (2)</summary>

| Model | Chart | Review | Owner | Sessions |
| --- | ---: | --- | --- | --- |
| Edge 5G | 15 |  |  |  |
| Edge Wi-Fi | 0 | [Android B](https://www.notebookcheck.net/Razer-Edge-review-Small-tablet-that-transforms-into-a-gaming-handheld.828929.0.html) |  | [Power](https://www.notebookcheck.net/Razer-Edge-review-Small-tablet-that-transforms-into-a-gaming-handheld.828929.0.html) |

</details>

<details>
<summary>Retroid (23)</summary>

| Model | Chart | Review | Owner | Sessions |
| --- | ---: | --- | --- | --- |
| Pocket 2 | 17 | [Dreamcast C, DS B](https://retrogamecorps.com/2020/10/18/retroid-pocket-2-in-depth-review/) |  | [Software](https://retrogamecorps.com/2020/10/18/retroid-pocket-2-in-depth-review/) |
| Pocket 2+ | 17 | [GB / GBC / GBA A, PS1 A, SNES A](https://www.reviewed.com/gaming/content/retroid-pocket-2-plus-review) |  |  |
| Pocket 3 | 17 |  |  |  |
| Pocket 3+ | 17 | [PS2 C, GameCube C](https://www.reviewed.com/gaming/content/retroid-pocket-3-plus-review/) |  | [Power](https://www.reviewed.com/gaming/content/retroid-pocket-3-plus-review/) |
| Pocket 4 | 17 |  |  |  |
| Pocket 4 Pro | 17 | [PS2 B, GameCube B](https://retrododo.com/retroid-pocket-4-pro-review/) | [PS2 B, PS1 A, Dreamcast B, GameCube B](https://www.reddit.com/r/retroid/comments/1sg9t8m/rp4_pro_2_years_later/), [Vita D](https://www.reddit.com/r/vita3k/comments/1qwlzqq/vita3k_much_less_stable_on_rp4_pro/) |  |
| Pocket 5 | 17 | [3DS B, GameCube B, PS2 B, Wii U B, Switch C](https://www.joeysretrohandhelds.com/reviews/retroid-pocket-5-review/) | [Vita B](https://www.reddit.com/r/retroid/comments/1t5dyis/which_ps_vita_games_are_you_playing_which_work/) | [Power and Software](https://www.joeysretrohandhelds.com/reviews/retroid-pocket-5-review/) |
| Pocket 5 12GB/128GB | 0 |  | [Switch B](https://www.reddit.com/r/retroid/comments/1xtn1n0/retroid_pocket_5_or_6/) |  |
| Pocket 6 12GB/128GB | 17 |  | [Xbox D](https://www.reddit.com/r/retroid/comments/1r9b5qs/news_xemu_has_been_ported_to_android_x1_box/) |  |
| Pocket 6 8GB/128GB | 17 | [PS2 B](https://retrododo.com/retroid-pocket-6-review/) | [Vita C](https://www.reddit.com/r/retroid/comments/1u4s77x/vita3k_updated_uncharted_golden_abyss_playable/), [Vita C](https://www.reddit.com/r/retroid/comments/1rh5g9r/vita_on_rpg2_or_rp6/) | [Power](https://www.reddit.com/r/retroid/comments/1rrteye/rp6_charging_separation/), [Power](https://retrododo.com/retroid-pocket-6-review/) |
| Pocket Classic | 17 | [Dreamcast B, PSP B, DS B, GameCube C, PS2 C](https://www.androidauthority.com/retroid-pocket-classic-review-3557622/) |  | [Power](https://www.androidauthority.com/retroid-pocket-classic-review-3557622/) |
| Pocket Duo 8GB/128GB | 17 | [3DS B](https://retrododo.com/retroid-pocket-duo-review/) |  | [Power](https://retrododo.com/retroid-pocket-duo-review/) |
| Pocket Duo Lite 4GB/64GB | 17 | [3DS B](https://retrohandhelds.gg/retroid-pocket-duo-lite-review) | [DS B, 3DS B, PSP B, PS1 B, GB / GBC / GBA B](https://www.reddit.com/r/retroid/comments/1wuaia2/retroid_pocket_duo_lite/) |  |
| Pocket Duo Lite 6GB/128GB | 17 |  |  |  |
| Pocket Duo Lite Plus 8GB/128GB | 17 |  |  |  |
| Pocket Flip | 17 |  |  |  |
| Pocket Flip 2 | 17 | [GameCube B, PS2 B](https://www.joeysretrohandhelds.com/reviews/retroid-pocket-flip-2-review/) |  |  |
| Pocket Flip 2 12GB/128GB | 17 |  |  |  |
| Pocket G2 | 17 |  | [Vita B](https://www.reddit.com/r/retroid/comments/1rh5g9r/vita_on_rpg2_or_rp6/) |  |
| Pocket Mini | 17 | [Saturn B](https://retrohandhelds.gg/retroid-pocket-mini-a-linux-review) |  |  |
| Pocket Mini V2 | 17 |  | [Vita B, Wii B](https://www.reddit.com/r/OdinHandheld/comments/1syww84/about_the_odin_3/) |  |
| Pocket Nova 12GB/128GB | 17 |  |  |  |
| Pocket Nova 8GB/128GB | 17 | [PS2 A](https://www.timeextension.com/reviews/retroid-pocket-nova-the-new-retro-emulation-handheld-to-beat) |  | [Power](https://www.timeextension.com/reviews/retroid-pocket-nova-the-new-retro-emulation-handheld-to-beat) |

</details>

<details>
<summary>Valve (3)</summary>

| Model | Chart | Review | Owner | Sessions |
| --- | ---: | --- | --- | --- |
| Steam Deck LCD 256GB | 17 |  | [Xbox C](https://www.reddit.com/r/SteamDeck/comments/13mc1np/i_tested_a_bunch_of_xemu_og_xbox_games_on_steam/) | [Software](https://www.steamdeck.com/en/news/?p=19) |
| Steam Deck OLED 1TB | 17 |  |  | [Software](https://www.steamdeck.com/en/news/?p=19) |
| Steam Deck OLED 512GB | 17 |  |  | [Software](https://www.steamdeck.com/en/news/?p=19) |

</details>

<details>
<summary>ZPG (2)</summary>

| Model | Chart | Review | Owner | Sessions |
| --- | ---: | --- | --- | --- |
| A1 Unicorn | 17 |  |  |  |
| ZPG Pro | 17 |  |  |  |

</details>
