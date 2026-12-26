# Tooner Stoodio

Live dash, data logger and tuner for **Motorsport Electronics ME442** ECUs, in the browser.

**Open it:** https://cknight10010.github.io/tooner-stoodio/

## Use it
- **Computer:** open the link in Chrome or Edge, plug in the ECU's USB and click **Connect** once to allow it. After that it connects by itself when plugged in. Close MEITE first (only one program can use the port).
- **Android phone:** open the link in Chrome, tap **⋮ › Install app**, then plug the ECU into the phone with a USB-C OTG cable/adapter and tap **Connect** once to allow it.
- No ECU handy? Tap **Try the demo** on the start screen.

## Your data stays yours
Everything runs on your own device. Settings, dashboards, vehicle setup and logs are stored in that browser only and are never uploaded; there is no account and no server. Each person who opens the link gets a completely separate copy.

## First-time setup
Open **Settings › Vehicle** and set your gearbox, tyre size, weight and redline. The defaults are for a turbo Miata NB2 (2,550 lb, 6-speed, 205/45R16). Gear, acceleration, torque and power are calculated from these.

## Logs
- Computer: pick a logs folder (Logs › Choose logs folder…).
- Phone: logs are kept inside the app; use **Share** or **⤓** in the Logs list to send them to Drive, email, etc.

Writing tune changes to an ECU is at your own risk: keep a backup of your tune.

## Open automatically when the ECU is plugged in (Android)
Android can't start a web app by itself when a USB device is connected, so there is a tiny helper app:
1. Install Tooner Stoodio from Chrome first (⋮ › Install app).
2. On the phone, download **[Tooner-Stoodio.apk](Tooner-Stoodio.apk)** and open it. Android asks to allow installing from Chrome the first time (Settings › Apps › Special app access › Install unknown apps › Chrome).
3. Plug in the ECU. Android asks "Open Tooner Stoodio to handle ME ECU?" — tick **Always open** and tap OK.

From then on, plugging in the ECU opens the app (or brings it to the front if it's already open), and it connects by itself. The helper only opens the web app; it has no internet access and no permissions. Android may still ask once per plug-in to let Chrome use the USB device.
