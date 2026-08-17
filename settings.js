// HELLO! This is the file you are supposed to edit to play with the refsheet.

// TITLES
// If you don't want the headers to appear, just leave each one as "". The fourth header controls the toggle switch's title
const headers = [
    "Angles",
    "Outfits",
    "Data",
    "Hide"
]

// CHARACTERS
// Add as many characters as you want, separated by curly brackets. All characters must have at least the following parameters: title, angles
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