# Nook frontend handoff

This is a frontend-only mock. Music playback, battery/CPU readings, calendar events, files, and agents are local demonstrations; no OS permissions, media service, AI, or backend are connected. Session edits reset on reload.

## Layout and finish
- The central 164 × 38 px area is a physical camera cutout. Keep it opaque and empty. Both screen wings are 78 × 38 px.
- The menu stays jet black for the first 38 px, transitions at 54–92 px into translucent glass, then uses blur/saturation and restrained inner edge highlights.
- The focus ring traces the outside side edges and runs at y=40 below the physical 38 px cutout. No ring, aura, character, or status pixels cross the center hardware area.
- The ring displays remaining progress, blends emerald/cyan into amber/coral as time decreases, switches to violet for breaks, and pauses its travelling highlight with the timer.

## State and reactions
- One shared controller owns the countdown, music state, sticker pack, system simulations, and companion emotion. Tabs and collapse do not reset it.
- Gestures take temporary priority over passive reactions. The guide can pin an expression until “Resume reactions.”
- Five gesture groups: single tap/click, double tap/click, triple tap, mouse click-and-hold for 500 ms, and swipe/rub. Keyboard Enter/Space gives a single greeting.
- Passive priority: high CPU (>70%) with sweat, low battery (<20%), charging, calculator, music, active focus, then ambient. Ambient randomizes to a different expression every 20 minutes only when nothing else is active. A 20-second preview toggle lives in the guide.
- Suggested extra moments are included as demo triggers: meeting warning → surprise, Wi-Fi lost → tears, welcome back → hearts. Completed tasks and focus sessions celebrate with a crown.

## A future native Mac version
Use a macOS window positioned adjacent to the hardware notch and connect native media/system events to this same controller. Trackpad taps arrive through native gesture handling; click-and-hold requires a pressed mouse button. Use a native timer deadline to survive sleep, and register media/CPU/battery/application events without routing through a backend. The browser mock cannot detect real system load, Calculator, or music in another application.
