

const options = [
	"New Deals in all Departments",
	"52% Increase on all Festive Favourites",
	"modern websites",
	"scalable apps",
	"digital experiences",
	"custom software",
	"user-friendly interfaces",
	"Free UK delivery on orders over £50",
	"Winter Sale: Up to 40% off selected items",
	"New arrivals just dropped — Shop the collection",
	"Student discount: 15% off with valid ID"
];

// Use \u00A0 (non-breaking space) so the browser doesn't collapse the spaces
const space = () => "\u00A0".repeat(15);

const textSlidingElement = document.querySelector(".textSlide");
textSlidingElement.textContent = "";

// Keep text on a single horizontal line
textSlidingElement.style.display = "inline-block";
textSlidingElement.style.whiteSpace = "nowrap";

// Build one full set of items
let singleLoopText = "";
options.forEach((option) => {
	singleLoopText += (option + space() + "●" + space());
});

// Duplicate it twice so when the first half finishes, the second half is in the exact same spot
textSlidingElement.textContent = singleLoopText + singleLoopText;

// Animate from 0% to -50% (the exact length of one full set) for an infinite seamless loop
const a = textSlidingElement.animate(
	[
		{ transform: "translateX(0%)" },
		{ transform: "translateX(-50%)" }
	],
	{
		duration: 30000, // Speed in milliseconds (30 seconds)
		iterations: Infinity,
		easing: "linear"
	}
);




