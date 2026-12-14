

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

// Future Update not currently working will replace the logic above for easy use cases

class SlidingTxt{
	/*
	@param: textEl - Element, this will assert the text to the elements textContent
	@param: textOptions - Array, will be an array of type strings to hold the texts in the sliding element
	@param: config - Object, will config all the options for the textslide, all optional will be predefaulted, all also have functions to change later
	*/
	constructor(textEl, textOptions, config){
		this.textEl = textEl
		if (! (textEl instanceof Element)){
			throw new TypeError(`textEl must be type of Element not ${typeof textEl}`)
		}
		this.textOptions = textOptions
		if (!textOptions){
			throw new TypeError("textOptions must be provided and not of type undefined or null.")
		}
		if (!Array.isArray(textOptions)){
			throw new TypeError(`textOptions must be type of Array not ${typeof textEl}`)
		}

		if (!config){
			console.log("WARNING, config Has Not been Used this may result in the design not being how you want, if you wish to remove this warning add \"{}\" as your third parameter to this class ")
		}

		this.speed = config?.speed ?? 10
		this.seperator = config?.seperator ?? " • "
		this.spaceInt = Number(config?.padding) ?? 30 
		this.pauseOnHover = Boolean(config?.Pausehover) ?? False

	}
}


const testing = new SlidingTxt(
	document.querySelector(".textSlide"),
	["Hello", "testing 123 lollllo"],
	{"speed": 24}
	)




