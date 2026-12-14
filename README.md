# Infinite Sliding Text (JS)

A lightweight, dependency-free JavaScript utility that continuously animates customizable text across the screen from **left to right** in a seamless, infinite loop.

## Features

* **Infinite Left-to-Right Loop:** Smoothly glides text across a container without awkward jumps or resets.
* **Customizable Text Options:** Easily pass custom strings, arrays of phrases, separators, and dynamic styling.
* **Adjustable Speed & Behavior:** Control scroll velocity, pause-on-hover, and spacing between repeating items.
* **Zero Dependencies:** Built with vanilla JavaScript and CSS transforms for smooth, high-framerate performance.

## Setup & Usage

1. Include the script file in your project.
2. Add a target container element to your webpage.
3. Initialize the sliding text utility by targeting your container and passing in your desired text and animation options.


## Controls & Methods

Control the animation after setup using built-in actions:

* **Start** – Starts or resumes the sliding animation.
* **Pause** – Pauses the animation at its current position.
* **Update Text** – Dynamically changes the displayed text without breaking the loop.
* **Set Speed** – Adjusts the scroll speed on the fly.
* **Destroy** – Stops the animation and cleans up the container.

## Styling

The script automatically handles positioning and overflow, while leaving visual styling (such as background colors, fonts, text size, and padding) completely up to your stylesheet.

## Browser Support

Works in all modern web browsers (Chrome, Firefox, Safari, Edge).

## License

MIT
