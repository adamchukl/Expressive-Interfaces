// Get HTML elements
function get(id) {
    return document.getElementById(id);
}

let floorContent = document.getElementsByClassName("floorContent");
let floorButtons = document.getElementsByClassName("floorButton");
let valueButtons = document.getElementsByClassName("valueButton");
let memoryButtons = document.getElementsByClassName("memoryButton");
let memoryPhotos = document.getElementsByClassName("memoryPhoto");
let memoryLabels = document.getElementsByClassName("memoryLabel");
let audio = document.getElementsByTagName("audio");

let effects = get("effects");

// Variables
let currentFloor = -1;
let travelling = false;
let soundOn = true;
let leafTimer;
let holdTimer;
let taskIndex = 0;

// Floor information
let names = [
    "Beginning",
    "Childhood",
    "Adolescence",
    "Adulthood",
    "Middle Age",
    "Old Age"
];

let images = [
    "ground",
    "childhood",
    "adolescence",
    "adulthood",
    "middleAge",
    "oldAge"
];

let descriptions = [
    "Every journey begins somewhere. Hold the light for two seconds to take your first step.",
    "The world was once full of wonder. Interact with a toy to rediscover your imagination.",
    "Who are you becoming? Choose at least one value that matters to you.",
    "Responsibilities keep arriving. Complete at least three tasks before moving forward.",
    "Some moments never truly disappear. Reveal a photograph to rediscover your memories.",
    "There is nowhere else you need to be. Stay awhile and listen."
];

let sounds = [
    "",
    "childhoodSound",
    "adolescenceSound",
    "clockSound",
    "middleAgeSound",
    "oceanSound"
];

// Set the audio volume
for (let i = 0; i < audio.length; i++) {
    audio[i].volume = 0.4;
}

// Play sound
function playSound(id) {
    if (soundOn && id != "") {
        get(id).play();
    }
}

function stopSounds() {
    for (let i = 0; i < audio.length; i++) {
        audio[i].pause();
        audio[i].currentTime = 0;
    }
}

// Sound On/Off button
get("soundButton").addEventListener("click", function() {
    soundOn = !soundOn;
    if (soundOn) {
        get("soundButton").innerHTML = "Sound On";

        if (!travelling && get("scene").style.display == "block") {
            playSound(sounds[currentFloor]);
        }
    } else {
        get("soundButton").innerHTML = "Sound Off";
        stopSounds();
    }
});

// Begin journey
get("startButton").addEventListener("click", function() {
    get("intro").style.display = "none";
    get("overlay").style.display = "none";
    get("controlPanel").style.display = "block";
    get("bottomMessage").innerHTML = "Every life begins on the ground floor.";
});

// Elevator navigation
for (let i = 0; i < 6; i++) {
    get("floor" + i).addEventListener("click", function() {
        goToFloor(i);
    });
}

function goToFloor(floor) {
    if (travelling || floor != currentFloor + 1) {
        return;
    }

    travelling = true;
    currentFloor = floor;

    if (floor == 0) {
        get("bottomMessage").innerHTML = "Opening doors...";
    } else {
        get("bottomMessage").innerHTML = "Going up...";
}
    // Disable all elevator buttons
    for (let i = 0; i < floorButtons.length; i++) {
        floorButtons[i].disabled = true;
        floorButtons[i].className = "floorButton";
    }

    if (floor > 0) {
        playSound("elevatorSound");
    }

    setTimeout(function() {

        stopSounds();

        if (floor > 0) {
            get("floorDisplay").innerHTML = floor;
        }

        get("floor" + floor).className = "floorButton active";
        playSound("dingSound");
        openScene();
    }, 1500);
}

