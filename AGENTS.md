# TrueFitByPick project guidance

TrueFitByPick can run as a standalone DOM preview (`index.html`, `style.css`, and `app.js`) or as an unpacked Helium extension (`manifest.json` and `background.js`). `README.md` explains both entry points. The user previously removed the test browser and its launcher, live-reload infrastructure, and desktop customizations. Do not recreate those unless requested.

The product is named **TrueFitByPick**. Keep the interface very simple and mostly blank: one example heading, two buttons, a text field, and a toggle. These elements are placeholders for later replacement. Avoid decorative dashboards or extra sections.

There are 20 theme choices. **Auto is an appearance setting, not a theme**. Appearance options are Auto, White, and Black. Auto follows light/dark preference. Theme appearances should match the selected light or dark mode; themes may support both. Do not add an accent color picker. Chrome does not generally expose its custom browser theme palette, so do not promise exact browser color matching.

The extension opens a separate portrait-oriented browser popup and caps its requested size at the display's available work area. On tiling desktops, the extension window should float while the browser remains tiled. A browser extension cannot guarantee floating under every window manager; desktop-specific setup may be necessary. Do not silently change the user's desktop settings or confuse the development browser window with the extension window.

Corrections and lessons from this session:

- The assistant initially used the wrong name, Theme Studio, and created an overly elaborate interface. The user corrected both.
- The assistant incorrectly added Auto as a theme and an accent picker; the user requested Auto as an appearance setting and later removed the picker.
- The assistant repeatedly confused a localhost preview with the actual toolbar extension, incorrectly implying that preview updates proved extension updates. A real toolbar extension must be tested through its own action and reload flow.
- The assistant reported requested window dimensions and the state of a different window as proof of what the user saw. Verify the actual window and be clear about logical versus physical pixels and untested behavior.
- The user wanted only the extension window floating; the assistant mistakenly made the whole test browser float. Their desktop initially tiled the popup because the floating rule matched a title that appeared only after window creation.
- The test browser and its Super + minus shortcut were for development only. Both setup and shortcut were removed at the user's request. The prior Super + minus desktop binding was restored.
- A local preview server stopped and produced connection errors. Do not claim live updates work unless the relevant server, extension and end-to-end path have been checked.
- Device adaptation, extension auto-reload, and cross-computer floating behavior were not fully verified. Do not claim guarantees that the browser or operating system cannot provide.
