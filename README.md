# MMM-UKPowerGrid

A compact overview of Great Britain's electricity network for [MagicMirror²](https://magicmirror.builders/), by TouaregWarrior. No API key or additional npm dependencies required.

## Example

![MMM-UKPowerGrid screenshot](MMM-UKPowerGrid.png)

## Features

- National electricity demand in GW.
- Carbon intensity with actual or forecast status.
- Renewable and low-carbon generation shares.
- Colour-coded generation mix and configurable display options.
- Cached readings and delayed-data indicators.

## Requirements

- A working MagicMirror² installation.
- Node.js 20 or later (or the version required by your MagicMirror² installation, if higher).
- Internet access to the public data feeds. No additional npm packages or API keys are required.

## Installation

```bash
cd ~/MagicMirror/modules
git clone https://github.com/TouaregWarrior/MMM-UKPowerGrid.git
```

Alternatively, extract the release ZIP into `~/MagicMirror/modules/` so that `MMM-UKPowerGrid.js` is directly inside the `MMM-UKPowerGrid` folder. Restart MagicMirror² after configuring the module.

## Updating

```bash
cd ~/MagicMirror/modules/MMM-UKPowerGrid
git pull
```

For ZIP installations, copy the updated files into the existing module folder. Preserve your MagicMirror² configuration and any existing Git metadata.

Restart MagicMirror². If using PM2:

```bash
pm2 restart MagicMirror
```

Adjust the process name if needed.

## Configuration

Add to the `modules` array in `config/config.js`:

```js
{
  module: "MMM-UKPowerGrid",
  position: "top_right",
  header: "UK Power Grid",
  config: {}
},
```

Full example:

```js
{
  module: "MMM-UKPowerGrid",
  position: "top_right",
  header: "UK Power Grid",
  config: {
    updateInterval: 300000,
    width: 300,
    useColors: true,
    showDemand: true,
    showCarbon: true,
    showSummary: true,
    showMix: true,
    showZero: false,
    showUpdated: true,
    showSource: false,
    staleAfter: 3600000
  }
},
```

## Configuration Options

| Option | Default | Description |
|---|---|---|
| updateInterval | 300000 | Refresh interval in milliseconds; minimum 60000. |
| width | 300 | Width in pixels, minimum 160. |
| useColors | true | Colour generation bars and carbon levels. |
| showDemand | true | National demand in GW. |
| showCarbon | true | Carbon intensity and forecast/actual status. |
| showSummary | true | Renewable and low-carbon shares. |
| showMix | true | Fuel breakdown. |
| showZero | false | Include zero-share fuels. |
| showUpdated | true | Show last successful fetch time in header. Set a module header to enable the MagicMirror header. |
| showSource | false | Show source footer. |
| staleAfter | 3600000 | Reading age in milliseconds before marking delayed. |

## Data sources and limitations

- [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) (NESO and partners): national carbon intensity and generation mix, typically half-hourly. Actual intensity is preferred; forecast is explicitly labelled when actual is unavailable. Attribution: Carbon Intensity API, CC BY 4.0.
- [Elexon Insights](https://bmrs.elexon.co.uk/api-documentation/endpoint): initial national demand outturn, in MW, converted to GW. Contains BMRS data © Elexon Limited copyright and database right. National demand excludes certain loads and embedded generation; it is not total household consumption.

Coverage is Great Britain, not Northern Ireland. Renewable share sums wind, solar, hydro and biomass; low-carbon adds nuclear (operational classification, not lifecycle emissions). Imports and other fuels are not classified as low carbon. Feeds may have different timestamps. Refreshing does not guarantee a new reading. Asterisks mark delayed or cached data; last successful readings are retained in memory until restart. Missing values are not replaced with zero.

## Notifications

No public module notifications are provided. The module uses internal socket notifications `GRID_FETCH` and `GRID_DATA`.

## Development

Run `npm test` for offline parser and partial-feed failure tests. No dependencies are needed. See the [Code of Conduct](CODE_OF_CONDUCT.md).

## Support

If you find this module useful, please consider buying me a coffee to support its continued development.

All my MagicMirror modules are developed and maintained in my spare time.

If you find this module useful and would like to support its development, you can buy me a coffee.

[![Buy Me a Coffee](https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png)](https://buymeacoffee.com/touaregwarrior)


## License

[MIT](LICENSE)

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for release history.