// Open scene
function openScene() {
    get("sceneImage").src = "images/" + images[currentFloor] + ".png";
    get("sceneImage").alt = names[currentFloor];
    if (currentFloor == 1) {
        get("sceneImage").className = "childhoodBackground";
    } else {
        get("sceneImage").className = "";
    }

    get("sceneTitle").innerHTML = names[currentFloor];
    get("sceneDescription").innerHTML = descriptions[currentFloor];
    if (currentFloor == 0) {
        get("sceneFloor").innerHTML = "GROUND FLOOR";
    } else {
        get("sceneFloor").innerHTML = "FLOOR " + currentFloor;
    }

    get("reflection").innerHTML = "";
    get("scene").style.display = "block";
    get("returnButton").disabled = true;

    if (currentFloor == 5) {
        get("returnButton").style.display = "none";
    } 

    get("leftDoor").style.transform = "translateX(0)";
    get("rightDoor").style.transform = "translateX(0)";
    get("elevatorDoors").style.display = "block";

    playSound("doorSound");

    setTimeout(function() {
        get("leftDoor").style.transform = "translateX(-100%)";
        get("rightDoor").style.transform = "translateX(100%)";
    }, 100);

    setTimeout(function() {
        floorContent[currentFloor].style.display = "block";
        travelling = false;

        playSound(sounds[currentFloor]);

        if (currentFloor == 5) {
            startOldAge();
        }
    }, 1650);
}

// Return to elevator
function returnToElevator() {
    if (travelling || currentFloor == 5 || get("returnButton").disabled) {
        return;
    }

    travelling = true;
    get("returnButton").disabled = true;
    floorContent[currentFloor].style.display = "none";

    clearTimeout(holdTimer);

    stopSounds();

    get("leftDoor").style.transform = "translateX(0)";
    get("rightDoor").style.transform = "translateX(0)";

    playSound("doorSound");

    setTimeout(function() {
        get("scene").style.display = "none";
        get("elevatorDoors").style.display = "none";

        effects.innerHTML = "";

        // Unlock the next floor
        get("floor" + (currentFloor + 1)).disabled = false;
        get("bottomMessage").innerHTML = "Another chapter of life awaits.";

        travelling = false;
    }, 1500);
}
get("returnButton").addEventListener("click", returnToElevator);

// Ground floor: Beginning
function startHolding() {
    clearTimeout(holdTimer);

    holdTimer = setTimeout(function() {
        get("holdButton").innerHTML = "Life begins";
        get("reflection").innerHTML = "Every great journey starts with a small moment.";
        get("returnButton").disabled = false;
    }, 2000);
}

function stopHolding() {
    clearTimeout(holdTimer);
}

get("holdButton").addEventListener("mousedown", startHolding);
get("holdButton").addEventListener("mouseleave", stopHolding);
window.addEventListener("mouseup", stopHolding);

get("holdButton").addEventListener("touchstart", startHolding);
window.addEventListener("touchend", stopHolding);
window.addEventListener("touchcancel", stopHolding);

get("holdButton").addEventListener("keydown", function(event) {
    if ((event.key == "Enter" || event.key == " ") && !event.repeat) {
        event.preventDefault();
        startHolding();
    }
});

get("holdButton").addEventListener("keyup", stopHolding);
get("holdButton").addEventListener("blur", stopHolding);

// Floor 1: Childhood
get("airplaneObject").addEventListener("click", function() {
    let plane = document.createElement("img");

    plane.src = "images/airplane.png";
    plane.className = "flyingPlane";

    effects.appendChild(plane);

    get("reflection").innerHTML = "Imagination once made the world feel endless.";
    get("returnButton").disabled = false;

    setTimeout(function() {
        if (plane.parentNode == effects) {
            effects.removeChild(plane);
        }
    }, 2000);
});

get("blocksObject").addEventListener("click", function() {
    let block = document.createElement("img");

    block.src = "images/blocks.png";
    block.className = "collectedBlock";
    block.style.left = (35 + Math.random() * 35) + "%";

    effects.appendChild(block);

    get("reflection").innerHTML = "Happiness was once found in the simplest things.";
    get("returnButton").disabled = false;

    setTimeout(function() {
        if (block.parentNode == effects) {
            effects.removeChild(block);
        }
    }, 5000);
});

