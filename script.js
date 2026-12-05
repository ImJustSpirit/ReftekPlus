let charIndex = 0;
const titleArea = document.getElementById("title")
const dataSection = document.getElementById("dataSection")
const infoTable = document.getElementById("infoTable")
const infoTableInner = infoTable.innerHTML
const colorHeader = document.getElementById("colorHeader")
const colorTable = document.getElementById("colorTable")
const colorTableInner = colorTable.innerHTML
const charHeader = document.getElementById("charHeader")
const charTable = document.getElementById("charTable")
const charTableInner = charTable.innerHTML
const anglePic = document.getElementById("angleguy")
const angleForm = document.getElementById("angleToggles")
const angleFormInner = angleForm.innerHTML
const outfitPic = document.getElementById("outfitguy")
const angleTxt = document.getElementById("anglesText")
const outfitTxt = document.getElementById("outfitsText")
const profilesTxt = document.getElementById("profilesText")
const angleSel = document.getElementById("angleSelector")
const outfitSel = document.getElementById("outfitSelector")
const charSel = document.getElementById("charSelector")
const hideTxt = document.getElementById("hidetext")
const titles = [
	document.getElementById("anglesTitle"),
	document.getElementById("outfitsTitle"),
	document.getElementById("dataTitle"),
]
let showOutfits = false

function setupCharacters() {
	// legacy settings support
	if (typeof characters === "undefined") {
		characters = [{title: title, angles: angles}];
		if (typeof angleToggles !== "undefined") {
			characters[0].angleToggles = angleToggles
		}
		if (typeof outfits !== "undefined") {
			characters[0].outfits = outfits
		}
		if (typeof info !== "undefined") {
			characters[0].info = info
		}
		if (typeof colors !== "undefined") {
			characters[0].colors = colors
		}
	}
	if (typeof headers === "undefined") {
		headers = ["Angles","Outfits","Data","Hide"]
	}
	
	for (let c = 0; c < characters.length; c++) {
		characters[c].angleIndex = 0;
		characters[c].angleToggleIndex = 0;
		characters[c].outfitIndex = 0;
		characters[c].profileIndex = 0;
		if (typeof characters[c].angleToggles === "undefined") {
			characters[c].angleToggles = [""]
		}
		if (typeof characters[c].outfits === "undefined") {
			characters[c].outfits = [["", characters[c].angles[0][1]]]
		} else {
			showOutfits = true
		}
		if (typeof characters[c].info === "undefined") {
			characters[c].info = []
		}
		if (typeof characters[c].colors === "undefined") {
			characters[c].colors = []
		}
	}
	updOutfitSection(showOutfits)
}

function preloadEverything() {
	if (typeof preloadAssets === "undefined" || preloadAssets) {
		var images = [];

		function preload() {
			for (var i = 0; i < arguments.length; i++) {
				images[i] = new Image();
				images[i].src = preload.arguments[i];
			}
		}
		preload(noImageImage)
		for (let c = 0; c < characters.length; c++) {
			for (let i = 0; i < characters[c].angles.length; i++) {
				preload(characters[c].angles[i][1]);
				for (let j = 1; j < characters[c].angleToggles.length; j++) {
					preload(`${(characters[c].angles[i][1]).split(/\.(?=[^.]*$)/)[0]}_${characters[c].angleToggles[j]}${(characters[charIndex].angles[characters[charIndex].angleIndex][1]).slice((characters[charIndex].angles[characters[charIndex].angleIndex][1]).lastIndexOf("."))}`);
				}
				try { // Preloads individual angle toggles
					for (let j = 1; j < characters[c].angles[i][2].length; j++) {
						preload(`${(characters[c].angles[i][1]).split(/\.(?=[^.]*$)/)[0]}_${characters[c].angles[i][2][j]}${(characters[charIndex].angles[characters[charIndex].angleIndex][1]).slice((characters[charIndex].angles[characters[charIndex].angleIndex][1]).lastIndexOf("."))}`);
					}
				} catch (e) {}
			}
			if (showOutfits) {
				for (let i = 0; i < characters[c].outfits.length; i++) {
					preload(characters[c].outfits[i][1]);
				}
			}
		}
	}
}

