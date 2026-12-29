# Which Handheld Should I Buy?

[Live Site](https://chimeragaming.github.io/Which2Buy/)

> <img src="./warning.svg" alt="⚠" width="22" height="22" align="center"> **AI assistance since v2.0**
>
> I’m a software developer with over 15 years of experience. I’ve been writing code since 2009, and I do all the coding for Which2Buy myself. Before v2.0, I worked on the project without AI assistance. Starting with v2.0, I use free AI tools to help with research, audit the information and update the writing.

I made this for people trying to figure out which handheld actually makes sense without getting pushed straight to the most expensive option.

If you are buying your first device, it helps narrow things down. If you already own something, it helps you figure out whether an upgrade is worth it or if you should just keep what you have.

The goal is simple. Pick what you actually play, estimate the storage you really need, and get a recommendation that feels honest.

## What It Does

- Lets you pick the systems you actually care about
- Estimates storage based on the games you plan to keep installed
- Factors in RAM, performance, and form factor
- Checks whether an SD card changes the better buy
- Lets you log your current handheld brand and model for ownership context
- Compares directly against your current device when that model is already in the live pool
- Shows a best fit, cheaper alternatives, and future proof options
- Explains when an upgrade is probably not worth it

## Playability

Open **Device research** and expand **Playability by system** for any handheld. Selected systems appear first. The [coverage report](PLAYABILITY.md) separates gameplay samples, community ratings, pooled session logs and hardware predictions. Check **Other** for the reasoning behind estimates. N/A means the recorded software environment lacks a suitable native workload.

Version 2.2 adds RPGXP for Pokémon fan games and Switch 2 as separate system choices. RPGXP is graded by runtime and operating system. Switch 2 is graded by the tested handheld tier, with Thor results separated from broader experimental Android support.

## Project Files

Browse the [handheld catalog and sources](CATALOG.md), [file tree](INDEX.md#file-tree), [device update guide](INDEX.md#device-updates) or [code map](INDEX.md#code-map).

## Run It Locally

Open PowerShell in this folder and run:

```powershell
py -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Notes

- The tool uses local config files for supported devices and systems
- It is meant to be honest, not just push the most expensive model
- The [December 2026 store review](CATALOG.md) covers 17 brands. Live stock counts eligible store listings. Used Market counts configurations with a recorded resale offer. A device can appear in both.
- Select **Include used market** to rank used offers alongside new ones. Sellers can inflate asking prices. Compare [recent sales and new prices](CATALOG.md#used-market) before buying.
- Open **Device research** in the footer to look up any model. Results and exports use the same four sections, **Company | User Reports | Hardware Reports | Other**. Earlier profiles may contain estimates. Owner reports never affect scores.
- Select **Show Future Devices** to see published specifications and manufacturer links separately from purchase results.
- Prices are USD snapshots. Stock and shipping vary by region. Announced models, backorders and uncertain listings are excluded from purchase recommendations.
- Xbox and PS3 are still very early use cases and should not be the only reason to buy a device
