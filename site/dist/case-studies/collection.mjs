import { createMarket, getSeries } from "../meridian/market.mjs";

// The cover uses Meridian's own 24-hour trace, including the volume data.
const prices = getSeries(createMarket());
const low = Math.min(...prices.map(point => point.price));
const high = Math.max(...prices.map(point => point.price));
const x = i => (i / (prices.length - 1) * 400).toFixed(1);
const y = value => (183 - 154 * (value - low) / (high - low)).toFixed(1);
const plot = document.querySelector(".plot");
const path = prices.map(({price}, i) => (i ? "L" : "M") + x(i) + " " + y(price)).join("");
plot.setAttribute("d", path);
const fill = plot.cloneNode(false);
fill.setAttribute("class", "market-fill");
fill.setAttribute("d", path + "V242H0Z");
plot.before(fill);
const volume = fill.cloneNode(false);
volume.setAttribute("class","volumes");
volume.setAttribute("d",prices.map(({volume}, i) => "M" + x(i) + " 242v-" + (volume * .38).toFixed(1)).join(""));
fill.before(volume);

// Engraved lines echo the folded paper in the homepage route map.
const banks = document.querySelector(".borders");
for (let i = 0; i < 23; i++) {
  const band = document.createElementNS("http://www.w3.org/2000/svg", "path");
  band.setAttribute("d", "M-10 " + (90 + i*8) + "Q140 " + (32 - i*3) + " 290 " + (220 + i*6) +
    "T625 523 M880 402Q1150 " + (450 - i*12) + " 1300 " + (201 - i*3) + "T1490 " + (80 + i*12));
  banks.append(band);
}