function changeAngleToggle(val) {
	characters[charIndex].angleToggleIndex = val;
	updateImages();
}

// URL hash for a character: optional `id` in settings, else the text title, else its number
function charSlug(i) {
	const c = characters[i];
	let name = c.id;
	if (!name && c.title[0] == "t") name = c.title[1];
	if (!name) return String(i + 1);
	return name.trim().replace(/\s+/g, "-");
}

function charFromHash() {
	let hash = "";
	try { hash = decodeURIComponent(location.hash.slice(1)); } catch (e) { hash = location.hash.slice(1); }
	hash = hash.trim().replace(/\s+/g, "-").toLowerCase();
	if (!hash) return -1;
	for (let i = 0; i < characters.length; i++) {
		if (charSlug(i).toLowerCase() == hash) return i;
	}
	return -1;
}

function changeCharacter(val) {
	charIndex = val;
	history.replaceState(null, "", "#" + encodeURIComponent(charSlug(charIndex)));
	spawnInThings(false);
}

window.addEventListener("hashchange", function() {
	const i = charFromHash();
	if (i != -1 && i != charIndex) changeCharacter(i);
});

function spawnInThings(init) {
	updateImages();

	infoTable.innerHTML = infoTableInner
	colorTable.innerHTML = colorTableInner
	angleForm.innerHTML = angleFormInner

	if (characters[charIndex].title[0] == "t") {
		titleArea.innerHTML = `<h2>${characters[charIndex].title[1]}</h2>`;
	} else if (characters[charIndex].title[0] == "i") {
		titleArea.innerHTML = `<img src="${characters[charIndex].title[1]}" width="200">`;
	}

	if (init) {
		for (let i = 0; i < 3; i++) {
			console.log(titles[i]);
			console.log(headers[i]);
			if (headers[i] == "") {
				titles[i].style.display = "none";
			} else {
				titles[i].innerText = headers[i];
			}
		}
		if (characters.length == 1) {
			document.getElementById("btn5").style.display = "none";
			document.getElementById("btn6").style.display = "none";
			charSel.classList.remove("selector2")
		}

		charTable.innerHTML = charTableInner
		if (characters.length > 1) {
			charHeader.style.display = "";
			charTable.style.display = "";
			for (let i = 0; i < characters.length; i++) {
				const newCharRow = document.createElement("tr");
				const newCharTitle = document.createElement("td");
				if (characters[i].title[0] == "i") {
					newCharTitleContent = document.createElement("img");
					newCharTitleContent.src = characters[i].title[1];
					newCharTitleContent.style.height = "1em"
				} else {
					newCharTitleContent = document.createTextNode(characters[i].title[1]);
				}
				newCharTitle.appendChild(newCharTitleContent);
				const newCharGoto = document.createElement("td");
				const newCharGotoButton = document.createElement("button");
				newCharGotoButton.innerText = "VIEW"
				newCharGotoButton.addEventListener('click', function() {
					if (i != charIndex) {
						anglePic.animate(i < charIndex ? keyframesLeft : keyframesRight, options);
						outfitPic.animate(i < charIndex ? keyframesLeft : keyframesRight, options);
						changeCharacter(i);
						console.log(characters[charIndex])
					}
				});
				newCharGoto.appendChild(newCharGotoButton);
				newCharRow.appendChild(newCharTitle);
				newCharRow.appendChild(newCharGoto);
				newCharRow.id = "charRow";
				charTable.appendChild(newCharRow)
			}
		} else {
			charHeader.style.display = "none";
			charTable.style.display = "none";
		}
	}

	if (characters[charIndex].angles.length == 1) {
		document.getElementById("btn1").style.display = "none";
		document.getElementById("btn2").style.display = "none";
		angleSel.classList.add("single-item")
	} else {
		document.getElementById("btn1").style.display = "";
		document.getElementById("btn2").style.display = "";
		angleSel.classList.remove("single-item")
	}
	if (showOutfits) {
		if (characters[charIndex].outfits.length == 1) {
			document.getElementById("btn3").style.display = "none";
			document.getElementById("btn4").style.display = "none";
			outfitSel.classList.add("single-item")
		} else {
			document.getElementById("btn3").style.display = "";
			document.getElementById("btn4").style.display = "";
			outfitSel.classList.remove("single-item")
		}
	} else {
		document.getElementById("outfitsSection").style.display = "none";
	}
	if (characters[charIndex].info[characters[charIndex].profileIndex][0] == "p") {
		document.getElementById("profileSelector").style.display = "";
		profilesTxt.innerText = characters[charIndex].info[characters[charIndex].profileIndex][1];
		if (characters[charIndex].info.length == 1) {
			document.getElementById("btn7").style.display = "none";
			document.getElementById("btn8").style.display = "none";
			outfitSel.classList.add("single-item")
		} else {
			document.getElementById("btn7").style.display = "";
			document.getElementById("btn8").style.display = "";
			outfitSel.classList.remove("single-item")
		}
	} else if (characters[charIndex].info[characters[charIndex].profileIndex][0] == "i") {
		document.getElementById("profileSelector").style.display = "";
		profilesTxt.innerHTML = `<img src="${characters[charIndex].info[characters[charIndex].profileIndex][1]}" width="200">`;
		if (characters[charIndex].info.length == 1) {
			document.getElementById("btn7").style.display = "none";
			document.getElementById("btn8").style.display = "none";
			outfitSel.classList.add("single-item")
		} else {
			document.getElementById("btn7").style.display = "";
			document.getElementById("btn8").style.display = "";
			outfitSel.classList.remove("single-item")
		}
	} else {
		document.getElementById("profileSelector").style.display = "none";
	}
	if (document.getElementById("profileSelector").style.display == "") {
		for (let i = 0; i < (characters[charIndex].info[characters[charIndex].profileIndex][2].length); i++) {
			if (characters[charIndex].info[characters[charIndex].profileIndex][2][i][1] == "h") {
				const newRow = document.createElement("tr");
				const newHeading = document.createElement("td");
				newHeading.colSpan = 2;
				newHeading.classList.add("tableSeparator")
				const newHeadingContent = document.createTextNode(characters[charIndex].info[characters[charIndex].profileIndex][2][i][0]);
				newHeading.appendChild(newHeadingContent);
				newRow.appendChild(newHeading);
				infoTable.appendChild(newRow);
			} else if (characters[charIndex].info[characters[charIndex].profileIndex][2][i][1] == "l") {
				const tr = document.createElement("tr");
				const th = document.createElement("th");
				th.innerText = characters[charIndex].info[characters[charIndex].profileIndex][2][i][0];
				tr.appendChild(th);
				const td = document.createElement("td");
				const list = document.createElement("ul");
				for (let j = 0; j < characters[charIndex].info[characters[charIndex].profileIndex][2][i][2].length; j++) {
					const listItem = document.createElement("li");
					listItem.innerText = characters[charIndex].info[characters[charIndex].profileIndex][2][i][2][j];
					list.appendChild(listItem);
				}
				td.appendChild(list);
				tr.appendChild(td);
				infoTable.appendChild(tr);
			} else if (characters[charIndex].info[characters[charIndex].profileIndex][2][i][1] == "n") {
				const tr = document.createElement("tr");
				const td = document.createElement("td");
				td.innerText = characters[charIndex].info[characters[charIndex].profileIndex][2][i][0];
				td.colSpan = 2;
				tr.appendChild(td);
				infoTable.appendChild(tr);
			} else if (characters[charIndex].info[characters[charIndex].profileIndex][2][i][1] == "c") {
				const tr = document.createElement("tr");
				const th = document.createElement("th");
				th.innerText = characters[charIndex].info[characters[charIndex].profileIndex][2][i][0];
				th.colSpan = 2;
				th.style.textAlign = "center";
				th.style.borderBottom = 0;
				th.style.borderRight = "1px dotted";
				tr.appendChild(th);
				infoTable.appendChild(tr);
			} else if (characters[charIndex].info[characters[charIndex].profileIndex][2][i][2] == "s") {
				const newInfoRow = document.createElement("tr");
				const newInfoType = document.createElement("th");
				const newInfoTypeContent = document.createTextNode(characters[charIndex].info[characters[charIndex].profileIndex][2][i][0]);
				newInfoType.classList.add("rowfit");
				newInfoType.appendChild(newInfoTypeContent);
				const newInfoDesc = document.createElement("td");
				const newInfoSlider = document.createElement("div");
				newInfoSlider.classList.add("slider");
				const newSliderValue = (characters[charIndex].info[characters[charIndex].profileIndex][2][i][1] / (100/barLength));
				for (let i = 0.5; i <= newSliderValue; i++) {
					const newSliderBlock = document.createElement("block")
					newSliderBlock.classList.add("block", "full");
					newInfoSlider.appendChild(newSliderBlock);
				}
				for (let i = newInfoSlider.childElementCount; i < barLength; i++) {
					const newSliderBlock = document.createElement("block")
					newSliderBlock.classList.add("block");
					newInfoSlider.appendChild(newSliderBlock);
				}
				if (showPercentage) { newInfoSlider.appendChild(document.createTextNode(percentageLeft + characters[charIndex].info[characters[charIndex].profileIndex][2][i][0] + "%" + percentageRight)); }
				newInfoDesc.appendChild(newInfoSlider);
				newInfoRow.appendChild(newInfoType);
				newInfoRow.appendChild(newInfoDesc);
				infoTable.appendChild(newInfoRow);
			} else if (characters[charIndex].info[characters[charIndex].profileIndex][2][i][1] == "b") {
				const newInfoRow = document.createElement("tr");
				const newInfoDesc = document.createElement("td");
				newInfoDesc.colSpan = 2;
				const newInfoSlider = document.createElement("div");
				newInfoSlider.classList.add("slider");
				const newSliderValue = (characters[charIndex].info[characters[charIndex].profileIndex][2][i][0] / (100/barLength));
				for (let i = 0.50; i <= newSliderValue; i++) {
					const newSliderBlock = document.createElement("block")
					newSliderBlock.classList.add("block", "full");
					newInfoSlider.appendChild(newSliderBlock);
				}
				for (let i = newInfoSlider.childElementCount; i < barLength; i++) {
					const newSliderBlock = document.createElement("block")
					newSliderBlock.classList.add("block");
					newInfoSlider.appendChild(newSliderBlock);
				}
				if (showPercentage) { newInfoSlider.appendChild(document.createTextNode(percentageLeft + characters[charIndex].info[characters[charIndex].profileIndex][2][i][0] + "%" + percentageRight)); }
				newInfoDesc.appendChild(newInfoSlider);
				newInfoRow.appendChild(newInfoDesc);
				infoTable.appendChild(newInfoRow);
			} else {
				const newInfoRow = document.createElement("tr");
				const newInfoType = document.createElement("th");
				const newInfoTypeContent = document.createTextNode(characters[charIndex].info[characters[charIndex].profileIndex][2][i][0]);
				newInfoType.classList.add("rowfit");
				newInfoType.appendChild(newInfoTypeContent);
				const newInfoDesc = document.createElement("td");
				const newInfoDescContent = document.createTextNode(characters[charIndex].info[characters[charIndex].profileIndex][2][i][1]);
				newInfoDesc.appendChild(newInfoDescContent);
				newInfoRow.appendChild(newInfoType);
				newInfoRow.appendChild(newInfoDesc);
				infoTable.appendChild(newInfoRow);
			}
		}
	} else {
		for (let i = 0; i < (characters[charIndex].info.length); i++) {
			if (characters[charIndex].info[i][1] == "h") {
				const newRow = document.createElement("tr");
				const newHeading = document.createElement("td");
				newHeading.colSpan = 2;
				newHeading.classList.add("tableSeparator")
				const newHeadingContent = document.createTextNode(characters[charIndex].info[i][0]);
				newHeading.appendChild(newHeadingContent);
				newRow.appendChild(newHeading);
				infoTable.appendChild(newRow);
			} else if (characters[charIndex].info[i][1] == "l") {
				const tr = document.createElement("tr");
				const th = document.createElement("th");
				th.innerText = characters[charIndex].info[i][0];
				tr.appendChild(th);
				const td = document.createElement("td");
				const list = document.createElement("ul");
				for (let j = 0; j < characters[charIndex].info[i][2].length; j++) {
					const listItem = document.createElement("li");
					listItem.innerText = characters[charIndex].info[i][2][j];
					list.appendChild(listItem);
				}
				td.appendChild(list);
				tr.appendChild(td);
				infoTable.appendChild(tr);
			} else if (characters[charIndex].info[i][1] == "n") {
				const tr = document.createElement("tr");
				const td = document.createElement("td");
				td.innerText = characters[charIndex].info[i][0];
				td.colSpan = 2;
				tr.appendChild(td);
				infoTable.appendChild(tr);
			} else if (characters[charIndex].info[i][1] == "c") {
				const tr = document.createElement("tr");
				const th = document.createElement("th");
				th.innerText = characters[charIndex].info[i][0];
				th.colSpan = 2;
				th.style.textAlign = "center";
				th.style.borderBottom = 0;
				th.style.borderRight = "1px dotted";
				tr.appendChild(th);
				infoTable.appendChild(tr);
			} else if (characters[charIndex].info[i][2] == "s") {
				const newInfoRow = document.createElement("tr");
				const newInfoType = document.createElement("th");
				const newInfoTypeContent = document.createTextNode(characters[charIndex].info[i][0]);
				newInfoType.classList.add("rowfit");
				newInfoType.appendChild(newInfoTypeContent);
				const newInfoDesc = document.createElement("td");
				const newInfoSlider = document.createElement("div");
				newInfoSlider.classList.add("slider");
				const newSliderValue = (characters[charIndex].info[i][1] / (100/barLength));
				for (let i = 0.5; i <= newSliderValue; i++) {
					const newSliderBlock = document.createElement("block")
					newSliderBlock.classList.add("block", "full");
					newInfoSlider.appendChild(newSliderBlock);
				}
				for (let i = newInfoSlider.childElementCount; i < barLength; i++) {
					const newSliderBlock = document.createElement("block")
					newSliderBlock.classList.add("block");
					newInfoSlider.appendChild(newSliderBlock);
				}
				if (showPercentage) { newInfoSlider.appendChild(document.createTextNode(percentageLeft + characters[charIndex].info[i][0] + "%" + percentageRight)); }
				newInfoDesc.appendChild(newInfoSlider);
				newInfoRow.appendChild(newInfoType);
				newInfoRow.appendChild(newInfoDesc);
				infoTable.appendChild(newInfoRow);
			} else if (characters[charIndex].info[i][1] == "b") {
				const newInfoRow = document.createElement("tr");
				const newInfoDesc = document.createElement("td");
				newInfoDesc.colSpan = 2;
				const newInfoSlider = document.createElement("div");
				newInfoSlider.classList.add("slider");
				const newSliderValue = (characters[charIndex].info[i][0] / (100/barLength));
				for (let i = 0.50; i <= newSliderValue; i++) {
					const newSliderBlock = document.createElement("block")
					newSliderBlock.classList.add("block", "full");
					newInfoSlider.appendChild(newSliderBlock);
				}
				for (let i = newInfoSlider.childElementCount; i < barLength; i++) {
					const newSliderBlock = document.createElement("block")
					newSliderBlock.classList.add("block");
					newInfoSlider.appendChild(newSliderBlock);
				}
				if (showPercentage) { newInfoSlider.appendChild(document.createTextNode(percentageLeft + characters[charIndex].info[i][0] + "%" + percentageRight)); }
				newInfoDesc.appendChild(newInfoSlider);
				newInfoRow.appendChild(newInfoDesc);
				infoTable.appendChild(newInfoRow);
			} else {
				const newInfoRow = document.createElement("tr");
				const newInfoType = document.createElement("th");
				const newInfoTypeContent = document.createTextNode(characters[charIndex].info[i][0]);
				newInfoType.classList.add("rowfit");
				newInfoType.appendChild(newInfoTypeContent);
				const newInfoDesc = document.createElement("td");
				const newInfoDescContent = document.createTextNode(characters[charIndex].info[i][1]);
				newInfoDesc.appendChild(newInfoDescContent);
				newInfoRow.appendChild(newInfoType);
				newInfoRow.appendChild(newInfoDesc);
				infoTable.appendChild(newInfoRow);
			}
		}
	}

	if (characters[charIndex].angleToggles.length != 1) {
		for (let i = 0; i < (characters[charIndex].angleToggles.length); i++) {
			const newToggle = document.createElement("input");
			const newToggleLabel = document.createElement("label");
			newToggle.setAttribute('type', 'radio');
			newToggle.setAttribute('name', 'angle_toggles');
			if (characters[charIndex].angleToggles[i] == "") {
				newToggle.id = "normal";
			} else {
				newToggle.id = characters[charIndex].angleToggles[i];
			}
			newToggle.addEventListener('click', function() {
				changeAngleToggle(i);
			});
			angleForm.appendChild(newToggle);
			newToggleLabel.setAttribute('for', characters[charIndex].angleToggles[i])
			if (characters[charIndex].angleToggles[i] == "") {
				newToggleLabel.innerText = "none";
			} else {
				newToggleLabel.innerText = characters[charIndex].angleToggles[i];
			}
			angleForm.appendChild(newToggleLabel);
			angleForm.appendChild(document.createElement("br"))
		}
		if (headers[3] == "") {
			hideTxt.style.display = "none";
		} else {
			hideTxt.innerText = headers[3];
		}
	} else if (characters[charIndex].angleToggles.length == 1 && characters[charIndex].angleToggles[0] == "Individual") {
		for (let i = 0; i < (characters[charIndex].angles[characters[charIndex].angleIndex][2].length); i++) {
			const newToggle = document.createElement("input");
			const newToggleLabel = document.createElement("label");
			newToggle.setAttribute('type', 'radio');
			newToggle.setAttribute('name', 'angle_toggles');
			if (characters[charIndex].angles[characters[charIndex].angleIndex][2][i] == "") {
				newToggle.id = "normal";
			} else {
				newToggle.id = characters[charIndex].angles[characters[charIndex].angleIndex][2][i];
			}
			newToggle.addEventListener('click', function() {
				changeAngleToggle(i);
			});
			angleForm.appendChild(newToggle);
			newToggleLabel.setAttribute('for', characters[charIndex].angles[characters[charIndex].angleIndex][2][i])
			if (characters[charIndex].angles[characters[charIndex].angleIndex][2][i] == "") {
				newToggleLabel.innerText = "none";
			} else {
				newToggleLabel.innerText = characters[charIndex].angles[characters[charIndex].angleIndex][2][i];
			}
			angleForm.appendChild(newToggleLabel);
			angleForm.appendChild(document.createElement("br"))
		}
		if (headers[3] == "") {
			hideTxt.style.display = "none";
		} else {
			hideTxt.innerText = headers[3];
		}
	} else {
		hideTxt.style.display = "none";
	}

	updOutfitSection(characters[charIndex].outfits.length > 0)

	if (characters[charIndex].colors.length > 0) {
		colorHeader.style.display = "";
		colorTable.style.display = "";
		for (let i = 0; i < characters[charIndex].colors.length; i++) {
			const newColorRow = document.createElement("tr");
			if (characters[charIndex].colors[i][1] == "h") {
				const newHeading = document.createElement("td");
				newHeading.colSpan = 4;
				newHeading.classList.add("tableSeparator")
				const newHeadingContent = document.createTextNode(characters[charIndex].colors[i][0]);
				newHeading.appendChild(newHeadingContent);
				newColorRow.appendChild(newHeading);
				newColorRow.id = "colorRow";
			} else {
				const newColorPreview = document.createElement("td");
				newColorPreview.style.backgroundColor = `#${characters[charIndex].colors[i][0]}`;
				const newColorDesc = document.createElement("td");
				const newColorDescContent = document.createTextNode(characters[charIndex].colors[i][1]);
				newColorDesc.appendChild(newColorDescContent);
				const newColorHex = document.createElement("td");
				const newColorHexContent = document.createTextNode(characters[charIndex].colors[i][0]);
				newColorHex.classList.add("hex");
				newColorHex.appendChild(newColorHexContent);
				const newColorCopy = document.createElement("td");
				const newColorCopyButton = document.createElement("button");
				newColorCopyButton.innerText = "COPY"
				newColorCopyButton.addEventListener('click', function() {
					copyColorToClipboard(i);
				});
				newColorCopy.appendChild(newColorCopyButton);
				newColorRow.appendChild(newColorPreview);
				newColorRow.appendChild(newColorDesc);
				newColorRow.appendChild(newColorHex);
				newColorRow.appendChild(newColorCopy);
			}
			newColorRow.id = "colorRow";
			const colorOutfits = characters[charIndex].colors[i][2];
			if (typeof colorOutfits === "undefined") {
				newColorRow.classList.add("outfit-all");
			} else {
				(Array.isArray(colorOutfits) ? colorOutfits : [colorOutfits]).forEach((o) => {
					const idx = typeof o === "number" ? o : characters[charIndex].outfits.findIndex((a) => a[0] == o);
					newColorRow.classList.add(`outfit-${idx}`);
				});
			}
			colorTable.appendChild(newColorRow);
		}
		updateColorTable()
	} else {
		colorHeader.style.display = "none";
		colorTable.style.display = "none";
	}
}