// Floor 2: Adolescence
for (let i = 0; i < valueButtons.length; i++) {
    valueButtons[i].addEventListener("click", function() {
        if (valueButtons[i].className == "valueButton") {
            valueButtons[i].className = "valueButton selected";
        } else {
            valueButtons[i].className = "valueButton";
        }

        get("reflection").innerHTML = "Every choice becomes part of who you are.";
        get("returnButton").disabled = true;

        for (let j = 0; j < valueButtons.length; j++) {
            if (valueButtons[j].className == "valueButton selected") {
                get("returnButton").disabled = false;
            }
        }
    });
}
// Floor 3: Adulthood
let tasks = [
    "Reply to emails",
    "Pay the bills",
    "Finish the report",
    "Attend a meeting",
    "Meet the deadline",
    "Make dinner",
    "Complete another project",
    "Work overtime"
];

get("taskButton").addEventListener("click", function() {
    taskIndex++;

    if (taskIndex == 3) {
        get("returnButton").disabled = false;
    }

    if (taskIndex == tasks.length) {
        taskIndex = 0;
    }

    get("taskButton").innerHTML = tasks[taskIndex];

    let paper = document.createElement("img");

    paper.src = "images/paperwork.png";
    paper.className = "paperStack";
    paper.style.left = (10 + Math.random() * 35) + "%";
    paper.style.top = (45 + Math.random() * 25) + "%";

    effects.appendChild(paper);

    if (effects.children.length > 10) {
        effects.removeChild(effects.firstElementChild);
    }
    if (get("clockSound").playbackRate < 1.8) {
        get("clockSound").playbackRate += 0.1;
    }
    if (get("clockSound").playbackRate > 1.8) {
        get("clockSound").playbackRate = 1.8;
    }

    get("reflection").innerHTML = "There will always be more work, but time keeps moving.";
});

// Floor 4: Middle Age
let memoryMessages = [
    "Remember when happiness was as simple as playing?",
    "Remember discovering who you wanted to become?",
    "Remember the days when there was never enough time?"
];

for (let i = 0; i < memoryButtons.length; i++) {
    memoryButtons[i].addEventListener("click", function() {
        memoryPhotos[i].style.opacity = "1";
        memoryLabels[i].innerHTML = names[i + 1];

        get("reflection").innerHTML = memoryMessages[i];
        get("returnButton").disabled = false;
    });
}

// Floor 5: Old Age
function startOldAge() {
    createLeaf();

    leafTimer = setInterval(createLeaf, 1800);

    setTimeout(function() {
        get("stillnessMessage").innerHTML = "You have all the time you need.";
        get("reflection").innerHTML = "Sometimes, doing nothing is enough.";
        get("finishButton").style.display = "block";
    }, 8000);
}

function createLeaf() {
    let leaf = document.createElement("img");

    leaf.src = "images/leaf.png";
    leaf.className = "fallingLeaf";
    leaf.style.left = Math.random() * 85 + "%";

    effects.appendChild(leaf);

    setTimeout(function() {
        effects.removeChild(leaf);
    }, 7000);
}

// Ending
get("finishButton").addEventListener("click", function() {
    clearInterval(leafTimer);
    get("finishButton").style.display = "none";

    let chosenValues = "";

    for (let i = 0; i < valueButtons.length; i++) {
        if (valueButtons[i].className == "valueButton selected") {
            if (chosenValues != "") {
                chosenValues += ", ";
            }
            chosenValues += valueButtons[i].innerHTML;
        }
    }

    get("finalValues").innerHTML = "The values you carried through life: " + chosenValues;
    get("ending").style.display = "flex";
});

get("restartButton").addEventListener("click", function() {
    window.location.reload();
});
