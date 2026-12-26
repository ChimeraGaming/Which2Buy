// Exact IDs only. Reports and test observations are display data, never scoring inputs.
(function () {
  const checkedOn = "2026-12-19";
  const byId = new Map();

  function record(ids, observation) {
    for (const id of ids) {
      if (byId.has(id)) throw new Error("Duplicate hardware observation for " + id);
      byId.set(id, { checkedOn, ...observation });
    }
  }

  // ANBERNIC
  record(["anbernic-rg353vs"], {
    fields: {
      wireless: "Wi-Fi 5, Bluetooth 4.2", expansion: "microSD up to 512GB", ramType: "LPDDR4",
      touchscreen: false, audio: "Single speaker", osFamily: "Linux",
      headphone: true
    },
    report: {
      note: "A used unit sometimes stalled during startup with dArkOS installed.",
      url: "https://www.reddit.com/r/SBCGaming/comments/1xmubm7/anbernic_rg_353vs_darkos_gripes/"
    }
  });

  record(["anbernic-cube"], {
    fields: {
      wireless: "Wi-Fi 5, Bluetooth 5.0", hallSticks: true, gyro: true,
      activeCooling: true, touchscreen: true, audio: "Dual speakers",
      expansion: "microSD up to 2TB", osVersion: 13, batteryMah: 5200,
      gpu: "Mali-G57", ramType: "LPDDR4X", storageSpec: "UFS 2.2",
      charging: "5V/2A", officialOta: true, analogTriggers: true,
      chipset: "Unisoc T820", ram: 8, storage: 128,
      screenSizeInches: 3.95, panelType: "IPS", screenWidthPx: 720,
      screenHeightPx: 720, weightGrams: 260, vibration: true,
      videoOut: true, osFamily: "Android", headphone: true
    },
    report: {
      note: "Some owners noticed darker corners on the display.",
      url: "https://www.reddit.com/r/SBCGaming/comments/1hh5hw4"
    }
  });

  record(["anbernic-cube-xx"], {
    fields: {
      wireless: "Wi-Fi 5, Bluetooth 4.2", expansion: "microSD up to 512GB", batteryMah: 3800,
      gpu: "Mali-G31 MP2", charging: "5V/1.5A", chipset: "H700",
      ram: 1, screenSizeInches: 3.95, panelType: "IPS",
      screenWidthPx: 720, screenHeightPx: 720, weightGrams: 246,
      vibration: true, videoOut: true, osFamily: "Linux"
    },
    report: {
      note: "One battery gauge reached zero with hours of play still left.",
      url: "https://www.reddit.com/r/ANBERNIC/comments/1q43alf/rg_cubexx_battery_misreporting/"
    }
  });

  record(["anbernic-rg-dds", "anbernic-rg-dds-12"], {
    fields: {
      wireless: "Wi-Fi 6, Bluetooth 5.4", gyro: true, activeCooling: true,
      audio: "Dual speakers", expansion: "microSD up to 2TB", osVersion: 16,
      charging: "27W", stickType: "Capacitive", hallSticks: false,
      gpu: "Adreno A22", officialOta: true, weightGrams: 424,
      osFamily: "Android", headphone: true
    },
    report: {
      note: "One owner found the grip comfortable for 3DS games but felt the extra weight next to the Pocket Duo.",
      url: "https://www.reddit.com/r/ANBERNIC/comments/1yon3o8/my_initial_thoughts_on_rg_dds_vs_the_retroid/"
    }
  });

  record(["anbernic-rg-slide"], {
    fields: {
      wireless: "Wi-Fi 5, Bluetooth 5.0", gyro: true, activeCooling: true,
      touchscreen: true, audio: "Dual speakers", expansion: "microSD up to 2TB",
      osVersion: 13, batteryMah: 5000, gpu: "Mali-G57",
      ramType: "LPDDR4X", storageSpec: "UFS 2.2", charging: "5V/2A",
      stickType: "Capacitive", hallSticks: false, officialOta: true,
      chipset: "Unisoc T820", ram: 8, storage: 128,
      screenSizeInches: 4.7, panelType: "LTPS", screenWidthPx: 1280,
      screenHeightPx: 960, weightGrams: 379, vibration: true,
      osFamily: "Android", headphone: true
    },
    report: {
      note: "An owner traced heavy standby power use to the Magicwallpaper app in Android battery settings.",
      url: "https://www.reddit.com/r/ANBERNIC/comments/1sniyxh/i_have_an_app_burning_through_the_battery_of_my/"
    }
  });

  record(["anbernic-rg-sp"], {
    fields: {
      wireless: "Wi-Fi 5, Bluetooth 4.2", expansion: "microSD up to 512GB", gpu: "Mali-G31 MP2",
      charging: "5V/1.5A", weightGrams: 168, vibration: true,
      videoOut: true, osFamily: "Linux"
    },
    report: {
      note: "Players disagreed about button feel. One found simultaneous presses awkward.",
      url: "https://www.reddit.com/r/ANBERNIC/comments/1vygqfs/how_are_the_rg_sp_face_buttons/"
    }
  });

  record(["anbernic-rg-vita"], {
    fields: {
      wireless: "Wi-Fi 5, Bluetooth 5.0", audio: "Dual speakers", osVersion: 12,
      gpu: "Mali-G52 MP2", hallSticks: true, gyro: true,
      expansion: "microSD up to 2TB", vibration: true, osFamily: "Android",
      headphone: true
    },
    report: {
      note: "One unit shut down while its battery gauge still showed about half a charge.",
      url: "https://www.reddit.com/r/ANBERNIC/comments/1vbyrzw/anbernic_rg_vita_battery_issues/"
    }
  });

  record(["anbernic-rg28xx"], {
    fields: {
      expansion: "microSD up to 512GB", gpu: "Mali-G31 MP2", charging: "5V/2A",
      weightGrams: 125, vibration: true, videoOut: true,
      osFamily: "Linux"
    },
    report: {
      note: "An owner liked the pocket size and battery life.",
      url: "https://www.reddit.com/r/ANBERNIC/comments/1wmf57k/new_rg28xx_owner/"
    }
  });

  record(["anbernic-rg34xx"], {
    fields: {
      wireless: "Wi-Fi 5, Bluetooth 4.2", expansion: "microSD up to 512GB", batteryMah: 3500,
      gpu: "Mali-G31 MP2", charging: "5V/1.5A", chipset: "H700",
      ram: 1, screenSizeInches: 3.4, panelType: "IPS",
      screenWidthPx: 720, screenHeightPx: 480, weightGrams: 188,
      vibration: true, videoOut: true, osFamily: "Linux"
    },
    report: {
      note: "A buyer reported display faults on two units.",
      url: "https://www.reddit.com/r/SBCGaming/comments/1iboixu"
    }
  });

  record(["anbernic-rg34xxsp"], {
    fields: {
      wireless: "Wi-Fi 5, Bluetooth 4.2", expansion: "microSD up to 512GB", gpu: "Mali-G31 MP2",
      charging: "5V/1.5A", chipset: "H700", ram: 1,
      screenSizeInches: 3.4, panelType: "IPS", screenWidthPx: 720,
      screenHeightPx: 480, weightGrams: 178, vibration: true,
      videoOut: true, osFamily: "Linux"
    },
    report: {
      note: "One owner noticed a dim upper corner after three months.",
      url: "https://www.reddit.com/r/ANBERNIC/comments/1qqckcf/rg34xxsp_screen_issues/"
    }
  });

  record(["anbernic-rg35"], {
    fields: {
      headphone: true, wireless: "External Wi-Fi adapter",
      expansion: "microSD up to 256GB", gpu: "Mali-G31 MP2", weightGrams: 191,
      vibration: true, osFamily: "Linux"
    },
    report: {
      note: "A user found the buttons snug with little play.",
      url: "https://www.reddit.com/r/ANBERNIC/comments/1whe63c/the_rg_35_in_case_you_were_curious/"
    }
  });

  record(["anbernic-rg353ps"], {
    fields: {
      wireless: "Wi-Fi 5, Bluetooth 4.2", audio: "Dual speakers", expansion: "microSD up to 512GB",
      ramType: "LPDDR4", osFamily: "Linux", headphone: true
    },
    report: {
      note: "One owner preferred a six-button handheld for their games.",
      url: "https://www.reddit.com/r/ANBERNIC/comments/1dw11i2"
    }
  });

  record(["anbernic-rg35xx-2024"], {
    fields: {
      expansion: "microSD up to 512GB", gpu: "Mali-G31 MP2", charging: "5V/1.5A",
      weightGrams: 186, vibration: true, videoOut: true,
      osFamily: "Linux"
    },
    report: {
      note: "One owner saw intermittent startup hangs and pixelated output.",
      url: "https://www.reddit.com/r/SBCGaming/comments/1hglk0y"
    }
  });

  record(["anbernic-rg35xx-h"], {
    fields: {
      wireless: "Wi-Fi 5, Bluetooth 4.2", expansion: "microSD up to 512GB", batteryMah: 3300,
      gpu: "Mali-G31 MP2", charging: "5V/1.5A", chipset: "H700",
      ram: 1, screenSizeInches: 3.5, panelType: "IPS",
      screenWidthPx: 640, screenHeightPx: 480, weightGrams: 180,
      vibration: true, videoOut: true, osFamily: "Linux"
    },
    report: {
      note: "A previously working unit stopped booting. The cause was unclear.",
      url: "https://www.reddit.com/r/ANBERNIC/comments/1v7atiy/need_advice_on_rg35xx_h/"
    }
  });

  record(["anbernic-rg35xx-pro"], {
    fields: {
      wireless: "Wi-Fi 5, Bluetooth 4.2", expansion: "microSD up to 512GB", gpu: "Mali-G31 MP2",
      charging: "5V/1.5A", weightGrams: 191, vibration: true,
      videoOut: true, osFamily: "Linux"
    },
    report: {
      note: "A player described using the Pro as a daily handheld over an extended period.",
      url: "https://www.reddit.com/r/SBCGaming/comments/1ylw6nk/two_years_in_and_the_rg35xx_pro_is_still_my_daily/"
    }
  });

  record(["anbernic-rg35xx-sp"], {
    fields: {
      wireless: "Wi-Fi 5, Bluetooth 4.2", expansion: "microSD up to 512GB", batteryMah: 3300,
      gpu: "Mali-G31 MP2", charging: "5V/1.5A", chipset: "H700",
      ram: 1, screenSizeInches: 3.5, panelType: "IPS",
      screenWidthPx: 640, screenHeightPx: 480, weightGrams: 192,
      vibration: true, videoOut: true, osFamily: "Linux"
    },
    report: {
      note: "A daily user reported four months without hinge or battery issues.",
      url: "https://www.reddit.com/r/ANBERNIC/comments/1s9gbzg/guys_should_i_buy_rg35xxsp/"
    }
  });

  record(["anbernic-rg405m"], {
    fields: {
      wireless: "Wi-Fi 5, Bluetooth 5.0", hallSticks: true, gyro: true,
      expansion: "microSD up to 2TB", osVersion: 12, ramType: "LPDDR4X",
      gpu: "Mali-G52", storageSpec: "eMMC", weightGrams: 260,
      officialOta: true, vibration: true, osFamily: "Android",
      headphone: true
    },
    report: {
      note: "One unit switched off within seconds when unplugged despite showing a full charge.",
      url: "https://www.reddit.com/r/ANBERNIC/comments/1r4audp/more_rg405m_issues/"
    }
  });

  record(["anbernic-rg405v"], {
    fields: {
      wireless: "Wi-Fi 5, Bluetooth 5.0", hallSticks: true, gyro: true,
      expansion: "microSD up to 2TB", osVersion: 12, ramType: "LPDDR4X",
      gpu: "Mali-G52", storageSpec: "eMMC", activeCooling: true,
      officialOta: true, weightGrams: 282, vibration: true,
      osFamily: "Android", headphone: true
    },
    report: {
      note: "One owner lost touch response along the right edge.",
      url: "https://www.reddit.com/r/ANBERNIC/comments/1d9ey9i"
    }
  });

  record(["anbernic-rg406v"], {
    fields: {
      wireless: "Wi-Fi 5, Bluetooth 5.0", hallSticks: true, gyro: true,
      activeCooling: true, touchscreen: true, audio: "Dual speakers",
      expansion: "microSD up to 2TB", osVersion: 13, gpu: "Mali-G57",
      ramType: "LPDDR4X", storageSpec: "UFS 2.2", charging: "5V/2A",
      officialOta: true, chipset: "Unisoc T820", ram: 8,
      storage: 128, screenSizeInches: 4, panelType: "IPS",
      screenWidthPx: 960, screenHeightPx: 720, weightGrams: 289,
      vibration: true, osFamily: "Android", headphone: true
    },
    test: {
      name: "Retro Handhelds",
      note: "GameCube in Dolphin ran for 8 hours 13 minutes with Wi-Fi on, full brightness and normal CPU mode.",
      url: "https://retrohandhelds.gg/anbernic-rg406v-review/"
    },
    report: {
      note: "Users described visible LCD ripples under normal finger pressure.",
      url: "https://www.reddit.com/r/ANBERNIC/comments/1hpxr6y/rg406v_lcd_touch_issue_quick_fix/"
    }
  });

  record(["anbernic-rg40xx-h"], {
    fields: {
      wireless: "Wi-Fi 5, Bluetooth 4.2", expansion: "microSD up to 512GB", batteryMah: 3200,
      gpu: "Mali-G31 MP2", charging: "5V/1.5A", chipset: "H700",
      ram: 1, screenSizeInches: 4, panelType: "IPS",
      screenWidthPx: 640, screenHeightPx: 480, weightGrams: 208,
      vibration: true, videoOut: true, osFamily: "Linux"
    },
    report: {
      note: "A user disliked the D-pad feel and reported difficulty charging.",
      url: "https://www.reddit.com/r/ANBERNIC/comments/1slwciz/is_the_rg40xx_h_worth_for_around_70/"
    }
  });

  record(["anbernic-rg40xx-v"], {
    fields: {
      wireless: "Wi-Fi 5, Bluetooth 4.2", expansion: "microSD up to 512GB", batteryMah: 3200,
      gpu: "Mali-G31 MP2", charging: "5V/1.5A", chipset: "H700",
      ram: 1, screenSizeInches: 4, panelType: "IPS",
      screenWidthPx: 640, screenHeightPx: 480, weightGrams: 216,
      vibration: true, videoOut: true, osFamily: "Linux"
    },
    report: {
      note: "An owner moving from the 35XX appreciated the larger display.",
      url: "https://www.reddit.com/r/ANBERNIC/comments/1icha8r/upgraded_to_the_40xxv_from_the_35xx_what_a_crazy/"
    }
  });

  record(["anbernic-rg476h"], {
    fields: {
      wireless: "Wi-Fi 5, Bluetooth 5.0", hallSticks: true, gyro: true,
      activeCooling: true, touchscreen: true, audio: "Dual speakers",
      expansion: "microSD up to 2TB", osVersion: 13, gpu: "Mali-G57",
      ramType: "LPDDR4X", storageSpec: "UFS 2.2", charging: "5V/2A",
      officialOta: true, analogTriggers: true, weightGrams: 290,
      vibration: true, osFamily: "Android", headphone: true
    },
    report: {
      note: "A month-old unit intermittently failed to recognize a charger until reset.",
      url: "https://www.reddit.com/r/ANBERNIC/comments/1t0u2ig/rg476h_wont_charge_unless_reset/"
    }
  });

  record(["anbernic-rg477m", "anbernic-rg477m-8"], {
    fields: {
      wireless: "Wi-Fi 6E, Bluetooth 5.3", hallSticks: true, gyro: true,
      activeCooling: true, touchscreen: true, audio: "Dual speakers",
      expansion: "microSD up to 2TB", osVersion: 14, charging: "27W",
      gpu: "Mali-G615 MC6", officialOta: true, weightGrams: 354,
      vibration: true, osFamily: "Android"
    },
    report: {
      note: "One owner wanted longer battery life between charges.",
      url: "https://www.reddit.com/r/ANBERNIC/comments/1rd7v69/could_i_get_some_feedback_from_477m/"
    }
  });

  record(["anbernic-rg477v", "anbernic-rg477v-12"], {
    fields: {
      wireless: "Wi-Fi 6E, Bluetooth 5.3", hallSticks: true, gyro: true,
      activeCooling: true, touchscreen: true, audio: "Dual speakers",
      expansion: "microSD up to 2TB", osVersion: 14, gpu: "Mali-G615 MC6",
      officialOta: true, weightGrams: 334, vibration: true,
      osFamily: "Android"
    },
    report: {
      note: "An owner liked the elevated display for playing in bed.",
      url: "https://www.reddit.com/r/SBCGaming/comments/1q1aq3e/anbernic_rg_477v_first_impressions/"
    }
  });

  record(["anbernic-rg556"], {
    fields: {
      wireless: "Wi-Fi 5, Bluetooth 5.0", hallSticks: true, gyro: true,
      activeCooling: true, audio: "Dual speakers", expansion: "microSD up to 2TB",
      osVersion: 13, batteryMah: 5500, gpu: "Mali-G57",
      ramType: "LPDDR4X", storageSpec: "UFS 2.2", charging: "5V/2A",
      officialOta: true, analogTriggers: true, chipset: "Unisoc T820",
      ram: 8, storage: 128, screenSizeInches: 5.48,
      panelType: "AMOLED", screenWidthPx: 1920, screenHeightPx: 1080,
      weightGrams: 331, vibration: true, osFamily: "Android",
      headphone: true
    },
    report: {
      note: "One buyer reported a battery issue and contacted support for a replacement.",
      url: "https://www.reddit.com/r/RG556/comments/1j7k8qn"
    }
  });

  record(["anbernic-rg557", "anbernic-rg557-8"], {
    fields: {
      wireless: "Wi-Fi 6E, Bluetooth 5.3", gyro: true, activeCooling: true,
      audio: "Dual speakers", expansion: "microSD up to 2TB", osVersion: 14,
      batteryMah: 5500, gpu: "Mali-G615 MC6", videoOut: true,
      officialOta: true, analogTriggers: true, weightGrams: 347,
      vibration: true, osFamily: "Android", screenSizeInches: 5.48,
      panelType: "AMOLED", screenWidthPx: 1920, screenHeightPx: 1080,
      stickType: "Capacitive", hallSticks: false, charging: "27W"
    },
    report: {
      note: "An owner noticed warmer colors on automatic display settings after an update.",
      url: "https://www.reddit.com/r/ANBERNIC/comments/1u6mqlm/rg_557_latest_update_problem/"
    }
  });

  record(["anbernic-rg55g1", "anbernic-rg55g1-8"], {
    fields: {
      wireless: "Wi-Fi 5, Bluetooth 5.0", hallSticks: true, gyro: true,
      activeCooling: true, touchscreen: true, expansion: "microSD up to 2TB",
      osVersion: 14, gpu: "Adreno A12", officialOta: true,
      analogTriggers: true, weightGrams: 339, vibration: true,
      osFamily: "Android"
    },
    report: {
      note: "One owner reported playable F-Zero GX performance. Settings may affect results.",
      url: "https://www.reddit.com/r/ANBERNIC/comments/1yiubhf/the_rg55g1_is_honestly_quite_underrated_mini/"
    }
  });

  // AYANEO
  record(["ayaneo-pocket-ds"], {
    source: "AYANEO",
    url: "https://ayaneo.com/article/892",
    fields: {
      gpu: "Adreno A32", screenSizeInches: 7, panelType: "OLED",
      screenWidthPx: 1920, screenHeightPx: 1080, secondaryScreenSizeInches: 5,
      secondaryPanelType: "LCD", refreshRateHz: 165, activeCooling: true,
      batteryMah: 8000, chipset: "Snapdragon G3x Gen 2", stickType: "TMR",
      hallSticks: false, analogTriggers: true, wireless: "Wi-Fi, Bluetooth 5.3",
      osFamily: "Android"
    },
    retailTest: {
      name: "AYANEO Global",
      note: "A continuous AnTuTu run lasted 2 hours 17 minutes with both screens at full brightness, maximum performance and fans at full speed.",
      url: "https://ayaneo.co/blog/ayaneo-pocket-ds-review/"
    },
    report: {
      note: "After a firmware update, one user saw the upper display start upside down before correcting itself.",
      url: "https://www.reddit.com/r/ayaneo/comments/1wy2uue/do_not_update_pocket_ds_firmware/"
    }
  });

  record(["ayaneo-pocket-s"], {
    source: "AYANEO",
    url: "https://www.ayaneo.com/product/AYANEO-Pocket-S.html",
    fields: {
      screenSizeInches: 6, panelType: "IPS", screenWidthPx: 1920,
      screenHeightPx: 1080, batteryMah: 6000, osVersion: 13,
      storageSpec: "UFS 3.1", ramType: "LPDDR5X", weightGrams: 350,
      activeCooling: true, hallSticks: true, analogTriggers: true,
      chipset: "Snapdragon G3x Gen 2", osFamily: "Android"
    },
    report: {
      note: "A new unit lost input from its sticks, face buttons and shoulder buttons.",
      url: "https://www.reddit.com/r/ayaneo/comments/1jfjt1t/ayaneo_pocket_s_controller_issue/"
    }
  });

  record(["ayaneo-pocket-vert"], {
    source: "AYANEO",
    url: "https://store.ayaneo.com/article/908",
    fields: {
      gpu: "Adreno 730", screenSizeInches: 3.5, panelType: "LCD",
      screenWidthPx: 1600, screenHeightPx: 1440, batteryMah: 6000,
      activeCooling: true, controls: "Dual-mode touchpad", chipset: "Snapdragon 8+ Gen 1"
    },
    report: {
      note: "A SNES player praised screen brightness and time between charges.",
      url: "https://www.reddit.com/r/snes/comments/1x0nvba/favorite_snes_emulator_ayaneo_pocket_vert/"
    }
  });

  // AYN
  record(["ayn-odin3-portal-1024", "ayn-odin3-portal-128", "ayn-odin3-portal-256", "ayn-odin3-portal-512"], {
    source: "Retro Handhelds",
    url: "https://retrohandhelds.gg/ayn-odin-3-portal-first-impressions/",
    fields: {
      charging: "60W", screenWidthPx: 1920, screenHeightPx: 1080
    },
    report: {
      note: "A Max 16GB/512GB owner reported freezes and shutdowns during setup. The report covers one unit.",
      url: "https://www.reddit.com/r/OdinHandheld/comments/1ymca8s/odin_3_portal_max_died_within_24_hours_random/"
    }
  });

  record(["odin2-base", "odin2-pro", "odin2-max"], {
    source: "GamesRadar+",
    url: "https://www.gamesradar.com/ayn-odin-2-review/",
    fields: {
      chipset: "Snapdragon 8 Gen 2", batteryMah: 8000, screenSizeInches: 6,
      panelType: "IPS", touchscreen: true
    },
    report: {
      note: "An owner found the sticks small and soft after ten months with the handheld.",
      url: "https://www.reddit.com/r/EmulationOnAndroid/comments/1ktrd9h"
    }
  });

  record(["odin2-portal-base", "odin2-portal-pro", "odin2-portal-max"], {
    source: "Odin2 Portal manual",
    url: "https://m.media-amazon.com/images/I/B17SFVP84IL.pdf#page=1",
    fields: {
      wireless: "Wi-Fi 7, Bluetooth 5.3", batteryMah: 8000, weightGrams: 430,
      chipset: "Snapdragon 8 Gen 2", gpu: "Adreno 740", activeCooling: true,
      charging: "27W", videoOut: true, headphone: true,
      expansion: "microSD", osFamily: "Android", osVersion: 13
    },
    report: {
      note: "A user liked the balance of size and usability after setting up their launcher.",
      url: "https://www.reddit.com/r/OdinHandheld/comments/1tkbp3m/the_odin_2_portal_finally_cured_my_handheld/"
    }
  });

  record(["odin3-base", "odin3-pro", "odin3-max"], {
    fields: {
      touchscreen: true, hallSticks: true, batteryMah: 8000,
      osVersion: 15, screenSizeInches: 6, panelType: "AMOLED",
      refreshRateHz: 120, storageSpec: "UFS 3.1", weightGrams: 390,
      chipset: "Dragonwing Q8", screenWidthPx: 1920, screenHeightPx: 1080,
      osFamily: "Android"
    },
    retailTest: {
      name: "DROIX",
      note: "An Odin 3 review unit ran AnTuTu for 2 hours 25 minutes at full brightness in high performance mode. The review uses a different processor name from the current store listing.",
      url: "https://droix.net/blogs/en-gb/ayn-odin3-review/"
    },
    report: {
      note: "An owner investigated fan noise under load and reported warm screen surfaces.",
      url: "https://www.reddit.com/r/SBCGaming/comments/1q409nr/odin_3_fan_loudness_technical_analysis/"
    }
  });

  record(["thor-lite", "thor-base", "thor-pro", "thor-max-512", "thor-max"], {
    fields: {
      screenSizeInches: 6, panelType: "AMOLED", secondaryScreenSizeInches: 3.92,
      secondaryPanelType: "AMOLED", touchscreen: true, batteryMah: 6000,
      hallSticks: true, storageSpec: "UFS 3.1", osVersion: 13,
      osFamily: "Android", screenWidthPx: 1920, screenHeightPx: 1080
    },
    retailTest: {
      name: "DROIX",
      note: "A Thor review unit lasted 3 hours 10 minutes looping AnTuTu with both screens at full brightness. Runtime varies by chipset and settings.",
      url: "https://droix.net/blogs/en-ie/ayn-thor-handheld-review/"
    },
    report: {
      note: "A batch three owner reported slight screen movement and warmth during light play.",
      url: "https://www.reddit.com/r/AynThor/comments/1wil4d8/for_pure_interest_how_many_people_had_problems/"
    }
  });

  // MIYOO
  record(["miyoo-mini-plus"], {
    source: "Controller Nerds",
    url: "https://www.controllernerds.co.uk/reviews/hardware/miyoo-mini-plus-review/",
    fields: {
      ram: 0.125, screenSizeInches: 3.5, panelType: "IPS",
      screenWidthPx: 640, screenHeightPx: 480, batteryMah: 3000,
      controls: "D-pad and ABXY", wireless: "Wi-Fi, no Bluetooth"
    },
    test: {
      name: "GBAtemp",
      note: "The Mini Plus review also lists 128 MB of RAM. Miyoo lists NES, SNES and GBA support on its product page.",
      url: "https://gbatemp.net/review/miyoo-mini.2271/"
    },
    report: {
      note: "A previous owner especially liked the screen for older games.",
      url: "https://www.reddit.com/r/SBCGaming/comments/1ya2n9v/is_the_miyoo_mini_plus_still_good/"
    }
  });

  // POWKIDDY
  record(["powkiddy-rgb10x"], {
    fields: {
      gpu: "Mali-G31", ramType: "DDR3L", audio: "2W speaker",
      chipset: "Quad-core Cortex-A53", charging: "5V/2A", expansion: "microSD up to 256GB",
      osFamily: "Linux", screenSizeInches: 3.5, screenWidthPx: 640,
      screenHeightPx: 480, ram: 1, batteryMah: 2800,
      headphone: true, panelType: "IPS"
    },
    report: {
      note: "A buyer reported a display failure after just over a week.",
      url: "https://www.reddit.com/r/PowKiddy/comments/1tchyp3/rgb10x_screen_help/"
    }
  });

  record(["powkiddy-rgb20-pro"], {
    fields: {
      charging: "5V/2A", expansion: "microSD up to 256GB", ramType: "LPDDR4",
      wireless: "2.4 GHz Wi-Fi, Bluetooth", audio: "1W speaker", osFamily: "Linux",
      screenSizeInches: 3.2, screenWidthPx: 1024, screenHeightPx: 768,
      ram: 1, batteryMah: 5000, headphone: true,
      panelType: "IPS", chipset: "ARM quad-core 1.8GHz"
    },
    report: {
      note: "One user noticed charge loss over a week on two units running different operating systems.",
      url: "https://www.reddit.com/r/SBCGaming/comments/1ji3n8t/rgb20_pro_battery_drain_when_off/"
    }
  });

  record(["powkiddy-rgb20s"], {
    source: "Powkiddy Australia",
    url: "https://powkiddy.com.au/product/powkiddy-rgb20s-compact-retro-gaming-console/",
    fields: {
      gpu: "Mali-G31", controls: "Dual joysticks", screenSizeInches: 3.5,
      panelType: "IPS", chipset: "RK3326", batteryMah: 3500,
      ramType: "LPDDR4", ram: 1, screenWidthPx: 640,
      screenHeightPx: 480, weightGrams: 240, headphone: true,
      expansion: "Two microSD slots, 256GB each"
    },
    report: {
      note: "A returned unit had left stick drift and a corrupted system card.",
      url: "https://www.reddit.com/r/PowKiddy/comments/14j0582/a_guide_for_any_new_rgb20s_owners/"
    }
  });

  record(["powkiddy-rgb20sx"], {
    fields: {
      charging: "5V/2A", expansion: "microSD up to 256GB", ramType: "LPDDR4",
      wireless: "5 GHz Wi-Fi, Bluetooth", videoOut: true, audio: "1W speaker",
      osFamily: "Linux", screenSizeInches: 4, screenWidthPx: 720,
      screenHeightPx: 720, ram: 1, batteryMah: 5000,
      headphone: true, chipset: "ARM quad-core 1.8GHz"
    },
    report: {
      note: "One player liked both the controls and the screen.",
      url: "https://www.reddit.com/r/PowKiddy/comments/1s7m6y0/rgb20sx_and_darkos/"
    }
  });

  record(["powkiddy-v10"], {
    fields: {
      charging: "5V/2A", expansion: "microSD up to 256GB", ramType: "DDR3L",
      wireless: "External Wi-Fi adapter", osFamily: "Linux", screenSizeInches: 3.5,
      screenWidthPx: 480, screenHeightPx: 320, ram: 1,
      batteryMah: 3000, headphone: true, panelType: "IPS",
      chipset: "Quad-core Cortex-A35 1.5GHz"
    },
    report: {
      note: "A user reported a persistent image on the display.",
      url: "https://www.reddit.com/r/SBCGaming/comments/1or6l5j/recently_learned_of_the_powkiddy_v10_and_just/"
    }
  });

  record(["powkiddy-v20"], {
    fields: {
      charging: "5V/2A", expansion: "microSD up to 256GB", ramType: "DDR3",
      audio: "1W speaker", osFamily: "Linux", screenSizeInches: 3.5,
      screenWidthPx: 640, screenHeightPx: 480, ram: 1,
      batteryMah: 5000, headphone: true, panelType: "IPS",
      chipset: "Allwinner A133P"
    },
    report: {
      note: "One player reported stutter in Nintendo 64 games and screen blanking while the system kept running.",
      url: "https://www.reddit.com/r/PowKiddy/comments/1j3244b"
    }
  });

  record(["powkiddy-x55"], {
    source: "AndroidPCtv",
    url: "https://androidpctv.com/powkiddy-x55-review/",
    fields: {
      chipset: "RK3566", screenSizeInches: 5.5, panelType: "IPS",
      screenWidthPx: 1280, screenHeightPx: 720, batteryMah: 4000,
      wireless: "5 GHz Wi-Fi, Bluetooth", ram: 2, ramType: "LPDDR4X",
      osFamily: "Linux", controls: "D-pad and dual analog sticks", refreshRateHz: 60,
      expansion: "Two microSD slots"
    },
    test: {
      name: "AndroidPCtv",
      note: "The reviewer estimated about three hours in emulators, depending on screen brightness.",
      url: "https://androidpctv.com/powkiddy-x55-review/"
    },
    report: {
      note: "An owner of three units reported no battery or volume issues.",
      url: "https://www.reddit.com/r/SBCGaming/comments/1bfay9c"
    }
  });

  // RETROID
  record(["retroid-pocket-5", "retroid-pocket-5-12"], {
    fields: {
      activeCooling: true, officialOta: true, ramType: "LPDDR4X",
      hallSticks: true, analogTriggers: true, gpu: "Adreno 650",
      batteryMah: 5000, wireless: "Wi-Fi 6, Bluetooth 5.1", storageSpec: "UFS 3.1",
      osVersion: 13, osFamily: "Android", panelType: "AMOLED",
      screenSizeInches: 5.5, refreshRateHz: 60, screenWidthPx: 1920,
      screenHeightPx: 1080
    },
    test: {
      name: "Joey’s Retro Handhelds",
      note: "The reviewer confirmed 60 Hz using the UFO display test and RetroArch.",
      url: "https://www.joeysretrohandhelds.com/reviews/retroid-pocket-5-review/"
    },
    report: {
      note: "A user saw intermittent TV blackouts with the Retroid dock.",
      url: "https://www.reddit.com/r/retroid/comments/1hk89v9"
    }
  });

  record(["retroid-pocket-6", "retroid-pocket-6-12gb"], {
    fields: {
      activeCooling: true, officialOta: true, ramType: "LPDDR5X",
      hallSticks: true, analogTriggers: true, gpu: "Adreno 740",
      batteryMah: 6000, wireless: "Wi-Fi 7, Bluetooth 5.3", storageSpec: "UFS 3.1",
      osVersion: 13, refreshRateHz: 120, panelType: "AMOLED",
      screenSizeInches: 5.5, osFamily: "Android", chipset: "Snapdragon 8 Gen 2",
      screenWidthPx: 1920, screenHeightPx: 1080, storage: 128
    },
    retailTest: {
      name: "DROIX",
      url: "https://droix.net/blogs/retroid-pocket-6-review/",
      note: "The review lists 307 g. Published weights differ by source, so no single weight is assumed."
    },
    report: {
      note: "One owner found the body compact and the screen easy to clean after three days.",
      url: "https://www.reddit.com/r/retroid/comments/1qrp342/impressions_after_using_the_retroid_pocket_6_for/"
    }
  });

  record(["retroid-pocket-classic"], {
    fields: {
      activeCooling: true, officialOta: true, ramType: "LPDDR4X",
      gpu: "Adreno A12", storageSpec: "eMMC 5.1", wireless: "Wi-Fi 5, Bluetooth 5.1",
      charging: "27W", batteryMah: 5000, refreshRateHz: 60,
      osFamily: "Android", panelType: "AMOLED", screenWidthPx: 1240,
      screenHeightPx: 1080, screenSizeInches: 3.92, ram: 6,
      storage: 128
    },
    test: {
      name: "Android Authority",
      note: "The test unit charged from 10% to 90% in 45 minutes.",
      url: "https://www.androidauthority.com/retroid-pocket-classic-review-3557622/"
    },
    report: {
      note: "A user praised OLED image quality and battery life.",
      url: "https://www.reddit.com/r/retroid/comments/1xjhbb2/retroid_pocket_classic_opinions/"
    }
  });

  record(["retroid-pocket-duo"], {
    fields: {
      activeCooling: true, officialOta: true, ramType: "LPDDR4X",
      hallSticks: true, analogTriggers: true, gpu: "Adreno 722",
      wireless: "Wi-Fi 6E, Bluetooth 5.4", storageSpec: "UFS 2.1", secondaryRefreshRateHz: 120,
      secondaryPanelType: "AMOLED", osFamily: "Android"
    },
    test: {
      name: "Retro Dodo",
      note: "The reviewer compared the lower display with the Thor and found more room for DS and 3DS games.",
      url: "https://retrododo.com/retroid-pocket-duo-review/"
    },
    report: {
      note: "An owner reported shorter runtime than their Pocket 5 even with only one screen active.",
      url: "https://www.reddit.com/r/SBCGaming/comments/1yo76pc/loving_my_little_gengar_retroid_duo/"
    }
  });

  record(["retroid-pocket-flip-2", "retroid-pocket-flip-2-12"], {
    fields: {
      activeCooling: true, officialOta: true, ramType: "LPDDR4X",
      hallSticks: true, analogTriggers: true, gpu: "Adreno 650",
      batteryMah: 5000, wireless: "Wi-Fi 6, Bluetooth 5.1", storageSpec: "UFS 3.1",
      osVersion: 13, osFamily: "Android", panelType: "AMOLED",
      screenSizeInches: 5.5, refreshRateHz: 60, screenWidthPx: 1920,
      screenHeightPx: 1080
    },
    report: {
      note: "One owner reported a hinge crack on the Ice Blue edition.",
      url: "https://www.reddit.com/r/retroid/comments/1p31ivh/retroid_pocket_flip_2_ice_blue_hinge_crack/"
    }
  });

  // VALVE
  record(["steamdeck-oled-512", "steamdeck-oled-1tb"], {
    source: "Valve",
    url: "https://www.steamdeck.com/en/tech",
    fields: {
      screenSizeInches: 7.4, screenWidthPx: 1280, screenHeightPx: 800,
      refreshRateHz: 90, touchscreen: true, ram: 16,
      ramType: "LPDDR5", storageSpec: "NVMe SSD", wireless: "Wi-Fi 6E, Bluetooth 5.3",
      batteryWh: 50, analogTriggers: true, gyro: true,
      weightGrams: 640
    },
    report: {
      note: "A player switching between LCD and OLED Decks noticed the battery difference more than the display change.",
      url: "https://www.reddit.com/r/SteamDeck/comments/1sbq8rr/surprised_how_much_the_oled_screen_feels_a_big/"
    }
  });

  // ASUS
  record(["rog-ally-x"], {
    source: "ASUS",
    url: "https://rog.asus.com/us/gaming-handhelds/rog-ally/rog-ally-x-2024/spec/",
    fields: {
      ram: 24, ramType: "LPDDR5", batteryWh: 80,
      wireless: "Wi-Fi 6E, Bluetooth 5.4", weightGrams: 678, refreshRateHz: 120
    },
    report: {
      note: "An owner encountered a game that did not recognize the built-in gamepad.",
      url: "https://www.reddit.com/r/ROGAllyX/comments/1fmdilx"
    }
  });

  // GPD
  record(["gpd-win-5"], {
    report: {
      note: "One player reported accidental mouse input when their palm brushed the sensor.",
      url: "https://www.reddit.com/r/gpdwin/comments/1pvr7kd/one_month_with_the_win5/"
    }
  });

  // LOGITECH-G
  record(["logitech-g-cloud"], {
    source: "Logitech",
    url: "https://support.logi.com/hc/en-in/articles/7712834867991-Specification-Logitech-G-CLOUD-Gaming-Handheld",
    fields: {
      gpu: "Adreno 618", ram: 4, ramType: "LPDDR4X",
      storage: 64, storageSpec: "UFS", batteryMah: 6000,
      weightGrams: 463, screenSizeInches: 7, screenWidthPx: 1920,
      screenHeightPx: 1080, refreshRateHz: 60, wireless: "Wi-Fi 5, Bluetooth 5.1"
    },
    report: {
      note: "An owner liked the light weight, controls and battery life for streaming.",
      url: "https://www.reddit.com/r/SBCGaming/comments/123qx5f"
    }
  });

  // MSI
  record(["msi-claw-8-ai-plus"], {
    source: "MSI",
    url: "https://www.msi.com/Handheld/Claw-8-AI-PLUS-A2VMX/Specification",
    fields: {
      ram: 32, ramType: "LPDDR5X", batteryWh: 80,
      wireless: "Wi-Fi 7, Bluetooth 5.4", weightGrams: 795, screenWidthPx: 1920,
      screenHeightPx: 1200, refreshRateHz: 120
    },
    report: {
      note: "A user could monitor frame rate and charge in Afterburner but had trouble displaying temperatures.",
      url: "https://www.reddit.com/r/MSIClaw/comments/1iu7u96/my_msi_claw_8_ai_experience/"
    }
  });

  // ONEXPLAYER
  record(["onexplayer-apex"], {
    report: {
      note: "One user reported losing controller input after extended sleep until restart.",
      url: "https://www.reddit.com/r/OneXPlayer/comments/1rcuvk8/one_x_player_apex/"
    }
  });

  // MIYOO
  record(["miyoo-a30"], {
    source: "DROIX",
    url: "https://droix.net/blogs/miyoo-a30-review/",
    fields: {
      chipset: "Allwinner A33", gpu: "Mali-400 MP2", ram: 0.5,
      batteryMah: 2600, charging: "5V/1.5A", cardStorage: true
    },
    report: {
      note: "An owner praised the low weight and button feel.",
      url: "https://www.reddit.com/r/SBCGaming/comments/1e04dbg"
    }
  });

  // ANBERNIC
  record(["anbernic-rg35xx-plus"], {
    report: {
      note: "A buyer reported streaks on arrival that wiped off the display.",
      url: "https://www.reddit.com/r/RG35XX/comments/18nbna0"
    }
  });

  // RETROID
  record(["retroid-pocket-4-pro"], {
    report: {
      note: "A long-term owner described needing a replacement battery.",
      url: "https://www.reddit.com/r/retroid/comments/1sg9t8m/rp4_pro_2_years_later/"
    }
  });

  // AYANEO
  record(["ayaneo-pocket-micro"], {
    report: {
      note: "An owner liked the bright display and integer scaling for Game Boy Advance games.",
      url: "https://www.reddit.com/r/ayaneo/comments/1tiinr4/ayaneo_pocket_micro_thoughts/"
    }
  });

  // MIYOO
  record(["miyoo-flip"], {
    report: {
      note: "One user reported that Dreamcast games stopped launching on the installed software.",
      url: "https://www.reddit.com/r/SBCGaming/comments/1huaq8v"
    }
  });

  // VALVE
  record(["steamdeck-lcd-256"], {
    source: "Valve",
    url: "https://www.steamdeck.com/en/deck",
    fields: {
      panelType: "LCD", refreshRateHz: 60, batteryWh: 40,
      wireless: "Wi-Fi 5", storage: 256, storageSpec: "NVMe SSD"
    },
    report: {
      note: "A 2022 LCD Deck owner reported battery and power button issues.",
      url: "https://www.reddit.com/r/SteamDeck/comments/1yos0mu/replace_battery_and_fix_power_button_on_an_lcd/"
    }
  });

  // MIYOO
  record(["miyoo-mini-flip"], {
    report: {
      note: "A player with large hands found the triggers responsive from the sides.",
      url: "https://www.reddit.com/r/SBCGaming/comments/1uljhfc/is_the_miyoo_flip_mini_a_good_alternative_if_i/"
    }
  });

  // ANBERNIC
  record(["anbernic-rg-ds"], {
    report: {
      note: "An owner liked the software experience and reported mapping camera movement to the second stick.",
      url: "https://www.reddit.com/r/SBCGaming/comments/1poysj3/rg_ds_first_impressions/"
    }
  });

  record(["miyoo-mini-v4"], {
    source: "Pocketable Gaming",
    url: "https://www.pocketablegaming.com/articles/miyoo/miyoo-mini-v4-review",
    fields: {
      screenWidthPx: 750, screenHeightPx: 560, screenSpec: "2.8in IPS 750x560",
      batteryMah: 2000, ram: 0.125
    },
    report: {
      note: "A Mini V4 user measured fewer visible pixels than the 752 by 560 framebuffer on their firmware. The display resolution here follows the review.",
      url: "https://github.com/OnionUI/RetroArch-patch/issues/5"
    }
  });

  record(["razer-edge"], {
    source: "Razer",
    url: "https://www.razer.com/mobile-handhelds/razer-edge/choose-your-loadout",
    fields: {
      ramType: "LPDDR5", storageSpec: "UFS 3.1", wireless: "Wi-Fi 6E, Bluetooth 5.2",
      weightGrams: 401
    },
    report: {
      note: "A player found room for both DS displays on the wide panel but saw substantial unused space in 4:3 games.",
      url: "https://www.reddit.com/r/SBCGaming/comments/1eeeiys"
    }
  });

  record(["razer-edge-5g"], {
    source: "Razer",
    url: "https://www.razer.com/mobile-handhelds/razer-edge/choose-your-loadout",
    fields: {
      ramType: "LPDDR5", storageSpec: "UFS 3.1", wireless: "Wi-Fi 6E, Bluetooth 5.2, 5G",
      weightGrams: 401
    }
  });

  // Extra sources may only add distinct fields to an existing observation.
  function cite(ids, source, url, fields) {
    for (const id of ids) {
      const observation = byId.get(id);
      if (!observation) throw new Error("Missing hardware observation for " + id);
      const citations = observation.citations ||= {};
      for (const key of Object.keys(fields)) {
        if (observation.fields?.[key] != null) throw new Error("Duplicate " + key + " for " + id);
        citations[key] = { source, url };
      }
      observation.fields = { ...observation.fields, ...fields };
    }
  }

  cite(["anbernic-rg353vs"], "DROIX",
    "https://droix.net/product/anbernic-rg353v/",
    { controls: "D-pad and dual analog sticks" });
  cite(["anbernic-rg353ps"], "Time Extension",
    "https://www.timeextension.com/news/2023/06/review-anbernic-rg353ps-decent-emulation-for-under-usd100",
    { controls: "D-pad and dual analog sticks" });
  cite(["ayaneo-pocket-ds"], "AYANEO Global",
    "https://ayaneo.co/blog/ayaneo-pocket-ds-review/",
    { weightGrams: 540 });
  cite(["ayaneo-pocket-s"], "DROIX",
    "https://droix.eu/product/ayaneo-pocket-s/",
    { wireless: "Wi-Fi 7, Bluetooth 5.3" });
  cite(["ayaneo-pocket-vert"], "Retro Handhelds",
    "https://retrohandhelds.gg/ayaneo-pocket-vert-review/",
    { ram: 8, storage: 128, wireless: "Wi-Fi 6E, Bluetooth 5.2", osFamily: "Android", osVersion: 14 });
  cite(["ayaneo-pocket-vert"], "DROIX",
    "https://droix.net/blogs/en-au/ayaneo-pocket-vert-review/",
    { weightGrams: 318, formFactor: "vertical" });
  cite(["ayn-odin3-portal-1024", "ayn-odin3-portal-128", "ayn-odin3-portal-256", "ayn-odin3-portal-512"], "DROIX",
    "https://droix.net/blogs/en-gb/ayn-odin-3-portal-review/",
    { wireless: "Wi-Fi 7, Bluetooth 6.0" });
  cite(["odin2-base", "odin2-pro", "odin2-max"], "Time Extension",
    "https://www.timeextension.com/reviews/ayn-odin-2-one-of-2023s-best-emulation-handhelds",
    { hallSticks: true, wireless: "Wi-Fi 7, Bluetooth", weightGrams: 420 });
  cite(["odin2-base", "odin2-pro", "odin2-max"], "TechRadar",
    "https://www.techradar.com/gaming/ayn-odin-2-review",
    { osFamily: "Android", osVersion: 13 });
  cite(["odin2-portal-base", "odin2-portal-pro", "odin2-portal-max"], "Retro Dock",
    "https://www.retrodock.com/handhelds/ayn/odin2-portal/",
    { panelType: "AMOLED", screenSizeInches: 7, hallSticks: true });
  cite(["odin3-base", "odin3-pro", "odin3-max"], "DROIX",
    "https://droix.net/blogs/en-gb/ayn-odin3-review/",
    { wireless: "Wi-Fi 7, Bluetooth 6" });
  cite(["thor-lite", "thor-base", "thor-pro", "thor-max-512", "thor-max"], "DROIX",
    "https://droix.net/blogs/en-au/ayn-thor-review/",
    { weightGrams: 380 });
  cite(["thor-lite"], "DROIX",
    "https://droix.net/product/ayn-thor/",
    { wireless: "Wi-Fi 6, Bluetooth 5.1", gpu: "Adreno 650", ramType: "LPDDR4X", videoOut: true });
  cite(["thor-base", "thor-pro", "thor-max-512", "thor-max"], "DROIX",
    "https://droix.net/product/ayn-thor/",
    { wireless: "Wi-Fi 7, Bluetooth 5.3", gpu: "Adreno 740", ramType: "LPDDR5X", videoOut: true });
  cite(["miyoo-mini-plus"], "Miyoo UK",
    "https://miyoo.co.uk/product/miyoo-mini-plus-128gb-retro-handheld-game-console/",
    { weightGrams: 162 });
  cite(["powkiddy-rgb10x"], "Handhelds Wiki",
    "https://handhelds.wiki/POWKIDDY_RGB10X",
    { formFactor: "horizontal" });
  cite(["powkiddy-rgb10x"], "Handhelds Arena",
    "https://www.handheldsarena.com/devices/powkiddy/rgb10x/",
    { controls: "Upper D-pad" });
  cite(["powkiddy-rgb20-pro"], "Handhelds Arena",
    "https://handheldsarena.com/devices/powkiddy/rgb20-pro/",
    { controls: "Upper D-pad" });
  cite(["powkiddy-v20"], "Handhelds Arena",
    "https://www.handheldsarena.com/devices/powkiddy/v20/",
    { controls: "Upper D-pad" });
  cite(["powkiddy-rgb20-pro"], "Geekbuying",
    "https://www.geekbuying.com/item/Powkiddy-RGB20-Pro-Handheld-Game-Console-64GB-Blue-526459.html",
    { weightGrams: 200 });
  cite(["powkiddy-rgb20s"], "LitNXT",
    "https://www.litnxt.com/products/powkiddy-rgb20s-handheld-game-console",
    { osFamily: "Linux" });
  cite(["powkiddy-rgb20sx"], "Powkiddy Australia",
    "https://powkiddy.com.au/product/powkiddy-rgb20sx-retro-gaming-console/",
    { controls: "D-pad and dual analog sticks", weightGrams: 222 });
  cite(["powkiddy-v10"], "Retro Handhelds",
    "https://retrohandhelds.gg/powkiddy-v10-vs-rgb20-come-here-often",
    { controls: "D-pad and shoulder buttons", weightGrams: 164 });
  cite(["powkiddy-v10"], "Handhelds Wiki",
    "https://www.handhelds.wiki/Powkiddy_V10",
    { formFactor: "vertical" });
  cite(["powkiddy-v20"], "Retro Dock",
    "https://www.retrodock.com/handhelds/powkiddy/powkiddy-v20/",
    { formFactor: "vertical" });
  cite(["powkiddy-x55"], "Powkiddy",
    "https://powkiddy.com/en-au/products/powkiddy-x55-5-5-inch-1280-720-ips-screen-rk3566-handheld-game-console-jelos-system-open-source-retro-console-childrens-gifts",
    { weightGrams: 293 });
  cite(["retroid-pocket-5", "retroid-pocket-5-12"], "DROIX",
    "https://droix.net/blogs/retroid-pocket-5-review/",
    { weightGrams: 280 });
  cite(["retroid-pocket-6", "retroid-pocket-6-12gb"], "Handhelds Wiki",
    "https://www.handhelds.wiki/Retroid_Pocket_6",
    { formFactor: "horizontal" });
  cite(["retroid-pocket-classic"], "Liliputing",
    "https://liliputing.com/retroid-pocket-classic-is-a-compact-gaming-handheld-with-a-3-92-inch-amoled-display/",
    { weightGrams: 223, controls: "D-pad with four or six face buttons" });
  cite(["retroid-pocket-flip-2", "retroid-pocket-flip-2-12"], "DROIX",
    "https://droix.net/blogs/en-gb/retroid-pocket-flip-2-review/",
    { formFactor: "clamshell", touchscreen: true });

  // Additional configurations. Each PC entry describes one published configuration.
  // ANBERNIC
  record(["anbernic-rg-arc-d"], {
    source: "win.anbernic.com",
    url: "https://win.anbernic.com/product/334.html",
    fields: {
      ram: 2, screenSizeInches: 4, screenWidthPx: 640, screenHeightPx: 480, batteryMah: 3500,
      panelType: "IPS", ramType: "LPDDR4", chipset: "RK3566", expansion: "microSD up to 512GB",
      osFamily: "Android and Linux", osVersion: 11, storage: 32, headphone: true,
      audio: "Stereo speakers", videoOut: "HDMI", wireless: "Wi-Fi 5, Bluetooth 4.2",
      vibration: true, touchscreen: true
    },
    report: {
      note: "The owner found the screen bright and touch input responsive in Android.",
      url: "https://www.reddit.com/r/shmups/comments/1hlxy1c"
    }
  });

  record(["anbernic-rg-arc-s"], {
    source: "win.anbernic.com",
    url: "https://win.anbernic.com/product/333.html",
    fields: {
      ram: 1, screenSizeInches: 4, screenWidthPx: 640, screenHeightPx: 480, batteryMah: 3500,
      panelType: "IPS", ramType: "LPDDR4", chipset: "RK3566", expansion: "microSD up to 512GB",
      osFamily: "Linux", headphone: true, audio: "Stereo speakers", videoOut: "HDMI",
      wireless: "Wi-Fi 5, Bluetooth 4.2", vibration: true, touchscreen: false
    }
  });

  record(["anbernic-rg280v"], {
    source: "anbernic.com",
    url: "https://anbernic.com/a/shop/products/anbernic-rg280v",
    fields: {
      screenSizeInches: 2.8, panelType: "IPS", ram: 0.5, ramType: "DDR2", chipset: "JZ4770",
      osFamily: "OpenDingux"
    },
    report: {
      note: "The shoulder buttons were hard to reach comfortably.",
      url: "https://www.reddit.com/r/SBCGaming/comments/1x1znoa/i_dont_recommend_getting_the_rg_280v_unless_you/"
    }
  });
  cite(["anbernic-rg280v"], "anbernic.com",
    "https://anbernic.com/en-gb/products/anbernic-rg280v", {
      batteryMah: 2100
    });

  record(["anbernic-rg300x"], {
    source: "anbernic.com",
    url: "https://anbernic.com/en-gb/products/anbernic-rg300x",
    fields: {
      ram: 0.5, screenSizeInches: 3, screenWidthPx: 640, screenHeightPx: 480, panelType: "IPS",
      refreshRateHz: 60
    }
  });
  cite(["anbernic-rg300x"], "droix.net",
    "https://droix.net/product/anbernic-rg300x/", {
      batteryMah: 2500, chipset: "Ingenic JZ4770"
    });

  record(["anbernic-rg351m"], {
    source: "anbernic.com",
    url: "https://anbernic.com/en-ca/products/anbernic-rg351m",
    fields: {
      chipset: "RK3326", screenSizeInches: 3.5, batteryMah: 3500, panelType: "IPS",
      gpu: "Mali-G31 MP2", osFamily: "Linux", ram: 1, screenWidthPx: 480, screenHeightPx: 320
    }
  });

  record(["anbernic-rg351mp"], {
    source: "anbernic.com",
    url: "https://anbernic.com/a/shop/products/anbernic-new-rg351mp-retro-games-built",
    fields: {
      chipset: "RK3326", ram: 1, screenSizeInches: 3.5, screenWidthPx: 640, screenHeightPx: 480,
      panelType: "IPS", osFamily: "Linux"
    }
  });

  record(["anbernic-rg351p"], {
    source: "anbernic.com",
    url: "https://anbernic.com/en-gb/products/rg351p-anbernic-retro-game-ps1-rk3326-64g-open-source-system-3-5-inch-ips-screen-portable-handheld-game-console-rg351gift-2401",
    fields: {
      chipset: "RK3326", ram: 1, screenSizeInches: 3.5, screenWidthPx: 480, screenHeightPx: 320,
      batteryMah: 3500, panelType: "IPS", osFamily: "Linux", gpu: "Mali-G31 MP2",
      expansion: "microSD up to 256GB"
    },
    report: {
      note: "A first-time owner noted clickable sticks and dual speakers.",
      url: "https://www.reddit.com/r/SBCGaming/comments/k0mfwe"
    }
  });

  record(["anbernic-rg353m"], {
    source: "win.anbernic.com",
    url: "https://win.anbernic.com/product/347.html",
    fields: {
      ram: 2, screenSizeInches: 3.5, screenWidthPx: 640, screenHeightPx: 480, batteryMah: 3500,
      panelType: "IPS", ramType: "LPDDR4", touchscreen: true, chipset: "RK3566",
      expansion: "microSD up to 512GB", osFamily: "Android and Linux", osVersion: 11,
      storage: 32, hallSticks: true, audio: "Stereo speakers",
      wireless: "Wi-Fi 5, Bluetooth 4.2", videoOut: "HDMI"
    },
    report: {
      note: "One player reported over seven hours in a DS game on one charge.",
      url: "https://www.reddit.com/r/ANBERNIC/comments/z8hxu3"
    }
  });

  record(["anbernic-rg353p"], {
    source: "anbernic.com",
    url: "https://anbernic.com/en-gb/products/anbernic-rg353p",
    fields: {
      chipset: "RK3566", ram: 2, storage: 32, screenSizeInches: 3.5, screenWidthPx: 640,
      screenHeightPx: 480, batteryMah: 3500, panelType: "IPS", ramType: "LPDDR4",
      osFamily: "Android and Linux", osVersion: 11, wireless: "Bluetooth 4.2"
    }
  });

  record(["anbernic-rg35xx"], {
    source: "androidpctv.com",
    url: "https://androidpctv.com/anbernic-rg35xx-retro/",
    fields: {
      chipset: "ATM7039S", screenSizeInches: 3.5, screenWidthPx: 640, screenHeightPx: 480,
      batteryMah: 2100, panelType: "IPS", variant: "Original release"
    }
  });
  cite(["anbernic-rg35xx"], "youtube.com",
    "https://www.youtube.com/watch?v=UZUT0LezrFs", {
      ram: 0.25, ramType: "DDR3"
    });

  cite(["anbernic-rg35xx-plus"], "droix.net",
    "https://droix.net/blogs/anbernic-rg35xx-plus-pre-orders/", {
      chipset: "H700", ram: 1, screenSizeInches: 3.5, screenWidthPx: 640, screenHeightPx: 480,
      batteryMah: 3300, panelType: "IPS", ramType: "LPDDR4", wireless: "Bluetooth 4.2",
      weightGrams: 186, expansion: "microSD", videoOut: "HDMI"
    });

  record(["anbernic-rg406h"], {
    source: "win.anbernic.com",
    url: "https://win.anbernic.com/product/510.html",
    fields: {
      chipset: "Unisoc T820", ram: 8, storage: 128, screenSizeInches: 4, screenWidthPx: 960,
      screenHeightPx: 720, batteryMah: 5000, panelType: "IPS", ramType: "LPDDR4X",
      hallSticks: true, gyro: true, activeCooling: true, vibration: true,
      videoOut: "USB-C DisplayPort 1080p", gpu: "Mali-G57", osFamily: "Android", osVersion: 13,
      storageSpec: "UFS 2.2", wireless: "Wi-Fi 5, Bluetooth 5.0", audio: "Stereo speakers",
      expansion: "microSD up to 2TB"
    },
    report: {
      note: "The four-inch screen was at the lower limit of comfortable reading for this player.",
      url: "https://www.reddit.com/r/SBCGaming/comments/1i42aye"
    }
  });

  // AYANEO
  record(["ayaneo-2"], {
    source: "store.ayaneo.com",
    url: "https://store.ayaneo.com/product/AYANEO-2.html",
    fields: {
      chipset: "Ryzen 7 6800U", screenSizeInches: 7, screenWidthPx: 1920, screenHeightPx: 1200,
      hallSticks: true
    },
    test: {
      name: "techradar.com",
      note: "The bottom speakers were loud and stayed clear of the reviewer’s grip.",
      url: "https://www.techradar.com/reviews/ayaneo-2"
    }
  });
  cite(["ayaneo-2"], "techradar.com",
    "https://www.techradar.com/reviews/ayaneo-2", {
      ram: 16, storage: 512, ramType: "LPDDR5", weightGrams: 680
    });

  record(["ayaneo-2s"], {
    source: "droix.net",
    url: "https://droix.net/blogs/hr/aya-neo-2s-review-with-video/",
    fields: {
      chipset: "Ryzen 7 7840U", ram: 16, storage: 512, screenSizeInches: 7, screenWidthPx: 1920,
      screenHeightPx: 1200, panelType: "IPS", hallSticks: true, ramType: "LPDDR5X",
      weightGrams: 667, touchscreen: true, headphone: true, expansion: "microSD",
      gpu: "Radeon 780M", vibration: true, gyro: true, osFamily: "Windows", osVersion: 11,
      wireless: "Wi-Fi 6E, Bluetooth 5.2", batteryWh: 50.25
    },
    retailTest: {
      name: "droix.net",
      note: "The 1080p test ran for 75 minutes. Desktop idle time reached 279 minutes.",
      url: "https://droix.net/blogs/hr/aya-neo-2s-review-with-video/"
    },
    report: {
      note: "A returning owner found the display slightly brighter than before.",
      url: "https://www.reddit.com/r/ayaneo/comments/14c0n07"
    }
  });

  record(["ayaneo-3"], {
    source: "ayaneo.com",
    url: "https://www.ayaneo.com/product/AYANEO-3.html",
    fields: {
      screenSizeInches: 7, panelType: "OLED", refreshRateHz: 144, hallSticks: true,
      variant: "OLED option"
    },
    retailTest: {
      name: "ayaneo.co",
      note: "Repeated Cinebench runs produced a peak of 68 dB and 54 C in the reviewer’s setup.",
      url: "https://ayaneo.co/blog/ayaneo-3-review/"
    }
  });
  cite(["ayaneo-3"], "ayaneo.co",
    "https://ayaneo.co/blog/ayaneo-3-review/", {
      headphone: true, expansion: "microSD", touchscreen: true, gyro: true, gpu: "Radeon 890M",
      chipset: "Ryzen AI 9 HX 370", ram: 32, ramType: "LPDDR5X", batteryWh: 49,
      screenWidthPx: 1920, screenHeightPx: 1080
    });

  record(["ayaneo-air"], {
    source: "ayaneo.com",
    url: "https://www.ayaneo.com/product/AYANEOAIR",
    fields: {
      chipset: "Ryzen 5 5560U", storage: 512, screenSizeInches: 5.5, panelType: "AMOLED",
      hallSticks: true
    },
    report: {
      note: "The owner found the compact 8 GB model comfortable to hold.",
      url: "https://www.reddit.com/r/SBCGaming/comments/15yd6qv"
    }
  });

  record(["ayaneo-air-1s"], {
    source: "ayaneo.com",
    url: "https://www.ayaneo.com/product/AYANEOAIR1S",
    fields: {
      chipset: "Ryzen 7 8840U", panelType: "AMOLED", refreshRateHz: 60,
      wireless: "Bluetooth 5.2", weightGrams: 450
    }
  });

  record(["ayaneo-air-plus"], {
    source: "next.ayaneo.com",
    url: "https://next.ayaneo.com/product/AYANEO-AIR-Plus.html",
    fields: {
      chipset: "Intel Core i3-1215U", ram: 8, storage: 128, screenSizeInches: 6,
      screenWidthPx: 1920, screenHeightPx: 1080, panelType: "IPS", hallSticks: true,
      ramType: "LPDDR5", batteryWh: 46.2, weightGrams: 510
    }
  });

  record(["ayaneo-flip-1s-ds"], {
    source: "droix.net",
    url: "https://droix.net/blogs/en-ie/ayaneo-flip-1s-ds-review/",
    fields: {
      chipset: "Ryzen AI 9 HX 370", screenSizeInches: 7, screenWidthPx: 1920,
      screenHeightPx: 1080, panelType: "OLED", refreshRateHz: 144,
      secondaryScreenSizeInches: 4.5, secondaryPanelType: "IPS", secondaryScreenWidthPx: 1620,
      secondaryScreenHeightPx: 1080, secondaryRefreshRateHz: 60, batteryWh: 45,
      ramType: "LPDDR5X", weightGrams: 655, headphone: true, expansion: "microSD",
      osFamily: "Windows", osVersion: 11, wireless: "Wi-Fi 6E, Bluetooth 5.3",
      gpu: "Radeon 890M", storageSpec: "M.2 2230 PCIe 4.0"
    },
    retailTest: {
      name: "droix.net",
      note: "Cinebench at 28 W and maximum brightness drained the battery in about 65 minutes.",
      url: "https://droix.net/blogs/en-ie/ayaneo-flip-1s-ds-review/"
    },
    report: {
      note: "One owner reported a faulty mouse button and roughly 2.5 hours per charge depending on the workload.",
      url: "https://www.reddit.com/r/ayaneo/comments/1nbnahm/my_take_on_the_flip_1s_ds/"
    }
  });

  record(["ayaneo-flip-1s-kb"], {
    source: "ayaneo.com",
    url: "https://www.ayaneo.com/article/887",
    fields: {
      chipset: "Ryzen AI 9 HX 370", screenSizeInches: 7, panelType: "OLED", refreshRateHz: 144,
      controls: "Integrated keyboard"
    }
  });

  record(["ayaneo-flip-ds"], {
    source: "droix.net",
    url: "https://droix.net/blogs/en-ie/ayaneo-flip-review-with-video/",
    fields: {
      chipset: "Ryzen 7 7840U", screenSizeInches: 7, panelType: "IPS", hallSticks: true,
      refreshRateHz: 120, secondaryScreenSizeInches: 3.5, batteryWh: 45,
      wireless: "Wi-Fi 6E, Bluetooth 5.2", ramType: "LPDDR5X", headphone: true,
      expansion: "microSD", touchscreen: true, gpu: "Radeon 780M",
      storageSpec: "M.2 2230 PCIe 4.0", secondaryPanelType: "IPS", weightGrams: 650
    },
    retailTest: {
      name: "droix.net",
      note: "The DS ran for 68 minutes in the battery test, five minutes less than the KB.",
      url: "https://droix.net/blogs/en-ie/ayaneo-flip-review-with-video/"
    },
    report: {
      note: "The fingerprint reader worked more reliably for this owner than on their earlier AYANEO devices.",
      url: "https://www.reddit.com/r/ayaneo/comments/1ctc8qz"
    }
  });

  record(["ayaneo-flip-kb"], {
    source: "notebookcheck.net",
    url: "https://www.notebookcheck.net/Ayaneo-Flip-KB-review-handheld-console-with-great-functionality-powered-by-the-less-efficient-AMD-Ryzen-7-8840U.902381.0.html",
    fields: {
      chipset: "Ryzen 7 8840U", ram: 32, storage: 2048, screenSizeInches: 7, screenWidthPx: 1920,
      screenHeightPx: 1080, panelType: "IPS", refreshRateHz: 120, ramType: "LPDDR5X",
      batteryWh: 45, touchscreen: true, expansion: "microSD", gpu: "Radeon 780M"
    },
    test: {
      name: "notebookcheck.net",
      note: "CPU scaling held back overall performance on the tested 8840U unit.",
      url: "https://www.notebookcheck.net/Ayaneo-Flip-KB-review-handheld-console-with-great-functionality-powered-by-the-less-efficient-AMD-Ryzen-7-8840U.902381.0.html"
    }
  });

  record(["ayaneo-geek"], {
    source: "store.ayaneo.com",
    url: "https://store.ayaneo.com/product/AYANEOGEEK",
    fields: {
      chipset: "Ryzen 7 6800U", screenWidthPx: 1280, screenHeightPx: 800, hallSticks: true,
      wireless: "Wi-Fi 6, Bluetooth 5.2", batteryWh: 50.25
    }
  });

  record(["ayaneo-geek-1s"], {
    source: "droix.net",
    url: "https://droix.net/blogs/aya-neo-geek-1s-review-with-video/",
    fields: {
      chipset: "Ryzen 7 7840U", ram: 16, storage: 512, screenSizeInches: 7, hallSticks: true,
      panelType: "IPS", ramType: "LPDDR5X", batteryWh: 50.25, weightGrams: 672, headphone: true,
      expansion: "microSD", touchscreen: true, gpu: "Radeon 780M", osFamily: "Windows",
      osVersion: 11, wireless: "Wi-Fi 6E, Bluetooth 5.2", vibration: true, gyro: true
    },
    retailTest: {
      name: "droix.net",
      note: "The Street Fighter 6 benchmark ran for 80 minutes at 28 W.",
      url: "https://droix.net/blogs/aya-neo-geek-1s-review-with-video/"
    }
  });

  record(["ayaneo-kun"], {
    source: "store.ayaneo.com",
    url: "https://store.ayaneo.com/article/784",
    fields: {
      chipset: "Ryzen 7 7840U", screenSizeInches: 8.4, hallSticks: true, batteryWh: 75
    }
  });
  cite(["ayaneo-kun"], "pcgamer.com",
    "https://www.pcgamer.com/hardware/handheld-gaming-pcs/ayaneo-kun-review/", {
      screenWidthPx: 2560, screenHeightPx: 1600, ramType: "LPDDR5", gpu: "Radeon 780M"
    });

  record(["ayaneo-next"], {
    source: "ayaneo.com",
    url: "https://www.ayaneo.com/product/ayaneo-next.html",
    fields: {
      chipset: "Ryzen 7 5825U", ram: 16, storage: 1024, screenSizeInches: 7, screenWidthPx: 1280,
      screenHeightPx: 800, panelType: "IPS", hallSticks: true, ramType: "LPDDR4X",
      wireless: "Wi-Fi 6, Bluetooth 5.2", touchscreen: true, gpu: "Radeon Vega 8", batteryWh: 47,
      storageSpec: "M.2 2280 NVMe"
    }
  });

  record(["ayaneo-next-pro"], {
    source: "ayaneo.com",
    url: "https://ayaneo.com/product/ayaneo-next-pro",
    fields: {
      chipset: "Ryzen 7 5825U", ram: 32, storage: 2048, screenSizeInches: 7, screenWidthPx: 1280,
      screenHeightPx: 800, panelType: "IPS", hallSticks: true, ramType: "LPDDR4X",
      wireless: "Wi-Fi 6, Bluetooth 5.2", touchscreen: true, gpu: "Radeon Vega 8", batteryWh: 47,
      storageSpec: "M.2 2280 NVMe"
    }
  });

  record(["ayaneo-pocket-ace"], {
    source: "ayaneo.com",
    url: "https://www.ayaneo.com/product/AYANEO-Pocket-ACE",
    fields: {
      chipset: "Snapdragon G3x Gen 2", screenSizeInches: 4.5, batteryMah: 6000, panelType: "IPS",
      gpu: "Adreno A32", ramType: "LPDDR5X", weightGrams: 310, vibration: true, gyro: true,
      expansion: "microSD", osFamily: "Android", osVersion: 13, hallSticks: true,
      wireless: "Bluetooth 5.3", screenWidthPx: 1620, screenHeightPx: 1080
    },
    report: {
      note: "In a side-by-side comparison, the owner preferred the Ace display to the S Mini for color and sharpness.",
      url: "https://www.reddit.com/r/ayaneo/comments/1rarqiq/pocket_ace_vs_pocket_s_mini/"
    }
  });

  record(["ayaneo-pocket-air"], {
    source: "ayaneo.com",
    url: "https://www.ayaneo.com/product/AYANEO-Pocket-AIR",
    fields: {
      chipset: "Dimensity 1200", screenSizeInches: 5.5, batteryMah: 7350, hallSticks: true,
      panelType: "AMOLED", wireless: "Wi-Fi 6, Bluetooth 5.2", touchscreen: true,
      vibration: true, gyro: true, osFamily: "Android", audio: "Stereo speakers",
      activeCooling: true
    },
    report: {
      note: "A first-time AYANEO owner particularly liked the OLED screen.",
      url: "https://www.reddit.com/r/ayaneo/comments/17poyoq"
    }
  });

  record(["ayaneo-pocket-dmg"], {
    source: "droix.net",
    url: "https://droix.net/product/ayaneo-pocket-dmg/",
    fields: {
      chipset: "Snapdragon G3x Gen 2", ram: 8, storage: 128, screenSizeInches: 3.92,
      screenWidthPx: 1240, screenHeightPx: 1080, batteryMah: 6000, panelType: "OLED",
      refreshRateHz: 60, gpu: "Adreno A32", ramType: "LPDDR5X", osFamily: "Android",
      osVersion: 13, wireless: "Bluetooth 5.3"
    },
    report: {
      note: "One owner saw uneven brightness and visible banding on a 16 GB unit.",
      url: "https://www.reddit.com/r/ayaneo/comments/1tbk0ti/ayaneo_pocket_dmg_thoughts_and_gamehub/"
    }
  });

  record(["ayaneo-pocket-evo"], {
    source: "ayaneo.com",
    url: "https://www.ayaneo.com/product/AYANEO-Pocket-EVO",
    fields: {
      storage: 128, screenSizeInches: 7, batteryMah: 8600, hallSticks: true, panelType: "OLED",
      refreshRateHz: 165, weightGrams: 478, storageSpec: "UFS 3.1", osFamily: "Android",
      vibration: true
    },
    report: {
      note: "A secondhand buyer praised the display and performance of the 12 GB model.",
      url: "https://www.reddit.com/r/ayaneo/comments/1wfwbo5/the_pocket_evo_feels_incredibly_good/"
    }
  });
  cite(["ayaneo-pocket-evo"], "ayaneo.com",
    "https://www.ayaneo.com/article/854", {
      chipset: "Snapdragon G3x Gen 2"
    });

  cite(["ayaneo-pocket-micro"], "droix.net",
    "https://droix.net/product/ayaneo-pocket-micro/", {
      chipset: "Helio G99", ram: 8, batteryMah: 2600, ramType: "LPDDR4X", panelType: "IPS",
      osFamily: "Android", osVersion: 13, wireless: "Wi-Fi 5, Bluetooth 5.2"
    });
  cite(["ayaneo-pocket-micro"], "ayaneo.co",
    "https://ayaneo.co/ar/product/ayaneo-pocket-micro/", {
      storage: 256, screenSizeInches: 3.5, screenWidthPx: 960, screenHeightPx: 640
    });

  record(["ayaneo-pocket-s-mini"], {
    source: "ayaneo.com",
    url: "https://ayaneo.com/article/915",
    fields: {
      chipset: "Snapdragon G3x Gen 2", screenSizeInches: 4.2, screenWidthPx: 1280,
      screenHeightPx: 960, batteryMah: 4700, hallSticks: true, gpu: "Adreno A32",
      expansion: "microSD", audio: "Stereo speakers", activeCooling: true, weightGrams: 305,
      wireless: "Bluetooth 5.3"
    }
  });

  record(["ayaneo-pocket-s2"], {
    source: "ayaneo.com",
    url: "https://www.ayaneo.com/product/AYANEO-Pocket-S2.html",
    fields: {
      chipset: "Snapdragon G3 Gen 3", ram: 8, storage: 128, screenSizeInches: 6.3,
      screenWidthPx: 2560, screenHeightPx: 1440, hallSticks: true, ramType: "LPDDR5X",
      storageSpec: "UFS 3.1", batteryMah: 8000, headphone: true, expansion: "microSD",
      vibration: true, gyro: true, osFamily: "Android", audio: "Stereo speakers"
    }
  });

  record(["ayaneo-slide"], {
    source: "droix.net",
    url: "https://droix.net/blogs/aya-neo-slide-review-with-video/",
    fields: {
      chipset: "Ryzen 7 7840U", ram: 16, storage: 512, screenSizeInches: 6, panelType: "IPS",
      hallSticks: true, ramType: "LPDDR5X", batteryWh: 46.2, wireless: "Wi-Fi 6E, Bluetooth 5.2",
      weightGrams: 650, headphone: true, expansion: "microSD", touchscreen: true,
      gpu: "Radeon 780M", storageSpec: "M.2 2280 PCIe 4.0"
    },
    retailTest: {
      name: "droix.net",
      note: "The test unit ran for an hour and fan noise peaked at 63 dB.",
      url: "https://droix.net/blogs/aya-neo-slide-review-with-video/"
    }
  });

  // GAMEFORCE
  record(["gameforce-ace"], {
    source: "notebookcheck.net",
    url: "https://www.notebookcheck.net/GameForce-ACE-and-GameForce-Indie-arrive-as-new-affordable-gaming-handhelds-running-LineageOS.757138.0.html",
    fields: {
      chipset: "RK3588S", ram: 8, storage: 128, screenSizeInches: 5.5, screenWidthPx: 1920,
      screenHeightPx: 1080, batteryMah: 5500, osFamily: "Android", panelType: "IPS",
      hallSticks: true, osVersion: 12, storageSpec: "eMMC",
      expansion: "microSD and M.2 2242 NVMe"
    }
  });

  record(["gameforce-chi"], {
    source: "droix.net",
    url: "https://droix.net/blogs/en-au/gameforce-chi-review/",
    fields: {
      chipset: "RK3326", ram: 1, screenSizeInches: 3.45, screenWidthPx: 640, screenHeightPx: 480,
      batteryMah: 3000, panelType: "IPS", gpu: "Mali-G31 MP2", headphone: true,
      expansion: "microSD", wireless: "Wi-Fi", vibration: true, videoOut: "No HDMI"
    }
  });

  // GPD
  record(["gpd-win"], {
    source: "neowin.net",
    url: "https://www.neowin.net/news/review-gpd-win---a-windows-10-handheld-with-roots-from-portable-gaming/",
    fields: {
      chipset: "Intel Atom x7-Z8700", ram: 4, storage: 64, batteryMah: 6700, osFamily: "Windows",
      osVersion: 10
    },
    test: {
      name: "ultrabookreview.com",
      note: "The reviewer needed both hands to open the stiff hinge.",
      url: "https://www.ultrabookreview.com/14380-gpd-win-review/"
    }
  });

  record(["gpd-win-2"], {
    source: "liliputing.com",
    url: "https://liliputing.com/gpd-win-2-handheld-gaming-pc-preview/",
    fields: {
      chipset: "Intel Core m3-7Y30", ram: 8, storage: 128, screenSizeInches: 6,
      screenWidthPx: 1280, screenHeightPx: 720, panelType: "IPS", batteryWh: 37,
      ramType: "LPDDR3", wireless: "Bluetooth 4.2", headphone: true, expansion: "microSD",
      touchscreen: true, audio: "Stereo speakers", videoOut: "Micro HDMI", weightGrams: 460
    },
    test: {
      name: "liliputing.com",
      note: "The cooling fan started frequently and was easy to hear.",
      preview: true,
      url: "https://liliputing.com/gpd-win-2-handheld-gaming-pc-preview/"
    },
    report: {
      note: "After a week the owner liked the screen but found the keyboard fiddly.",
      url: "https://www.reddit.com/r/patientgamers/comments/dlg76z"
    }
  });

  record(["gpd-win-3"], {
    source: "notebookcheck.net",
    url: "https://www.notebookcheck.net/GPD-Win-3-Review-The-Unofficial-Microsoft-Switch.514859.0.html",
    fields: {
      chipset: "Intel Core i7-1165G7", ram: 16, storage: 1024, screenSizeInches: 5.5,
      screenWidthPx: 1280, screenHeightPx: 720, panelType: "IPS", ramType: "LPDDR4X",
      batteryWh: 44, refreshRateHz: 60, wireless: "Wi-Fi 6", touchscreen: true,
      expansion: "microSD", weightGrams: 553
    },
    test: {
      name: "notebookcheck.net",
      note: "The reviewer liked the sticks but found the buttons below them too low.",
      url: "https://www.notebookcheck.net/GPD-Win-3-Review-The-Unofficial-Microsoft-Switch.514859.0.html"
    },
    report: {
      note: "At 15 W this user found battery life adequate for shorter sessions.",
      url: "https://www.reddit.com/r/gpdwin/comments/nh4oi6"
    }
  });

  record(["gpd-win-4"], {
    source: "notebookcheck.net",
    url: "https://www.notebookcheck.net/GPD-Win-4-handheld-PC-review-1080p-Ryzen-7-gaming-in-the-palm-of-your-hand.700543.0.html",
    fields: {
      chipset: "Ryzen 7 6800U", ram: 32, storage: 2048, screenSizeInches: 6, screenWidthPx: 1920,
      screenHeightPx: 1080, panelType: "IPS", wireless: "Wi-Fi 6E, Bluetooth 5.2",
      ramType: "LPDDR5", refreshRateHz: 60, touchscreen: true
    },
    test: {
      name: "notebookcheck.net",
      note: "The reviewer measured controls similar in size to those of the Nintendo Switch.",
      url: "https://www.notebookcheck.net/GPD-Win-4-handheld-PC-review-1080p-Ryzen-7-gaming-in-the-palm-of-your-hand.700543.0.html"
    }
  });

  record(["gpd-win-max"], {
    source: "336gamereviews.com",
    url: "https://www.336gamereviews.com/gpd-win-max-review/",
    fields: {
      chipset: "Intel Core i5-1035G7", ram: 16, storage: 512, screenSizeInches: 8,
      screenWidthPx: 1280, screenHeightPx: 800, ramType: "LPDDR4X", batteryWh: 57
    }
  });

  record(["gpd-win-max-2"], {
    source: "droix.net",
    url: "https://droix.net/blogs/gpd-win-max-2-2024-review-with-video/",
    fields: {
      chipset: "Ryzen 7 8840U", ram: 32, storage: 2048, screenSizeInches: 10.1,
      screenWidthPx: 2560, screenHeightPx: 1600, panelType: "IPS", ramType: "LPDDR5X",
      variant: "2024, 1920x1200 default, 2560x1600 maximum", touchscreen: true, batteryWh: 67,
      weightGrams: 1005, headphone: true, expansion: "microSD", gpu: "Radeon 780M",
      wireless: "Wi-Fi 6, Bluetooth 5.2", videoOut: "HDMI", storageSpec: "M.2 NVMe"
    },
    retailTest: {
      name: "droix.net",
      note: "The 2024 unit ran Cinebench for 112 minutes on battery.",
      url: "https://droix.net/blogs/gpd-win-max-2-2024-review-with-video/"
    }
  });

  record(["gpd-win-mini"], {
    source: "gpdstore.net",
    url: "https://gpdstore.net/kb/faq/kb-article/gpd-win-mini-faq/",
    fields: {
      chipset: "Ryzen 7 8840U", screenSizeInches: 7, screenWidthPx: 1920, screenHeightPx: 1080,
      panelType: "IPS", ramType: "LPDDR5X", variant: "2024", batteryWh: 44.24,
      refreshRateHz: 120
    }
  });

  record(["gpd-xd-plus"], {
    source: "droix.net",
    url: "https://droix.net/product/gpd-xd-plus-droidbox-playon-best-mini-handheld-games-tablet-console-android-retro/?review_page=5",
    fields: {
      chipset: "MT8176", ram: 4, storage: 32, screenSizeInches: 5, panelType: "IPS",
      osFamily: "Android"
    }
  });

  record(["gpd-xp"], {
    source: "giztop.com",
    url: "https://www.giztop.com/gpd-xp-game-console.html",
    fields: {
      chipset: "Helio G95", ram: 6, storage: 128, screenSizeInches: 6.81, screenWidthPx: 2400,
      screenHeightPx: 1080, batteryMah: 7000, osFamily: "Android", ramType: "LPDDR4X",
      osVersion: 11
    }
  });

  record(["gpd-xp-plus"], {
    source: "gpd.hk",
    url: "https://www.gpd.hk/gpdxpplus",
    fields: {
      ram: 6, storage: 128, batteryMah: 7000, ramType: "LPDDR4X", expansion: "Up to 2TB",
      screenSizeInches: 6.81, osFamily: "Android", chipset: "Dimensity 1200"
    },
    report: {
      note: "A user liked the screen and controls but missed analog triggers.",
      url: "https://www.reddit.com/r/SBCGaming/comments/xgtlco"
    }
  });

  // AYN
  record(["loki"], {
    source: "droix.net",
    url: "https://droix.net/blogs/en-gb/ayn-loki-ayn-loki-max-review-with-video/",
    fields: {
      chipset: "Ryzen 5 6600U", ram: 8, storage: 128, screenSizeInches: 6, screenWidthPx: 1920,
      screenHeightPx: 1080, panelType: "IPS", wireless: "Wi-Fi 6E, Bluetooth 5.2",
      batteryWh: 46.2, ramType: "LPDDR5", storageSpec: "M.2 2242 NVMe", weightGrams: 573,
      headphone: true, expansion: "microSD", touchscreen: true, gpu: "Radeon 660M"
    },
    retailTest: {
      name: "droix.net",
      note: "The 6600U Loki ran the Street Fighter 6 benchmark for 68 minutes at 28 W.",
      url: "https://droix.net/blogs/en-gb/ayn-loki-ayn-loki-max-review-with-video/"
    }
  });

  // MIYOO
  cite(["miyoo-flip"], "retrohandhelds.gg",
    "https://retrohandhelds.gg/miyoo-flip-setup-guide", {
      chipset: "RK3566", ram: 1, screenSizeInches: 3.5, screenWidthPx: 640, screenHeightPx: 480,
      batteryMah: 3000, panelType: "IPS", osFamily: "Linux", gpu: "Mali-G52", ramType: "LPDDR4",
      headphone: true, expansion: "Two microSD slots", videoOut: "Mini HDMI", weightGrams: 165,
      vibration: true
    });

  record(["miyoo-mini"], {
    source: "github.com",
    url: "https://github.com/MiyooMini",
    fields: {
      chipset: "SigmaStar SSD202D", ram: 0.125, screenSizeInches: 2.8, screenWidthPx: 640,
      screenHeightPx: 480, batteryMah: 2000, panelType: "IPS", osFamily: "Linux",
      variant: "V2 battery, V1 uses 1900 mAh", weightGrams: 110
    }
  });

  record(["miyoo-mini-plus-v3"], {
    source: "szyling.en.made-in-china.com",
    url: "https://szyling.en.made-in-china.com/product/eEMUmYtOYjku/China-Hot-Sale-New-Arrival-Miyoo-Mini-Plus-V3-3-5-Inch-Linux-System-Portable-Handheld-Game-Player-Miyoo-Mini-.html",
    fields: {
      screenSizeInches: 3.5, screenWidthPx: 640, screenHeightPx: 480, batteryMah: 3000,
      panelType: "IPS", osFamily: "Linux",
      variant: "Seller label V3, board revision unconfirmed"
    }
  });
  cite(["miyoo-mini-plus-v3"], "ceneo.pl",
    "https://www.ceneo.pl/165075927", {
      ram: 0.125, ramType: "DDR3"
    });

  // MOQI
  record(["moqi-i7"], {
    source: "manualslib.tech",
    url: "https://www.manualslib.tech/en-gb/guide/132508/moqi-i7-gaming-console-manual.html",
    fields: {
      chipset: "MediaTek MT6797", ram: 4, storage: 64, screenSizeInches: 6, screenWidthPx: 1920,
      screenHeightPx: 1080, batteryMah: 5800, osFamily: "Android", osVersion: 7,
      weightGrams: 330, wireless: "Bluetooth 5.0"
    }
  });

  record(["moqi-i7s"], {
    source: "gsmarena.com",
    url: "https://www.gsmarena.com/moqi_i7s-review-1952.php",
    fields: {
      chipset: "Snapdragon 710", gpu: "Adreno 616"
    },
    test: {
      name: "gsmarena.com",
      note: "The reviewer found consistently strong endurance across the battery test suite.",
      url: "https://www.gsmarena.com/moqi_i7s-review-1952p4.php"
    },
    report: {
      note: "A long-term i7s user disliked the D-pad after three years of use.",
      url: "https://www.reddit.com/r/SBCGaming/comments/146p9zz"
    }
  });
  cite(["moqi-i7s"], "gsmarena.com",
    "https://www.gsmarena.com/moqi_i7s-review-1952p3.php", {
      osFamily: "Android", screenSizeInches: 6, ram: 6, storage: 64
    });
  cite(["moqi-i7s"], "gsmarena.com",
    "https://www.gsmarena.com/moqi_i7s-review-1952p4.php", {
      batteryMah: 6000
    });

  // AYN
  const originalOdinReview = "https://retrohandhelds.gg/rh-reviews-the-ayn-odin-base-pro-and-lite/";
  record(["odin-base"], {
    source: "droix.net",
    url: "https://droix.net/blogs/ayn-odin-android-handheld-everything-we-know-so-far/",
    fields: {
      chipset: "Snapdragon 845", ram: 4, storage: 64, screenSizeInches: 5.98,
      screenWidthPx: 1920, screenHeightPx: 1080, panelType: "IPS", ramType: "LPDDR4X",
      gpu: "Adreno 630", storageSpec: "UFS 2.1"
    },
    test: {
      name: "Retro Handhelds",
      note: "Reviewers liked the D-pad for quick weapon changes but found the clicky action less suited to older games.",
      url: originalOdinReview
    }
  });

  record(["odin-lite"], {
    source: "retrohandhelddb.com",
    url: "https://retrohandhelddb.com/handhelds/ayn-technologies-odin-lite",
    fields: {
      chipset: "Dimensity 900", ram: 4, storage: 64, screenSizeInches: 5.98, screenWidthPx: 1920,
      screenHeightPx: 1080, batteryMah: 6600, panelType: "IPS", ramType: "LPDDR4X",
      osFamily: "Android", wireless: "Wi-Fi 6, Bluetooth 5.2", gpu: "Mali-G68 MC4",
      refreshRateHz: 60, osVersion: 11, headphone: true, weightGrams: 280, gyro: true,
      storageSpec: "UFS 2.1"
    },
    test: {
      name: "Cloud Dosage",
      note: "Minecraft and Roblox worked with the built-in controls in the reviewer's tests.",
      url: "https://clouddosage.com/ayn-odin-lite-review/"
    },
    report: {
      note: "An owner reported a good experience streaming games with Xbox Cloud Gaming.",
      url: "https://www.reddit.com/r/xcloud/comments/wr2ulw"
    }
  });

  record(["odin-pro"], {
    source: "droix.net",
    url: "https://droix.net/product/ayn-odin-pro/",
    fields: {
      chipset: "Snapdragon 845", ram: 8, storage: 256, screenSizeInches: 5.98,
      screenWidthPx: 1920, screenHeightPx: 1080, batteryMah: 6600, panelType: "IPS",
      ramType: "LPDDR4X", osFamily: "Android", gpu: "Adreno 630", touchscreen: true,
      wireless: "Wi-Fi 5, Bluetooth 5", osVersion: 10, headphone: true
    },
    retailTest: {
      name: "DROIX",
      note: "During AnTuTu testing, the reviewer recorded peak fan noise of 52 dB and a temperature of 40 C.",
      url: "https://droix.net/blogs/en-ie/ayn-odin-pro-review-with-video/"
    },
    report: {
      note: "An owner of the 8 GB / 128 GB version reported that Xbox controller detection worked without manual mapping.",
      url: "https://www.reddit.com/r/OdinHandheld/comments/1g6v1o4"
    }
  });
  cite(["odin-base", "odin-lite", "odin-pro"], "Retro Handhelds", originalOdinReview, {
    activeCooling: true, expansion: "microSD", videoOut: "Micro HDMI",
    controls: "Offset sticks and clicky D-pad", dimensions: "224 x 95.2 mm, 15 to 23.7 mm thick"
  });
  cite(["odin-base", "odin-lite"], "Retro Handhelds", originalOdinReview, { touchscreen: true });
  cite(["odin-base"], "Retro Handhelds", originalOdinReview, {
    osFamily: "Android", osVersion: 10, wireless: "Wi-Fi 5, Bluetooth 5"
  });

  record(["odin3-ultra"], {
    source: "reyretro.com",
    url: "https://reyretro.com/retro-console/ayn-odin-3-ultra/",
    fields: {
      chipset: "Snapdragon 8 Elite", ram: 24, storage: 1024, screenSizeInches: 6,
      screenWidthPx: 1920, screenHeightPx: 1080, batteryMah: 8000, ramType: "LPDDR5X",
      osFamily: "Android", panelType: "AMOLED", refreshRateHz: 120, wireless: "Wi-Fi 7",
      headphone: true, expansion: "microSD", audio: "Stereo speakers", storageSpec: "UFS 4.0",
      hallSticks: true, analogTriggers: true, videoOut: "USB-C DisplayPort"
    },
    report: {
      note: "An Odin 3 discussion describes using charging separation during extended sessions on external power.",
      url: "https://www.reddit.com/r/OdinHandheld/comments/1xrb2gc/almost_a_year_spent_with_the_odin_3_and_this_is/"
    }
  });

  // ONEXPLAYER
  record(["onexplayer-1s"], {
    source: "droix.net",
    url: "https://droix.net/blogs/cs/onexplayer-1s-review/",
    fields: {
      ram: 16, storage: 1024, screenWidthPx: 2560, screenHeightPx: 1600, panelType: "IPS",
      ramType: "LPDDR4X", wireless: "Wi-Fi 6, Bluetooth 5.0", weightGrams: 820
    },
    retailTest: {
      name: "droix.net",
      note: "The stereo speakers remained clear at high volume.",
      url: "https://droix.net/blogs/cs/onexplayer-1s-review/"
    }
  });
  cite(["onexplayer-1s"], "onexplayer.bg",
    "https://onexplayer.bg/en/onexplayer_1s_spec", {
      chipset: "Intel Core i7-1195G7", screenSizeInches: 8.4, gpu: "Iris Xe"
    });

  record(["onexplayer-2"], {
    source: "droix.net",
    url: "https://droix.net/blogs/onexplayer-2-review/",
    fields: {
      chipset: "Ryzen 7 6800U", ram: 16, storage: 1024, screenSizeInches: 8.4,
      screenWidthPx: 2560, screenHeightPx: 1600, wireless: "Wi-Fi 6E, Bluetooth 5.2",
      ramType: "LPDDR5", batteryWh: 65.5, weightGrams: 848, headphone: true,
      expansion: "microSD", touchscreen: true, gpu: "Radeon 680M",
      storageSpec: "M.2 2280 PCIe 3.0"
    },
    retailTest: {
      name: "droix.net",
      note: "Under full load the reviewer recorded a peak fan noise of 68 dB.",
      url: "https://droix.net/blogs/onexplayer-2-review/"
    }
  });

  record(["onexplayer-2-pro"], {
    source: "notebookcheck.net",
    url: "https://www.notebookcheck.net/OneXPlayer-2-Pro-gaming-handheld-tablet-or-detachable-in-review-multifaceted-device-with-strong-Ryzen-7.798258.0.html",
    fields: {
      chipset: "Ryzen 7 7840U", ram: 32, storage: 1024, screenSizeInches: 8.4,
      screenWidthPx: 2560, screenHeightPx: 1600, panelType: "IPS",
      wireless: "Wi-Fi 6E, Bluetooth 5.2", refreshRateHz: 60, batteryWh: 65, weightGrams: 876,
      expansion: "microSD", gpu: "Radeon 780M", osFamily: "Windows", osVersion: 11
    },
    test: {
      name: "notebookcheck.net",
      note: "The card reader reached 280 MB/s using an Angelbird AV PRO microSD card.",
      url: "https://www.notebookcheck.net/OneXPlayer-2-Pro-gaming-handheld-tablet-or-detachable-in-review-multifaceted-device-with-strong-Ryzen-7.798258.0.html"
    }
  });

  record(["onexplayer-mini"], {
    source: "onexplayer.bg",
    url: "https://onexplayer.bg/en/onexplayer_mini_intel_spec",
    fields: {
      chipset: "Intel Core i7-1195G7", ram: 16, storage: 512, screenSizeInches: 7,
      screenWidthPx: 1920, screenHeightPx: 1200, batteryMah: 10455, ramType: "LPDDR4X",
      weightGrams: 589
    }
  });

  record(["onexplayer-mini-pro"], {
    source: "droix.net",
    url: "https://droix.net/blogs/en-gb/onexplayer-mini-pro-review/",
    fields: {
      chipset: "Ryzen 7 6800U", ram: 16, storage: 1024, screenSizeInches: 7, screenWidthPx: 1920,
      screenHeightPx: 1200, panelType: "IPS", ramType: "LPDDR5", batteryWh: 48,
      wireless: "Wi-Fi 6, Bluetooth 5.0", weightGrams: 599, headphone: true, touchscreen: true,
      gpu: "Radeon 680M", hallSticks: true, storageSpec: "M.2 2280 NVMe"
    },
    retailTest: {
      name: "droix.net",
      note: "A Cinebench loop ran for 72 minutes, compared with 288 minutes at idle.",
      url: "https://droix.net/blogs/en-gb/onexplayer-mini-pro-review/"
    }
  });

  record(["onexplayer-x1"], {
    source: "droix.net",
    url: "https://droix.net/blogs/en-gb/onexplayer-x1-review-with-video/",
    fields: {
      chipset: "Intel Core Ultra 7 155H", ram: 32, storage: 1024, screenSizeInches: 10.95,
      screenWidthPx: 2560, screenHeightPx: 1600, ramType: "LPDDR5X",
      wireless: "Wi-Fi 6E, Bluetooth 5.2", refreshRateHz: 120, batteryWh: 65.02,
      weightGrams: 789, headphone: true, expansion: "microSD", touchscreen: true,
      gpu: "Intel Arc", panelType: "LTPS", storageSpec: "M.2 PCIe 4.0"
    },
    retailTest: {
      name: "droix.net",
      note: "The Intel X1 ran a multicore Cinebench loop for 110 minutes.",
      url: "https://droix.net/blogs/en-gb/onexplayer-x1-review-with-video/"
    }
  });

  record(["onexplayer-x1-air"], {
    source: "pcgamer.com",
    url: "https://www.pcgamer.com/hardware/handheld-gaming-pcs/onexplayer-x1-air-review/",
    fields: {
      chipset: "Intel Core Ultra 7 258V", ram: 32, storage: 1024, screenSizeInches: 11,
      screenWidthPx: 2560, screenHeightPx: 1600, ramType: "LPDDR5X", refreshRateHz: 120,
      batteryWh: 72.77, weightGrams: 892, variant: "Weight includes controllers",
      headphone: true
    }
  });

  record(["onexplayer-x1-mini"], {
    source: "droix.net",
    url: "https://droix.net/blogs/ar/onexplayer-x1-mini-review/",
    fields: {
      chipset: "Ryzen 7 8840U", screenSizeInches: 8.8, screenWidthPx: 2560, screenHeightPx: 1600,
      ramType: "LPDDR5X", refreshRateHz: 144, batteryWh: 65.02, panelType: "LTPS",
      touchscreen: true, headphone: true, expansion: "microSD", gpu: "Radeon 780M",
      wireless: "Wi-Fi 6E, Bluetooth 5.2", osFamily: "Windows", osVersion: 11
    },
    retailTest: {
      name: "droix.net",
      note: "Looping Cinebench drained the Mini in two hours.",
      url: "https://droix.net/blogs/ar/onexplayer-x1-mini-review/"
    }
  });

  record(["onexplayer-x1-pro"], {
    source: "notebookcheck.net",
    url: "https://www.notebookcheck.net/XL-gaming-handheld-tablet-and-laptop-OneXplayer-X1-Pro-review.983190.0.html",
    fields: {
      chipset: "Ryzen AI 9 HX 370", ram: 32, storage: 1024, screenSizeInches: 10.95,
      screenWidthPx: 2560, screenHeightPx: 1600, panelType: "IPS",
      wireless: "Wi-Fi 6E, Bluetooth 5.2", refreshRateHz: 120, batteryWh: 65,
      expansion: "microSD", osFamily: "Windows", osVersion: 11, audio: "Stereo speakers",
      gyro: true, gpu: "Radeon 890M"
    },
    test: {
      name: "notebookcheck.net",
      note: "The reviewer noticed an unpleasant fan pitch under load even at modest volume.",
      url: "https://www.notebookcheck.net/XL-gaming-handheld-tablet-and-laptop-OneXplayer-X1-Pro-review.983190.0.html"
    }
  });

  // POWKIDDY
  record(["powkiddy-brick"], {
    source: "trimuistore.com",
    url: "https://www.trimuistore.com/products/trimui-brick-retro-handheld-game-console",
    fields: {
      ram: 1, storage: 8, screenSizeInches: 3.2, screenWidthPx: 1024, screenHeightPx: 768,
      batteryMah: 3000, panelType: "IPS", osFamily: "Linux", ramType: "LPDDR3", weightGrams: 159,
      chipset: "Allwinner A133P"
    }
  });

  record(["powkiddy-rgb10"], {
    source: "rocknix.org",
    url: "https://rocknix.org/devices/powkiddy/rgb10/",
    fields: {
      chipset: "RK3326", ram: 1, screenSizeInches: 3.5, screenWidthPx: 480, screenHeightPx: 320,
      osFamily: "Linux", gpu: "Mali-G31"
    }
  });

  record(["powkiddy-rgb10-max"], {
    source: "kibotek.com",
    url: "https://www.kibotek.com/en/kibonews/powkiddy-rgb10-max-now-available-at-kibotek/",
    fields: {
      ram: 1, gpu: "Mali-G31 MP2"
    }
  });
  cite(["powkiddy-rgb10-max"], "retrogamecorps.com",
    "https://retrogamecorps.com/2021/10/24/powkiddy-rgb10-max-starter-guide/comment-page-1/", {
      screenSizeInches: 5
    });
  cite(["powkiddy-rgb10-max"], "nitroxyz.com",
    "https://nitroxyz.com/archives/powkiddy-rgb10-max_2105142.html", {
      chipset: "RK3326", batteryMah: 4200
    });

  record(["powkiddy-rgb10-max-2"], {
    source: "androidpctv.com",
    url: "https://androidpctv.com/powkiddy-rgb10-max-emuelec/",
    fields: {
      chipset: "RK3326", ram: 1, screenSizeInches: 5, screenWidthPx: 854, screenHeightPx: 480,
      batteryMah: 4200, panelType: "IPS", gpu: "Mali-G31 MP2"
    }
  });

  record(["powkiddy-rgb10max3-pro"], {
    source: "powkiddy.com",
    url: "https://powkiddy.com/en-de/products/pre-sale-powkiddy-rgb10max3-pro-pocket-handheld-game-console",
    fields: {
      chipset: "Amlogic A311D", ram: 2, storage: 16, screenSizeInches: 5, screenWidthPx: 854,
      screenHeightPx: 480, batteryMah: 4000, panelType: "IPS", ramType: "LPDDR4X",
      storageSpec: "eMMC", expansion: "Up to 256GB"
    },
    report: {
      note: "A modder reported fitting V10 buttons and D-pad in the RGB10MAX3 Pro.",
      url: "https://www.reddit.com/r/SBCGaming/comments/1fepq8a"
    }
  });

  record(["powkiddy-rgb30"], {
    source: "pocketdevices.com",
    url: "https://pocketdevices.com/products/powkiddy-rgb30",
    fields: {
      ram: 1, screenSizeInches: 4, screenWidthPx: 720, screenHeightPx: 720, osFamily: "Linux",
      ramType: "LPDDR4", weightGrams: 207
    },
    report: {
      note: "A modder reported fitting V10 controls in a launch RGB30.",
      url: "https://www.reddit.com/r/SBCGaming/comments/1fepq8a"
    }
  });
  cite(["powkiddy-rgb30"], "powkiddy.com",
    "https://powkiddy.com/pt-br/products/pre-sale-powkiddy-rgb30-rk3566-handheld-game-console-built-in-wifi", {
      chipset: "RK3566"
    });

  record(["powkiddy-v90s"], {
    source: "powkiddy.com",
    url: "https://powkiddy.com/en-ca/products/pre-sale-powkiddy-v90s-handheld-game-console",
    fields: {
      chipset: "Allwinner A133 Plus", ram: 1, screenSizeInches: 3.5, screenWidthPx: 640,
      screenHeightPx: 480, batteryMah: 3000, panelType: "IPS", osFamily: "Linux"
    },
    report: {
      note: "An owner struggled to activate the on-screen shortcuts with button combinations.",
      url: "https://www.reddit.com/r/PowKiddy/comments/1l86y5v"
    }
  });

  record(["powkiddy-x18s"], {
    source: "powkiddy.com",
    url: "https://powkiddy.com/blogs/news/detailed-specifications-of-powkiddyx18s",
    fields: {
      chipset: "Unisoc T618", ram: 4, storage: 64, screenSizeInches: 5.5, screenWidthPx: 1280,
      screenHeightPx: 720, batteryMah: 5000, panelType: "IPS", osFamily: "Android",
      osVersion: 11, gpu: "Mali-G52", vibration: true, gyro: true, audio: "Stereo speakers",
      videoOut: "Mini HDMI"
    }
  });

  record(["powkiddy-x28"], {
    source: "powkiddy.com",
    url: "https://powkiddy.com/en-ca/products/powkiddy-x28-handheld-game-console-android-11-t618",
    fields: {
      chipset: "Unisoc T618", ram: 4, storage: 64, screenSizeInches: 5.5, screenWidthPx: 1280,
      screenHeightPx: 720, batteryMah: 5000, panelType: "IPS", osFamily: "Android",
      osVersion: 11, ramType: "LPDDR4"
    }
  });

  record(["powkiddy-x35h"], {
    source: "powkiddy.co.uk",
    url: "https://powkiddy.co.uk/product/powkiddy-x35h-retro-video-handheld-game-console/",
    fields: {
      chipset: "RK3566", ram: 1, screenSizeInches: 3.5, screenWidthPx: 640, screenHeightPx: 480,
      batteryMah: 3000, panelType: "IPS", ramType: "LPDDR4X", osFamily: "Linux", gpu: "Mali-G52",
      weightGrams: 181, videoOut: "HDMI"
    },
    report: {
      note: "An owner reported a stalled startup after moving cards from an R36S.",
      url: "https://www.reddit.com/r/PowKiddy/comments/1k0xikf/x35h_os/"
    }
  });

  record(["powkiddy-x35s"], {
    source: "powkiddy.co.uk",
    url: "https://powkiddy.co.uk/product/powkiddy-x35s-handheld-game-console-3-5-inch-ips-screen/",
    fields: {
      chipset: "RK3566", ram: 1, screenSizeInches: 3.5, screenWidthPx: 640, screenHeightPx: 480,
      batteryMah: 3000, panelType: "IPS", ramType: "LPDDR4X", osFamily: "Linux", gpu: "Mali-G52",
      weightGrams: 176.6, videoOut: "HDMI"
    }
  });

  // RETROID
  record(["retroid-pocket-2"], {
    source: "retrogamecorps.com",
    url: "https://retrogamecorps.com/2020/10/18/retroid-pocket-2-in-depth-review/",
    fields: {
      chipset: "MT6580", ram: 1, storage: 8, screenSizeInches: 3.5, screenWidthPx: 640,
      screenHeightPx: 480, batteryMah: 4000, panelType: "IPS", osFamily: "Android", osVersion: 6,
      ramType: "LPDDR3", refreshRateHz: 60, gpu: "Mali-400 MP2", wireless: "Bluetooth 4.0",
      expansion: "microSD", touchscreen: false, videoOut: "Micro HDMI"
    }
  });

  record(["retroid-pocket-2-plus"], {
    source: "reviewed.com",
    url: "https://www.reviewed.com/gaming/content/retroid-pocket-2-plus-review",
    fields: {
      chipset: "Unisoc T310", ram: 2, storage: 32, screenSizeInches: 3.5, screenWidthPx: 640,
      screenHeightPx: 480, batteryMah: 4000, panelType: "IPS", ramType: "LPDDR4X",
      osFamily: "Android", osVersion: 9, wireless: "Bluetooth 5.0", headphone: true,
      expansion: "microSD", touchscreen: true, videoOut: "HDMI"
    },
    test: {
      name: "reviewed.com",
      note: "PC streaming over Wi-Fi worked smoothly in Steam Link during testing.",
      url: "https://www.reviewed.com/gaming/content/retroid-pocket-2-plus-review"
    }
  });

  record(["retroid-pocket-3"], {
    source: "liliputing.com",
    url: "https://liliputing.com/retroid-pocket-3-handheld-retro-game-system-has-a-4-7-inch-display-unisoc-t310-chip-and-119-starting-price/",
    fields: {
      chipset: "Unisoc T310", ram: 2, storage: 32, screenSizeInches: 4.7, screenWidthPx: 1334,
      screenHeightPx: 750, batteryMah: 4000, osFamily: "Android", osVersion: 11,
      refreshRateHz: 60, wireless: "Wi-Fi 5, Bluetooth 5.0", touchscreen: true
    }
  });

  record(["retroid-pocket-3-plus"], {
    source: "reviewed.com",
    url: "https://www.reviewed.com/gaming/content/retroid-pocket-3-plus-review/",
    fields: {
      chipset: "Unisoc T618", ram: 4, storage: 128, screenSizeInches: 4.7, screenWidthPx: 1334,
      screenHeightPx: 750, batteryMah: 4500, osFamily: "Android", panelType: "IPS",
      ramType: "LPDDR4X", gpu: "Mali-G52 MC2", osVersion: 11, refreshRateHz: 60,
      touchscreen: true, headphone: true, expansion: "microSD", videoOut: "HDMI",
      weightGrams: 235, wireless: "Bluetooth 5.0"
    },
    test: {
      name: "reviewed.com",
      note: "The reviewer noted the shorter lower bezel and new placement of volume and home controls.",
      url: "https://www.reviewed.com/gaming/content/retroid-pocket-3-plus-review/"
    },
    report: {
      note: "The right shoulder button on one unit lost its travel but still registered presses.",
      url: "https://www.reddit.com/r/retroid/comments/1w0yuy5/rp3_replacement_shoulder_button_boards/"
    }
  });

  record(["retroid-pocket-4"], {
    source: "goretroid.com",
    url: "https://www.goretroid.com/products/retroid-pocket-4-handheld",
    fields: {
      ram: 4, storage: 128, screenSizeInches: 4.7, screenWidthPx: 1334, screenHeightPx: 750,
      batteryMah: 5000, osFamily: "Android", ramType: "LPDDR4X", hallSticks: true,
      storageSpec: "UFS 3.1", expansion: "microSD", gpu: "Mali-G68 MC4", osVersion: 11,
      touchscreen: true
    }
  });
  cite(["retroid-pocket-4"], "liliputing.com",
    "https://liliputing.com/retroid-4-handheld-game-console-coming-soon-for-149-and-up-with-dimensity-900-1100-processor-options/", {
      chipset: "Dimensity 900"
    });

  cite(["retroid-pocket-4-pro"], "goretroid.com",
    "https://www.goretroid.com/products/retroid-pocket-4-handheld", {
      ram: 8, storage: 128, screenSizeInches: 4.7, screenWidthPx: 1334, screenHeightPx: 750,
      batteryMah: 5000, osFamily: "Android", ramType: "LPDDR4X", hallSticks: true,
      storageSpec: "UFS 3.1", expansion: "microSD", gpu: "Mali-G77 MC9", osVersion: 13,
      touchscreen: true
    });
  cite(["retroid-pocket-4-pro"], "droix.net",
    "https://droix.net/blogs/en-ie/retroid-pocket-4-and-retroid-pocket-4-pro-announced/", {
      chipset: "Dimensity 1100"
    });

  record(["retroid-pocket-flip"], {
    source: "droix.net",
    url: "https://droix.net/blogs/en-gb/retroid-pocket-flip-review-with-video/",
    fields: {
      chipset: "Unisoc T618", ram: 4, storage: 128, screenSizeInches: 4.7, screenWidthPx: 1334,
      screenHeightPx: 750, batteryMah: 5000, ramType: "LPDDR4X", osFamily: "Android",
      gpu: "Mali-G52 MC2", osVersion: 11, stickType: "Hall sliders", weightGrams: 270,
      touchscreen: true, expansion: "microSD", videoOut: "Micro HDMI", storageSpec: "eMMC",
      wireless: "Wi-Fi 5"
    },
    retailTest: {
      name: "droix.net",
      note: "Xbox Cloud Gaming worked well with a strong wireless connection.",
      url: "https://droix.net/blogs/en-gb/retroid-pocket-flip-review-with-video/"
    }
  });

  record(["retroid-pocket-g2"], {
    source: "notebookcheck.net",
    url: "https://www.notebookcheck.net/Retroid-Pocket-G2-launches-as-a-revised-Retroid-Pocket-5-with-a-more-powerful-processor.1147688.0.html",
    fields: {
      chipset: "Snapdragon G2 Gen 2", ram: 8, storage: 128, screenSizeInches: 5.5,
      batteryMah: 5000, osFamily: "Android", ramType: "LPDDR5X", panelType: "AMOLED",
      refreshRateHz: 60, osVersion: 15, wireless: "Wi-Fi 6, Bluetooth 5.4",
      charging: "27 W", videoOut: "USB-C DisplayPort 1080p", analogTriggers: true, hallSticks: true
    }
  });

  record(["retroid-pocket-mini"], {
    source: "retrohandhelds.gg",
    url: "https://retrohandhelds.gg/retroid-pocket-mini-a-linux-review",
    fields: {
      chipset: "Snapdragon 865", ram: 6, storage: 128, screenSizeInches: 3.7,
      screenWidthPx: 1280, screenHeightPx: 960, batteryMah: 4000, osFamily: "Android",
      ramType: "LPDDR4X", gpu: "Adreno 650", panelType: "AMOLED", osVersion: 10,
      wireless: "Wi-Fi 6, Bluetooth 5.1", headphone: true, expansion: "microSD",
      storageSpec: "UFS 3.1", weightGrams: 217
    },
    test: {
      name: "retrohandhelds.gg",
      note: "The reviewer found the buttons loud and could cover the speakers during play.",
      url: "https://retrohandhelds.gg/retroid-pocket-mini-a-linux-review"
    }
  });

  record(["retroid-pocket-mini-v2"], {
    source: "retroid.co.uk",
    url: "https://retroid.co.uk/product/retroid-pocket-mini/",
    fields: {
      ram: 6, storage: 128, screenSizeInches: 3.92, screenWidthPx: 1240, screenHeightPx: 1080,
      batteryMah: 4000, osFamily: "Android", ramType: "LPDDR4X", hallSticks: true,
      gpu: "Adreno 650", panelType: "AMOLED", osVersion: 13, storageSpec: "UFS 3.1",
      expansion: "microSD", wireless: "Wi-Fi 6"
    }
  });
  cite(["retroid-pocket-mini-v2"], "goretroidusa.com",
    "https://goretroidusa.com/retroid-pocket-mini-v2/", {
      chipset: "Snapdragon 865"
    });

  // ASUS
  record(["rog-ally-z1"], {
    source: "reviewed.com",
    url: "https://www.reviewed.com/gaming/content/asus-rog-ally-z1-review",
    fields: {
      chipset: "Ryzen Z1", ram: 16, storage: 512, screenSizeInches: 7, screenWidthPx: 1920,
      screenHeightPx: 1080, panelType: "IPS", wireless: "Wi-Fi 6E, Bluetooth 5.2",
      ramType: "LPDDR5", refreshRateHz: 120, batteryWh: 40, touchscreen: true,
      expansion: "microSD", osFamily: "Windows", osVersion: 11, weightGrams: 608
    }
  });

  record(["rog-ally-z1-extreme"], {
    source: "notebookcheck.net",
    url: "https://www.notebookcheck.net/Asus-ROG-Ally-Z1-Extreme-Review-Gaming-handheld-with-120-Hz-display-and-AMD-Zen4.716680.0.html",
    fields: {
      chipset: "Ryzen Z1 Extreme", ram: 16, storage: 512, screenSizeInches: 7,
      screenWidthPx: 1920, screenHeightPx: 1080, panelType: "IPS",
      wireless: "Wi-Fi 6E, Bluetooth 5.2", ramType: "LPDDR5", refreshRateHz: 120, batteryWh: 40,
      touchscreen: true, expansion: "microSD", osFamily: "Windows", osVersion: 11,
      weightGrams: 611
    },
    test: {
      name: "notebookcheck.net",
      note: "The reviewer liked the stick and trigger adjustments but found the buttons loud.",
      url: "https://www.notebookcheck.net/Asus-ROG-Ally-Z1-Extreme-Review-Gaming-handheld-with-120-Hz-display-and-AMD-Zen4.716680.0.html"
    }
  });

  // ZPG
  record(["zpg-a1-unicorn"], {
    source: "retrohandhelds.gg",
    url: "https://retrohandhelds.gg/zpg-a1-unicorn-review/",
    fields: {
      chipset: "Helio G99", ram: 6, storage: 128, screenSizeInches: 4, screenWidthPx: 720,
      screenHeightPx: 720, batteryMah: 4500, panelType: "IPS", osFamily: "Android",
      ramType: "LPDDR4X", hallSticks: true, osVersion: 13, headphone: true, expansion: "microSD",
      touchscreen: true
    }
  });

  record(["zpg-pro"], {
    source: "retrododo.com",
    url: "https://retrododo.com/zpg-pro/",
    fields: {
      ram: 1, screenSizeInches: 3.5, screenWidthPx: 480, screenHeightPx: 320, batteryMah: 2830,
      wireless: "Bluetooth 4.2"
    },
    test: {
      name: "retrododo.com",
      note: "The reviewer found the raised D-pad easy to press and liked the wraparound shoulder buttons.",
      url: "https://retrododo.com/zpg-pro/"
    }
  });
  cite(["zpg-pro"], "handhelds.wiki",
    "https://handhelds.wiki/Z-Pocket_Game_Pro", {
      chipset: "RK3326"
    });

  // Fields keep their own source even when the device has an earlier observation.
  function supplement(ids, { url, fields, test, retailTest, report, demo, preview = false, publisher }) {
    const source = publisher || new URL(url).hostname.replace(/^www\./, "");
    for (const id of ids) {
      if (!byId.has(id)) record([id], {});
      const entry = byId.get(id);
      if (fields) cite([id], source, url, fields);
      if ((test && entry.test) || (retailTest && entry.retailTest) || (report && entry.report) || (demo && entry.demo)) {
        throw new Error("Duplicate research note for " + id);
      }
      if (test) entry.test = { name: source, url, note: test, preview };
      if (retailTest) entry.retailTest = { name: source, url, note: retailTest };
      if (report) entry.report = { url, note: report };
      if (demo) entry.demo = { name: source, url, note: demo };
    }
  }

  // ANBERNIC
  supplement(["anbernic-rg-arc-d", "anbernic-rg-arc-s"], {
    url: "https://win.anbernic.com/product/334.html",
    fields: {
      dimensions: "191 x 80 x 22 mm"
    }
  });

  supplement(["anbernic-rg-arc-d", "anbernic-rg-arc-s"], {
    url: "https://www.notebookcheck.net/Anbernic-RG-ARC-Sega-Saturn-inspired-gaming-handheld-to-launch-later-this-week-from-US-69-99.765950.0.html",
    fields: {
      controls: "Eight-way D-pad, six face buttons and four shoulder buttons"
    }
  });

  supplement(["anbernic-rg-ds"], {
    url: "https://anbernic.com/products/rgds",
    fields: {
      headphone: true, wireless: "Wi-Fi 5, Bluetooth 4.2", vibration: true, gyro: true
    }
  });

  supplement(["anbernic-rg-ds"], {
    url: "https://www.androidauthority.com/anbernic-rg-ds-review-3623951/",
    fields: {
      controls: "D-pad and face buttons"
    }
  });

  supplement(["anbernic-rg-ds-plus"], {
    url: "https://anbernic.com/products/rg-ds-plus",
    fields: {
      headphone: true, wireless: "Dual-band Wi-Fi, Bluetooth 4.2", vibration: true
    }
  });

  supplement(["anbernic-rg-ds-plus"], {
    url: "https://retrohandhelds.gg/anbernic-rg-ds-plus-review/",
    fields: {
      controls: "D-pad and shoulder buttons"
    },
    test: "The reviewer found the large clamshell comfortable but disliked the rubber stylus tip."
  });

  supplement(["anbernic-rg-ds-plus"], {
    url: "https://www.reddit.com/r/ANBERNIC/comments/1wtxlxk/rg_ds_plus_insides_modifications_and_impressions/",
    report: "A modder tried damping Start and Select but preferred the original feel."
  });

  supplement(["anbernic-rg-rotate"], {
    url: "https://anbernic.com/products/rg-rotate",
    fields: {
      gyro: true, wireless: "Wi-Fi 5, Bluetooth 5.0",
      audio: "USB-C DAC adapter for 3.5 mm headphones"
    }
  });

  supplement(["anbernic-rg-rotate"], {
    url: "https://retrohandhelds.gg/anbernic-rg-rotate-review/",
    test: "The face buttons felt comfortable but the shoulders required an awkward grip."
  });

  supplement(["anbernic-rg-rotate"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/1tiwyct/my_impressions_of_the_anbernic_rg_rotate_metal/",
    report: "A metal Rotate owner found that 4:3 games displayed at about the same size as on a 3.2-inch Brick."
  });

  supplement(["anbernic-rg-rotate"], {
    url: "https://www.androidauthority.com/anbernic-rg-rotate-review-3665035/",
    fields: {
      controls: "D-pad and face buttons"
    }
  });

  supplement(["anbernic-rg-vita-pro"], {
    url: "https://anbernic.com/products/rgvita-rgvita-pro",
    fields: {
      hallSticks: true, wireless: "Wi-Fi 6, Bluetooth 5.2", audio: "Stereo speakers"
    }
  });

  supplement(["anbernic-rg-vita-pro"], {
    url: "https://retrohandhelds.gg/anbernic-rg-vita-pro-first-impressions/",
    preview: true,
    test: "The reviewer found clicky digital triggers and a hollow feel to the case."
  });

  supplement(["anbernic-rg280v"], {
    url: "https://androidpctv.com/rg280v-retro-console-specs/",
    fields: {
      headphone: true, controls: "D-pad, four face buttons and four shoulder buttons",
      shell: "Aluminum front panel"
    }
  });

  supplement(["anbernic-rg300x"], {
    url: "https://droix.net/product/anbernic-rg300x/",
    fields: {
      headphone: true, audio: "Dual speakers", vibration: true, osFamily: "OpenDingux"
    }
  });

  supplement(["anbernic-rg300x"], {
    url: "https://droix.net/blogs/en-gb/anbetnic-rg300x-review/",
    fields: {
      weightGrams: 160
    }
  });

  supplement(["anbernic-rg300x"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/125iwa1/actual_owners_is_anbernic_rg300x_a_good_pick/",
    report: "An owner liked the battery life and 640 x 480 screen."
  });

  supplement(["anbernic-rg300x"], {
    url: "https://droix.net/blogs/en-ie/anbetnic-rg300x-review/",
    fields: {
      controls: "D-pad and four face buttons"
    }
  });

  supplement(["anbernic-rg351m"], {
    url: "https://gbatemp.net/review/anbernic-rg351m.1794/",
    fields: {
      headphone: true, wireless: "Built-in Wi-Fi", controls: "Two sticks",
      shell: "Metal case with nonmetal side sections"
    },
    test: "The reviewer found that the return of built-in Wi-Fi did not bring back the earlier audio interference."
  });

  supplement(["anbernic-rg351mp"], {
    url: "https://droix.net/blogs/en-gb/anbernic-rg351mp-review/",
    fields: {
      headphone: true, wireless: "Wi-Fi via USB adapter",
      controls: "Dual analog sticks and D-pad", weightGrams: 267, batteryMah: 3500
    },
    retailTest: "The review unit needed the supplied USB adapter and dongle for wireless access."
  });

  supplement(["anbernic-rg351p"], {
    url: "https://retrohandhelds.gg/rg351p-rg351m-review/",
    fields: {
      controls: "D-pad and dual analog sticks", wireless: "USB Wi-Fi adapter on later units",
      dimensions: "151.5 x 70 x 18 mm"
    },
    test: "The reviewer liked the feel of the analog sticks and noted that the layout favors the D-pad."
  });

  supplement(["anbernic-rg351v"], {
    url: "https://www.ultrabookreview.com/47234-anbernic-rg351v-review/",
    fields: {
      headphone: true, controls: "D-pad, ABXY, four shoulder buttons and one analog stick"
    }
  });

  supplement(["anbernic-rg351v"], {
    url: "https://www.reddit.com/r/ANBERNIC/comments/1c21igb",
    report: "An owner found the rear buttons too loud for quiet play."
  });

  supplement(["anbernic-rg353m"], {
    url: "https://win.anbernic.com/product/347.html",
    fields: {
      dimensions: "145 x 70.5 x 15.9 mm", weightGrams: 230
    }
  });

  supplement(["anbernic-rg353p"], {
    url: "https://droix.net/blogs/rg353p-review/",
    fields: {
      weightGrams: 209, controls: "D-pad and dual analog sticks"
    }
  });

  supplement(["anbernic-rg353p"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/1d7nths",
    report: "A user described a button scraping the case when pressing two at once."
  });

  supplement(["anbernic-rg353v"], {
    url: "https://anbernic.com/products/rg353v-rg353vs",
    fields: {
      wireless: "Wi-Fi 5, Bluetooth 4.2", headphone: true, vibration: true
    }
  });

  supplement(["anbernic-rg353v"], {
    url: "https://retrohandhelds.gg/rh-reviews-the-anbernic-rg353v",
    fields: {
      controls: "Analog sticks and a function key"
    },
    test: "The reviewer liked the Start and Select placement and the extra function button."
  });

  supplement(["anbernic-rg35xx"], {
    url: "https://droix.net/product/anbernic-rg35xx/",
    fields: {
      osFamily: "Linux", controls: "D-pad and face buttons", videoOut: "Mini HDMI"
    }
  });

  supplement(["anbernic-rg35xx"], {
    url: "https://www.reddit.com/r/RG35XX/comments/1bw49zd",
    report: "An owner liked the portability and found the screen readable in bright sunlight."
  });

  supplement(["anbernic-rg35xx"], {
    url: "https://reviews.sbcgaming.net/2022/12/27/the-rg35xx-review/",
    fields: {
      formFactor: "vertical"
    }
  });

  supplement(["anbernic-rg35xx-plus"], {
    url: "https://droix.net/blogs/anbernic-rg35xx-plus-review-with-video/",
    fields: {
      controls: "D-pad, face buttons and menu key"
    }
  });

  supplement(["anbernic-rg35xx-plus"], {
    url: "https://www.gamesradar.com/anbernic-rg35xx-plus-review/",
    fields: {
      osFamily: "Linux"
    }
  });

  supplement(["anbernic-rg406h"], {
    url: "https://www.geekbuying.com/item/ANBERNIC-RG-406H-Game-Console-256GB-Black-527561.html",
    fields: {
      weightGrams: 265
    }
  });

  supplement(["anbernic-rg47g1", "anbernic-rg47g1-8"], {
    url: "https://anbernic.com/products/rg-47g1",
    fields: {
      hallSticks: true, wireless: "Wi-Fi 5, Bluetooth 5.0"
    }
  });

  supplement(["anbernic-rg47g1", "anbernic-rg47g1-8"], {
    url: "https://retrohandhelds.gg/anbernic-rg-47g1-first-impressions/",
    preview: true,
    test: "Early testing highlighted the brightness and color of the 120 Hz LTPS panel."
  });

  supplement(["anbernic-rg505"], {
    url: "https://anbernic.com/products/rg505",
    fields: {
      hallSticks: true, gyro: true, wireless: "Dual-band Wi-Fi, Bluetooth 5.0"
    }
  });

  supplement(["anbernic-rg505"], {
    url: "https://retrohandhelds.gg/rh-reviews-the-anbernic-rg505/",
    test: "Some 3DS games showed graphics glitches in the Android version of Citra tested at the time."
  });

  supplement(["anbernic-rg505"], {
    url: "https://www.reddit.com/r/ANBERNIC/comments/1buooxr",
    report: "One owner found the shoulder buttons too clicky."
  });

  supplement(["anbernic-rg552"], {
    url: "https://anbernic.com/products/anbernic-rg552",
    fields: {
      headphone: true, controls: "Dual sticks", vibration: true, batteryWh: 24,
      activeCooling: true
    }
  });

  supplement(["anbernic-rg552"], {
    url: "https://retrohandhelds.gg/rh-reviews-the-anbernic-rg552/",
    test: "The reviewer estimated three to five hours per charge depending on the game."
  });

  supplement(["anbernic-win600", "anbernic-win600-128", "anbernic-win600-1tb"], {
    url: "https://anbernic.com/products/new-anbernic-win600",
    fields: {
      headphone: true, wireless: "Wi-Fi 5, Bluetooth 4.2", vibration: true,
      batteryPack: "Two 4500 mAh cells in series"
    }
  });

  supplement(["anbernic-win600", "anbernic-win600-128", "anbernic-win600-1tb"], {
    url: "https://www.reddit.com/r/ANBERNIC/comments/1ueiutu/is_a_win600_worth_the_purchase_in_2026/",
    report: "A Win600 owner reported repeated phantom touches on the touchscreen."
  });

  supplement(["anbernic-win600", "anbernic-win600-128", "anbernic-win600-1tb"], {
    url: "https://www.notebookcheck.net/Anbernic-Win600-launches-for-US-314-99-with-AMD-Athlon-Silver-3020e-and-Athlon-Silver-3050e-APUs.636036.0.html",
    fields: {
      controls: "Left stick below the D-pad"
    }
  });

  // ASUS
  supplement(["asus-xbox-ally"], {
    url: "https://rog.asus.com/us/gaming-handhelds/rog-ally/rog-xbox-ally-2025/spec/",
    fields: {
      headphone: true, analogTriggers: true, controls: "Hall effect triggers and D-pad"
    }
  });

  supplement(["asus-xbox-ally-x"], {
    url: "https://rog.asus.com/us/gaming-handhelds/rog-ally/rog-xbox-ally-x-2025/",
    fields: {
      audio: "Dual Smart Amp speakers", controls: "D-pad and ABXY", vibration: true
    }
  });

  supplement(["asus-xbox-ally-x"], {
    url: "https://www.reddit.com/r/XboxAlly/comments/1w3brov/xbox_ally_x_shell_replacement/",
    report: "The grips made the unit feel too thick for one owner."
  });

  supplement(["asus-xbox-ally-x20"], {
    url: "https://rog.asus.com/us/gaming-handhelds/rog-ally/rog-xbox-ally-x20-2026/spec/",
    fields: {
      headphone: true, stickType: "TMR", analogTriggers: true, controls: "Transforming D-pad"
    }
  });

  // AYANEO
  supplement(["ayaneo-2"], {
    url: "https://droix.net/blogs/et/ayaneo-2-review-aaa-mangude-pihuarvuti/",
    fields: {
      osFamily: "Windows", wireless: "Wi-Fi 6", batteryWh: 50.25
    }
  });

  supplement(["ayaneo-3"], {
    url: "https://www.ayaneo.com/product/AYANEO-3.html",
    fields: {
      osFamily: "Windows", osVersion: 11
    }
  });

  supplement(["ayaneo-3"], {
    url: "https://ayaneo.co/blog/ayaneo-3-review/",
    fields: {
      weightGrams: 690, dimensions: "289 x 115 x 22 mm"
    }
  });

  supplement(["ayaneo-air"], {
    url: "https://www.gadgetbytenepal.com/ayaneo-air-review/",
    fields: {
      osFamily: "Windows", osVersion: 11, wireless: "Wi-Fi 6, Bluetooth 5.2", batteryWh: 28,
      weightGrams: 398
    },
    test: "The reviewer found Windows navigation cumbersome on the small touchscreen."
  });

  supplement(["ayaneo-air-1s"], {
    url: "https://www.ayaneo.com/product/AYANEOAIR1S",
    fields: {
      osFamily: "Windows", storageSpec: "M.2 2280 PCIe SSD", gyro: true, activeCooling: true
    }
  });

  supplement(["ayaneo-air-1s"], {
    url: "https://liliputing.com/ayaneo-air-1s-is-getting-a-ryzen-7-8840u-upgrade/",
    fields: {
      hallSticks: true
    }
  });

  supplement(["ayaneo-air-plus"], {
    url: "https://next.ayaneo.com/product/AYANEO-AIR-Plus.html",
    fields: {
      osFamily: "Windows", wireless: "Wi-Fi 6"
    }
  });

  supplement(["ayaneo-flip-1s-ds"], {
    url: "https://droix.net/blogs/en-ie/ayaneo-flip-1s-ds-review/",
    fields: {
      stickType: "TMR"
    }
  });

  supplement(["ayaneo-flip-1s-kb"], {
    url: "https://www.comparehandhelds.com/devices/ayaneo-flip-1s-kb",
    fields: {
      osFamily: "Windows", osVersion: 11, ram: 32, weightGrams: 650,
      wireless: "Wi-Fi and Bluetooth"
    }
  });

  supplement(["ayaneo-flip-1s-kb"], {
    url: "https://www.blibli.com/p/ayaneo-flip-1s-kb-portable-gaming-pc-windows-gaming-console-handheld/ps--MYP-70022-03511",
    fields: {
      batteryWh: 45
    }
  });

  supplement(["ayaneo-flip-ds"], {
    url: "https://www.retrodock.com/handhelds/ayaneo/ayaneo-flip-ds/",
    fields: {
      osFamily: "Windows", osVersion: 11, formFactor: "clamshell"
    }
  });

  supplement(["ayaneo-flip-kb"], {
    url: "https://www.notebookcheck.net/Ayaneo-Flip-KB-review-handheld-console-with-great-functionality-powered-by-the-less-efficient-AMD-Ryzen-7-8840U.902381.0.html",
    fields: {
      osFamily: "Windows", osVersion: 11, wireless: "Wi-Fi 6E, Bluetooth 5.2", hallSticks: true,
      vibration: true, controls: "Keyboard, finger mouse and D-pad", formFactor: "clamshell",
      weightGrams: 650
    }
  });

  supplement(["ayaneo-geek"], {
    url: "https://ayaneo.co/sg/product/geek-ayaneo/",
    fields: {
      ramType: "LPDDR5", osFamily: "Windows", weightGrams: 680
    }
  });

  supplement(["ayaneo-konkr-advance", "ayaneo-konkr-advance-4"], {
    url: "https://www.manualslib.com/manual/4664250/Ayaneo-Konkr-Pocket-Advance.html",
    fields: {
      controls: "D-pad, ABXY, L1/R1 and L2/R2", usb: "USB-C"
    }
  });

  supplement(["ayaneo-konkr-fit-370"], {
    url: "https://retrodex.org/handheld/konkr-fit/",
    fields: {
      controls: "LC and RC shoulder buttons", wireless: "Wi-Fi 6, Bluetooth 5.4"
    }
  });

  supplement(["ayaneo-konkr-fit-470"], {
    url: "https://videocardz.com/newz/ayaneo-reveals-konkr-fit-ryzen-ai-hx-370-470-gaming-handheld-price-price-starts-at-999",
    fields: {
      headphone: true, usb: "USB-C at 40 and 10 Gbps"
    }
  });

  supplement(["ayaneo-konkr-fit-470"], {
    url: "https://store.ayaneo.com/article/918",
    fields: {
      stickType: "TMR", controls: "Hall effect linear triggers"
    }
  });

  supplement(["ayaneo-konkr-fit-elite"], {
    url: "https://ayaneo.co/blog/konkr-pocket-fit-pre-order/",
    fields: {
      hallSticks: true, wireless: "Wi-Fi, Bluetooth 6.0"
    }
  });

  supplement(["ayaneo-konkr-fit-elite"], {
    url: "https://www.reddit.com/r/KonkrPocketFit/comments/1stgi1z/battery_in_konkr_pocket_fit_elite/",
    report: "One owner expected longer battery life and reported rapid drain even in Eco and Streaming modes."
  });

  supplement(["ayaneo-konkr-fit-g3"], {
    url: "https://ayaneo.co/en-gb/product/konkr-pocket-fit/",
    fields: {
      hallSticks: true, wireless: "Wi-Fi, Bluetooth 5.3"
    }
  });

  supplement(["ayaneo-konkr-fit-g3"], {
    url: "https://retrohandhelds.gg/konkr-pocket-fit-review/",
    test: "The G3 Gen 3 unit had a light D-pad with a distinct pivot."
  });

  supplement(["ayaneo-konkr-fit-g3"], {
    url: "https://www.reddit.com/r/KonkrPocketFit/comments/1xhub2b/how_are_you_all_enjoying_your_konkr_pocket_fit_im/",
    report: "A 16 GB / 512 GB G3 owner reported a positive experience after about nine months."
  });

  supplement(["ayaneo-kun"], {
    url: "https://www.notebookcheck.net/Ayaneo-Kun-gaming-handheld-in-review-Performance-beast-for-individualists.797526.0.html",
    fields: {
      osFamily: "Windows", osVersion: 11, weightGrams: 950, wireless: "Wi-Fi 6E"
    }
  });

  supplement(["ayaneo-kun"], {
    url: "https://www.pcgamer.com/hardware/handheld-gaming-pcs/ayaneo-kun-review/",
    test: "At 30 W the unit ran for nearly two hours in the PCMark 10 gaming battery test."
  });

  supplement(["ayaneo-next", "ayaneo-next-pro"], {
    url: "https://www.ayaneo.com/product/ayaneo-next.html",
    fields: {
      osFamily: "Windows", weightGrams: 720
    }
  });

  supplement(["ayaneo-next-2", "ayaneo-next-2-128", "ayaneo-next-2-64"], {
    url: "https://ayaneo.com/article/920",
    fields: {
      controls: "Dual programmable touchpads", wireless: "Wi-Fi, Bluetooth 5.4"
    }
  });

  supplement(["ayaneo-pocket-air"], {
    url: "https://www.timeextension.com/reviews/ayaneo-pocket-air-the-new-handheld-emulation-king",
    fields: {
      ram: 6, storage: 128, weightGrams: 380, expansion: "Shared microSD and nano-SIM slot"
    },
    test: "The reviewer liked the responsive D-pad for fighting games."
  });

  supplement(["ayaneo-pocket-air-mini", "ayaneo-pocket-air-mini-4"], {
    url: "https://furper.com/collections/best-selling-products/products/ayaneo-pocket-air-mini",
    fields: {
      hallSticks: true, activeCooling: true, batteryMah: 4500
    }
  });

  supplement(["ayaneo-pocket-air-mini", "ayaneo-pocket-air-mini-4"], {
    url: "https://device.report/m/9a0b31d620d16b318c64a2ea00915bd3ef48ee7d39a5683afbc0387ab8e9b065_optim.pdf#page=1",
    fields: {
      headphone: true
    }
  });

  supplement(["ayaneo-pocket-air-mini", "ayaneo-pocket-air-mini-4"], {
    url: "https://retrohandhelds.gg/ayaneo-pocket-air-mini-first-impressions",
    preview: true,
    test: "The reviewer found the sticks easy to move and the shoulder buttons light and clicky."
  });

  supplement(["ayaneo-pocket-dmg"], {
    url: "https://droix.net/product/ayaneo-pocket-dmg/?country=US&currency=USD",
    fields: {
      controls: "Analog stick and D-pad", formFactor: "vertical"
    }
  });

  supplement(["ayaneo-pocket-evo"], {
    url: "https://ayaneo.co/en-gb/product/ayaneo-pocket-evo/",
    fields: {
      wireless: "Wi-Fi, Bluetooth 5.3", audio: "Stereo speakers"
    }
  });

  supplement(["ayaneo-pocket-micro"], {
    url: "https://www.ayaneo.com/article/851",
    fields: {
      weightGrams: 233, controls: "Swappable shoulder button assignments"
    }
  });

  supplement(["ayaneo-pocket-micro-2", "ayaneo-pocket-micro-2-12", "ayaneo-pocket-micro-2-8"], {
    url: "https://www.notebookcheck.net/Ayaneo-s-Pocket-Micro-2-premium-compact-handheld-launches-with-a-239-starting-price.1329561.0.html",
    fields: {
      headphone: true, wireless: "Wi-Fi 6, Bluetooth 5.1", stickType: "Recessed TMR"
    }
  });

  supplement(["ayaneo-pocket-micro-2", "ayaneo-pocket-micro-2-12", "ayaneo-pocket-micro-2-8"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/1yhwi1v/pocket_micro_2_the_best/",
    report: "An owner playing Shadow Hearts praised the button feel and sharp display."
  });

  supplement(["ayaneo-pocket-s-mini"], {
    url: "https://ayaneo.com/article/915",
    fields: {
      osFamily: "Android"
    }
  });

  supplement(["ayaneo-pocket-s2"], {
    url: "https://www.ayaneo.com/product/AYANEO-Pocket-S2.html",
    fields: {
      weightGrams: 416
    }
  });

  supplement(["ayaneo-pocket-s2-pro"], {
    url: "https://www.ayaneo.com/product/AYANEO-Pocket-S2.html",
    fields: {
      hallSticks: true, wireless: "Wi-Fi"
    }
  });

  supplement(["ayaneo-slide"], {
    url: "https://www.aya-neo.jp/ayaneo-slide",
    fields: {
      osFamily: "Windows", osVersion: 11
    }
  });

  // GAMEFORCE
  supplement(["gameforce-ace"], {
    url: "https://retrodex.org/handheld/gameforce-ace/",
    fields: {
      formFactor: "horizontal", wireless: "Wi-Fi 5, Bluetooth 4.2 BLE"
    }
  });

  supplement(["gameforce-ace"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/1l0egdy/gameforce_ace_suuuuuuucks/",
    report: "A used Ace owner found the screen too bright for nighttime play."
  });

  supplement(["gameforce-chi"], {
    url: "https://retrohandhelddb.com/handhelds/chi-gameforce",
    fields: {
      weightGrams: 212, dimensions: "154 x 86 x 19 to 28 mm"
    }
  });

  supplement(["gameforce-chi"], {
    url: "https://droix.net/blogs/en-au/gameforce-chi-review/",
    fields: {
      osFamily: "EmuELEC", controls: "D-pad, four face buttons and dual analog sticks"
    }
  });

  // GPD
  supplement(["gpd-win"], {
    url: "https://www.ultrabookreview.com/14380-gpd-win-review/",
    fields: {
      screenSizeInches: 5.5, screenWidthPx: 1280, screenHeightPx: 720, touchscreen: true,
      usb: "USB-C", headphone: true, videoOut: "Mini HDMI", panelType: "H-IPS"
    }
  });

  supplement(["gpd-win"], {
    url: "https://www.neowin.net/news/review-gpd-win---a-windows-10-handheld-with-roots-from-portable-gaming/",
    fields: {
      controls: "Keyboard and gamepad", formFactor: "clamshell"
    }
  });

  supplement(["gpd-win-2"], {
    url: "https://www.umpcportal.com/products/gpd/win%202",
    fields: {
      osFamily: "Windows", osVersion: 10, controls: "Dual joysticks and game buttons"
    }
  });

  supplement(["gpd-win-3"], {
    url: "https://www.notebookcheck.net/GPD-Win-3-Review-The-Unofficial-Microsoft-Switch.514859.0.html",
    fields: {
      osFamily: "Windows", osVersion: 10, controls: "Slide-out keyboard and shoulder buttons"
    }
  });

  supplement(["gpd-win-4"], {
    url: "https://en.wikipedia.org/wiki/GPD_Win_4",
    fields: {
      osFamily: "Windows", osVersion: 11, controls: "D-pad, ABXY and analog triggers",
      weightGrams: 598, batteryWh: 45.62
    }
  });

  supplement(["gpd-win-4-2025"], {
    url: "https://ecommerce.datablitz.com.ph/products/gpd-win-4-2025-amd-ryzen-ai-9-hx-370-6-1920x1080-32gb-ram-lpddr5x-7500mt-s-2tb-ssd-amd-radeon-890m-graphics-rdna3-windows-11-handheld-gaming-pc-console-black",
    fields: {
      headphone: true, controls: "Gamepad with right joystick"
    }
  });

  supplement(["gpd-win-5"], {
    url: "https://www.gpd.hk/gpdwin5techspecs34524234456",
    fields: {
      audio: "Two 2 W speakers", controls: "Desktop and on-screen keyboard shortcuts"
    }
  });

  supplement(["gpd-win-max"], {
    url: "https://www.gpd.hk/newsinfo/395152.html?templateId=21804",
    fields: {
      controls: "Keyboard and touchpad", videoOut: "HDMI"
    }
  });

  supplement(["gpd-win-max"], {
    url: "https://www.yodobashi.com/product/100000001005877150/",
    fields: {
      osFamily: "Windows", osVersion: 10, weightGrams: 790
    }
  });

  supplement(["gpd-win-max-2"], {
    url: "https://www.gpd.hk/gpdwinmax2techspecs",
    fields: {
      osFamily: "Windows", osVersion: 11,
      controls: "Mouse mode switch and two programmable buttons"
    }
  });

  supplement(["gpd-win-max-2-2025"], {
    url: "https://www.whatgeek.com/products/gpd-win-max-2-2025-handheld-gaming-pc",
    fields: {
      hallSticks: true, wireless: "Wi-Fi 6E, Bluetooth 5.3"
    }
  });

  supplement(["gpd-win-max-3"], {
    url: "https://videocardz.com/newz/gpd-win-max-3-appears-with-ryzen-ai-max-395-and-388-apus-9-06-inch-165hz-amoled-display",
    fields: {
      headphone: true, controls: "Keyboard, touchpad and integrated game controls",
      usb: "USB4 and USB 3.2 Gen 2 Type-C", videoOut: "HDMI 2.1 and DisplayPort 2.1",
      wireless: "Wi-Fi 6E, Bluetooth 5.3"
    }
  });

  supplement(["gpd-win-mini"], {
    url: "https://gpdstore.net/kb/faq/kb-article/gpd-win-mini-faq/",
    fields: {
      osFamily: "Windows", osVersion: 11, usb: "USB-C", controls: "D-pad and face buttons",
      formFactor: "clamshell"
    }
  });

  supplement(["gpd-win-mini"], {
    url: "https://stage.gpdstore.net/en-ie/blog/gpd-win-mini-2024-review/",
    fields: {
      weightGrams: 520
    }
  });

  supplement(["gpd-win-mini-2025"], {
    url: "https://www.geekbuying.com/item/GPD-WIN-Mini-2025-Handheld-Game-Console-White-EU-Plug-527589.html",
    fields: {
      headphone: true, analogTriggers: true
    }
  });

  supplement(["gpd-win-mini-ultra"], {
    url: "https://gpdstore.net/en-gb/blog/gpd-win-mini-ultra-announced/",
    fields: {
      controls: "Capacitive sticks, Hall triggers and keyboard",
      wireless: "Wi-Fi 6E, Bluetooth 5.4", usb: "Two USB4 v2 ports"
    }
  });

  supplement(["gpd-win-mini-ultra"], {
    url: "https://www.reddit.com/r/gpdwin/comments/1yl48yi/the_allrounder_handheld_gpd_win_mini_ultra/",
    report: "A user with large hands reported comfortable extended sessions with the Mini Ultra."
  });

  supplement(["gpd-xd-plus"], {
    url: "https://androidpctv.com/gpd-xd-plus-already-on-sale-officially/",
    fields: {
      controls: "Analog sticks, D-pad and triggers", batteryMah: 6000,
      wireless: "Dual-band Wi-Fi, Bluetooth 4.1", dimensions: "155 x 89 mm"
    }
  });

  supplement(["gpd-xp"], {
    url: "https://www.gizmochina.com/2021/11/05/gpd-xp-game-console-carrying-6gb-ram-and-128gb-storage-now-available-from-minixpc/",
    fields: {
      controls: "D-pad and face buttons", wireless: "Wi-Fi 6, Bluetooth 5", weightGrams: 370
    }
  });

  supplement(["gpd-xp-plus"], {
    url: "https://liliputing.com/gpd-xp-plus-is-a-modular-handheld-game-console-with-mediatek-dimensity-1200-wifi-6-and-android/",
    fields: {
      controls: "Modular controller", wireless: "Wi-Fi 6, Bluetooth 5.2", weightGrams: 370
    }
  });

  // LOGITECH
  supplement(["logitech-g-cloud"], {
    url: "https://support.logi.com/hc/en-in/articles/7712834867991-Specification-Logitech-G-CLOUD-Gaming-Handheld",
    fields: {
      osFamily: "Android", osVersion: 11, controls: "D-pad, ABXY, sticks, bumpers and triggers"
    }
  });

  supplement(["logitech-g-cloud"], {
    url: "https://www.pcgamer.com/logitech-g-cloud-review-performance/",
    test: "The reviewer found the G Cloud light and comfortable to hold."
  });

  // AYN
  supplement(["loki"], {
    url: "https://droix.net/blogs/en-gb/ayn-loki-ayn-loki-max-review-with-video/",
    fields: {
      controls: "Analog sticks, D-pad and face buttons", osFamily: "Windows"
    }
  });

  // MIYOO
  supplement(["miyoo-a30"], {
    url: "https://droix.net/blogs/miyoo-a30-review/",
    fields: {
      screenSizeInches: 2.8, panelType: "IPS", screenWidthPx: 640, screenHeightPx: 480,
      controls: "D-pad and single analog stick", wireless: "2.4 GHz Wi-Fi", osFamily: "Linux",
      dimensions: "127 x 58 x 15 mm"
    },
    retailTest: "The reviewer found the directional pad responsive and the buttons quite clicky."
  });

  supplement(["miyoo-flip-v2"], {
    url: "https://lomiyoo.com/products/miyoo-flip-v2",
    fields: {
      controls: "Dual joysticks", wireless: "Dual-band Wi-Fi, Bluetooth 4.2"
    }
  });

  supplement(["miyoo-flip-v2"], {
    url: "https://www.reddit.com/r/retrogameofthemonth/comments/1v98gut/miyoo_flip_v2/",
    report: "One owner particularly liked the pastel button colors."
  });

  supplement(["miyoo-mini"], {
    url: "https://www.youtube.com/watch?v=TG651SB1fyA",
    fields: {
      controls: "Face buttons", audio: "Speaker"
    }
  });

  supplement(["miyoo-mini"], {
    url: "https://www.reddit.com/r/MiyooMini/comments/1w6licx/miyoo_mini_screen_replaced/",
    report: "An owner reported fitting a V4 screen in a V2 Mini and liked the result."
  });

  supplement(["miyoo-mini-flip"], {
    url: "https://lomiyoo.com/products/miyoo-mini-flip",
    fields: {
      wireless: "2.4 GHz Wi-Fi"
    }
  });

  supplement(["miyoo-mini-flip"], {
    url: "https://www.handheldgameconsoles.games/products/miyoo-mini-flip-retro-handheld-game-console-with-new-hinge-2-8ips-screen-portable-video-game-consoles-classic-gaming-emulator",
    fields: {
      controls: "D-pad and ABXY buttons"
    }
  });

  supplement(["miyoo-mini-plus-v3"], {
    url: "https://www.tiny-deals.com/toy/game/miyoo-mini-plus-v3-retro-handheld-game-console-3-5inch-ips-hd-screen-3000mah-wifi-20000-game-linux-system-portable-video-players/",
    fields: {
      cpu: "Dual-core ARM Cortex-A7 at 1.2 GHz", wireless: "Wi-Fi"
    }
  });

  supplement(["miyoo-mini-plus-v3"], {
    url: "https://videogame-console-reviews.com/miyoo-mini-plus-v3-review-portable-retro-console-2025",
    fields: {
      controls: "D-pad and side buttons"
    }
  });

  supplement(["miyoo-mini-plus-v3"], {
    url: "https://www.daraz.com.bd/products/for-miyoo-mini-plus-v3-retro-handheld-game-console-35inch-ips-hd-screen-3000mah-wifi-20000-games-linux-system-video-players-i465118259.html",
    fields: {
      shell: "Plastic"
    }
  });

  supplement(["miyoo-mini-v4"], {
    url: "https://www.pocketablegaming.com/articles/miyoo/miyoo-mini-v4-review",
    fields: {
      cpu: "Dual-core ARM Cortex-A7 at 1.2 GHz", controls: "Shoulder buttons", usb: "USB-C",
      dimensions: "93.5 x 65 x 18 mm"
    }
  });

  supplement(["miyoo-mini-v4"], {
    url: "https://www.emulatorone.com/en/hardware/miyoo",
    fields: {
      chipset: "SigmaStar SSD202D", osFamily: "Linux"
    }
  });

  // MOQI
  supplement(["moqi-i7"], {
    url: "https://www.retroshelf.org/devices/snail-moqi-i7",
    fields: {
      controls: "Analog sticks and L1/R1"
    }
  });

  supplement(["moqi-i7s"], {
    url: "https://krianapps.blogspot.com/2019/07/moqi-i7s-review.html",
    fields: {
      controls: "Analog sticks", audio: "Headphone jack"
    }
  });

  supplement(["moqi-i7s"], {
    url: "https://handheldsarena.com/devices/snail/moqi-i7s/",
    fields: {
      dimensions: "205 x 98 x 25 mm"
    }
  });

  // MSI
  supplement(["msi-claw-7-ai-plus"], {
    url: "https://storage-asset.msi.com/specSheet/id/hh/Claw%207%20AI%2B%20A2VM-024ID.pdf#page=1",
    fields: {
      ram: 32, storage: 512, screenSizeInches: 7, screenWidthPx: 1920, screenHeightPx: 1080,
      panelType: "IPS-level", refreshRateHz: 120, wireless: "Wi-Fi 6E, Bluetooth 5.3",
      variant: "A2VM-024ID, 512 GB", chipset: "Intel Core Ultra 7 258V", gpu: "Intel Arc 140V",
      touchscreen: true, ramType: "LPDDR5X-8533", storageSpec: "M.2 2230 PCIe 4.0 NVMe",
      hallSticks: true, analogTriggers: true,
      controls: "Hall triggers, D-pad and two macro buttons", vibration: true,
      osFamily: "Windows", osVersion: 11, weightGrams: 675, audio: "Two 2 W speakers",
      headphone: true
    }
  });

  supplement(["msi-claw-8-ai-plus"], {
    url: "https://www.msi.com/Handheld/Claw-8-AI-PLUS-A2VMX/Specification",
    fields: {
      osFamily: "Windows", osVersion: 11, hallSticks: true, analogTriggers: true
    }
  });

  supplement(["msi-claw-8-ai-plus"], {
    url: "https://storage-asset.msi.com/excelSku/us/hh/Claw%208%20AI%2B%20A2VM-001US.pdf#page=1",
    fields: {
      chipset: "Intel Core Ultra 7 258V"
    }
  });

  supplement(["msi-claw-8-ex"], {
    url: "https://www.excaliberpc.com/828851/msi-claw-ex-ai-cg3em-024us.html",
    fields: {
      hallSticks: true, analogTriggers: true, wireless: "Wi-Fi 7, Bluetooth 6.0"
    }
  });

  supplement(["msi-claw-8-ex-g3"], {
    url: "https://storage-asset.msi.com/specSheet/us/hh/Claw%208%20EX%20AI%2B%20CG3M-072USY.pdf#page=1",
    fields: {
      hallSticks: true, analogTriggers: true, wireless: "Wi-Fi 7, Bluetooth 6.0"
    }
  });

  supplement(["msi-claw-a8"], {
    url: "https://us-store.msi.com/Claw-A8-BZ2EM-070US",
    fields: {
      hallSticks: true, analogTriggers: true, wireless: "Wi-Fi 7, Bluetooth 5.4"
    }
  });

  supplement(["msi-claw-a8"], {
    url: "https://www.reddit.com/r/MSIClaw/comments/1xa5y8b/msi_claw_a8_on_steam/",
    report: "One user reported dual booting SteamOS and Windows on the Claw A8."
  });

  // AYN
  supplement(["odin3-ultra"], {
    url: "https://www.kibotek.com/en/kibostore/ayn-odin-3-ultra-24gb-1tb-portable-gaming-console/",
    fields: {
      weightGrams: 390
    }
  });

  // ONEXFLY
  supplement(["onexfly-f1-pro"], {
    url: "https://gametechplanet.com/articles/onexfly-f1-pro-hx-370-review",
    fields: {
      hallSticks: true, wireless: "Wi-Fi 6, Bluetooth 5.2"
    }
  });

  supplement(["onexfly-f1-pro"], {
    url: "https://www.pcgamer.com/hardware/handheld-gaming-pcs/onexplayer-onexfly-f1-pro-review/",
    test: "The reviewer liked performance at 15 W with upscaling and frame generation but criticized battery life."
  });

  supplement(["onexfly-f1-pro"], {
    url: "https://www.reddit.com/r/OneXPlayer/comments/1lvnsr3",
    report: "A user found the gyro activation settings hard to configure."
  });

  // ONEXPLAYER
  supplement(["onexplayer-1s"], {
    url: "https://droix.co.uk/product/onexplayer-1s/",
    fields: {
      osFamily: "Windows", osVersion: 10, controls: "Bumpers and shoulder buttons",
      batteryMah: 15300
    }
  });

  supplement(["onexplayer-2"], {
    url: "https://onexplayer.bg/en/onexplayer2_spec",
    fields: {
      osFamily: "Windows", osVersion: 11, controls: "Detachable controllers"
    }
  });

  supplement(["onexplayer-2-pro"], {
    url: "https://www.gadgetbytenepal.com/onexplayer-2-pro-launched/",
    fields: {
      controls: "ABXY and right joystick"
    }
  });

  supplement(["onexplayer-2-pro"], {
    url: "https://www.reddit.com/r/OneXPlayer/comments/1ppc33u/was_this_a_good_deal_onexplayer_2_pro_7840u_32gb/",
    report: "A user running Bazzite reported no sound through either speakers or the headphone jack."
  });

  supplement(["onexplayer-3"], {
    url: "https://www.microcenter.com/product/717855/onexplayer-3-next-gen-3-in-1-ai-gaming-and-versatile-handheld?storeID=101",
    fields: {
      headphone: true, wireless: "Wi-Fi 7, Bluetooth 5.4",
      controls: "Remappable buttons and adjustable stick dead zones", batteryWh: 85
    }
  });

  supplement(["onexplayer-apex"], {
    url: "https://droix.net/product/onexplayer-onexfly-apex/",
    fields: {
      controls: "Dual sticks, D-pad and triggers", batteryWh: 85,
      wireless: "Wi-Fi 6E, Bluetooth 5.2"
    }
  });

  supplement(["onexplayer-apex-air"], {
    url: "https://onexplayerstore.com/products/onexfly-apex-air-8-gaming-handheld-with-intel-arc-g3-extreme",
    fields: {
      controls: "Two-stage adjustable triggers"
    }
  });

  supplement(["onexplayer-apex-air"], {
    url: "https://www.comparehandhelds.com/devices/onexplayer-onexfly-apex-air",
    fields: {
      wireless: "Wi-Fi and Bluetooth"
    }
  });

  supplement(["onexplayer-mini"], {
    url: "https://onexplayer.bg/en/onexplayer_mini_intel_spec",
    fields: {
      osFamily: "Windows", osVersion: 11, usb: "USB-C", wireless: "Bluetooth"
    }
  });

  supplement(["onexplayer-mini"], {
    url: "https://www.konsyse.com/articles/onexplayer-mini-review-pros-and-cons/",
    fields: {
      controls: "Analog sticks, ABXY and shoulder triggers"
    }
  });

  supplement(["onexplayer-mini-pro"], {
    url: "https://ecommerce.datablitz.com.ph/products/onexplayer-mini-pro-amd-ryzen-6800u-16gb-ram-512gb-ssd-handheld-game-console-black",
    fields: {
      osFamily: "Windows", osVersion: 11
    }
  });

  supplement(["onexplayer-sugar-1"], {
    url: "https://www.retrodock.com/handhelds/onexplayer/sugar-1/",
    fields: {
      controls: "Four directional buttons with magnetic D-pad attachment", wireless: "Wi-Fi"
    }
  });

  supplement(["onexplayer-x1"], {
    url: "https://www.retrodock.com/handhelds/onexplayer/onexplayer-x1/",
    fields: {
      osFamily: "Windows", osVersion: 11, controls: "Detachable controllers"
    }
  });

  supplement(["onexplayer-x1-air"], {
    url: "https://manuals.plus/ae/3256811956697556",
    fields: {
      osFamily: "Windows", osVersion: 11, controls: "Dual sticks, D-pad and ABXY"
    }
  });

  supplement(["onexplayer-x1-mini"], {
    url: "https://droix.net/blogs/en-gb//onexplayer-x1-mini-review/",
    fields: {
      dimensions: "210 x 129 x 20 mm"
    }
  });

  supplement(["onexplayer-x1-mini"], {
    url: "https://thumbtested.com/handhelds/onexplayer-x1-mini-8840u/",
    fields: {
      controls: "Detachable gamepad"
    }
  });

  supplement(["onexplayer-x1-pro"], {
    url: "https://www.notebookcheck.net/XL-gaming-handheld-tablet-and-laptop-OneXplayer-X1-Pro-review.983190.0.html",
    fields: {
      dimensions: "253 x 164 x 15 mm"
    }
  });

  supplement(["onexplayer-x1-pro"], {
    url: "https://www.retrodock.com/handhelds/onexplayer/onexplayer-x1-pro/",
    fields: {
      controls: "Analog sticks on detachable controllers"
    }
  });

  supplement(["onexplayer-x1-pro-470"], {
    url: "https://onexplayerstore.com/products/onexplayer-x1-pro-amd-ryzen%E2%84%A2-ai-9-hx-370-8840u-10-95-3-in-1-gaming-handheld-pc-bundle-onexgpu2",
    fields: {
      batteryWh: 65.02, charging: "100 W", stickType: "ALPS", analogTriggers: true
    }
  });

  supplement(["onexplayer-x1-pro-470"], {
    url: "https://thumbtested.com/handhelds/onexplayer-x1-pro-hx-470/",
    fields: {
      usb: "Two USB4 Type-C ports"
    }
  });

  supplement(["onexplayer-x2-air"], {
    url: "https://gogamegeek.com/products/onexplayer-x2-air-handheld-gaming-pc",
    fields: {
      headphone: true, controls: "Hall effect triggers", usb: "Two USB4 Type-C ports"
    }
  });
  supplement(["onexplayer-x2-air"], {
    url: "https://win-tab.net/imported/onexplayer-x2-air-2610112/",
    publisher: "WinTab",
    preview: true,
    test: "Independent hands-on coverage identifies the X2 Air as the Core Ultra 7 258V 10.95-inch 3-in-1 model and confirms its lower launch price relative to the original X2."
  });
  supplement(["onexplayer-x2-air"], {
    url: "https://www.reddit.com/r/OneXPlayer/comments/1uooxc1/new_x2_arrived_time_to_compare_with_x1_air/",
    report: "An owner comparing the X2 with an X1 Air reported equal or better gaming battery life at the same settings, with a noticeable performance increase when plugged in."
  });

  supplement(["onexplayer-x2-mini"], {
    url: "https://onexplayerstore.com/products/onexplayer-x2-mini-with-intel%C2%AE-arc%E2%84%A2-g3-extreme-8-8-oled-3-in-1-gaming-handheld",
    fields: {
      controls: "Adjustable trigger travel and back buttons"
    }
  });

  supplement(["onexplayer-x2-mini"], {
    url: "https://droix.eu/product/onexplayer-x2-mini/",
    fields: {
      batteryWh: 85, wireless: "Bluetooth 5.4", usb: "USB-C"
    }
  });

  supplement(["onexplayer-x2-mini-pro"], {
    url: "https://droix.net/blogs/en-gb/onexplayer-x2-mini-and-x2-mini-pro-pre-orders/",
    fields: {
      controls: "Detachable controllers", batteryWh: 85, charging: "USB-C"
    }
  });

  supplement(["onexplayer-x2-mini-pro"], {
    url: "https://onexplayer.net/ar/product/onexplayer-x2-mini-pro/",
    fields: {
      headphone: true, usb: "USB-C"
    }
  });

  // POWKIDDY
  supplement(["powkiddy-brick"], {
    url: "https://www.trimuistore.com/products/trimui-brick-retro-handheld-game-console",
    fields: {
      controls: "Removable shoulder buttons", audio: "Two 0.5 W speakers"
    }
  });

  supplement(["powkiddy-brick"], {
    url: "https://retrohandhelds.gg/trimui-brick-review/",
    test: "The reviewer found the stock shoulder buttons adequate without switching caps."
  });

  supplement(["powkiddy-rgb10"], {
    url: "https://www.retroshelf.org/devices/powkiddy-rgb10",
    fields: {
      controls: "Analog stick and volume buttons", formFactor: "horizontal", usb: "USB-C"
    }
  });

  supplement(["powkiddy-rgb10"], {
    url: "https://forum.donanimhaber.com/emulator-tabanli-el-konsollari-rehberi-2020-24-aralik-2020--144654558",
    fields: {
      batteryMah: 2800
    }
  });

  supplement(["powkiddy-rgb10-max"], {
    url: "https://www.kibotek.com/en/kibonews/powkiddy-rgb10-max-now-available-at-kibotek/",
    fields: {
      controls: "Dual clickable sticks with L3/R3", osFamily: "Linux with EmuELEC"
    }
  });

  supplement(["powkiddy-rgb10-max"], {
    url: "https://retrogamecorps.com/2021/10/24/powkiddy-rgb10-max-starter-guide/comment-page-1/",
    fields: {
      wireless: "Built-in Wi-Fi", shell: "Plastic case"
    },
    test: "The reviewer liked the five-inch display and built-in wireless support."
  });

  supplement(["powkiddy-rgb10-max"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/olh1np",
    report: "An owner of both models preferred the RGB10 Max display size to the RG351P."
  });

  supplement(["powkiddy-rgb10-max-2"], {
    url: "https://www.geekbuying.com/item/Powkiddy-RGB10-Max2-256GB-Retro-Game-Console-Black-497438.html",
    fields: {
      weightGrams: 215, audio: "One 1 W speaker", wireless: "Wi-Fi and Bluetooth",
      osFamily: "EmuELEC 4.3"
    }
  });

  supplement(["powkiddy-rgb10-max-2"], {
    url: "https://www.geekbuying.com/item/Powkiddy-RGB10-Max2-64GB-Retro-Game-Console-Black-497434.html",
    fields: {
      controls: "Two mini sticks and ABXY"
    }
  });

  supplement(["powkiddy-rgb10max3-pro"], {
    url: "https://handhelds.wiki/POWKIDDY_RGB10MAX3_Pro",
    fields: {
      weightGrams: 254, osFamily: "JELOS", videoOut: "Mini HDMI, firmware dependent"
    }
  });

  supplement(["powkiddy-rgb10max3-pro"], {
    url: "https://retrododo.com/powkiddy-rgb10max3-pro-review/",
    fields: {
      controls: "Dual analog sticks and four inline shoulder buttons"
    }
  });

  supplement(["powkiddy-rgb30"], {
    url: "https://retrodex.org/handheld/powkiddy-rgb30/",
    fields: {
      batteryMah: 4100, controls: "D-pad and shoulder buttons",
      wireless: "Wi-Fi 5 and Bluetooth"
    }
  });

  supplement(["powkiddy-v90s"], {
    url: "https://techtactician.com/powkiddy-v90s-clamshell-handheld-hands-on-review/",
    fields: {
      audio: "Mono speaker", formFactor: "clamshell", controls: "D-pad and shoulder buttons"
    },
    test: "The reviewer noticed shoulder button rattle when moving the console."
  });

  supplement(["powkiddy-x18s"], {
    url: "https://retrohandhelddb.com/handhelds/powkiddy-x18s",
    fields: {
      weightGrams: 308
    }
  });

  supplement(["powkiddy-x18s"], {
    url: "https://retrododo.com/powkiddy-x18s/",
    fields: {
      controls: "D-pad and shoulder buttons"
    }
  });

  supplement(["powkiddy-x28"], {
    url: "https://www.townespirits.com/products/powkiddy-x28-android-11-handheld-retro-game-console-55-inch-touch-ips-screen-game-machine-464g/203641192/",
    fields: {
      controls: "18 physical buttons including power and volume",
      wireless: "Wi-Fi, Bluetooth 5.0", dimensions: "207.6 x 80.7 x 26.9 mm"
    }
  });

  supplement(["powkiddy-x35h"], {
    url: "https://www.timeextension.com/reviews/powkiddy-x35h-a-horizontal-emulation-handheld-that-struggles-to-stand-out",
    fields: {
      controls: "Four inline shoulder buttons"
    },
    test: "The reviewer found the shoulder buttons easy to reach but loud."
  });

  supplement(["powkiddy-x35s"], {
    url: "https://manuals.plus/ae/1005007550907330",
    fields: {
      controls: "Joysticks and Start/Select buttons"
    }
  });

  // RAZER
  supplement(["razer-edge", "razer-edge-5g"], {
    url: "https://www.razer.com/newsroom/product-news/razercon-2022-captivates-gamers-globally-packed-with-new-product-announcements-giveaways",
    fields: {
      controls: "Bundled Kishi V2 Pro with face buttons and D-pad"
    }
  });

  supplement(["razer-edge"], {
    url: "https://www.notebookcheck.net/Razer-Edge-review-Small-tablet-that-transforms-into-a-gaming-handheld.828929.0.html",
    test: "Touch sampling peaked at 380 Hz in an app test. This measures input sampling, separate from screen refresh."
  });

  // RETROID
  supplement(["retroid-pocket-2"], {
    url: "https://www.wiki.retroidhandhelds.com/index.php?title=Overview_%26_Specs",
    fields: {
      controls: "D-pad and analog stick", weightGrams: 196
    }
  });

  supplement(["retroid-pocket-2-plus"], {
    url: "https://retrohandhelds.gg/retroidspectives-retroid-pocket-2-and-pocket-2-plus/",
    fields: {
      weightGrams: 196
    }
  });

  supplement(["retroid-pocket-2-plus"], {
    url: "https://retrohandhelds.gg/rh-reviews-the-retroid-pocket-2",
    fields: {
      stickType: "Analog right slider"
    }
  });

  supplement(["retroid-pocket-3"], {
    url: "https://droix.net/blogs/ar/retroid-pocket-3-review/",
    fields: {
      weightGrams: 230, controls: "Analog sticks and D-pad"
    }
  });

  supplement(["retroid-pocket-3-plus"], {
    url: "https://wiki.droix.store/sources/retroid-pocket-3-plus-flip-getting-started",
    fields: {
      controls: "Analog stick with touchscreen mapping"
    }
  });

  supplement(["retroid-pocket-4", "retroid-pocket-4-pro"], {
    url: "https://www.notebookcheck.net/Retroid-Pocket-4-now-available-with-Dimensity-900-chipset-and-Android-11-in-six-colour-options.786169.0.html",
    fields: {
      weightGrams: 261, dimensions: "184.8 x 82.6 x 15.8 mm"
    }
  });

  supplement(["retroid-pocket-4"], {
    url: "https://handhelds.wiki/Retroid_Pocket_4",
    fields: {
      headphone: true, wireless: "Wi-Fi"
    }
  });

  supplement(["retroid-pocket-4-pro"], {
    url: "https://manuals.plus/retroid/hq-m8p-retroid-pocket-manual.pdf#page=9",
    fields: {
      headphone: true, videoOut: "Micro HDMI", usb: "USB-C"
    }
  });

  supplement(["retroid-pocket-duo-lite", "retroid-pocket-duo-lite-6"], {
    url: "https://www.goretroid.com/products/retroid-pocket-duo-lite-handheld",
    fields: {
      wireless: "Wi-Fi 5, Bluetooth 5.0"
    }
  });

  supplement(["retroid-pocket-duo-lite-plus"], {
    url: "https://www.goretroid.com/products/retroid-pocket-duo-lite-handheld",
    fields: {
      wireless: "Wi-Fi 6E, Bluetooth 5.4"
    }
  });

  supplement(["retroid-pocket-g2"], {
    url: "https://www.ryanretro.com/static/rpg2review.html",
    fields: {
      dimensions: "199.2 x 78.5 x 15.6 mm", weightGrams: 280
    }
  });

  supplement(["retroid-pocket-g2"], {
    url: "https://retrohandhelds.gg/retroid-pocket-g2-review/",
    test: "The reviewer found the grips small and the face buttons loud."
  });

  supplement(["retroid-pocket-mini"], {
    url: "https://www.timeextension.com/news/2024/09/retroid-pocket-mini-and-retroid-pocket-5-pricing-and-pre-order-date-announced",
    fields: {
      hallSticks: true
    }
  });

  supplement(["retroid-pocket-mini-v2"], {
    url: "https://goretroidusa.com/retroid-pocket-mini-v2/",
    fields: {
      weightGrams: 215
    }
  });

  supplement(["retroid-pocket-nova", "retroid-pocket-nova-12"], {
    url: "https://www.goretroid.com/products/retroid-pocket-nova-handheld",
    fields: {
      wireless: "Wi-Fi 7, Bluetooth 5.3"
    }
  });

  // ASUS
  supplement(["rog-ally-x"], {
    url: "https://rog.asus.com/us/gaming-handhelds/rog-ally/rog-ally-x-2024/spec/",
    fields: {
      osFamily: "Windows", osVersion: 11, chipset: "AMD Ryzen Z1 Extreme", analogTriggers: true,
      screenSizeInches: 7, screenWidthPx: 1920, screenHeightPx: 1080, panelType: "IPS-level",
      controls: "Hall effect triggers and D-pad"
    }
  });

  supplement(["rog-ally-z1", "rog-ally-z1-extreme"], {
    url: "https://rog.asus.com/in/gaming-handhelds/rog-ally/rog-ally-2023/spec/",
    fields: {
      analogTriggers: true, controls: "Hall effect triggers and D-pad"
    }
  });

  supplement(["rog-ally-z1-extreme"], {
    url: "https://www.reddit.com/r/ROGAlly/comments/1prdinn/my_opinion_on_my_experience_with_the_rog_ally_z1/",
    report: "The owner reported similar performance on battery and AC at 15 W."
  });

  // STEAMDECK
  supplement(["steamdeck-lcd-256"], {
    url: "https://www.steamdeck.com/en/deck",
    fields: {
      cpu: "AMD Zen 2", gpu: "RDNA 2", controls: "Rear grip buttons", osFamily: "SteamOS"
    }
  });

  supplement(["steamdeck-lcd-256"], {
    url: "https://ko.ifixit.com/Device/Steam_Deck",
    fields: {
      weightGrams: 669
    }
  });

  supplement(["steamdeck-oled-1tb", "steamdeck-oled-512"], {
    url: "https://www.steamdeck.com/en/tech",
    fields: {
      cpu: "AMD Zen 2, 4 cores and 8 threads", gpu: "RDNA 2, 8 compute units",
      osFamily: "SteamOS 3"
    }
  });

  // ZPG
  supplement(["zpg-a1-unicorn"], {
    url: "https://tonchikiroku.com/zpg-a1-unicorn-review/",
    fields: {
      dimensions: "159 x 89 x 19 mm", weightGrams: 250
    },
    test: "The reviewer measured 250 g on the test unit. Other listings quote different weights."
  });

  supplement(["zpg-pro"], {
    url: "https://www.handhelds.wiki/Z-Pocket_Game_Pro",
    fields: {
      osFamily: "Linux", dimensions: "151 x 66 x 17 mm"
    }
  });

  supplement(["zpg-pro"], {
    url: "https://retrododo.com/zpg-pro/",
    fields: {
      controls: "Four wraparound shoulder buttons"
    }
  });

  // Physical controls for profiles previously sourced only for vibration.
  supplement(["anbernic-rg34xx"], {
    url: "https://jacen.moe/blog/20251126-yet-another-gba-handheld-anbernic-rg34xx-review/",
    fields: { controls: "D-pad, four face buttons and two shoulder pairs" }
  });

  supplement(["anbernic-rg35xx-h"], {
    url: "https://media.s-bol.com/YOQB8MM4o29K/original.pdf#page=1",
    fields: { controls: "D-pad and dual sticks" }
  });

  supplement(["anbernic-rg35xx-sp"], {
    url: "https://www.timeextension.com/reviews/anbernic-rg35xx-sp-superb-gba-sp-clone-thats-worth-every-penny-at-usd70",
    fields: { controls: "Four face buttons and four shoulder buttons" }
  });

  supplement(["anbernic-rg34xxsp"], {
    url: "https://www.thesixthaxis.com/2025/12/04/anbernic-rg34xxsp-retro-handheld-review-the-gba-sp-returns/",
    fields: { controls: "D-pad and two shoulder pairs" }
  });

  supplement(["anbernic-rg40xx-h"], {
    url: "https://www.joeysretrohandhelds.com/reviews/anbernic-rg40xx-h-review/",
    fields: { controls: "Molded D-pad" }
  });

  supplement(["anbernic-rg40xx-v"], {
    url: "https://www.notebookcheck.net/Anbernic-RG40XX-V-released-globally-with-pocket-sized-dimensions-and-budget-friendly-pricing-aimed-at-emulating-up-to-Dreamcast-PlayStation-and-N64-games.879839.0.html",
    fields: { controls: "D-pad, ABXY and four shoulder buttons" }
  });

  supplement(["anbernic-cube-xx"], {
    url: "https://media.s-bol.com/gl736jXXk9k3/original.pdf#page=1",
    fields: { controls: "D-pad, ABXY and dual sticks" }
  });

  supplement(["miyoo-flip"], {
    url: "https://techxreviews.com/miyoo-flip-review/",
    fields: { controls: "D-pad, ABXY and dual analog sticks" }
  });

  supplement(["anbernic-rg-sp"], {
    url: "https://anbernic.com/a/shop/content/articles/news/anbernic-rg-sp-first-look",
    fields: { controls: "D-pad and buttons without sticks" }
  });

  supplement(["anbernic-rg28xx"], {
    url: "https://www.timeextension.com/reviews/anbernic-rg28xx-a-delightfully-dinky-emulation-handheld",
    fields: { controls: "D-pad and four shoulder buttons" }
  });

  supplement(["anbernic-rg35"], {
    url: "https://anbernic.com/products/rg-35",
    fields: { controls: "Dual joysticks" }
  });

  supplement(["anbernic-rg35xx-2024"], {
    url: "https://junubgames.com/rg35xx-new-review/",
    fields: { controls: "D-pad, ABXY, Start and Select" }
  });

  supplement(["anbernic-rg35xx-pro"], {
    url: "https://retrohandhelds.gg/anbernic-rg35xx-pro-first-impressions/",
    fields: { controls: "Pivoting D-pad" }
  });

  // Owner accounts, independent tests and additional component checks by brand.
  // ANBERNIC
  supplement(["anbernic-cube"], {
    url: "https://retrohandhelds.gg/anbernic-rg-cube-review",
    test: "The reviewer preferred the Cube controls to the RG556 and found the grip more comfortable than the Pocket 4."
  });
  supplement(["anbernic-cube"], {
    url: "https://theretropulse.com/handheld-database/rg-cube",
    fields: { formFactor: "horizontal" }
  });
  supplement(["anbernic-cube-xx"], {
    url: "https://www.joeysretrohandhelds.com/reviews/anbernic-rg-cubexx-review/",
    test: "The reviewer found the raised rear grips supportive across the palms."
  });
  supplement(["anbernic-cube-xx"], {
    url: "https://retrovalis.com/reviews/anbernic-rg-cube-xx/",
    fields: { formFactor: "horizontal" }
  });
  supplement(["anbernic-cube-xx"], {
    url: "https://hamhels.com/devices/rg-cube-xx",
    fields: { activeCooling: false }
  });
  supplement(["anbernic-cube-xx"], {
    url: "https://handheldsarena.com/devices/anbernic/rg-cube-xx/",
    fields: { touchscreen: false }
  });
  supplement(["anbernic-cube-xx"], {
    url: "https://consolescout.com/handhelds/anbernic-rg-cubexx/",
    fields: { analogTriggers: false }
  });
  supplement(["anbernic-cube-xx"], {
    url: "https://www.gamesradar.com/hardware/handhelds/i-love-playing-retro-games-on-this-handheld-and-the-latest-version-is-even-cheaper-right-now/",
    fields: { hallSticks: false }
  });
  supplement(["anbernic-cube-xx", "anbernic-rg34xx", "anbernic-rg34xxsp", "anbernic-rg35xx-h", "anbernic-rg35xx-plus", "anbernic-rg35xx-sp", "anbernic-rg40xx-h", "anbernic-rg40xx-v"], {
    url: "https://github.com/symbuzzer/anbernic-h700-fw-comparing/blob/main/README.md#stock",
    fields: { officialOta: false }
  });
  supplement(["anbernic-rg-arc-d"], {
    url: "https://gbatemp.net/review/anbernic-rg-arc-d.2415/",
    test: "The reviewer highlighted the circular directional pad and six face buttons for Sega Saturn games."
  });
  supplement(["anbernic-rg-arc-d"], {
    url: "https://retrohandhelddb.com/handhelds/anbernic-rg-arc-d",
    fields: { formFactor: "horizontal" }
  });
  supplement(["anbernic-rg-arc-s"], {
    url: "https://www.reddit.com/r/ANBERNIC/comments/1u57066/streets_of_rage_2_on_the_rg_arc_s/",
    report: "An ARC-S owner enjoyed playing Streets of Rage 2 on the handheld."
  });
  supplement(["anbernic-rg-arc-s"], {
    url: "https://www.timeextension.com/reviews/anbernic-rg-arc-six-months-on-the-dream-becomes-a-nightmare",
    test: "A six-month ARC follow-up discussed a sticking directional pad on some units. The issue was not universal across the ARC family."
  });
  supplement(["anbernic-rg-arc-s"], {
    url: "https://hardwareranked.com/en-vn/devices/rg-arc-s",
    fields: { formFactor: "horizontal" }
  });
  supplement(["anbernic-rg-arc-s"], {
    url: "https://jp.anbernic.com/products/rgarc-d-rgarc-s",
    fields: { storage: 16, cardStorage: true }
  });
  supplement(["anbernic-rg-dds", "anbernic-rg-dds-12"], {
    url: "https://www.geeky-gadgets.com/anbernic-rg-dds-console-review/",
    test: "In the published hands-on test, the unit weighed 428 g and felt comfortable in adult hands but was better suited to a bag."
  });
  supplement(["anbernic-rg-ds"], {
    url: "https://www.androidauthority.com/anbernic-rg-ds-review-3623951/",
    test: "The test unit lost about 2% charge over eight hours in standby."
  });
  supplement(["anbernic-rg-slide"], {
    url: "https://retrododo.com/anbernic-rg-slide-review-in-progress-a-psp-go-like-android-handheld/",
    test: "The reviewer liked the guided setup on first boot."
  });
  supplement(["anbernic-rg-slide"], {
    url: "https://anbernic.com/products/rgslide",
    fields: { refreshRateHz: 120, videoOut: true }
  });
  supplement(["anbernic-rg-slide"], {
    url: "https://hardwareranked.com/devices/rg-slide",
    fields: { formFactor: "horizontal" }
  });
  supplement(["anbernic-rg-sp"], {
    url: "https://www.joeysretrohandhelds.com/reviews/anbernic-rg-sp-review/",
    test: "The reviewer found GBA games comfortable with either one or two hands."
  });
  supplement(["anbernic-rg-vita"], {
    url: "https://retrohandhelds.gg/anbernic-rg-vita-review",
    test: "The reviewer found the controls usable but less refined than on other recent Anbernic releases."
  });
  supplement(["anbernic-rg-vita-pro"], {
    url: "https://www.reddit.com/r/ANBERNIC/comments/1tjw1we/new_rg_vita_pro_busted_screen/",
    report: "A new owner sought a replacement screen after only a few days of setup. The cause of the damage was unclear."
  });
  supplement(["anbernic-rg280v"], {
    url: "https://retrododo.com/rg280v/",
    fields: { formFactor: "vertical" },
    test: "The reviewer found the short, clicky shoulder buttons responsive."
  });
  supplement(["anbernic-rg280v"], {
    url: "https://anbernic.com/ru-de/products/anbernic-rg280v",
    fields: { storage: 16, cardStorage: true }
  });
  supplement(["anbernic-rg28xx"], {
    url: "https://www.timeextension.com/reviews/anbernic-rg28xx-a-delightfully-dinky-emulation-handheld",
    test: "Testing yielded about four hours per charge. The reviewer found the controls small."
  });
  supplement(["anbernic-rg300x"], {
    url: "https://www.timeextension.com/reviews/anbernics-rg300x-is-a-beefed-up-game-boy-micro-that-runs-emulators",
    test: "The reviewer liked the buttons but found the LCD washed out beside an RG351."
  });
  supplement(["anbernic-rg300x"], {
    url: "https://reyretro.com/retro-console/anbernic-rg300x/",
    fields: { formFactor: "horizontal" }
  });
  supplement(["anbernic-rg300x"], {
    url: "https://anbernic.com/en-it/products/anbernic-rg300x",
    fields: { storage: 16, cardStorage: true }
  });
  supplement(["anbernic-rg34xx"], {
    url: "https://retrohandhelds.gg/anbernic-rg34xx-review/",
    test: "The reviewer liked the volume control and battery life during play."
  });
  supplement(["anbernic-rg34xx"], {
    url: "https://sypnotix.squarespace.com/reviews/anbernic-rg34xx-review",
    fields: { formFactor: "horizontal" }
  });
  supplement(["anbernic-rg34xx"], {
    url: "https://hamhels.com/devices/rg34xx",
    fields: { activeCooling: false }
  });
  supplement(["anbernic-rg34xx"], {
    url: "https://handheldsarena.com/compare/anbernic-rg-34xx/trimui-smart-pro/",
    fields: { touchscreen: false }
  });
  supplement(["anbernic-rg34xx"], {
    url: "https://consolescout.com/handhelds/anbernic-rg34xx/",
    fields: { analogTriggers: false, hallSticks: false }
  });
  supplement(["anbernic-rg34xxsp"], {
    url: "https://retrohandhelds.gg/anbernic-rg34xxsp-review/",
    fields: { formFactor: "clamshell" },
    test: "The reviewer found the speaker clear enough for GBA games, though quieter than some stereo handhelds."
  });
  supplement(["anbernic-rg34xxsp"], {
    url: "https://hamhels.com/devices/rg34xxsp",
    fields: { activeCooling: false }
  });
  supplement(["anbernic-rg34xxsp"], {
    url: "https://handheldsarena.com/devices/anbernic/rg-34xx-sp/",
    fields: { touchscreen: false }
  });
  supplement(["anbernic-rg34xxsp"], {
    url: "https://arkivo.dev/handhelds/anbernic-rg34xxsp",
    fields: { analogTriggers: false }
  });
  supplement(["anbernic-rg34xxsp"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/1v3qqfw/my_experience_upgrading_the_anbernic_rg_34xxsp_to/",
    fields: { hallSticks: false }
  });
  supplement(["anbernic-rg35"], {
    url: "https://retrododo.com/anbernic-rg-35-review/",
    test: "The reviewer noted that the thicker shell leaves room for large shoulder buttons."
  });
  supplement(["anbernic-rg351m"], {
    url: "https://www.reddit.com/r/ANBERNIC/comments/1vd5uei/the_rg351m_is_still_my_favorite_handheld_for_gba/",
    report: "One owner still preferred the RG351M for GBA games after buying more powerful handhelds."
  });
  supplement(["anbernic-rg351m", "anbernic-rg351p"], {
    url: "https://retrohandhelds.gg/rg351mp-review",
    fields: { formFactor: "horizontal" }
  });
  supplement(["anbernic-rg351m"], {
    url: "https://anbernic.com/es-es/products/anbernic-rg351m",
    fields: { storage: 64, cardStorage: true }
  });
  supplement(["anbernic-rg351mp"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/1qfx6mp/is_the_anbernic_rg351mp_still_worth_it_in_2026/",
    report: "One owner sold the RG351MP because it felt heavier than their similarly sized RG405M."
  });
  supplement(["anbernic-rg351mp"], {
    url: "https://retrohandhelds.gg/rg351mp-review/",
    test: "The reviewer described the membrane buttons as softer than the original Retroid Pocket 2 switches."
  });
  supplement(["anbernic-rg351mp"], {
    url: "https://retrogamecorps.com/2021/09/15/anbernic-rg351mp-first-impressions-and-comparison/",
    fields: { formFactor: "horizontal" }
  });
  supplement(["anbernic-rg351mp"], {
    url: "https://anbernic.com/pt/products/anbernic-new-rg351mp-retro-games-built",
    fields: { storage: 16, cardStorage: true }
  });
  supplement(["anbernic-rg351p"], {
    url: "https://win.anbernic.com/product/358.html",
    fields: { storage: 64, cardStorage: true }
  });
  supplement(["anbernic-rg351v"], {
    url: "https://retrododo.com/rg351v/",
    test: "Compared with the RG351P, the reviewer preferred the screen and battery life but found it less comfortable to carry and hold."
  });
  supplement(["anbernic-rg353m"], {
    url: "https://retrododo.com/rg353m/",
    test: "The reviewer noted that the thinner shell changed the shape of the shoulder buttons."
  });
  supplement(["anbernic-rg353m"], {
    url: "https://somethingnewreviews.wordpress.com/2022/11/18/is-this-the-definitive-version-of-the-anbernic-rg353v-welcome-to-the-rg353m/",
    fields: { formFactor: "horizontal" }
  });
  supplement(["anbernic-rg353p"], {
    url: "https://retrododo.com/anbernic-rg353p/",
    test: "The reviewer highlighted the extra room for larger shoulder buttons and a mini HDMI port."
  });
  supplement(["anbernic-rg353p"], {
    url: "https://retrohandhelds.gg/rg353ps-is-a-lower-priced-353p-running-linux-only/",
    fields: { formFactor: "horizontal" }
  });
  supplement(["anbernic-rg353ps"], {
    url: "https://www.timeextension.com/news/2023/06/review-anbernic-rg353ps-decent-emulation-for-under-usd100",
    test: "The reviewer liked the feel of Start and Select and found the flush power and function buttons unobtrusive."
  });
  supplement(["anbernic-rg353v"], {
    url: "https://www.reddit.com/r/RG353V/comments/192nvig",
    report: "A new owner enjoyed revisiting Pokémon and Legacy of Goku II on the RG353V."
  });
  supplement(["anbernic-rg353vs"], {
    url: "https://www.canbuyornot.com/reviews/gaming/anbernic-rg353vs-review-price/",
    test: "The reviewer successfully tested an external controller on the Linux-only VS."
  });
  supplement(["anbernic-rg35xx"], {
    url: "https://www.timeextension.com/reviews/anbernic-rg35xx-looks-like-a-game-boy-but-does-a-lot-more",
    test: "The review estimated five hours of play on the 2100 mAh unit. Check the battery revision when buying used."
  });
  supplement(["anbernic-rg35xx"], {
    url: "https://pdt.static.globalsources.com/IMAGES/PDT/SPEC/590/K1216117590.pdf#page=2",
    fields: { storage: 64, cardStorage: true }
  });
  supplement(["anbernic-rg35xx-2024"], {
    url: "https://retrohandhelds.gg/anbernic-rg35xx-2024-review/",
    test: "The reviewer played Tony Hawk’s Underground 2 on PSP without problems during the test."
  });
  supplement(["anbernic-rg35xx-h"], {
    url: "https://www.timeextension.com/reviews/anbernic-rg35xx-h-third-times-a-charm",
    fields: { formFactor: "horizontal" },
    test: "The reviewer preferred holding the landscape case to the earlier upright design."
  });
  supplement(["anbernic-rg35xx-h"], {
    url: "https://handheldwiki.com/rg-35xx-h/",
    fields: { activeCooling: false }
  });
  supplement(["anbernic-rg35xx-h"], {
    url: "https://handheldsarena.com/devices/anbernic/rg-35xx-h/",
    fields: { touchscreen: false }
  });
  supplement(["anbernic-rg35xx-h"], {
    url: "https://retrododo.com/anbernic-rg35xx-h-review/",
    fields: { hallSticks: false }
  });
  supplement(["anbernic-rg35xx-h"], {
    url: "https://arkivo.dev/handhelds/anbernic-rg35xx-h",
    fields: { analogTriggers: false }
  });
  supplement(["anbernic-rg35xx-plus"], {
    url: "https://retrododo.com/anbernic-rg35xx-plus-review/",
    test: "The reviewer saw slowdowns in demanding PSP games and found the display small for that system."
  });
  supplement(["anbernic-rg35xx-plus"], {
    url: "https://retrododo.com/anbernic-rg35xx-plus-review/",
    fields: { formFactor: "vertical" }
  });
  supplement(["anbernic-rg35xx-plus"], {
    url: "https://www.handhelddatabase.com/devices/anbernic-rg35xx-plus",
    fields: { activeCooling: false }
  });
  supplement(["anbernic-rg35xx-plus"], {
    url: "https://handheldsarena.com/devices/anbernic/rg-35xx-plus/",
    fields: { touchscreen: false, hallSticks: false }
  });
  supplement(["anbernic-rg35xx-plus"], {
    url: "https://anbernic.com/pt/products/rg35xx-plus",
    fields: { storage: 64, cardStorage: true }
  });
  supplement(["anbernic-rg35xx-plus"], {
    url: "https://retrocatalog.com/retro-handhelds/rg-35xx-plus",
    fields: { analogTriggers: false }
  });
  supplement(["anbernic-rg35xx-pro"], {
    url: "https://retrohandhelds.gg/anbernic-rg35xx-pro-review/",
    test: "The reviewer found the contours behind the triggers comfortable for longer sessions."
  });
  supplement(["anbernic-rg35xx-sp"], {
    url: "https://www.timeextension.com/reviews/anbernic-rg35xx-sp-superb-gba-sp-clone-thats-worth-every-penny-at-usd70",
    test: "The reviewer praised the viewing angles, battery life and updated controls."
  });
  supplement(["anbernic-rg35xx-sp"], {
    url: "https://retrododo.com/anbernic-rg35xxsp-review/",
    fields: { formFactor: "clamshell" }
  });
  supplement(["anbernic-rg35xx-sp"], {
    url: "https://handheldsarena.com/devices/anbernic/rg-35xx-sp/",
    fields: { touchscreen: false, hallSticks: false }
  });
  supplement(["anbernic-rg35xx-sp"], {
    url: "https://handheldwiki.com/rg-35xx-sp/",
    fields: { activeCooling: false }
  });
  supplement(["anbernic-rg35xx-sp"], {
    url: "https://arkivo.dev/handhelds/anbernic-rg35xxsp",
    fields: { analogTriggers: false }
  });
  supplement(["anbernic-rg405m"], {
    url: "https://retrohandhelds.gg/rh-reviews-the-anbernic-rg405m/",
    test: "The reviewer found battery life particularly good for a handheld carried daily."
  });
  supplement(["anbernic-rg405v"], {
    url: "https://retrohandhelds.gg/rh-reviews-the-anbernic-rg405v/",
    test: "The reviewer noticed the same excessive image sharpening seen on earlier Anbernic T618 models."
  });
  supplement(["anbernic-rg406h"], {
    url: "https://retrohandhelds.gg/anbernic-rg406h-review/",
    fields: { analogTriggers: true, formFactor: "horizontal" },
    test: "The reviewer welcomed the stacked Hall triggers after using the RG406V."
  });
  supplement(["anbernic-rg406h"], {
    url: "https://win.anbernic.com/product/510.html",
    fields: { touchscreen: true, officialOta: true }
  });
  supplement(["anbernic-rg406v"], {
    url: "https://www.joeysretrohandhelds.com/reviews/anbernic-rg406v-review/",
    fields: { formFactor: "vertical" }
  });
  supplement(["anbernic-rg406v"], {
    url: "https://anbernic.com/a/shop/products/rg-406v",
    fields: { videoOut: true }
  });
  supplement(["anbernic-rg406v"], {
    url: "https://theretropulse.com/handheld-database/rg-406v",
    fields: { analogTriggers: false }
  });
  supplement(["anbernic-rg40xx-h"], {
    url: "https://retrododo.com/anbernic-rg40xx-h-review/",
    test: "The reviewer found the grip comfortable and reported five to six hours per charge."
  });
  supplement(["anbernic-rg40xx-h"], {
    url: "https://retrododo.com/anbernic-rg40xx-h-review/",
    fields: { formFactor: "horizontal" }
  });
  supplement(["anbernic-rg40xx-h"], {
    url: "https://handheldsarena.com/devices/anbernic/rg-40xxh/",
    fields: { touchscreen: false }
  });
  supplement(["anbernic-rg40xx-h"], {
    url: "https://gbatemp.net/review/anbernic-rg40xx-h.2527/",
    fields: { hallSticks: false }
  });
  supplement(["anbernic-rg40xx-h"], {
    url: "https://consolescout.com/handhelds/anbernic-rg40xx-h/",
    fields: { analogTriggers: false }
  });
  supplement(["anbernic-rg40xx-h"], {
    url: "https://retrocatalog.com/retro-handhelds/rg-40xxh",
    fields: { activeCooling: false }
  });
  supplement(["anbernic-rg40xx-v"], {
    url: "https://retrododo.com/anbernic-rg40xx-v-review/",
    fields: { formFactor: "vertical" },
    test: "The single speaker played loudly, but the reviewer’s thumb could partially cover the grille."
  });
  supplement(["anbernic-rg40xx-v"], {
    url: "https://handheldsarena.com/devices/anbernic/rg-40xxv/",
    fields: { touchscreen: false }
  });
  supplement(["anbernic-rg40xx-v"], {
    url: "https://arkivo.dev/handhelds/anbernic-rg40xxv",
    fields: { activeCooling: false, analogTriggers: false }
  });
  supplement(["anbernic-rg40xx-v"], {
    url: "https://pocket-gaming.org/device/anbernic-anbernic-rg-40xxv/",
    fields: { hallSticks: false }
  });
  supplement(["anbernic-rg476h"], {
    url: "https://retrohandhelds.gg/anbernic-rg476h-review",
    test: "The reviewer liked the large 4:3 screen but would have preferred a front without glass."
  });
  supplement(["anbernic-rg477m", "anbernic-rg477m-8"], {
    url: "https://retrododo.com/anbernic-rg477m-review/",
    test: "The reviewer liked the narrow borders around the display."
  });
  supplement(["anbernic-rg477v", "anbernic-rg477v-12"], {
    url: "https://www.androidauthority.com/anbernic-rg-477v-review-3634194/",
    test: "The reviewer found several Switch games playable. Results varied by title."
  });
  supplement(["anbernic-rg552"], {
    url: "https://www.reddit.com/r/ANBERNIC/comments/s6yo6j",
    report: "After a week, one owner preferred the RG552 over their other handhelds because of its large display."
  });
  supplement(["anbernic-rg556"], {
    url: "https://retrododo.com/anbernic-rg556-review/",
    fields: { formFactor: "horizontal" },
    test: "The reviewer expected the glossy plastic to slip but found it secure in use."
  });
  supplement(["anbernic-rg556"], {
    url: "https://anbernic.com/products/rg556",
    fields: { videoOut: true }
  });
  supplement(["anbernic-rg556"], {
    url: "https://www.geekbuying.com/item/ANBERNIC-RG556-Game-Console-8GB-128GB-256GB-8714-Games-Black-525880.html",
    fields: { touchscreen: true }
  });
  supplement(["anbernic-rg557", "anbernic-rg557-8"], {
    url: "https://retrohandhelds.gg/anbernic-rg557-review/",
    test: "The reviewer singled out the vivid colors of the AMOLED screen."
  });
  supplement(["anbernic-rg557"], {
    url: "https://anbernic.com/pt/products/rg557",
    fields: { touchscreen: true }
  });
  supplement(["anbernic-rg557"], {
    url: "https://electroarcade.com.au/product/anbernic-rg557-amoled-android-aaa-ps2-wii-handheld-console",
    fields: { formFactor: "horizontal" }
  });
  supplement(["anbernic-rg55g1", "anbernic-rg55g1-8"], {
    url: "https://retrohandhelds.gg/anbernic-rg55g1-review",
    test: "The reviewer liked battery life but was less satisfied with the screen."
  });
  supplement(["anbernic-win600", "anbernic-win600-128", "anbernic-win600-1tb"], {
    url: "https://retrohandhelds.gg/rh-reviews-the-anbernic-win600/",
    test: "The reviewer preferred games that rely on the directional pad or rarely need the right stick."
  });

  // ASUS
  supplement(["asus-xbox-ally"], {
    url: "https://www.reddit.com/r/XboxAlly/comments/1qnjcyb/quick_review_from_a_happy_customer_rog_xbox_ally/",
    report: "A Switch owner liked the Z2 A model overall but spent about an hour waiting on a restart during updates."
  });
  supplement(["asus-xbox-ally"], {
    url: "https://www.tomshardware.com/video-games/handheld-gaming/asus-rog-xbox-ally-ryzen-z2-a-review",
    test: "The reviewer found the Epic Games launcher awkward to navigate with the built-in controls."
  });
  supplement(["asus-xbox-ally-x"], {
    url: "https://www.tomshardware.com/video-games/console-gaming/asus-rog-xbox-ally-x-review",
    test: "The reviewer liked the grips and found the full-screen Xbox interface easy to operate with a controller."
  });
  supplement(["asus-xbox-ally-x20"], {
    url: "https://www.reddit.com/r/XboxAlly/comments/1yn4z5t/for_anyone_who_exchanged_their_xbox_ally_x20_for/",
    report: "A launch buyer noticed a slight glow around the OLED edges in a discussion about replacement units."
  });
  supplement(["asus-xbox-ally-x20"], {
    url: "https://www.pcgamer.com/hardware/handheld-gaming-pcs/asus-rog-xbox-ally-x20-review/",
    test: "The reviewer found the cutouts between the screen and grips particularly comfortable."
  });
  supplement(["rog-ally-x"], {
    url: "https://www.tomshardware.com/video-games/console-gaming/asus-rog-ally-x-review",
    test: "The reviewer played Tony Hawk’s Pro Skater 1 + 2 for an hour at maximum settings during a lunch break."
  });
  supplement(["rog-ally-x"], {
    url: "https://rog.asus.com/us/gaming-handhelds/rog-ally/rog-ally-x-2024/spec/",
    fields: { storage: 1024, videoOut: true, touchscreen: true }
  });
  supplement(["rog-ally-x"], {
    url: "https://rog.asus.com/us/gaming-handhelds/rog-ally/rog-ally-x-2024/",
    fields: { activeCooling: true }
  });
  supplement(["rog-ally-x"], {
    url: "https://handhelds.wiki/Asus_ROG_Ally_X",
    fields: { formFactor: "horizontal" }
  });
  supplement(["rog-ally-x"], {
    url: "https://www.windowscentral.com/gaming/pc-gaming/asus-rog-ally-x-review",
    fields: { hallSticks: false }
  });
  supplement(["rog-ally-z1"], {
    url: "https://www.reddit.com/r/Handhelds/comments/1q06ia8/my_friend_is_buying_a_rog_ally_z1_not_extreme/",
    report: "A former owner liked the standard Z1 overall but flagged battery drain compared with the Extreme."
  });
  supplement(["rog-ally-z1"], {
    url: "https://www.laptopmag.com/reviews/asus-rog-ally-z1",
    test: "Laptop Mag found the hardware unchanged apart from the processor compared with the Z1 Extreme. The Z1 lasted 6 hours 17 minutes in a Wi-Fi browsing test at 150 nits."
  });
  supplement(["rog-ally-z1", "rog-ally-z1-extreme"], {
    url: "https://rog.asus.com/us/gaming-handhelds/rog-ally/rog-ally-2023/spec/?config=90NV0GY1-M00170",
    fields: { videoOut: true, activeCooling: true }
  });
  supplement(["rog-ally-z1", "rog-ally-z1-extreme"], {
    url: "https://hardwareranked.com/en-cn/devices/rog-ally",
    fields: { formFactor: "horizontal" }
  });
  supplement(["rog-ally-z1"], {
    url: "https://www.notebookcheck.net/Asus-ROG-Ally-Z1-Extreme-Review-Gaming-handheld-with-120-Hz-display-and-AMD-Zen4.716680.0.html",
    fields: { hallSticks: false }
  });
  supplement(["rog-ally-z1-extreme"], {
    url: "https://www.notebookcheck.net/Asus-ROG-Ally-Z1-Extreme-Review-Gaming-handheld-with-120-Hz-display-and-AMD-Zen4.716680.0.html",
    fields: { hallSticks: false }
  });

  // AYANEO
  supplement(["ayaneo-2"], {
    url: "https://www.reddit.com/r/ayaneo/comments/125sa5r",
    report: "One player found battery life disappointing above 15 W."
  });
  supplement(["ayaneo-2"], {
    url: "https://www.retroshelf.org/devices/ayaneo-2",
    fields: { formFactor: "horizontal" }
  });
  supplement(["ayaneo-2s"], {
    url: "https://www.tomsguide.com/reviews/ayaneo-2s",
    test: "The reviewer reported that the narrow fingerprint reader recognized their finger about half the time."
  });
  supplement(["ayaneo-2s"], {
    url: "https://handhelds.space/handhelds/ayaneo-2s",
    fields: { formFactor: "horizontal" }
  });
  supplement(["ayaneo-3"], {
    url: "https://www.timeextension.com/reviews/ayaneo-3-a-remarkable-and-pricey-modular-gaming-handheld",
    test: "After swapping control modules, the reviewer sometimes needed to recalibrate the sticks to stop false inputs."
  });
  supplement(["ayaneo-3"], {
    url: "https://www.reddit.com/r/ayaneo/comments/1pcd0al/just_bought_the_ayaneo_3_whats_the_first_thing_i/",
    report: "A first-time buyer reported paying $1,250 on eBay for a new unit with a warranty. The post does not establish a typical price."
  });
  supplement(["ayaneo-3"], {
    url: "https://retrohandhelddb.com/handhelds/ayaneo-3",
    fields: { formFactor: "horizontal" }
  });
  supplement(["ayaneo-3"], {
    url: "https://www.tomshardware.com/video-games/handheld-gaming/zen-5-powered-gaming-handheld-launches-with-modular-controller-design-ayaneo-3-starts-at-usd699",
    fields: { storage: 1024 }
  });
  supplement(["ayaneo-air"], {
    url: "https://ecommerce.datablitz.com.ph/collections/ayaneo/products/ayaneo-air-amd-ryzen-5-5560u-16gb-ram-512gb-ssd-amoled-handheld-pc-gaming-console-aurora-white-ayaneo-air-hd-tempered-film-ayaneo-air-titan-small-storage-bag-black",
    fields: { ram: 16 }
  });
  supplement(["ayaneo-air"], {
    url: "https://hardwareranked.com/devices/ayaneo-air",
    fields: { formFactor: "horizontal" }
  });
  supplement(["ayaneo-air-1s"], {
    url: "https://www.pcgamer.com/ayaneo-air-1s-review/",
    test: "The reviewer found the slim case easier to take along than larger handheld PCs."
  });
  supplement(["ayaneo-air-1s"], {
    url: "https://www.reddit.com/r/ayaneo/comments/18v2d53",
    report: "After two weeks, an owner described driver dependencies affecting the fan, lighting and video memory settings."
  });
  supplement(["ayaneo-air-1s"], {
    url: "https://pc.watch.impress.co.jp/docs/news/1609670.html",
    fields: { ram: 16, storage: 512 }
  });
  supplement(["ayaneo-air-1s"], {
    url: "https://hardwareranked.com/en-gb/devices/air-1s-ryzen-7-8840u",
    fields: { formFactor: "horizontal" }
  });
  supplement(["ayaneo-air-plus"], {
    url: "https://www.reddit.com/r/ayaneo/comments/140fjc4",
    report: "One owner found the positions of the left and right bumpers the biggest comfort issue."
  });
  supplement(["ayaneo-air-plus"], {
    url: "https://www.techradar.com/reviews/ayaneo-air-plus-review",
    test: "After two weeks of use, the reviewer highlighted the compact size and comfortable controls."
  });
  supplement(["ayaneo-air-plus"], {
    url: "https://hardwareranked.com/en-nz/devices/air-plus-i3-1215u",
    fields: { formFactor: "horizontal" }
  });
  supplement(["ayaneo-flip-1s-ds"], {
    url: "https://www.geeky-gadgets.com/ayaneo-flip-1s-ds-dual-screen-console/",
    preview: true,
    test: "In early testing, the rounded bottom edges helped make the clamshell comfortable over two days of use."
  });
  supplement(["ayaneo-flip-1s-ds"], {
    url: "https://www.pcgamer.com/hardware/handheld-gaming-pcs/the-nintendo-ds-had-it-right-all-along-ayaneo-launches-flip-1s-ds-and-flip-1s-kb-two-new-clamshell-handheld-gaming-pcs-with-prices-to-make-your-teeth-clench/",
    fields: { ram: 32 }
  });
  supplement(["ayaneo-flip-1s-ds", "ayaneo-flip-1s-kb"], {
    url: "https://liliputing.com/ayaneo-flip-1s-clamshell-handheld-gaming-pcs-hit-indiegogo-with-keyboard-or-dual-screen-options-available/",
    fields: { storage: 1024, formFactor: "clamshell" }
  });
  supplement(["ayaneo-flip-1s-kb"], {
    url: "https://www.reddit.com/r/ayaneo/comments/1wfg0c6/loving_this_thing_flip_1s/",
    report: "In a September 14 reply, a keyboard model owner said unwanted scrolling stopped after they reseated the back cover. The original post concerns a different unit."
  });
  supplement(["ayaneo-flip-1s-kb"], {
    url: "https://www.itmedia.co.jp/pcuser/articles/2603/06/news024_2.html",
    publisher: "ITmedia PC USER",
    test: "ITmedia found the small backlit keyboard usable and reported about 7.5 mm between key centers. The article is in Japanese."
  });
  supplement(["ayaneo-flip-ds"], {
    url: "https://www.timeextension.com/reviews/ayaneo-flip-ds-a-great-but-costly-way-to-play-3ds-and-wii-u-in-2024",
    test: "The reviewer found the second screen more useful than expected and explored the dual-screen controls."
  });
  supplement(["ayaneo-flip-ds"], {
    url: "https://steamdeckhq.com/news/ayaneo-flip-ds-review/",
    fields: { ram: 16, storage: 512 }
  });
  supplement(["ayaneo-flip-kb"], {
    url: "https://www.reddit.com/r/ayaneo/comments/1c4df2j",
    report: "A Flip KB owner reported trouble with AYASpace and sometimes needed two presses of the power button."
  });
  supplement(["ayaneo-geek"], {
    url: "https://www.reddit.com/r/ayaneo/comments/11klliv",
    report: "An owner using a dock with an SD card reader liked how easily they could switch to desktop use."
  });
  supplement(["ayaneo-geek"], {
    url: "https://gizmodo.com/ayaneo-geek-steam-deck-amd-ryzen-6800u-handheld-gaming-1850238859/",
    test: "The reviewer flagged fan noise, weak speakers and battery life that varied with the workload."
  });
  supplement(["ayaneo-geek"], {
    url: "https://www.xcite.com/ayaneo-geek-handheld-gaming-console-7-inch-16gb-ram-512gb-storage-fantasy-black/p",
    fields: { ram: 16, storage: 512 }
  });
  supplement(["ayaneo-geek"], {
    url: "https://hardwareranked.com/devices/geek",
    fields: { formFactor: "horizontal" }
  });
  supplement(["ayaneo-geek-1s"], {
    url: "https://www.reddit.com/r/ayaneo/comments/165de5f",
    report: "One owner raised resolution for indie games and emulation but reported driver issues."
  });
  supplement(["ayaneo-geek-1s"], {
    url: "https://www.youtube.com/watch?v=q-biTMh4ofM",
    publisher: "RoeTaKa",
    test: "RoeTaKa tests Dreamcast games in Redream at 11:30 and GameCube games in Dolphin at 13:35."
  });
  supplement(["ayaneo-geek-1s"], {
    url: "https://theretropulse.com/handheld-database/ayaneo-geek-1s",
    fields: { formFactor: "horizontal" }
  });
  supplement(["ayaneo-konkr-advance", "ayaneo-konkr-advance-4"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/1vobk2u/konkr_pocket_advance_arrived_quick_impression_and/",
    report: "One early owner found the buttons softer than those on their AYN Thor."
  });
  supplement(["ayaneo-konkr-advance", "ayaneo-konkr-advance-4"], {
    url: "https://retrohandhelds.gg/konkr-pocket-advance-review/",
    test: "The reviewer found the downward-facing speakers loud and the fan quiet and responsive."
  });
  supplement(["ayaneo-konkr-fit-370", "ayaneo-konkr-fit-470"], {
    url: "https://www.reddit.com/r/ayaneo/comments/1u8r9tz/its_real_konkr_fit/",
    report: "A KONKR Fit owner liked the display and saw no backlight bleed on their unit. The processor tier was unclear."
  });
  supplement(["ayaneo-konkr-fit-370"], {
    url: "https://handhelds.oldmanhub.com/en/handheld/konkr-fit",
    publisher: "Old Man Hub",
    preview: true,
    test: "The independent review confirms the HX 370 configuration, 7-inch 144Hz OLED display, 80.85Wh battery, 738g weight, and Windows 11 software, but does not publish repeatable game benchmarks."
  });
  supplement(["ayaneo-konkr-fit-470"], {
    url: "https://www.youtube.com/watch?v=UgY7XQ-fcRk",
    publisher: "mishimasker",
    test: "The reviewer tried PS3, Xbox 360, Wii U and Switch emulation on the 32 GB HX 470 model. The video description includes affiliate links."
  });
  supplement(["ayaneo-konkr-fit-elite"], {
    url: "https://retrohandhelds.gg/konkr-pocket-fit-8-elite-an-exercise-in-excessive-excellence/",
    test: "The reviewer particularly liked the screen and grip of the 8 Elite version."
  });
  supplement(["ayaneo-kun"], {
    url: "https://www.reddit.com/r/ayaneo/comments/1af15qn",
    report: "One player reported wrist fatigue from holding the Kun."
  });
  supplement(["ayaneo-kun"], {
    url: "https://www.links.co.jp/item/ayaneo-kun/",
    fields: { ram: 16, storage: 512 }
  });
  supplement(["ayaneo-kun"], {
    url: "https://www.retroshelf.org/devices/ayaneo-kun",
    fields: { formFactor: "horizontal" }
  });
  supplement(["ayaneo-next"], {
    url: "https://www.reddit.com/r/ayaneo/comments/tnp822",
    report: "During the first week, one player switched back to a laptop for difficult encounters while learning the controls."
  });
  supplement(["ayaneo-next"], {
    url: "https://always-on.com.au/aya-neo-next-review-a-powerful-and-versatile-portable-pc-gaming-experience/amp/",
    test: "The reviewer highlighted access to Game Pass and other Windows launchers on the 5825U model."
  });
  supplement(["ayaneo-next"], {
    url: "https://www.retroshelf.org/devices/ayaneo-next",
    fields: { formFactor: "horizontal" }
  });
  supplement(["ayaneo-next-2", "ayaneo-next-2-128", "ayaneo-next-2-64"], {
    url: "https://www.youtube.com/watch?v=Y1baYExOob0",
    publisher: "donutsatwork",
    test: "After three weeks of daily use, the reviewer documented a display bug at 8:27. The account covers one Next 2 unit."
  });
  supplement(["ayaneo-next-2", "ayaneo-next-2-128", "ayaneo-next-2-64"], {
    url: "https://www.youtube.com/watch?v=R5NCfNJm3Ak",
    report: "A buyer recorded a flight session on battery at 55 W, including Street Fighter 6 and Tekken 8. This was a gameplay sample, not a full discharge test."
  });
  supplement(["ayaneo-next-pro"], {
    url: "https://www.reddit.com/r/ayaneo/comments/16vttls",
    report: "An owner noticed the back of the case bulging after extended plugged-in use. The report does not establish the cause."
  });
  supplement(["ayaneo-next-pro"], {
    url: "https://www.tomshardware.com/reviews/aya-neo-next-pro",
    test: "The reviewer found the custom button settings difficult to locate in AYASpace."
  });
  supplement(["ayaneo-next-pro"], {
    url: "https://hardwareranked.com/devices/next-pro",
    fields: { formFactor: "horizontal" }
  });
  supplement(["ayaneo-pocket-ace"], {
    url: "https://www.androidauthority.com/ayaneo-pocket-ace-review-3563152/",
    test: "The reviewer measured about 90 minutes for a full charge at 40 W."
  });
  supplement(["ayaneo-pocket-ace"], {
    url: "https://www.ayaneo.com/product/AYANEO-Pocket-ACE",
    fields: { ram: 8, storage: 128, activeCooling: true, analogTriggers: true }
  });
  supplement(["ayaneo-pocket-ace"], {
    url: "https://store.ayaneo.com/article/879",
    fields: { formFactor: "horizontal" }
  });
  supplement(["ayaneo-pocket-ace"], {
    url: "https://droix.net/blogs/en-gb/ayaneo-pocket-ace-review/",
    fields: { touchscreen: true }
  });
  supplement(["ayaneo-pocket-ace"], {
    url: "https://www.handhelddatabase.com/devices/pocket-ace",
    fields: { videoOut: true }
  });
  supplement(["ayaneo-pocket-ace"], {
    url: "https://tonchikiroku.com/ayaneo-pocket-ace-review/",
    fields: { officialOta: true }
  });
  supplement(["ayaneo-pocket-air"], {
    url: "https://hardwareranked.com/en-gb/devices/ayaneo-pocket-air",
    fields: { formFactor: "horizontal" }
  });
  supplement(["ayaneo-pocket-air"], {
    url: "https://www.youtube.com/watch?v=NUtTPo14gmU",
    fields: { officialOta: true }
  });
  supplement(["ayaneo-pocket-air-mini", "ayaneo-pocket-air-mini-4"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/1qdbz2t/finally_received_my_ayaneo_pocket_air_mini/",
    report: "One owner saw faster play than on the Mangmi Air X in some games but more OpenGL and Vulkan glitches."
  });
  supplement(["ayaneo-pocket-air-mini"], {
    url: "https://tonchikiroku.com/ayaneo-pocket-air-mini-review/",
    fields: { officialOta: true }
  });
  supplement(["ayaneo-pocket-dmg"], {
    url: "https://retrododo.com/ayaneo-pocket-dmg-review/",
    test: "The reviewer found the touch surface took some adjustment in place of a right stick."
  });
  supplement(["ayaneo-pocket-dmg"], {
    url: "https://www.youtube.com/watch?v=WptQb2GQ1bs",
    fields: { touchscreen: true }
  });
  supplement(["ayaneo-pocket-dmg"], {
    url: "https://tonchikiroku.com/ayaneo-pocket-dmg-review/",
    fields: { officialOta: true }
  });
  supplement(["ayaneo-pocket-ds"], {
    url: "https://www.timeextension.com/reviews/ayaneo-pocket-ds-dual-screen-gaming-comes-to-android",
    fields: {
      touchscreen: true, secondaryScreenWidthPx: 1024, secondaryScreenHeightPx: 768,
      formFactor: "clamshell"
    },
    test: "The reviewer frequently rubbed a thumb against the recessed stick wells."
  });
  supplement(["ayaneo-pocket-ds"], {
    url: "https://retrododo.com/ayaneo-pocket-ds-review/",
    fields: { videoOut: true }
  });
  supplement(["ayaneo-pocket-ds"], {
    url: "https://tonchikiroku.com/ayaneo-pocket-ds-review/",
    fields: { officialOta: true }
  });
  supplement(["ayaneo-pocket-evo"], {
    url: "https://pc.watch.impress.co.jp/docs/column/hothot/1661815.html",
    test: "The reviewer felt the larger grips helped offset the weight in hand."
  });
  supplement(["ayaneo-pocket-evo"], {
    url: "https://ayaneo.co/product/ayaneo-pocket-evo/",
    fields: { ram: 8, screenWidthPx: 1920, screenHeightPx: 1080, analogTriggers: true }
  });
  supplement(["ayaneo-pocket-evo"], {
    url: "https://theretropulse.com/handheld-database/ayaneo-pocket-evo",
    fields: { formFactor: "horizontal" }
  });
  supplement(["ayaneo-pocket-evo"], {
    url: "https://www.geekbuying.com/item/AYANEO-Pocket-EVO-Android-13-Game-Console-16GB-1TB-Black-528493.html",
    fields: { activeCooling: true }
  });
  supplement(["ayaneo-pocket-evo"], {
    url: "https://ayaneo.co/en-gb/product/ayaneo-pocket-evo/",
    fields: { officialOta: true }
  });
  supplement(["ayaneo-pocket-evo"], {
    url: "https://consolescout.com/handhelds/ayaneo-pocket-evo/",
    fields: { touchscreen: true, videoOut: true }
  });
  supplement(["ayaneo-pocket-micro"], {
    url: "https://retrohandhelds.gg/ayaneo-pocket-micro-review",
    test: "The reviewer found the rectangular case more comfortable than expected."
  });
  supplement(["ayaneo-pocket-micro"], {
    url: "https://theretropulse.com/handheld-database/ayaneo-pocket-micro",
    fields: { formFactor: "horizontal" }
  });
  supplement(["ayaneo-pocket-micro"], {
    url: "https://www.timeextension.com/reviews/ayaneo-pocket-micro-a-truly-portable-android-emulation-handheld",
    fields: { touchscreen: true }
  });
  supplement(["ayaneo-pocket-micro"], {
    url: "https://tonchikiroku.com/ayaneo-pocket-micro-review/",
    fields: { officialOta: true }
  });
  supplement(["ayaneo-pocket-micro-2", "ayaneo-pocket-micro-2-12", "ayaneo-pocket-micro-2-8"], {
    url: "https://retrohandhelds.gg/ayaneo-pocket-micro-2-review",
    test: "The reviewer found better stick travel and less interference with the other controls than on the original Micro."
  });
  supplement(["ayaneo-pocket-s"], {
    url: "https://www.timeextension.com/reviews/ayaneo-pocket-s-premium-android-power-thats-perfect-for-emulation",
    test: "The reviewer found the shell comfortable over long sessions but had reservations about directional pad placement."
  });
  supplement(["ayaneo-pocket-s"], {
    url: "https://ayaneo.com/product/AYANEO-Pocket-S.html",
    fields: { ram: 12, storage: 128 }
  });
  supplement(["ayaneo-pocket-s"], {
    url: "https://www.retroshelf.org/devices/ayaneo-pocket-s",
    fields: { formFactor: "horizontal" }
  });
  supplement(["ayaneo-pocket-s"], {
    url: "https://www.youtube.com/watch?v=b2UgbPUudx0",
    fields: { touchscreen: true }
  });
  supplement(["ayaneo-pocket-s"], {
    url: "https://tonchikiroku.com/ayaneo-pocket-s-review/",
    fields: { officialOta: true }
  });
  supplement(["ayaneo-pocket-s-mini"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/1ttdjsb/that_feeling_of_being_able_to_play_any_43_game_at/",
    report: "One owner especially liked the screen for games designed for 4:3 TVs."
  });
  supplement(["ayaneo-pocket-s-mini"], {
    url: "https://retrohandhelds.gg/ayaneo-pocket-s-mini-review/",
    fields: { formFactor: "horizontal" },
    test: "The reviewer found that the extra case thickness improved comfort despite the narrow body."
  });
  supplement(["ayaneo-pocket-s-mini"], {
    url: "https://shop.ayaneo.com/products/ayaneo-pocket-s-mini",
    fields: { ram: 8, storage: 128 }
  });
  supplement(["ayaneo-pocket-s-mini"], {
    url: "https://www.handheldsarena.com/devices/ayaneo/pocket-s-mini/",
    fields: { touchscreen: true }
  });
  supplement(["ayaneo-pocket-s-mini"], {
    url: "https://tonchikiroku.com/ayaneo-pocket-s-mini-review/",
    fields: { officialOta: true }
  });
  supplement(["ayaneo-pocket-s2"], {
    url: "https://www.notebookcheck.net/Ayaneo-Pocket-S2-survives-100-hour-stress-test-here-s-what-happened-to-thermals-and-wear.1061933.0.html",
    test: "The published 100-hour test reported that the display stayed responsive during extended use at high brightness."
  });
  supplement(["ayaneo-pocket-s2", "ayaneo-pocket-s2-pro"], {
    url: "https://www.ayaneo.com/product/AYANEO-Pocket-S2",
    fields: { osVersion: 14, activeCooling: true, analogTriggers: true }
  });
  supplement(["ayaneo-pocket-s2"], {
    url: "https://www.androidcentral.com/gaming/best-android-gaming-handheld-consoles",
    fields: { panelType: "IPS" }
  });
  supplement(["ayaneo-pocket-s2"], {
    url: "https://retroranker.site/devices/pocket-s2",
    fields: { formFactor: "horizontal" }
  });
  supplement(["ayaneo-pocket-s2"], {
    url: "https://www.reddit.com/r/ayaneo/comments/1p4i0km/pocket_s2_fan_rattling/",
    report: "An owner heard the fan rattling in use. Another S2 user in the same thread did not hear it on their unit."
  });
  supplement(["ayaneo-pocket-s2", "ayaneo-pocket-s2-pro"], {
    url: "https://www.retrodock.com/handhelds/ayaneo/ayaneo-pocket-s2/",
    fields: { touchscreen: true }
  });
  supplement(["ayaneo-pocket-s2", "ayaneo-pocket-s2-pro"], {
    url: "https://next.ayaneo.com/article/894",
    fields: { officialOta: true }
  });
  supplement(["ayaneo-pocket-s2"], {
    url: "https://universalchannelhd.com/ayaneo-pocket-s2-review/",
    fields: { videoOut: true }
  });
  supplement(["ayaneo-pocket-s2-pro"], {
    url: "https://www.reddit.com/r/ayaneo/comments/1pvvg9m/finally_received_my_pocket_s2_pro/",
    report: "One unit arrived unable to charge and repeatedly restarted. The owner reported that reseating the battery connectors resolved both issues."
  });
  supplement(["ayaneo-pocket-s2-pro"], {
    url: "https://www.androidauthority.com/ayaneo-pocket-s2-pro-review-3581468/",
    test: "The reviewer found the flared shape of the stacked triggers helped support the handheld."
  });
  supplement(["ayaneo-pocket-s2-pro"], {
    url: "https://www.ayaneo.com/product/AYANEO-Pocket-S2.html",
    fields: { weightGrams: 439 }
  });
  supplement(["ayaneo-pocket-s2-pro"], {
    url: "https://consolescout.com/handhelds/ayaneo-pocket-s2-pro/",
    fields: { videoOut: true }
  });
  supplement(["ayaneo-pocket-vert"], {
    url: "https://retrohandhelds.gg/ayaneo-pocket-vert-review/",
    test: "The reviewer found games sharp and bright on the high-density screen."
  });
  supplement(["ayaneo-pocket-vert"], {
    url: "https://www.techspot.com/news/110739-ayaneo-pocket-vert-handheld-offers-dreamcast-ps2-gamecube.html",
    fields: { touchscreen: true }
  });
  supplement(["ayaneo-pocket-vert"], {
    url: "https://tonchikiroku.com/ayaneo-pocket-vert-review/",
    fields: { officialOta: true }
  });
  supplement(["ayaneo-slide"], {
    url: "https://www.reddit.com/r/ayaneo/comments/1ple55g/aya_neo_slide_grip/",
    report: "After more than a year of use, one owner still wanted an add-on grip for the Slide."
  });
  supplement(["ayaneo-slide"], {
    url: "https://www.timeextension.com/reviews/ayaneo-slide-a-formidable-steam-deck-rival-with-a-physical-keyboard",
    test: "The reviewer highlighted the compact case compared with the Steam Deck."
  });
  supplement(["ayaneo-slide"], {
    url: "https://theretropulse.com/handheld-database/ayaneo-slide",
    fields: { formFactor: "horizontal" }
  });

  // AYN
  supplement(["ayn-odin3-portal-1024", "ayn-odin3-portal-128", "ayn-odin3-portal-256", "ayn-odin3-portal-512"], {
    url: "https://overkill.wtf/ayn-odin-3-portal-review",
    test: "The reviewer reported about 12 hours of PC streaming and about 2.5 hours under a 14 W 3DMark stress test."
  });
  supplement(["loki"], {
    url: "https://www.reddit.com/r/LokiHandheld/comments/1wggs37/my_ayn_loki_does_not_show_anything_on_its_screen/",
    report: "A 6600U owner reported a blank display after removing the M.2 SSD. The cause was unresolved."
  });
  supplement(["loki"], {
    url: "https://retrohandhelds.gg/the-ayn-loki-6600u-model-an-in-depth-review/",
    test: "The reviewer found the L2 and R2 travel longer than they liked."
  });
  supplement(["loki"], {
    url: "https://hardwareranked.com/en-me/devices/loki",
    fields: { formFactor: "horizontal" }
  });
  supplement(["odin-base"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/sm2ucu/yes_the_ayn_odin_is_that_good_indepth_review/",
    report: "A first-generation Odin owner praised comfort and battery life. The account does not identify the memory tier."
  });
  supplement(["odin-base"], {
    url: "https://hardwareranked.com/en-au/devices/odin",
    fields: { formFactor: "horizontal" }
  });
  supplement(["odin-lite"], {
    url: "https://hardwareranked.com/devices/odin-lite",
    fields: { formFactor: "horizontal" }
  });
  supplement(["odin-pro"], {
    url: "https://www.jeuxvideo.com/high-tech/tests/test-1603973.htm",
    test: "The reviewer encountered a streaming issue affecting both cloud gaming and local play."
  });
  supplement(["odin-pro"], {
    url: "https://hardwareranked.com/en-au/devices/odin",
    fields: { formFactor: "horizontal" }
  });
  supplement(["odin2-base", "odin2-max", "odin2-pro"], {
    url: "https://www.timeextension.com/reviews/ayn-odin-2-one-of-2023s-best-emulation-handhelds",
    test: "The reviewer found the fuller grips more comfortable than the original Odin during longer sessions."
  });
  supplement(["odin2-base", "odin2-max", "odin2-pro"], {
    url: "https://www.dexerto.com/tech/ayn-odin-2-review-2380164/",
    fields: { formFactor: "horizontal" }
  });
  supplement(["odin2-portal-base", "odin2-portal-max", "odin2-portal-pro"], {
    url: "https://www.joeysretrohandhelds.com/reviews/ayn-odin-2-portal-review/",
    fields: { screenWidthPx: 1920, screenHeightPx: 1080, touchscreen: true },
    test: "The reviewer liked the curved grips and the larger, brighter OLED compared with the standard Odin 2."
  });
  supplement(["odin2-portal-base", "odin2-portal-max", "odin2-portal-pro"], {
    url: "https://retrohandhelds.gg/ayn-odin-2-portal-setup-guide",
    fields: { formFactor: "horizontal" }
  });
  supplement(["odin2-portal-base", "odin2-portal-max", "odin2-portal-pro"], {
    url: "https://www.handhelddatabase.com/devices/ayn-odin-2-portal",
    fields: { analogTriggers: true }
  });
  supplement(["odin2-portal-base", "odin2-portal-max", "odin2-portal-pro"], {
    url: "https://www.joeysretrohandhelds.com/guides/ayn-odin-2-portal-setup-guide/",
    fields: { officialOta: true }
  });
  supplement(["odin3-base", "odin3-max", "odin3-pro", "odin3-ultra"], {
    url: "https://www.joeysretrohandhelds.com/reviews/ayn-odin-3-review/",
    test: "In Dispatch, the tested Odin 3 lasted 142 minutes versus 272 minutes for the Odin 2 Portal. Results apply to the tested settings and model."
  });
  supplement(["odin3-base", "odin3-max", "odin3-pro"], {
    url: "https://manuals.plus/m/7ee86e77b103dea9101791ae8e24ac04f18387c73e4af6bc0cc530ec261981df",
    fields: { analogTriggers: true, activeCooling: true, officialOta: true }
  });
  supplement(["odin3-base", "odin3-max", "odin3-pro", "odin3-ultra"], {
    url: "https://playitagain.gg/ayn-odin-3-play-it-again/",
    fields: { formFactor: "horizontal" }
  });
  supplement(["odin3-base", "odin3-max", "odin3-pro"], {
    url: "https://ae-pic-a1.aliexpress-media.com/kf/S58b5d20663a147afaab7310011b91fe3g.pdf#page=18",
    fields: { videoOut: true }
  });
  supplement(["odin3-ultra"], {
    url: "https://manuals.plus/m/7ee86e77b103dea9101791ae8e24ac04f18387c73e4af6bc0cc530ec261981df",
    fields: { activeCooling: true, touchscreen: true, osVersion: 15, officialOta: true }
  });
  supplement(["thor-base", "thor-lite", "thor-max", "thor-max-512", "thor-pro"], {
    url: "https://www.joeysretrohandhelds.com/reviews/ayn-thor-review/",
    fields: { analogTriggers: true },
    preview: true,
    test: "On a pre-release unit, the reviewer liked the textured inset sticks for most games but struggled with Call of Duty."
  });
  supplement(["thor-base", "thor-lite", "thor-max", "thor-max-512", "thor-pro"], {
    url: "https://droix.net/product/ayn-thor/",
    fields: {
      formFactor: "clamshell", activeCooling: true, secondaryScreenWidthPx: 1240,
      secondaryScreenHeightPx: 1080
    }
  });
  supplement(["thor-base", "thor-lite", "thor-max", "thor-max-512", "thor-pro"], {
    url: "https://www.joeysretrohandhelds.com/guides/ayn-thor-setup-guide/",
    fields: { officialOta: true }
  });

  // GameForce
  supplement(["gameforce-ace"], {
    url: "https://retroready.nl/2024/03/05/gameforce-ace-review/",
    test: "The reviewer found the Hall sticks stiff with limited travel."
  });
  supplement(["gameforce-chi"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/1blqws0",
    report: "A secondhand buyer received a 128 GB card added by the seller. Card capacity can vary with the listing."
  });
  supplement(["gameforce-chi"], {
    url: "https://retrogamecorps.com/2021/06/06/gameforce-chi-guide/",
    test: "The guide includes a hands-on video covering build quality and game performance, plus card setup advice."
  });
  supplement(["gameforce-chi"], {
    url: "https://retrohandhelddb.com/handhelds/chi-gameforce",
    fields: { formFactor: "horizontal" }
  });
  supplement(["gameforce-chi"], {
    url: "https://droix.net/blogs/gameforce-chi-review/",
    fields: { storage: 64, cardStorage: true }
  });

  // GPD
  supplement(["gpd-win"], {
    url: "https://www.reddit.com/r/Handhelds/comments/1ync4di/the_gpd_win_1still_rockin_in_2026/",
    report: "One original Win owner reported swelling in a replacement battery after a year."
  });
  supplement(["gpd-win-2"], {
    url: "https://liliputing.com/gpd-win-2-handheld-gaming-pc-preview/",
    fields: { formFactor: "clamshell" }
  });
  supplement(["gpd-win-3"], {
    url: "https://retrohandhelddb.com/handhelds/gamepad-digital-gpd-win-3",
    fields: { formFactor: "horizontal" }
  });
  supplement(["gpd-win-4"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/1hurrp6/gpd_win_4_2025_thoughts_on_this_vitasized_more/",
    report: "An owner of the 6800U version liked the handheld but found the case thick."
  });
  supplement(["gpd-win-4"], {
    url: "https://retrodex.org/handheld/gpd-win-4/",
    fields: { formFactor: "horizontal" }
  });
  supplement(["gpd-win-4-2025"], {
    url: "https://www.reddit.com/r/gpdwin/comments/1i5x21c/things_i_wish_i_knew_earlier_when_buying_a_gpd/",
    report: "One owner saw screen tearing with AFMF 2 and also used Moonlight to stream games from a desktop."
  });
  supplement(["gpd-win-4-2025"], {
    url: "https://www.joeysretrohandhelds.com/reviews/gpd-win-4-2025-review/",
    test: "The reviewer still found the fan loud at power settings below 18 W."
  });
  supplement(["gpd-win-5"], {
    url: "https://pc.watch.impress.co.jp/docs/column/hothot/2054392.html",
    publisher: "PC Watch",
    preview: true,
    test: "An independent prototype test measured about 1 hour 3 minutes in PCMark 10 Gaming and about 10 hours 1 minute in Modern Office at balanced settings."
  });
  supplement(["gpd-win-max"], {
    url: "https://liliputing.com/gpd-win-max-keyboard-buttons-and-touchpad-review/",
    test: "The reviewer struggled to work with several windows at once on the small display."
  });
  supplement(["gpd-win-max"], {
    url: "https://www.reddit.com/r/gpdwin/comments/ii1eax",
    report: "Owners of the 2020 model described separate issues with incomplete charging and U-shaped screen discoloration."
  });
  supplement(["gpd-win-max"], {
    url: "https://liliputing.com/gpd-win-max-mini-gaming-laptop-preview/",
    fields: { formFactor: "clamshell" }
  });
  supplement(["gpd-win-max-2"], {
    url: "https://www.reddit.com/r/gpdwin/comments/1g55kq6",
    report: "One owner fitted two folding feet near the rubber pads to raise the back of the 2024 model."
  });
  supplement(["gpd-win-max-2"], {
    url: "https://www.club386.com/gpd-win-max-2-review/",
    test: "On the 2024 8840U model, the reviewer found the keyboard and touchpad comfortable after adjusting to their size."
  });
  supplement(["gpd-win-max-2"], {
    url: "https://lostinconsoles.com/consoles/gpd-win-max-2-2024-gamepad-digital",
    fields: { formFactor: "clamshell" }
  });
  supplement(["gpd-win-max-2-2025"], {
    url: "https://www.reddit.com/r/gpdwin/comments/1qpswb3/definitive_guide_to_gpd_win_max_2_hx_370/",
    report: "One HX 370 owner reported that their unit stopped working after BIOS changes while setting up OCuLink."
  });
  supplement(["gpd-win-max-2-2025"], {
    url: "https://www.youtube.com/watch?v=pyTlOSlk7vI",
    publisher: "Tame That Tech",
    test: "Tame That Tech tested the HX 370 with 64 GB of memory and a 4 TB drive. Results reflect that configuration."
  });
  supplement(["gpd-win-max-3"], {
    url: "https://www.reddit.com/r/gpdwin/comments/1w1l8eg/gpd_win_max_3_early_impressions/",
    report: "A user moving from the Win Max 2 reported frequent typing mistakes while adjusting to the new keyboard layout."
  });
  supplement(["gpd-win-max-3"], {
    url: "https://www.youtube.com/watch?v=sdhfLAh23Zk",
    publisher: "Retro Game Corps",
    test: "Retro Game Corps found the compact laptop and handheld design powerful but expensive for its specialized use."
  });
  supplement(["gpd-win-mini"], {
    url: "https://www.reddit.com/r/gpdwin/comments/1ge1bhq",
    report: "A 2024 model owner reported frequent use in the first few weeks and sought advice about their unit."
  });
  supplement(["gpd-win-mini"], {
    url: "https://www.youtube.com/watch?v=qvTvU2R40Xk",
    publisher: "Joey's Retro Handhelds",
    test: "Joey’s Retro Handhelds examines heat and battery life at 9:57, then tests emulation and PC games on the 2024 model."
  });
  supplement(["gpd-win-mini"], {
    url: "https://liliputing.com/gpd-win-mini-2024-is-a-mini-gaming-laptop-with-ryzen-7-8840u-and-7-inch-120-hz-vrr-display/",
    fields: { ram: 32, storage: 512 }
  });
  supplement(["gpd-win-mini-2025"], {
    url: "https://www.reddit.com/r/gpdwin/comments/1pnjtpr/gpd_win_mini_steamos/",
    report: "One HX 370 owner reported running Bazzite almost from the day the device arrived."
  });
  supplement(["gpd-win-mini-2025"], {
    url: "https://www.joeysretrohandhelds.com/reviews/gpd-win-mini-2025-review/",
    test: "The reviewer found cooling improved at higher power limits but still heard substantial fan noise."
  });
  supplement(["gpd-win-mini-ultra"], {
    url: "https://techxreviews.com/gpd-win-mini-ultra-review/",
    test: "The reviewer found the dome keyboard stiff and the 841 g chassis heavy for handheld use."
  });
  supplement(["gpd-xd-plus"], {
    url: "https://www.notebookcheck.net/GPD-XD-Plus-Android-handheld-gaming-system-now-available-for-pre-order.279932.0.html",
    test: "The reviewer found the lightweight case comfortable for gaming."
  });
  supplement(["gpd-xd-plus"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/ie3t0w",
    report: "An XD Plus owner used a timed shutdown in MacroDroid to reduce battery drain."
  });
  supplement(["gpd-xd-plus"], {
    url: "https://gamingshift.com/top-handheld-retro-consoles/",
    fields: { formFactor: "clamshell" }
  });
  supplement(["gpd-xp"], {
    url: "https://retrogamecorps.com/2022/01/03/review-gpd-xp/",
    test: "The video review examines Android games and streaming on the original XP."
  });
  supplement(["gpd-xp"], {
    url: "https://hardwareranked.com/en-cn/devices/gpd-xp",
    fields: { formFactor: "horizontal" }
  });
  supplement(["gpd-xp"], {
    url: "https://www.reddit.com/r/AetherSX2/comments/s4jw6h",
    report: "A player shared working titles and reported Wii games closing in Dolphin MMJ2 but running in a different build."
  });
  supplement(["gpd-xp-plus"], {
    url: "https://retrogamecorps.com/2022/06/25/gpd-xp-review/",
    test: "The reviewer tested emulation on the upgraded XP Plus, starting at 11 minutes 18 seconds."
  });
  supplement(["gpd-xp-plus"], {
    url: "https://www.retroshelf.org/devices/gamepad-digital-gpd-xp-plus",
    fields: { formFactor: "horizontal" }
  });

  // Logitech
  supplement(["logitech-g-cloud"], {
    url: "https://www.logitechg.com/en-us/shop/p/cloud-handheld-gaming",
    fields: { touchscreen: true }
  });
  supplement(["logitech-g-cloud"], {
    url: "https://blog.lon.tv/2022/10/31/logitech-g-cloud-gaming-handheld-review/",
    fields: { panelType: "IPS", analogTriggers: true }
  });
  supplement(["logitech-g-cloud"], {
    url: "https://www.windowscentral.com/gaming/logitech-g-cloud-review",
    fields: { chipset: "Snapdragon 720G" }
  });
  supplement(["logitech-g-cloud"], {
    url: "https://hardwareranked.com/en-cn/devices/logitech-g-cloud",
    fields: { formFactor: "horizontal" }
  });
  supplement(["logitech-g-cloud"], {
    url: "https://support.logi.com/hc/en-001/articles/9770404580119-Logitech-G-Cloud-Update-Release-notes",
    fields: { officialOta: true }
  });
  supplement(["logitech-g-cloud"], {
    url: "https://techteamgb.co.uk/2023/05/26/logitechs-steam-deck-killer-logitech-g-cloud-review/",
    fields: { activeCooling: false }
  });
  supplement(["logitech-g-cloud"], {
    url: "https://pocket-gaming.org/device/logitech-logitech-g-cloud/",
    fields: { hallSticks: false }
  });

  // Miyoo
  supplement(["miyoo-a30"], {
    url: "https://www.kelleherbros.com/blog/2025/10/22/miyoo-a30-review",
    fields: { formFactor: "horizontal" },
    test: "The reviewer liked the small case and compared the shape to the PocketGo."
  });
  supplement(["miyoo-a30"], {
    url: "https://www.handheldsarena.com/devices/miyoo/a30/",
    fields: { touchscreen: false }
  });
  supplement(["miyoo-a30"], {
    url: "https://consolescout.com/handhelds/miyoo-a30/",
    fields: { analogTriggers: false }
  });
  supplement(["miyoo-a30"], {
    url: "https://miyoo.co.uk/product/miyoo-mini-a30-portable-retro-handheld-game/",
    fields: { storage: 64 }
  });
  supplement(["miyoo-a30"], {
    url: "https://pocket-gaming.org/device/miyoo-miyoo-a30/",
    fields: { hallSticks: false }
  });
  supplement(["miyoo-a30"], {
    url: "https://retrocatalog.com/retro-handhelds/miyoo-a30",
    fields: { activeCooling: false }
  });
  supplement(["miyoo-flip"], {
    url: "https://theretrojoypad.blogspot.com/2025/03/miyoo-mini-flip-review.html",
    fields: { formFactor: "clamshell" },
    test: "The reviewer found MinUI a good fit for the Flip and described setting it up."
  });
  supplement(["miyoo-flip"], {
    url: "https://handheldsarena.com/devices/miyoo/flip/",
    fields: { touchscreen: false }
  });
  supplement(["miyoo-flip"], {
    url: "https://consolescout.com/handhelds/miyoo-flip/",
    fields: { analogTriggers: false }
  });
  supplement(["miyoo-flip"], {
    url: "https://www.eurogamingshop.eu/produs/consola-portabila-emulatoare-miyoo-flip-v1-3-5-inch-ips-1gb-ram-rockchip-rk3566-quad-core-1-8ghz-knights-starter-pack-64gb-negru?v=bfda65617cd7",
    fields: { storage: 64, cardStorage: true }
  });
  supplement(["miyoo-flip"], {
    url: "https://pocket-gaming.org/device/miyoo-miyoo-flip/",
    fields: { hallSticks: false }
  });
  supplement(["miyoo-flip"], {
    url: "https://retrocatalog.com/retro-handhelds/miyoo-flip",
    fields: { activeCooling: false }
  });
  supplement(["miyoo-flip-v2"], {
    url: "https://www.timeextension.com/reviews/miyoo-flip-v2-another-great-imitation-of-nintendos-iconic-gba-sp",
    test: "The reviewer found the stick positions cramped during play."
  });
  supplement(["miyoo-mini"], {
    url: "https://retrohandhelds.gg/rh-reviews-the-miyoo-mini/",
    test: "The reviewer noted the glossy button texture and discussed replacement buttons."
  });
  supplement(["miyoo-mini"], {
    url: "https://retrohandhelds.gg/hotm-april-miyoo-minis",
    fields: { formFactor: "vertical" }
  });
  supplement(["miyoo-mini"], {
    url: "https://store974.com/products/keepretro-miyoo-mini-portable-game-console-retro-gray",
    fields: { storage: 32, cardStorage: true }
  });
  supplement(["miyoo-mini-flip"], {
    url: "https://retrododo.com/miyoo-mini-flip-review/",
    test: "The reviewer liked the compact black shell but singled out the left shoulder button as a weak point."
  });
  supplement(["miyoo-mini-plus"], {
    url: "https://techtactician.com/powkiddy-v90s-vs-miyoo-mini-plus-hands-on-comparison/",
    fields: { formFactor: "vertical" }
  });
  supplement(["miyoo-mini-plus"], {
    url: "https://retroweb.eu/en/hardware/miyoo-mini/",
    fields: { activeCooling: false }
  });
  supplement(["miyoo-mini-plus"], {
    url: "https://www.handheldsarena.com/devices/miyoo/mini-plus/",
    fields: { touchscreen: false, hallSticks: false }
  });
  supplement(["miyoo-mini-plus"], {
    url: "https://consolescout.com/handhelds/miyoo-mini-plus/",
    fields: { analogTriggers: false }
  });
  supplement(["miyoo-mini-plus-v3"], {
    url: "https://www.youtube.com/watch?v=PYhgOflitrM",
    publisher: "BAZUKA",
    test: "The reviewer installs OnionOS at 6:16 and tests games on the V3 at 28:43. The video is in Russian."
  });
  supplement(["miyoo-mini-plus-v3"], {
    url: "https://www.youtube.com/watch?v=Gh8OFkEYfLE",
    report: "An owner showed their Mini Plus V3 and described it as a new favorite."
  });
  supplement(["miyoo-mini-plus-v3"], {
    url: "https://pocketgames.com.au/blogs/blog/miyoo-mini-plus-v3-is-it-the-best-handheld",
    fields: { formFactor: "vertical" }
  });
  supplement(["miyoo-mini-plus-v3"], {
    url: "https://www.retro-gameworld.nl/products/miyoo-mini-plus-v3-64gb-opslag-retro-handheld-console-zwart-transparant-screenprotector",
    fields: { storage: 64, cardStorage: true }
  });
  supplement(["miyoo-mini-v4"], {
    url: "https://www.pocketablegaming.com/articles/miyoo/miyoo-mini-v4-review",
    fields: { screenSizeInches: 2.8, panelType: "IPS" },
    test: "The reviewer preferred the V4 for short trips because of its small size."
  });
  supplement(["miyoo-a30", "miyoo-flip", "miyoo-mini-plus", "miyoo-mini-v4"], {
    url: "https://lomiyoo.com/pages/firmware",
    publisher: "Miyoo",
    fields: { firmwareUpdate: "Manual update from microSD" }
  });
  supplement(["miyoo-mini-v4"], {
    url: "https://www.youtube.com/watch?v=dZn7eB1VPmA&t=554s",
    publisher: "TimeToPlay teardown",
    fields: { activeCooling: false }
  });
  supplement(["miyoo-mini-v4"], {
    url: "https://staresback.gg/blog/miyoo-mini-vs-mini-plus-2026-same-chip-35in-screen",
    publisher: "StaresBack",
    fields: { officialOta: false }
  });
  supplement(["miyoo-mini-v4"], {
    url: "https://www.comparehandhelds.com/devices/miyoo-mini-v4",
    fields: { formFactor: "vertical" }
  });
  supplement(["miyoo-mini-v4"], {
    url: "https://handheldsarena.com/devices/miyoo/mini/",
    fields: { touchscreen: false, hallSticks: false, videoOut: false }
  });
  supplement(["miyoo-mini-v4"], {
    url: "https://lomiyoo.com/products/miyoo-mini-v4",
    fields: { storage: 64, cardStorage: true }
  });
  supplement(["miyoo-mini-v4"], {
    url: "https://consolescout.com/handhelds/miyoo-mini/",
    fields: { analogTriggers: false }
  });

  // Moqi
  supplement(["moqi-i7"], {
    url: "https://www.retroshelf.org/devices/snail-moqi-i7",
    fields: { formFactor: "horizontal" }
  });
  supplement(["moqi-i7"], {
    url: "https://www.youtube.com/watch?v=vd7efw71BIs",
    publisher: "Taki Udon",
    test: "Taki Udon demonstrates the original i7 key mapping app at 2:58 and tests emulators at 5:37."
  });
  supplement(["moqi-i7"], {
    url: "https://www.reddit.com/r/EmulationOnAndroid/comments/sioaca",
    report: "An i7 owner initially could not transfer files from a PC. They reported gaining access after connecting with the phone already powered on."
  });
  supplement(["moqi-i7s"], {
    url: "https://www.retroshelf.org/devices/snail-moqi-i7s",
    fields: { formFactor: "horizontal" }
  });

  // MSI
  supplement(["msi-claw-7-ai-plus"], {
    url: "https://www.reddit.com/r/MSIClaw/comments/1p1wvv0/my_experience_with_msi_claw_7_ai_and_claw_8_ai/",
    report: "An owner comparing the 7 AI+ and 8 AI+ saw little difference in image quality when lowering the rendering resolution."
  });
  supplement(["msi-claw-7-ai-plus"], {
    url: "https://www.jagatreview.com/2025/11/review-msi-claw-7-ai-a2vm-super-pack/2/",
    test: "The review covers the A2VM Super Pack, highlighting portability and power efficiency."
  });
  supplement(["msi-claw-7-ai-plus"], {
    url: "https://retrohandhelddb.com/handhelds/msi-claw-7-ai",
    fields: { formFactor: "horizontal" }
  });
  supplement(["msi-claw-7-ai-plus"], {
    url: "https://my-store.msi.com/products/msi-claw-7-ai-a2vm-013-gaming-handhelds",
    fields: { videoOut: true }
  });
  supplement(["msi-claw-7-ai-plus", "msi-claw-8-ai-plus"], {
    url: "https://www.msi.com/news/detail/MSI-s-New-Claw-8-AI----Claw-7-AI--Handheld-with-Powerful-Performance-and-Low-Power-Consumption--Available-Now--145096?irgwc=1&irpid=10078&sharedid=wccftech.com",
    fields: { activeCooling: true }
  });
  supplement(["msi-claw-8-ai-plus"], {
    url: "https://www.notebookcheck.net/MSI-Claw-8-AI-review-The-best-gaming-handheld-thanks-to-Intel-Lunar-Lake.974004.0.html",
    test: "Testing found better gaming performance and lower power consumption than the ROG Ally X in the review comparison."
  });
  supplement(["msi-claw-8-ai-plus"], {
    url: "https://storage-asset.msi.com/specSheet/us/hh/Claw%208%20AI%2B%20A2VM-001US.pdf#page=1",
    fields: {
      storage: 1024, screenSizeInches: 8, panelType: "IPS-level", touchscreen: true,
      videoOut: true
    }
  });
  supplement(["msi-claw-8-ai-plus"], {
    url: "https://www.comparehandhelds.com/devices/msi-claw-8-ai",
    fields: { formFactor: "horizontal" }
  });
  supplement(["msi-claw-8-ex"], {
    url: "https://www.reddit.com/r/MSIClaw/comments/1v1tday/msi_claw_8_ex_ai_review_next_gen_but_some_to_be/",
    report: "An owner comparing the 8 EX with the 8 AI+ preferred the haptic feedback on the EX."
  });
  supplement(["msi-claw-8-ex"], {
    url: "https://www.notebookcheck.net/Intel-s-Arc-G3-Extreme-changes-the-handheld-game-MSI-Claw-8-EX-AI-Review.1325574.0.html",
    test: "The reviewer noticed slight grain on bright images at close range but barely saw it at normal viewing distance."
  });
  supplement(["msi-claw-8-ex-g3"], {
    url: "https://www.reddit.com/r/MSIClaw/comments/1yn13sg/claw_8_ex_g3_non_extreme_performance_blue/",
    report: "An owner of the blue Claw 8 EX posted 1200p benchmarks at 30 W and explicitly identified the base G3. The regional SKU was not specified."
  });
  supplement(["msi-claw-8-ex-g3"], {
    url: "https://www.youtube.com/watch?v=fkwLXz1VvXA&t=1495s",
    publisher: "Retro Handhelds",
    test: "The hosts compared Arc G3 and G3 Extreme benchmarks at 24:55. The G3 demonstration at 37:37 uses PS5 Remote Play, so it does not establish native game performance."
  });
  supplement(["msi-claw-a8"], {
    url: "https://www.notebookcheck.net/8-inch-gaming-handheld-now-also-with-AMD-MSI-Claw-A8-review.1185107.0.html",
    test: "The reviewer preferred the Intel Claw over the AMD model for comfort and power profiles."
  });

  // ONEXPLAYER
  supplement(["onexplayer-1s"], {
    url: "https://www.reddit.com/r/OneXPlayer/comments/ubtw0i",
    report: "A 1195G7 owner reported that the handheld rarely came out of its case in everyday use."
  });
  supplement(["onexplayer-1s"], {
    url: "https://www.yugatech.com/personal-computing/onexplayer-1s-hands-on-gaming-on-the-go/",
    preview: true,
    test: "The reviewer demonstrated tabletop play using the rear kickstand and external controls."
  });
  supplement(["onexplayer-1s"], {
    url: "https://hardwareranked.com/en-cn/devices/one-xplayer-mini",
    fields: { formFactor: "horizontal" }
  });
  supplement(["onexplayer-2"], {
    url: "https://www.notebookcheck.net/OneXPlayer-2-review-Gaming-handheld-with-AMD-Zen3-and-detachable-controllers.732600.0.html",
    test: "The reviewer found detached play inconvenient because the controllers need a separate adapter for power."
  });
  supplement(["onexplayer-2"], {
    url: "https://www.reddit.com/r/OneXPlayer/comments/182sakq",
    report: "One player described using controller remapping software for PlayStation Remote Play on the OneXPlayer 2."
  });
  supplement(["onexplayer-2"], {
    url: "https://manuals.plus/ae/1005005495393009",
    fields: { formFactor: "horizontal" }
  });
  supplement(["onexplayer-2-pro"], {
    url: "https://www.notebookcheck.net/OneXPlayer-2-Pro-gaming-handheld-tablet-or-detachable-in-review-multifaceted-device-with-strong-Ryzen-7.798258.0.html",
    fields: { formFactor: "horizontal" }
  });
  supplement(["onexplayer-3"], {
    url: "https://gametechplanet.com/articles/onexplayer-3-g3-extreme-review-2-months-later",
    test: "After two months, the reviewer preferred the wider grips to the Legion Go 2."
  });
  supplement(["onexplayer-3"], {
    url: "https://www.reddit.com/r/OneXPlayer/comments/1whweso/performance_on_onexplayer_3/",
    report: "One owner reported playing Crimson Desert on the OneXPlayer 3. The account does not give a repeatable frame rate."
  });
  supplement(["onexplayer-apex"], {
    url: "https://www.joeysretrohandhelds.com/reviews/onexplayer-apex-review/",
    test: "The reviewer found the soft stick caps especially comfortable."
  });
  supplement(["onexplayer-apex-air"], {
    url: "https://www.youtube.com/watch?v=VLbzPP-Wq-g",
    publisher: "No_Tech-Dad",
    test: "In an eleven-game comparison, the reviewer found performance generally close across three G3 Extreme designs, including the Apex Air."
  });
  supplement(["onexplayer-apex-air"], {
    url: "https://notechdad.com/video-g3e-family-feud.html",
    report: "The reviewer linked below bought all three comparison units and ran a separate 45 W test on their Apex Air. Both links describe the same owner’s experience."
  });
  supplement(["onexplayer-mini"], {
    url: "https://www.yugatech.com/gadget-reviews/onexplayer-mini-hands-on/",
    preview: true,
    test: "The reviewer valued Windows flexibility but preferred the Steam Deck for battery life and gaming performance."
  });
  supplement(["onexplayer-mini"], {
    url: "https://www.reddit.com/r/OneXPlayer/comments/v2dypc",
    report: "An Intel Mini owner shared game setup steps that involved connecting a mouse and keyboard."
  });
  supplement(["onexplayer-mini"], {
    url: "https://hardwareranked.com/en-cn/devices/one-xplayer-mini",
    fields: { formFactor: "horizontal" }
  });
  supplement(["onexplayer-mini-pro"], {
    url: "https://www.reddit.com/r/OneXPlayer/comments/1ilctnz/alternative_source_for_driverssoftware_onexplayer/",
    report: "A buyer of a used 6800U Mini Pro reported only a few seconds between a low battery alert and shutdown."
  });
  supplement(["onexplayer-mini-pro"], {
    url: "https://pc.watch.impress.co.jp/docs/column/hothot/1461085.html",
    test: "The reviewer found the long trigger travel comfortable and the stick resistance well balanced."
  });
  supplement(["onexplayer-mini-pro"], {
    url: "https://www.igeekphone.com/onexplayer-mini-pro-review-7-inch-windows-gaming-console-at-1099-with-coupon/",
    fields: { formFactor: "horizontal" }
  });
  supplement(["onexplayer-sugar-1"], {
    url: "https://www.cgmagonline.com/review/hardware/onexsugar-sugar-1-handled/",
    test: "The reviewer noticed little flex in the hinges and found the rotating controllers stayed firmly in place."
  });
  supplement(["onexplayer-sugar-1"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/1o0nm6q/onexsugar_delivered_pretty_fun_handheld/",
    report: "A buyer found the delivered unit better built than expected after seeing reviews of the prototype."
  });
  supplement(["onexplayer-x1"], {
    url: "https://www.reddit.com/r/OneXPlayer/comments/1rqicw1/bought_my_onexplayer_x1_intel_about_15_years_ago/",
    report: "After about 18 months with the Intel X1, one owner still liked the screen and smooth play for casual games."
  });
  supplement(["onexplayer-x1"], {
    url: "https://www.pcgamer.com/hardware/handheld-gaming-pcs/onexplayer-x1-review/",
    test: "The Intel X1 lasted 75 minutes in the PCMark 10 gaming test at full power."
  });
  supplement(["onexplayer-x1"], {
    url: "https://pocket-gaming.org/device/one-netbook-one-netbook-onexplayer-x1/",
    fields: { formFactor: "horizontal" }
  });
  supplement(["onexplayer-x1-air"], {
    url: "https://www.pcgamer.com/hardware/handheld-gaming-pcs/onexplayer-x1-air-review/",
    test: "The X1 Air lasted 103 minutes in the PCMark gaming test at full speed."
  });
  supplement(["onexplayer-x1-air"], {
    url: "https://www.reddit.com/r/Handhelds/comments/1q2uoqp/anybody_own_the_onexplayer_x1_air_how_is_it/",
    report: "A household using both models found the X1 Air a little slower than the HX 370 but preferred its battery life."
  });
  supplement(["onexplayer-x1-air"], {
    url: "https://manuals.plus/ae/1005010016927845",
    fields: { formFactor: "horizontal" }
  });
  supplement(["onexplayer-x1-mini"], {
    url: "https://www.reddit.com/r/Handhelds/comments/1qjxwmi/onexplayer_x1_mini_with_onexgpu_1_enjoying_the/",
    report: "One owner found the controllers light relative to the tablet, but felt this mattered less on the smaller X1 Mini."
  });
  supplement(["onexplayer-x1-mini"], {
    url: "https://yoshives.com/onexplayer-x1-mini-review/",
    test: "The reviewer measured the body at 20 mm and found its square edges made it feel thicker than the Steam Deck."
  });
  supplement(["onexplayer-x1-mini"], {
    url: "https://onexplayer.net/product/onexplayer-x1-mini/",
    fields: { ram: 16, storage: 512 }
  });
  supplement(["onexplayer-x1-mini"], {
    url: "https://theretropulse.com/handheld-database/onexplayer-x1-mini",
    fields: { formFactor: "horizontal" }
  });
  supplement(["onexplayer-x1-pro"], {
    url: "https://www.reddit.com/r/OneXPlayer/comments/1pxp1d8/onexplayer_x1_pro_hx_370_pour_700eu/",
    report: "A user discussing the HX 370 model singled out the power button fingerprint reader as troublesome."
  });
  supplement(["onexplayer-x1-pro"], {
    url: "https://hamhels.com/devices/onexplayer-x1-pro",
    fields: { formFactor: "horizontal" }
  });
  supplement(["onexplayer-x1-pro-470"], {
    url: "https://www.youtube.com/watch?v=04WtKdfXMoQ",
    publisher: "Mike Seguin",
    preview: true,
    test: "In a first look at his HX 470 unit, Seguin tested games and covered the detachable controllers, thermals and 120 Hz touchscreen. The description discloses affiliate links."
  });
  supplement(["onexplayer-x1-pro-470"], {
    url: "https://www.reddit.com/r/Surface/comments/1u340dg/bought_a_onexplayer_x1_pro_hx_470_to_replace_my/",
    report: "A buyer compared the HX 470 model side by side with a Surface Go as a possible tablet replacement."
  });
  supplement(["onexplayer-x2-air"], {
    url: "https://www.bilibili.com/video/BV1jRhv63E8a/",
    publisher: "马上开灯 on Bilibili",
    demo: "The presenter identifies the X2 Air at 0:14 and demonstrates using a PS5 controller with it. The video is in Chinese. Ownership and the storage configuration are unconfirmed."
  });
  supplement(["onexplayer-x2-mini"], {
    url: "https://www.reddit.com/r/OneXPlayer/comments/1uvc6pd/any_opinion_on_the_onexplayer_x2_mini_g3e/",
    report: "An owner using the battery kickstand described using a cover to keep the device off the table."
  });
  supplement(["onexplayer-x2-mini"], {
    url: "https://www.youtube.com/watch?v=h0Acy9qYJWs",
    publisher: "OKestGamer",
    preview: true,
    test: "An early hands-on look at the X2 Mini and Pro in Shenzhen covers the hardware only. The presenter did not run game tests."
  });
  supplement(["onexplayer-x2-mini-pro"], {
    url: "https://www.reddit.com/r/OneXPlayer/comments/1vex3fq/onexplayer_x2_mini_pro_experience/",
    report: "An X2 Mini Pro owner especially liked the display during early use."
  });
  supplement(["onexplayer-x2-mini-pro"], {
    url: "https://www.youtube.com/watch?v=GbaU05fv6V4",
    publisher: "ETA PRIME",
    test: "ETA Prime tests power scaling on the 388 model at 7:15 and shows Forza, Cyberpunk and Doom gameplay at 9:06."
  });

  // Powkiddy
  supplement(["powkiddy-brick"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/1temqd6/my_thoughts_on_the_trimui_brick/",
    report: "One buyer reported paying about $38 for a used Trimui Brick. This was one sale, not a market average."
  });
  supplement(["powkiddy-brick"], {
    url: "https://retrododo.com/trimui-brick-review-a-superb-edc-retro-handheld/",
    fields: { formFactor: "vertical" }
  });
  supplement(["powkiddy-brick"], {
    url: "https://handheldsarena.com/devices/trimui/smart-brick/",
    fields: { touchscreen: false, hallSticks: false }
  });
  supplement(["powkiddy-brick"], {
    url: "https://consolescout.com/handhelds/trimui-brick/",
    fields: { analogTriggers: false }
  });
  supplement(["powkiddy-brick"], {
    url: "https://retrocatalog.com/retro-handhelds/trimui-smart-brick",
    fields: { activeCooling: false }
  });
  supplement(["powkiddy-rgb10"], {
    url: "https://retrogamecorps.com/2021/01/19/in-depth-review-powkiddy-rgb10/",
    test: "The reviewer rated the original RGB10 highly among handhelds selling below $80 at the time."
  });
  supplement(["powkiddy-rgb10"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/mvb2om",
    report: "An owner reported that neither L2 nor R2 responded on their RGB10."
  });
  supplement(["powkiddy-rgb10"], {
    url: "https://www.kibotek.com/kibonews/unboxing-review-powkiddy-rgb10-consola-retro-portable-odroid-go-advance-clone/",
    fields: { storage: 32, cardStorage: true }
  });
  supplement(["powkiddy-rgb10-max"], {
    url: "https://www.kibotek.com/en/kibonews/powkiddy-rgb10-max-now-available-at-kibotek/",
    fields: { storage: 64, cardStorage: true }
  });
  supplement(["powkiddy-rgb10-max"], {
    url: "https://retrohandhelddb.com/handhelds/powkiddy-rgb10-max",
    fields: { formFactor: "horizontal" }
  });
  supplement(["powkiddy-rgb10-max-2"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/zpvxpr",
    report: "After nearly a year this was one owner’s most used handheld. Screen size outweighed concerns about comfort and construction."
  });
  supplement(["powkiddy-rgb10-max-2"], {
    url: "https://www.nerdsheaven.de/powkiddy-max-2/",
    fields: { formFactor: "horizontal" },
    test: "The reviewer highlighted the two raised grips on the landscape shell."
  });
  supplement(["powkiddy-rgb10-max-2"], {
    url: "https://toposhop.vn/products/rgb10-max-2",
    fields: { storage: 64, cardStorage: true }
  });
  supplement(["powkiddy-rgb10max3-pro"], {
    url: "https://retrododo.com/powkiddy-rgb10max3-pro-review/",
    fields: { formFactor: "horizontal" },
    test: "The reviewer found the buttons a little stiffer than comparable Anbernic controls."
  });
  supplement(["powkiddy-rgb10max3-pro"], {
    url: "https://retrododo.com/powkiddy-rgb10max3-pro-review/",
    fields: { activeCooling: false }
  });
  supplement(["powkiddy-rgb10max3-pro"], {
    url: "https://handheldsarena.com/compare/powkiddy-rgb10-max-3-pro/trimui-model-s/",
    fields: { touchscreen: false }
  });
  supplement(["powkiddy-rgb10max3-pro"], {
    url: "https://theretropulse.com/handheld-database/powkiddy-rgb10max3-pro",
    fields: { analogTriggers: false }
  });
  supplement(["powkiddy-rgb10max3-pro"], {
    url: "https://pocket-gaming.org/device/powkiddy-powkiddy-rgb10max3-pro/",
    fields: { hallSticks: false }
  });
  supplement(["powkiddy-rgb10x"], {
    url: "https://retrohandhelds.gg/powkiddy-rgb10x-review/",
    test: "The reviewer missed Wi-Fi and Bluetooth, especially compared with other entry-level handhelds."
  });
  supplement(["powkiddy-rgb10x"], {
    url: "https://hamhels.com/devices/rgb10x",
    fields: { activeCooling: false }
  });
  supplement(["powkiddy-rgb10x"], {
    url: "https://handheldsarena.com/devices/powkiddy/rgb10x/",
    fields: { touchscreen: false }
  });
  supplement(["powkiddy-rgb10x"], {
    url: "https://consolescout.com/handhelds/powkiddy-rgb10x/",
    fields: { analogTriggers: false }
  });
  supplement(["powkiddy-rgb10x"], {
    url: "https://retrocatalog.com/retro-handhelds/rgb10x",
    fields: { hallSticks: false }
  });
  supplement(["powkiddy-rgb20-pro"], {
    url: "https://www.joeysretrohandhelds.com/reviews/powkiddy-rgb20-pro-review/",
    test: "The reviewer liked the rubbery shell but occasionally missed inputs during play."
  });
  supplement(["powkiddy-rgb20-pro"], {
    url: "https://palenza.co/en/verdict/powkiddy-rgb20-pro",
    fields: { formFactor: "vertical" }
  });
  supplement(["powkiddy-rgb20-pro"], {
    url: "https://www.handhelddatabase.com/devices/rgb20-pro",
    fields: { activeCooling: false }
  });
  supplement(["powkiddy-rgb20-pro"], {
    url: "https://handheldsarena.com/devices/powkiddy/rgb20-pro/",
    fields: { touchscreen: false }
  });
  supplement(["powkiddy-rgb20-pro"], {
    url: "https://consolescout.com/handhelds/powkiddy-rgb20-pro/",
    fields: { analogTriggers: false }
  });
  supplement(["powkiddy-rgb20-pro"], {
    url: "https://retrocatalog.com/retro-handhelds/rgb20-pro",
    fields: { hallSticks: false }
  });
  supplement(["powkiddy-rgb20s"], {
    url: "https://www.timeextension.com/reviews/powkiddy-rgb20s-cheap-design-impressive-performance",
    test: "The reviewer noticed movement when pressing on the display of the test unit."
  });
  supplement(["powkiddy-rgb20s"], {
    url: "https://k-tec.uk/docs/kb/user-guides/powkiddy-rgb20s-user-guide/",
    fields: { formFactor: "vertical" }
  });
  supplement(["powkiddy-rgb20s"], {
    url: "https://handheldsarena.com/devices/powkiddy/rgb20s/",
    fields: { touchscreen: false }
  });
  supplement(["powkiddy-rgb20s"], {
    url: "https://retrocatalog.com/retro-handhelds/powkiddy-rgb20s",
    fields: { analogTriggers: false, hallSticks: false }
  });
  supplement(["powkiddy-rgb20s"], {
    url: "https://www.handhelddatabase.com/devices/powkiddy-rgb20s",
    fields: { activeCooling: false }
  });
  supplement(["powkiddy-rgb20sx"], {
    url: "https://retrododo.com/powkiddy-rgb20sx-review/",
    fields: { formFactor: "vertical" },
    test: "The reviewer found that the large screen left the buttons looking cramped below it."
  });
  supplement(["powkiddy-rgb20sx"], {
    url: "https://retrohandhelds.gg/powkiddy-rgb20sx-first-impressions/",
    fields: { panelType: "IPS" }
  });
  supplement(["powkiddy-rgb20sx"], {
    url: "https://www.handheldsarena.com/devices/powkiddy/rgb20sx/",
    fields: { touchscreen: false }
  });
  supplement(["powkiddy-rgb20sx"], {
    url: "https://pocket-gaming.org/device/powkiddy-powkiddy-rgb20sx/",
    fields: { hallSticks: false, analogTriggers: false }
  });
  supplement(["powkiddy-rgb20sx"], {
    url: "https://retrocatalog.com/retro-handhelds/rgb20sx",
    fields: { activeCooling: false }
  });
  supplement(["powkiddy-rgb30"], {
    url: "https://www.timeextension.com/reviews/powkiddy-rgb30-a-usd90-analogue-pocket-rival-youd-better-believe-it",
    test: "The reviewer fell well short of the advertised eight hours of play."
  });
  supplement(["powkiddy-rgb30"], {
    url: "https://powkiddy.com/en-uk/products/pre-sale-powkiddy-rgb30-rk3566-handheld-game-console-built-in-wifi",
    fields: { videoOut: true }
  });
  supplement(["powkiddy-rgb30"], {
    url: "https://retrohandhelds.gg/my-plea-to-powkiddy-a-new-rgb30/",
    fields: { panelType: "IPS" }
  });
  supplement(["powkiddy-rgb30"], {
    url: "https://retrohandhelds.gg/the-powkiddy-rgb30-a-preview/",
    fields: { formFactor: "horizontal" }
  });
  supplement(["powkiddy-rgb30"], {
    url: "https://hamhels.com/devices/powkiddy-rgb30",
    fields: { activeCooling: false }
  });
  supplement(["powkiddy-rgb30"], {
    url: "https://www.handheldsarena.com/devices/powkiddy/rgb30/",
    fields: { touchscreen: false }
  });
  supplement(["powkiddy-rgb30"], {
    url: "https://consolescout.com/handhelds/powkiddy-rgb30/",
    fields: { analogTriggers: false }
  });
  supplement(["powkiddy-rgb30"], {
    url: "https://retrohandhelds.gg/my-plea-to-powkiddy-a-new-rgb30/",
    fields: { hallSticks: false }
  });
  supplement(["powkiddy-rgb30"], {
    url: "https://retrogamecorps.com/2023/10/27/powkiddy-rgb30-starter-guide/",
    fields: { storage: 16, cardStorage: true }
  });
  supplement(["powkiddy-v10"], {
    url: "https://www.joeysretrohandhelds.com/reviews/powkiddy-v10-review/",
    test: "The reviewer found the shoulders and triggers firm with a distinct click."
  });
  supplement(["powkiddy-v10"], {
    url: "https://handheldsarena.com/devices/powkiddy/v10/",
    fields: { touchscreen: false, hallSticks: false }
  });
  supplement(["powkiddy-v10"], {
    url: "https://consolescout.com/handhelds/powkiddy-v10/",
    fields: { analogTriggers: false }
  });
  supplement(["powkiddy-v10"], {
    url: "https://retrocatalog.com/retro-handhelds/v10",
    fields: { activeCooling: false }
  });
  supplement(["powkiddy-v20"], {
    url: "https://retrohandhelds.gg/powkiddy-v20-review/",
    test: "The reviewer found the controls unusually loud, comparable to the first R36S."
  });
  supplement(["powkiddy-v20"], {
    url: "https://www.handheldsarena.com/devices/powkiddy/v20/",
    fields: { touchscreen: false }
  });
  supplement(["powkiddy-v20"], {
    url: "https://pocket-gaming.org/device/powkiddy-powkiddy-v20/",
    fields: { hallSticks: false, analogTriggers: false }
  });
  supplement(["powkiddy-v20"], {
    url: "https://retrocatalog.com/retro-handhelds/v20",
    fields: { activeCooling: false }
  });
  supplement(["powkiddy-v90s"], {
    url: "https://handheldsarena.com/devices/powkiddy/v90s/",
    fields: { touchscreen: false, hallSticks: false }
  });
  supplement(["powkiddy-v90s"], {
    url: "https://techtactician.com/powkiddy-v90s-clamshell-handheld-hands-on-review/",
    fields: { storage: 16, cardStorage: true }
  });
  supplement(["powkiddy-v90s"], {
    url: "https://retrocatalog.com/retro-handhelds/v90s",
    fields: { analogTriggers: false, activeCooling: false }
  });
  supplement(["powkiddy-x18s"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/yegnld",
    report: "A user comparing revisions described a poor experience with the original X18S and said it put them off buying another."
  });
  supplement(["powkiddy-x18s"], {
    url: "https://retrododo.com/powkiddy-x18s/",
    test: "The reviewer reported only a few hours between charges and found the plastic screen cover prone to scratches."
  });
  supplement(["powkiddy-x18s"], {
    url: "https://handheldsarena.com/devices/powkiddy/x18s/",
    fields: { formFactor: "clamshell" }
  });
  supplement(["powkiddy-x28"], {
    url: "https://www.reddit.com/r/PowKiddy/comments/143ac8d",
    report: "One owner enjoyed the X28 and singled out its dedicated Back button."
  });
  supplement(["powkiddy-x28"], {
    url: "https://manuals.plus/asin/B0C94CKH8B.pdf#page=4",
    fields: { formFactor: "horizontal" }
  });
  supplement(["powkiddy-x28"], {
    url: "https://www.youtube.com/watch?v=RMXnFKesOmY",
    publisher: "Retro Game Corps",
    test: "Retro Game Corps tests directional inputs at 3:51, stick response at 5:50 and emulation at 20:46."
  });
  supplement(["powkiddy-x35h"], {
    url: "https://www.timeextension.com/reviews/powkiddy-x35h-a-horizontal-emulation-handheld-that-struggles-to-stand-out",
    fields: { formFactor: "horizontal" }
  });
  supplement(["powkiddy-x35h"], {
    url: "https://hamhels.com/devices/x35h",
    fields: { activeCooling: false }
  });
  supplement(["powkiddy-x35h"], {
    url: "https://www.handheldsarena.com/devices/powkiddy/x35h/",
    fields: { touchscreen: false }
  });
  supplement(["powkiddy-x35h"], {
    url: "https://www.timeextension.com/reviews/powkiddy-x35h-a-horizontal-emulation-handheld-that-struggles-to-stand-out",
    fields: { hallSticks: true }
  });
  supplement(["powkiddy-x35h"], {
    url: "https://manuals.plus/asin/B0F2V4FTSN",
    fields: { storage: 64, cardStorage: true }
  });
  supplement(["powkiddy-x35h"], {
    url: "https://retrocatalog.com/retro-handhelds/x35h",
    fields: { analogTriggers: false }
  });
  supplement(["powkiddy-x35s"], {
    url: "https://www.reddit.com/r/PowKiddy/comments/1v0p3pi/x35s_reinstall_the_system/",
    report: "An X35S owner sought help reinstalling the operating system and described using Rufus to prepare the card."
  });
  supplement(["powkiddy-x35s"], {
    url: "https://www.youtube.com/watch?v=DDn4mDziD4U",
    publisher: "Joe Bleeps",
    test: "Joe Bleeps found the control layout unusual and demonstrated how the button placement affects play."
  });
  supplement(["powkiddy-x35s"], {
    url: "https://androidpc.es/powkiddy-x35s/",
    fields: { formFactor: "horizontal" }
  });
  supplement(["powkiddy-x35s"], {
    url: "https://www.notebookcheck.net/Powkiddy-X35S-Anbernic-rival-releases-new-vertical-retro-gaming-handheld-with-copycat-design-and-external-monitor-support.879348.0.html",
    fields: { storage: 16, cardStorage: true }
  });
  supplement(["powkiddy-x55"], {
    url: "https://www.handhelds.wiki/Powkiddy_X55",
    fields: { formFactor: "horizontal" }
  });
  supplement(["powkiddy-x55"], {
    url: "https://powkiddy.com/en-uk/products/powkiddy-x55-5-5-inch-1280-720-ips-screen-rk3566-handheld-game-console-jelos-system-open-source-retro-console-childrens-gifts",
    fields: { videoOut: true }
  });
  supplement(["powkiddy-x55"], {
    url: "https://handheldsarena.com/devices/powkiddy/x55/",
    fields: { touchscreen: false }
  });
  supplement(["powkiddy-x55"], {
    url: "https://consolescout.com/handhelds/powkiddy-x55/",
    fields: { analogTriggers: false }
  });
  supplement(["powkiddy-x55"], {
    url: "https://heldgames.com/devices/powkiddy-x55",
    fields: { activeCooling: false }
  });
  supplement(["powkiddy-x55"], {
    url: "https://powkiddy.com/en-uk/products/powkiddy-x55-5-5-inch-1280-720-ips-screen-rk3566-handheld-game-console-jelos-system-open-source-retro-console-childrens-gifts",
    fields: { storage: 16, cardStorage: true }
  });
  supplement(["powkiddy-x55"], {
    url: "https://pocket-gaming.org/device/powkiddy-powkiddy-x55/",
    fields: { hallSticks: false }
  });

  // Razer
  supplement(["razer-edge-5g"], {
    url: "https://www.reddit.com/r/writerDeck/comments/1han5s4",
    report: "A secondhand buyer showed how the 5G unit fits in a keyboard-sized case for travel."
  });
  supplement(["razer-edge-5g"], {
    url: "https://9to5google.com/2023/02/18/razer-edge-5g-review-who-needs-a-handheld/",
    test: "The reviewer saw standby time drop from days to hours when leaving the Kishi V2 Pro connected."
  });

  // Retroid
  supplement(["retroid-pocket-2"], {
    url: "https://retrogamecorps.com/2020/10/18/retroid-pocket-2-in-depth-review/",
    test: "The reviewer found longer play uncomfortable but liked the low power draw in sleep mode."
  });
  supplement(["retroid-pocket-2"], {
    url: "https://www.reddit.com/r/retroid/comments/jg5sla",
    report: "A new owner documented flickering and intermittent image corruption on the display."
  });
  supplement(["retroid-pocket-2"], {
    url: "https://consolescout.com/handhelds/retroid-pocket-2/",
    fields: { formFactor: "horizontal" }
  });
  supplement(["retroid-pocket-2-plus"], {
    url: "https://www.reddit.com/r/retroid/comments/tqpczl",
    report: "A new owner liked the feel of both the face buttons and shoulder buttons for the price."
  });
  supplement(["retroid-pocket-2-plus"], {
    url: "https://www.reviewed.com/gaming/content/retroid-pocket-2-plus-review/",
    fields: { formFactor: "horizontal" }
  });
  supplement(["retroid-pocket-3"], {
    url: "https://www.reddit.com/r/retroid/comments/1d0tv6u",
    report: "An owner reported that the buttons and controls continued to feel solid with use."
  });
  supplement(["retroid-pocket-3"], {
    url: "https://retrohandhelds.gg/rh-reviews-the-retroid-pocket-3",
    test: "The reviewer reported five to eight hours of mixed use and emulation."
  });
  supplement(["retroid-pocket-3"], {
    url: "https://hardwareranked.com/en-in/devices/retroid-pocket-3",
    fields: { formFactor: "horizontal" }
  });
  supplement(["retroid-pocket-3-plus"], {
    url: "https://retrododo.com/retroid-pocket-3-plus/",
    fields: { formFactor: "horizontal" }
  });
  supplement(["retroid-pocket-4"], {
    url: "https://www.reddit.com/r/retroid/comments/1cvebyf",
    report: "A buyer expecting the Pro received the standard Pocket 4 and discussed how to check the model before purchase."
  });
  supplement(["retroid-pocket-4", "retroid-pocket-4-pro"], {
    url: "https://www.goretroid.com/en-gb/collections/frontpage/products/retroid-pocket-4-handheld",
    fields: { activeCooling: true }
  });
  supplement(["retroid-pocket-4"], {
    url: "https://www.youtube.com/watch?v=flChXWwyPCA",
    publisher: "Chronik Spartan Gaming",
    test: "Chronik Spartan Gaming tested the base model with PS2 games including Bully at 6:38 and Burnout Revenge at 7:34."
  });
  supplement(["retroid-pocket-4"], {
    url: "https://greeksaturn.com/collections/console/products/retroid-pocket-4-4pro-handheld-rp4-d900-16-bit-us",
    fields: { refreshRateHz: 60, analogTriggers: true }
  });
  supplement(["retroid-pocket-4"], {
    url: "https://gogamegeek.com/products/retroid-pocket-4-handheld-game-console-without-roms",
    fields: { officialOta: true }
  });
  supplement(["retroid-pocket-4"], {
    url: "https://theretropulse.com/handheld-database/retroid-pocket-4",
    fields: { formFactor: "horizontal" }
  });
  supplement(["retroid-pocket-4-pro"], {
    url: "https://retrododo.com/retroid-pocket-4-pro-review/",
    test: "The reviewer saw only a few hours per charge in high performance mode with demanding emulation."
  });
  supplement(["retroid-pocket-4-pro"], {
    url: "https://hardwareranked.com/devices/retroid-pocket-4-pro",
    fields: { formFactor: "horizontal" }
  });
  supplement(["retroid-pocket-4-pro"], {
    url: "https://droix.net/blogs/retroid-pocket-4-pro-review-with-video/",
    fields: { refreshRateHz: 60 }
  });
  supplement(["retroid-pocket-4-pro"], {
    url: "https://retrohandhelds.gg/retro-handhelds-weekly-edition-63/",
    fields: { officialOta: true }
  });
  supplement(["retroid-pocket-4-pro"], {
    url: "https://www.handheldindex.com/reviews/retroid-pocket-4-pro-review/",
    fields: { analogTriggers: true }
  });
  supplement(["retroid-pocket-5"], {
    url: "https://www.goretroid.com/collections/frontpage/products/retroid-pocket-5-handheld",
    fields: { ram: 8, storage: 128 }
  });
  supplement(["retroid-pocket-5"], {
    url: "https://www.geekbuying.com/item/Retroid-Pocket-5-Game-Console-Black-531251.html",
    fields: { chipset: "Snapdragon 865" }
  });
  supplement(["retroid-pocket-5"], {
    url: "https://theretropulse.com/handheld-database/retroid-pocket-5",
    fields: { formFactor: "horizontal" }
  });
  supplement(["retroid-pocket-5"], {
    url: "https://www.joeysretrohandhelds.com/reviews/retroid-pocket-5-review/",
    fields: { touchscreen: true }
  });
  supplement(["retroid-pocket-6", "retroid-pocket-6-12gb"], {
    url: "https://retrododo.com/retroid-pocket-6-review/",
    test: "The reviewer liked the quiet face buttons and the rebound of the rubber membrane."
  });
  supplement(["retroid-pocket-6", "retroid-pocket-6-12gb"], {
    url: "https://gamecove.ph/products/retroid-pocket-6?variant=42922752868457",
    fields: { touchscreen: true }
  });
  supplement(["retroid-pocket-classic"], {
    url: "https://www.bestbuy.com/product/classic-3-92-touchscreen-retro-handheld-game-console-includes-screen-protector/J3R85PHQR5",
    fields: { chipset: "Snapdragon G1 Gen 2", touchscreen: true }
  });
  supplement(["retroid-pocket-classic"], {
    url: "https://www.goretroid.com/en-gb/products/retroid-pocket-classic",
    fields: { osVersion: 14 }
  });
  supplement(["retroid-pocket-classic"], {
    url: "https://www.retrodock.com/handhelds/retroid/retroid-pocket-classic/",
    fields: { formFactor: "vertical" }
  });
  supplement(["retroid-pocket-duo-lite", "retroid-pocket-duo-lite-6"], {
    url: "https://www.reddit.com/r/retroid/comments/1wuaia2/retroid_pocket_duo_lite/",
    report: "An owner described using melonDS for DS, Azahar Plus for 3DS and PPSSPP for PSP on the Lite."
  });
  supplement(["retroid-pocket-duo-lite", "retroid-pocket-duo-lite-6"], {
    url: "https://retrohandhelds.gg/retroid-pocket-duo-lite-review",
    test: "The reviewer liked being able to set the hinge angle freely and recommended the larger storage option."
  });
  supplement(["retroid-pocket-duo-lite-plus"], {
    url: "https://www.reddit.com/r/retroid/comments/1xhlsrk/anybody_here_actually_bought_the_duo_lite_plus/",
    report: "One buyer chose the Lite Plus because of sensitivity to display flicker. This account does not measure flicker."
  });
  supplement(["retroid-pocket-duo-lite-plus"], {
    url: "https://www.youtube.com/watch?v=zjKFaEF6pDY",
    publisher: "Retro Game Corps",
    test: "Retro Game Corps covers the Plus screens and audio at 14:25, then tests DS and 3DS at 19:07."
  });
  supplement(["retroid-pocket-flip"], {
    url: "https://www.reddit.com/r/retroid/comments/13bzha3",
    report: "After a week, an owner praised screen brightness but found the glass picked up fingerprints easily."
  });
  supplement(["retroid-pocket-flip"], {
    url: "https://retrododo.com/retroid-pocket-flip/",
    fields: { formFactor: "clamshell" },
    test: "The reviewer turned the screen brightness down immediately and liked the protection of the folding case."
  });
  supplement(["retroid-pocket-flip-2", "retroid-pocket-flip-2-12"], {
    url: "https://www.joeysretrohandhelds.com/reviews/retroid-pocket-flip-2-review/",
    test: "The reviewer liked the control layout but found the grip uncomfortable and the card slot awkward to reach."
  });
  supplement(["retroid-pocket-flip-2"], {
    url: "https://www.goretroid.com/products/retroid-pocket-flip-2",
    fields: { chipset: "Snapdragon 865", storage: 128 }
  });
  supplement(["retroid-pocket-flip-2"], {
    url: "https://retrohandhelds.gg/retroid-pocket-flip-2-review/",
    fields: { ram: 8 }
  });
  supplement(["retroid-pocket-g2"], {
    url: "https://www.reddit.com/r/retroid/comments/1yilldp/nothing_to_say_just_appreciating_retroid_g2/",
    report: "A first-time handheld owner reported a positive experience with the G2 in a discussion comparing it with the Pocket 5."
  });
  supplement(["retroid-pocket-g2"], {
    url: "https://retrohandhelds.gg/retroid-pocket-g2-review/",
    fields: { screenWidthPx: 1920, screenHeightPx: 1080 }
  });
  supplement(["retroid-pocket-g2"], {
    url: "https://handhelds.wtf/devices/retroid-pocket-g2",
    fields: { activeCooling: true }
  });
  supplement(["retroid-pocket-g2"], {
    url: "https://www.kibotek.com/en/kibonews/retroid-pocket-g2-now-available-at-kibotek/",
    fields: { touchscreen: true }
  });
  supplement(["retroid-pocket-g2"], {
    url: "https://www.kibotek.com/en/kibonews/retroid-pocket-g2-now-available-at-kibotek/",
    fields: { formFactor: "horizontal" }
  });
  supplement(["retroid-pocket-g2"], {
    url: "https://www.svetandroida.cz/retroid-pocket-g2-recenze-skvely-android-handheld/",
    fields: { officialOta: true }
  });
  supplement(["retroid-pocket-mini"], {
    url: "https://www.reddit.com/r/retroid/comments/1hgcf6u",
    report: "A player comparing the Mini and Pocket 5 found the Mini screen noticeably larger in use than the 3.5-inch Pocket 2S."
  });
  supplement(["retroid-pocket-mini"], {
    url: "https://retrodex.org/handheld/retroid-pocket-mini/",
    fields: { refreshRateHz: 60, activeCooling: true, analogTriggers: true }
  });
  supplement(["retroid-pocket-mini"], {
    url: "https://www.joeysretrohandhelds.com/reviews/retroid-pocket-mini-review/",
    fields: { touchscreen: true }
  });
  supplement(["retroid-pocket-mini"], {
    url: "https://retrohandhelds.gg/retro-handhelds-weekly-edition-65/",
    fields: { officialOta: true }
  });
  supplement(["retroid-pocket-mini"], {
    url: "https://theretropulse.com/handheld-database/retroid-pocket-mini",
    fields: { formFactor: "horizontal" }
  });
  supplement(["retroid-pocket-mini-v2"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/1sg5wyc/first_game_finished_on_my_retroid_pocket_mini_v2/",
    report: "A player reported smooth play and long battery life while finishing a game. Another player in the thread saw occasional black screens in RetroArch."
  });
  supplement(["retroid-pocket-mini-v2"], {
    url: "https://www.joeysretrohandhelds.com/reviews/retroid-pocket-mini-v2-review/",
    test: "The reviewer tested grid shaders without issues and described the screen replacement procedure."
  });
  supplement(["retroid-pocket-mini-v2"], {
    url: "https://goretroidusa.com/retroid-pocket-mini-v2/",
    fields: { refreshRateHz: 60, analogTriggers: true, activeCooling: true }
  });
  supplement(["retroid-pocket-mini-v2"], {
    url: "https://retrohandhelds.gg/retroid-pocket-mini-v2-second-look/",
    fields: { formFactor: "horizontal" }
  });
  supplement(["retroid-pocket-mini-v2"], {
    url: "https://retrocatalog.com/retro-handhelds/retroid-pocket-mini-v2",
    fields: { touchscreen: true }
  });
  supplement(["retroid-pocket-mini-v2"], {
    url: "https://retroid.co.uk/product/retroid-pocket-mini/",
    fields: { officialOta: true }
  });
  supplement(["retroid-pocket-nova", "retroid-pocket-nova-12"], {
    url: "https://www.reddit.com/r/retroid/comments/1x0c6q8/got_my_nova_loving_it_so_far/",
    report: "A 12 GB owner had to reorganize games on the SD card for ES-DE to find them during setup."
  });
  supplement(["retroid-pocket-nova", "retroid-pocket-nova-12"], {
    url: "https://www.timeextension.com/reviews/retroid-pocket-nova-the-new-retro-emulation-handheld-to-beat",
    test: "The reviewer found the flat back comfortable in medium-sized hands and the transparent shell sturdy."
  });

  // Valve
  supplement(["steamdeck-lcd-256"], {
    url: "https://www.tomshardware.com/reviews/steam-deck-valve-gaming-handheld",
    test: "On the 512 GB LCD review unit, the tester fell short of the maximum quoted runtime. Battery life varied considerably by game."
  });
  supplement(["steamdeck-lcd-256"], {
    url: "https://www.steamdeck.com/en/tech/deck",
    fields: {
      chipset: "AMD custom APU (7 nm)", ram: 16, screenSizeInches: 7, screenWidthPx: 1280,
      screenHeightPx: 800, touchscreen: true, analogTriggers: true, activeCooling: true,
      videoOut: true, formFactor: "horizontal"
    }
  });
  supplement(["steamdeck-lcd-256", "steamdeck-oled-1tb", "steamdeck-oled-512"], {
    url: "https://store.steampowered.com/news/app/1675200/view/687524885344290651",
    fields: { officialOta: true }
  });
  supplement(["steamdeck-lcd-256"], {
    url: "https://decky.net/en/collections/on-sale/products/gulikit-hall-effect-joysticks-for-steam-deck-lcd",
    fields: { hallSticks: false }
  });
  supplement(["steamdeck-oled-1tb", "steamdeck-oled-512"], {
    url: "https://www.tomshardware.com/video-games/handheld-gaming/steam-deck-oled",
    test: "The reviewer highlighted the larger 7.4-inch OLED panel and battery compared with the LCD model."
  });
  supplement(["steamdeck-oled-1tb", "steamdeck-oled-512"], {
    url: "https://www.steamdeck.com/en/oled",
    fields: {
      chipset: "AMD custom APU (6 nm)", panelType: "OLED", activeCooling: true,
      formFactor: "horizontal"
    }
  });
  supplement(["steamdeck-oled-1tb"], {
    url: "https://www.steamdeck.com/en/oled",
    fields: { storage: 1024 }
  });
  supplement(["steamdeck-oled-1tb", "steamdeck-oled-512"], {
    url: "https://www.steamdeck.com/en/tech/oled",
    fields: { videoOut: true }
  });
  supplement(["steamdeck-oled-1tb", "steamdeck-oled-512"], {
    url: "https://decky.net/en/collections/joysticks-en/products/gulikit-hall-effect-joystick-for-steam-deck-oled",
    fields: { hallSticks: false }
  });
  supplement(["steamdeck-oled-512"], {
    url: "https://www.steamdeck.com/en/oled",
    fields: { storage: 512 }
  });

  // ZPG
  supplement(["zpg-a1-unicorn"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/1lj7ic3/my_favorite_duo_zpg_a1_unicorn_retroid_pocket/",
    report: "One owner paired the A1 Unicorn with a Retroid Pocket Classic and shared first impressions after a few days."
  });
  supplement(["zpg-a1-unicorn"], {
    url: "https://www.retroshelf.org/devices/z-pocket-game-zpg-a1-unicorn",
    fields: { formFactor: "horizontal" }
  });
  supplement(["zpg-pro"], {
    url: "https://www.reddit.com/r/SBCGaming/comments/1jvoovg",
    report: "A ZPG Pro owner sought replacement buttons and had trouble finding spare parts for the older model."
  });
  supplement(["zpg-pro"], {
    url: "https://handhelds.wiki/Z-Pocket_Game_Pro",
    fields: { formFactor: "horizontal" }
  });
  supplement(["zpg-pro"], {
    url: "https://www.youtube.com/watch?v=DzmQ_isb7Dk",
    fields: { storage: 64, cardStorage: true }
  });

  // A Wi-Fi radio or USB adapter does not establish manufacturer update support.
  supplement(["miyoo-flip"], {
    url: "https://retrohandhelds.gg/miyoo-flip-pre-orders/",
    publisher: "Retro Handhelds",
    fields: { wireless: "Built-in 2.4 GHz and 5 GHz Wi-Fi" }
  });
  supplement(["powkiddy-brick"], {
    url: "https://trimui.com/blogs/news/introducing-the-trimui-brick-a-retro-inspired-handheld-game-console-coming-soon",
    publisher: "TrimUI",
    fields: { wireless: "Wi-Fi 802.11 b/g/n" }
  });
  supplement(["powkiddy-rgb10max3-pro"], {
    url: "https://powkiddy.com/products/pre-sale-powkiddy-rgb10max3-pro-pocket-handheld-game-console",
    publisher: "Powkiddy",
    fields: { wireless: "External Wi-Fi adapter required" }
  });
  supplement(["powkiddy-rgb20s"], {
    url: "https://manuals.plus/ae/3256811795698975",
    publisher: "RGB20S manual on Manuals+",
    fields: { wireless: "External Wi-Fi adapter required" }
  });
  supplement(["powkiddy-v20"], {
    url: "https://retrohandhelds.gg/powkiddy-v20-setup-guide/",
    publisher: "Retro Handhelds",
    fields: { wireless: "No built-in Wi-Fi" }
  });
  supplement(["powkiddy-v90s"], {
    url: "https://powkiddy.com/en-ca/products/pre-sale-powkiddy-v90s-handheld-game-console",
    publisher: "Powkiddy",
    fields: { wireless: "External Wi-Fi adapter sold separately (RTL8723BU, 8812AU or 8821CU)" }
  });
  supplement(["powkiddy-x35h"], {
    url: "https://techxreviews.com/powkiddy-x35h-review/",
    publisher: "TechXReviews",
    fields: { wireless: "External USB Wi-Fi adapter required" }
  });

  // Stock releases and community alternatives are separate from manufacturer OTA support.
  supplement(["powkiddy-brick"], {
    url: "https://github.com/trimui/firmware_brick",
    publisher: "TrimUI",
    fields: { firmwareUpdate: "TrimUI publishes firmware downloads and SD card patches for the TG3040 Brick." }
  });
  supplement(["powkiddy-rgb10max3-pro"], {
    url: "https://rocknix.org/devices/powkiddy/rgb10-max-3-pro/",
    publisher: "ROCKNIX",
    fields: { communityFirmware: "ROCKNIX documents the S922X image for the Max 3 Pro." }
  });
  supplement(["powkiddy-rgb10x"], {
    url: "https://www.joeysretrohandhelds.com/guides/powkiddy-rgb10x-setup-guide/",
    publisher: "Joey's Retro Handhelds",
    fields: { wireless: "External USB Wi-Fi adapter required", communityFirmware: "The guide covers a fresh ArkOS installation." }
  });
  supplement(["powkiddy-rgb20-pro", "powkiddy-rgb20sx", "powkiddy-rgb30", "powkiddy-x55"], {
    url: "https://github.com/ROCKNIX/distribution/releases",
    publisher: "ROCKNIX",
    fields: { communityFirmware: "ROCKNIX publishes RK3566 images. Check the model list for the correct image." }
  });
  supplement(["powkiddy-rgb20s"], {
    url: "https://github.com/AeolusUX/ArkOS-R3XS",
    publisher: "ArkOS-R3XS",
    fields: { communityFirmware: "The ArkOS-R3XS project listed this model and archived its repository in June 2026." }
  });
  supplement(["powkiddy-v10"], {
    url: "https://www.joeysretrohandhelds.com/guides/powkiddy-v10-setup-guide/",
    publisher: "Joey's Retro Handhelds",
    fields: { communityFirmware: "The guide covers a fresh ArkOS installation using an external Wi-Fi adapter for updates." }
  });
  supplement(["powkiddy-v20", "powkiddy-v90s"], {
    url: "https://github.com/knulli-cfw/distribution/releases",
    publisher: "KNULLI",
    fields: { communityFirmware: "KNULLI released separate SD card images for the V20 and V90S." }
  });
  supplement(["powkiddy-x35h"], {
    url: "https://rocknix.org/devices/powkiddy/x35h/",
    publisher: "ROCKNIX",
    fields: { communityFirmware: "ROCKNIX documents installation on microSD or eMMC." }
  });
  supplement(["powkiddy-rgb10x", "powkiddy-rgb20-pro", "powkiddy-v10"], {
    url: "https://github.com/christianhaitian/arkos/wiki/",
    publisher: "ArkOS",
    fields: { firmwareUpdate: "If your card runs original ArkOS, maintenance has ended. The project moved to dArkOS." }
  });
  supplement(["powkiddy-rgb10max3-pro", "powkiddy-rgb30", "powkiddy-x55"], {
    url: "https://github.com/JustEnoughLinuxOS",
    publisher: "JELOS",
    fields: { firmwareUpdate: "If your device runs JELOS, its updater no longer receives new releases. The project ended in 2024." }
  });

  // Keep component labels and their scoring coverage in one place.
  const groups = {
    Processor: { chipset: "Chip", cpu: "CPU", gpu: "GPU" },
    Memory: { ram: "RAM", ramType: "Memory type", storage: "Storage", storageSpec: "Storage type", expansion: "Expansion" },
    Display: {
        screenSizeInches: "Diagonal", panelType: "Panel", screenWidthPx: "Width", screenHeightPx: "Height",
      refreshRateHz: "Refresh", touchscreen: "Touch", secondaryScreenSizeInches: "Lower diagonal",
      secondaryPanelType: "Lower panel", secondaryScreenWidthPx: "Lower width", secondaryScreenHeightPx: "Lower height",
      secondaryRefreshRateHz: "Lower refresh"
    },
    Controls: { stickType: "Sticks", hallSticks: "Hall sticks", analogTriggers: "Analog triggers", gyro: "Gyroscope", vibration: "Vibration", controls: "Input" },
    Power: {
      batteryMah: "Capacity", batteryWh: "Energy", batteryPack: "Battery pack",
      charging: "Charging", activeCooling: "Active cooling"
    },
    Connections: { wireless: "Wireless", usb: "USB", videoOut: "Video out", audio: "Audio", headphone: "Headphone jack" },
    Software: {
      osFamily: "OS", osVersion: "Version", firmwareUpdate: "Firmware",
      officialOta: "Manufacturer OTA updates", communityFirmware: "Community firmware"
    },
    Build: { variant: "Edition", dimensions: "Dimensions", shell: "Case", weightGrams: "Weight", formFactor: "Shape" }
  };

  const units = {
    storage: " GB", batteryMah: " mAh", batteryWh: " Wh", weightGrams: " g",
    screenSizeInches: " in", secondaryScreenSizeInches: " in",
    screenWidthPx: " px", screenHeightPx: " px", secondaryScreenWidthPx: " px", secondaryScreenHeightPx: " px",
    refreshRateHz: " Hz", secondaryRefreshRateHz: " Hz"
  };

  function formatValue(device, key) {
    const value = device[key];
    if (typeof value === "boolean") return value ? "Yes" : "No";
    if (key === "ram") return value < 1 ? Math.round(value * 1024) + " MB" : value + " GB";
    if (key === "storage" && device.cardStorage) return value + " GB card";
    return value + (units[key] || "");
  }

  const originalOdinIds = new Set(["odin-base", "odin-pro", "odin-lite"]);

  function inspect(device, listing = window.CatalogSnapshot.records[device.id]) {
    const review = byId.get(device.id);
    const rows = [];
    const unverifiedFlags = [];
    const covered = new Set();
    for (const [group, labels] of Object.entries(groups)) {
      for (const [key, label] of Object.entries(labels)) {
        if (device[key] == null) continue;
        const supplemental = review?.fields?.[key] != null;
        const sourced = supplemental || listing?.[key] != null;
        const citation = review?.citations?.[key] || review;
        const url = sourced && (supplemental ? citation.url || listing?.storeUrl : listing.hardwareUrl || listing.storeUrl);
        const provider = supplemental ? citation.source : listing?.hardwareSource;
        if (url) covered.add(group);
        const unverified = review && !url && typeof device[key] === "boolean";
        if (unverified) unverifiedFlags.push(key);
        rows.push({
          group, label, value: unverified ? "Unverified" : formatValue(device, key),
          source: url ? (provider || "Manufacturer") : "Earlier profile",
          date: url ? (supplemental ? review.checkedOn : window.CatalogSnapshot.checkedOn) : null,
          url: url || null
        });
      }
    }
    const missing = Object.keys(groups).filter((group) => !covered.has(group));
    let caveat = originalOdinIds.has(device.id) ? {
      title: "Battery capacity", source: "Retro Handhelds", url: originalOdinReview, date: checkedOn,
      text: "This family review reports 6000 mAh. Separate Pro and Lite listings report 6600 mAh. Check the battery label on the unit you are buying."
    } : null;
    if (device.id === "powkiddy-x35h") {
      caveat = {
        title: "Conflicting stick specifications", source: "Retro Catalog",
        url: "https://retrocatalog.com/retro-handhelds/x35h", date: checkedOn,
        text: "Time Extension reports Hall effect sticks on its review unit. Retro Catalog lists no Hall or TMR sticks. Confirm the stick type with the seller if this affects your choice."
      };
    }
    return { rows, missing, review, caveat, unverifiedFlags, coverage: covered.size / Object.keys(groups).length };
  }

  // Keep reseller pages and third-party databases separate from company publications.
  const companyDomains = [
    "acer.com", "anbernic.com", "asus.com", "ayaneo.com", "ayntec.com", "goretroid.com",
    "gpd.hk", "logi.com", "logitechg.com", "lomiyoo.com",
    "msi.com", "onexplayerstore.com", "powkiddy.com", "razer.com", "steamdeck.com",
    "steampowered.com", "trimui.com"
  ];

  function isCompanySource(url) {
    const { hostname: host, pathname } = new URL(url);
    if (host === "github.com" && pathname === "/trimui/firmware_brick") return true;
    return companyDomains.some((domain) => host === domain || host.endsWith("." + domain));
  }

  window.HardwareEvidence = { byId, inspect, isCompanySource };
})();