setupCharacters();
if (charFromHash() != -1) charIndex = charFromHash();
preloadEverything();
spawnInThings(true);

const createdUsingMessage = document.createElement("h6");
createdUsingMessage.innerHTML = "<a href='https://github.com/imjustspirit/reftekplus'>Created using Reftek+ (0.9)</a>"
dataSection.appendChild(createdUsingMessage)

function updateImages() {
	preloadEverything();
	if (characters[charIndex].angleToggleIndex == 0) {
		anglePic.style.backgroundImage = `url(${characters[charIndex].angles[characters[charIndex].angleIndex][1]})`;
	} else {
		if (characters[charIndex].angleToggles.length == 1 && characters[charIndex].angleToggles[0] == "Individual"){
			anglePic.style.backgroundImage = `url(${(characters[charIndex].angles[characters[charIndex].angleIndex][1]).split(/\.(?=[^.]*$)/)[0]}_${characters[charIndex].angles[characters[charIndex].angleIndex][2][characters[charIndex].angleToggleIndex].replace(new RegExp(' ', 'g'), () => '')}${(characters[charIndex].angles[characters[charIndex].angleIndex][1]).slice((characters[charIndex].angles[characters[charIndex].angleIndex][1]).lastIndexOf("."))})`;
		} else {
			anglePic.style.backgroundImage = `url(${(characters[charIndex].angles[characters[charIndex].angleIndex][1]).split(/\.(?=[^.]*$)/)[0]}_${characters[charIndex].angleToggles[characters[charIndex].angleToggleIndex].replace(new RegExp(' ', 'g'), () => '')}${(characters[charIndex].angles[characters[charIndex].angleIndex][1]).slice((characters[charIndex].angles[characters[charIndex].angleIndex][1]).lastIndexOf("."))})`;
		}
	}
	fetch(anglePic.style.backgroundImage.slice(5,anglePic.style.backgroundImage.length-2))
		.then ((response) => { if (!response.ok) { anglePic.style.backgroundImage = 'url('+noImageImage+')' }})
	angleTxt.innerText = characters[charIndex].angles[characters[charIndex].angleIndex][0];
	if (characters[charIndex].outfits.length > 0) {
		outfitPic.style.backgroundImage = `url(${characters[charIndex].outfits[characters[charIndex].outfitIndex][1]})`;
		fetch(outfitPic.style.backgroundImage.slice(5,outfitPic.style.backgroundImage.length-2))
			.then ((response) => { if (!response.ok) { outfitPic.style.backgroundImage = 'url('+noImageImage+')' }})
		outfitTxt.innerText = characters[charIndex].outfits[characters[charIndex].outfitIndex][0];
	}
	updateColorTable()
}

