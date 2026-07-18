<<<<<<< HEAD
# String Art Generator

Transform any image into a string art pattern. Upload a photo, and the algorithm generates the exact sequence of pins and lines needed to recreate it with thread on a nail board.

![Step 1](1.png)  ![Step 2](2.png)  ![Step 3](3.png)

## How It Works

1. **Upload** an image — high contrast close-ups work best
2. **Processing** — the image is cropped, grayscaled, and circularly masked
3. **Generation** — the algorithm calculates the optimal line sequence pin by pin
4. **Step by Step** — follow the numbered pins to recreate the art physically

Each pin is labeled with its number on the canvas, making it easy to transfer to a real board.

## Features

- Pure client-side processing — no server, no uploads, no backend
- Adjustable pins, lines, and line weight
- Real-time progress bar
- Step-by-step mode with keyboard navigation
- Works on desktop and mobile

## Usage

Open `index.html` in any modern browser. Click the upload area to select an image. Once the generation completes, use the arrow keys or on-screen buttons to step through the line sequence.

## Requirements

- A modern browser with JavaScript enabled
- Internet connection on first load (for OpenCV.js and Numjs from CDN)

## License

All rights reserved — IMP KARIM
=======
# string-art-generator
Image to string art generator with step-by-step pin instructions.
>>>>>>> 4bad77b5429c9cfd21ce69bb9a5514b245bf09e3
