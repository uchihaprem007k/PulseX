# Assets Directory

This directory should contain the following assets:

## Required Assets

1. **icon.png** (1024x1024px)
   - App icon for iOS and Android

2. **splash.png** (1284x2778px recommended)
   - Splash screen image

3. **adaptive-icon.png** (1024x1024px)
   - Android adaptive icon foreground

4. **favicon.png** (48x48px)
   - Web favicon

5. **notification-icon.png** (96x96px)
   - Notification icon for Android

6. **notification-sound.wav**
   - Default notification sound

## Generating Assets

You can generate these assets using:
- [App Icon Generator](https://www.appicon.co/)
- [Splash Screen Generator](https://apps.apple.com/app/splash-screen-generator/)
- Or design tools like Figma, Sketch, etc.

## Temporary Placeholders

For development, you can create simple colored placeholder images or use online generators.

Example command to create placeholder (requires ImageMagick):

```bash
# Icon
convert -size 1024x1024 xc:#0ea5e9 -gravity center -pointsize 200 -fill white -annotate +0+0 "PX" icon.png

# Splash
convert -size 1284x2778 gradient:#000000-#111111 splash.png
```