function updateData() {
	// This re-runs the main function.
	// This is currently used to update info when switching profiles and update angle toggles when switching angles
	// This is likely optimal but I also don't expect it to have that heavy of an impact
	// Probably should still get it fixed and make actual updateData and updateToggles functions which are more optimal
	// But I probably won't
	spawnInThings(true);
}

function updateColorTable() {
	colorTable.querySelectorAll(`#colorRow:not(.outfit-all):not(.outfit-${characters[charIndex].outfitIndex})`).forEach((curNode)=>{
		curNode.style.display = "none"
	})
	colorTable.querySelectorAll(`#colorRow.outfit-${characters[charIndex].outfitIndex}`).forEach((curNode)=>{
		curNode.style.display = ""
	})
}

function prevAngle() {
	if (characters[charIndex].angleIndex == 0) {
		characters[charIndex].angleIndex = characters[charIndex].angles.length - 1;
	} else {
		characters[charIndex].angleIndex--;
	}
	anglePic.animate(keyframesLeft, options);
	updateData();
	updateImages();
}

function nextAngle() {
	if (characters[charIndex].angleIndex >= characters[charIndex].angles.length - 1) {
		characters[charIndex].angleIndex = 0;
	} else {
		characters[charIndex].angleIndex++;
	}
	anglePic.animate(keyframesRight, options);
	updateData();
	updateImages();
}

