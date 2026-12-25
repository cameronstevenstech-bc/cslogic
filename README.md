<picture>
  <source media="(prefers-color-scheme: dark)" srcset="brand/logo-dark.svg">
  <img src="brand/logo.svg" alt="csLogic by csTechnologies" width="420">
</picture>

Learn circuits on a virtual breadboard, then build them on a real one.

**[Open csLogic](https://cameronstevenstech-bc.github.io/cslogic/)**

csLogic runs in a web browser, with no account. You can also install it as an app and use it offline. Each lesson plays a short live demo, clears the board, and lets you try it yourself. Hints are offered if you get stuck.

Available in English, Français, Español and Português. It follows your device's language on the first visit, and you can change it next to Share.

## What's in it

- **Lessons:** light an LED, burn one out on purpose, build NAND, NOT, AND and OR gates, and debounce a switch
- **Resistors:** six short parts on what they do, from limiting current to dividing a voltage, then a colour ring tutorial, practice questions and a decoder
- **Overload lab:** six setups to predict and then power on, including an LED with no resistor and a dead short
- **Free build:** wires, resistors, LEDs, diodes, switches, 74HC NAND, NOT, AND and OR chips and a multimeter
- **Build sheet:** a parts list, hole-by-hole wiring and expected meter readings for a real breadboard

## Privacy

Progress is saved in your own browser. There are no accounts, cookies or tracking, and lessons and boards are never sent anywhere. You can download your progress as a file and restore it later. GitHub, which hosts the site, logs visitors' IP addresses for security.

## Limits

This is an early prototype. Burnout is sped up so you can see it happen, and the readings are calculated from typical part values, not measured on a physical circuit. Keep the overload experiments on screen.

## Running it yourself

Everything needed to run is in `index.html`. Download it and open it in a browser. The other files make it installable and let it work offline when it is hosted on a website.

## Licence

[MIT](LICENSE). The Space Grotesk font is included under the [SIL Open Font License 1.1](licenses/SpaceGrotesk-OFL.txt).

---

A **cs**Technologies project. Happy to help, any time. [cstevens.ca](https://www.cstevens.ca)

## Editing

Each language other than English has its own file in `lang/`, loaded only when chosen. After changing `index.html` or anything in `lang/`, run `python3 tools/stamp.py` so installed copies pick up the change.
