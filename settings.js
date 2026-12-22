// HELLO! This is the file you are supposed to edit to play with the refsheet.

// If you don't want the headers to appear, just leave each one as "". The fourth header controls the toggle switch's title
const headers = [
    "Angles",
    "Outfits",
    "Data",
    "Hide"
]

// Set this if you want an image to appear if one can't be found.
const noImageImage = "images/help.png";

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

// NOTE on angle toggles:
// While you can have spaces in your angle toggles, please make sure the files don't.
// e.g. "Final Sketch" > _FinalSketch

// For title,                  title: ["t", "{titleText}"]
// For no title,               title: ["n"]
// For image titles,           title: ["i", "{imageURL}"]

// For angles/outfits,         ["{imageTitle}", "{imageURL}"]
// For angles with toggles,    ["{imageTitle}", "{imageURL}", [{angleToggles}]]
// NOTE: If you want to set unique toggles per angle then >> angleToggle: ["Individual"]

// For profiles,               ["p", "{profileTitle}", [{normalInfoBlocks}]]
// For image profile covers,   ["i", "{imageURL}", [{normalInfoBlocks}]]
// For headings,               ["{headingText}", "h"]
// For unordered list,         ["{headingText}", "l" [{listValues}]]
// For notes,                  ["{noteText}", "n"]
// For centered notes,         ["{noteText}", "c"]
// For percentage bars,        [{percentageNumber}, "b"]
// For named percentage bars,  ["{headingText}", {percentage}, "s"]

// For colors,                 ["{hexCode}", "{text}"]
// For colors by outfit,       ["{hexCode}", "{text}", "{outfitTitle}"]
// For colors by outfit array, ["{hexCode}", "{text}", [{outfitTitles}]]

const characters = [
	// Add characters here
    {
        title: ["t", "Example Character"],
        angles: [
            ["Front", "/images/front.png"],
            ["Side", "/images/side.png"],
            ["Back", "/images/back.png"],
            ["Totally working second side profile", "/images/totallyRealSideProfile.png"],
        ],
        angleToggles: [
            "Red",
            "Green"
        ],
        outfits: [
            ["Red Square Fit", "/images/redFit.png"],
            ["Green Square Fit", "/images/greenFit.png"],
            ["Blue Square Fit", "/images/blueFit.png"]
        ],
        info: [
            ["p", "Red", [
                ["Them when red", "h"],
                ["Favourite Colours", "l", [
                    "Red", "Crimson", "Ruby", "Mars?"
                ]],
                ["Please note:", "mmm red..."],
                ["Okay this is an actual note", "n"],
                ["but what if we made this fancy. Javis, how fancy is this?", "c"],
                [97, "b"],
                ["Redness", 100, "s"]
            ]], 
            ["p", "Secret second profile", [
                ["I don't really have anything to hide...", "c"]
            ]], 
        ],
        colors: [
            ["000000", "BLACK"],
            ["FF0000", "RED", "Red Square Fit"],
            ["00FF00", "GREEN", "Green Square Fit"],
            ["0000FF", "BLUE", "Blue Square Fit"],
            ["FFFFFF", "WHITE"],
        ]
    }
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