function prevOutfit() {
	if (characters[charIndex].outfitIndex == 0) {
		characters[charIndex].outfitIndex = characters[charIndex].outfits.length - 1;
	} else {
		characters[charIndex].outfitIndex--;
	}
	console.log(characters[charIndex].outfitIndex)
	outfitPic.animate(keyframesLeft, options);
	updateImages();
}

function nextOutfit() {
	if (characters[charIndex].outfitIndex >= characters[charIndex].outfits.length - 1) {
		characters[charIndex].outfitIndex = 0;
	} else {
		characters[charIndex].outfitIndex++;
	}
	console.log(characters[charIndex].outfitIndex)
	outfitPic.animate(keyframesRight, options);
	updateImages();
}

function prevCharacter() {
	if (charIndex == 0) {
		changeCharacter(characters.length - 1);
	} else {
		changeCharacter(charIndex - 1);
	}
	console.log(characters[charIndex])
	anglePic.animate(keyframesLeft, options);
	outfitPic.animate(keyframesLeft, options);
}

function nextCharacter() {
	if (charIndex >= characters.length - 1) {
		changeCharacter(0);
	} else {
		changeCharacter(charIndex + 1);
	}
	console.log(characters[charIndex])
	anglePic.animate(keyframesRight, options);
	outfitPic.animate(keyframesRight, options);
}

function prevProfile() {
	if (characters[charIndex].profileIndex == 0) {
		characters[charIndex].profileIndex = characters[charIndex].info.length - 1;
	} else {
		characters[charIndex].profileIndex--;
	}
	updateData();
	console.log(characters[charIndex].profileIndex);
}

function nextProfile() {
	if (characters[charIndex].profileIndex >= characters[charIndex].info.length - 1) {
		characters[charIndex].profileIndex = 0;
	} else {
		characters[charIndex].profileIndex++;
	}
	updateData();
	console.log(characters[charIndex].profileIndex);
}

function copyColorToClipboard(colorIndex) {
	navigator.clipboard.writeText(characters[charIndex].colors[colorIndex][0]);
}

function updOutfitSection(b) {
	if (b) {
		document.getElementById("outfitsSection").style.display = "";
		document.getElementById("anglesSection").classList.remove("no-outfit")
	} else {
		document.getElementById("outfitsSection").style.display = "none";
		document.getElementById("anglesSection").classList.add("no-outfit")
	}
}