// HELLO! This is the file you are supposed to edit to play with the refsheet.

// If you don't want the headers to appear, just leave each one as "". The fourth header controls the toggle switch's title
const headers = [
    "Angles",
    "Outfits",
    "Data",
    "Hide"
]

const barLength = 25;        // Sets how many squares long any percentage bars are.
const showPercentage = true; // If percentage is shown
const percentageLeft = "[";  // Decoration left of percentage
const percentageRight = "]"; // Decoration right of percentage

// Character Layout
//     title:         REQUIRED
//     angles:        REQUIRED
//     angleToggles:  Needs more than one value to appear. To add the corresponding variants, upload images with "_[name of the toggle]" appended to their filename.
//     outfits:
//     info:
//     colors:

// For title,                  title: ["t", "{titleText}"]
// For no title,               title: ["n"]
// For image titles,           title: ["i", "{imageURL}"]

// For angles/outfits,         ["{imageTitle}", "{imageURL}"]

// For profiles,               ["p", "{profileTitle}", [{normalInfoBlocks}]]
// For image profile covers,   ["i", "{imageURL}", [{normalInfoBlocks}]]
// For headings,               ["{headingText}", "h"]
// For unordered list,         ["{headingText}", "l" [{listValues}]]
// For notes,                  ["{noteText}", "n"]
// For colors,                 ["{hexCode}", "{text}"]
// For colors by outfit,       ["{hexCode}", "{text}", "{outfitTitle}"]
// For colors by outfit array, ["{hexCode}", "{text}", ["{outfitTitle}", "{outfitTitle}"]]
// For centered notes,         ["{noteText}", "c"]
// For percentage bars,        [{percentage}, "b"],
// For named percentage bars,  ["{headingText}", {percentage}, "s"],

const characters = [
	// Add characters here
]

// ANIMATIONS
// This will be replaced with preset animations later but for now you can just modify this code.
const keyframesLeft = [
    { transform: 'translateX(10px)' },
    { transform: 'translateX(0px)' } 
];
const keyframesRight = [
    { transform: 'translateX(-10px)' },
    { transform: 'translateX(0px)' }
];
const options = {
	duration: 400,
	easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
	fill: 'forwards'
};

// ADVANCED
const preloadAssets = true