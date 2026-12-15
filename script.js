// 1. Define your games here!
const gamesData = [
    {
        title: "Door Runner",
        description: "A randomly generated autoscrolling platformer where your goal is to reach the door at the end of each level!",
        image: "DoorRunner.png",
        link: "https://daytonyb.github.io/DoorRunner/door.html"
    },
    {
        title: "The Wacky Wizard",
        description: "A grid based game where you manouver around to defeat enemies! Many different game modes included.",
        image: "WackyWizard.png", 
        link: "https://daytonyb.github.io/wackywizard/"
    },
    {
        title: "Target Rush",
        description: "Fast paced, local multiplayer game with other game modes also.",
        image: "TargetRush.png",
        link: "https://daytonyb.github.io/targetrush/"
    },
    {
        title: "Where's My Spacebar?",
        description: "Puzzle platformer game with difficult mechanics.",
        image: "Spacebar.png",
        link: "https://daytonyb.github.io/spacebar/",
    },
        {
        title: "Draw A Line",
        description: "Puzzle maze game where you must learn the rules.",
        image: "lines.png",
        link: "https://daytonyb.github.io/lines/",
    },
            {
        title: "Luck of the Dice",
        description: "Luck based multiplayer dice game where you want to survive longer than your enemies.",
        image: "gamble.png",
        link: "https://daytonyb.github.io/gamble/",
    },
                {
        title: "Ramparts of Ruin",
        description: "A difficult tower defense rougelike with many different upgrades.",
        image: "ruins.png",
        link: "https://daytonyb.github.io/tower/",
    },
    {
        title: "Tagshift (Demo)",
        description: "A local multiplayer tag based game.",
        image: "tagshift.png",
        link: "https://daytonyb.github.io/tagshiftDemo/",
    },
    {
        title: "Tetris",
        description: "A game where blocks fall and you clear lines.",
        image: "tetris.png",
        link: "https://daytonyb.github.io/tetris/",
    },
    {
        title: "Stack Theory",
        description: "A tetris rougelike based off balatro.",
        image: "stack.png",
        link: "https://daytonyb.github.io/stack/",
    },
];

// 2. Grab the container from the HTML
const gridContainer = document.getElementById('portfolio-grid');

// 3. Loop through the data and create the HTML for each game card
gamesData.forEach(game => {
    // Create the card element
    const card = document.createElement('div');
    card.classList.add('game-card');

    // Fill it with HTML content using template literals
    card.innerHTML = `
        <img src="${game.image}" alt="${game.title} Screenshot">
        <div class="game-info">
            <h2>${game.title}</h2>
            <p>${game.description}</p>
            <a href="${game.link}" target="_blank" class="play-btn">Play Game</a>
        </div>
    `;

    // Add the card to the webpage
    gridContainer.appendChild(card);
});
