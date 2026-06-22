# Rock Paper Scissors

![Status](https://img.shields.io/badge/status-completed-brightgreen)
![Level](https://img.shields.io/badge/level-beginner-yellow)

## 📋 Description

A classic Rock Paper Scissors game built with pure HTML, CSS, and Vanilla JavaScript. The player competes against the computer, which randomly selects its choice each round. The game tracks scores in real time and displays dynamic images for both the player's and CPU's choices after every move.

**Live Demo:** [View Live](https://alig487.github.io/js-project-08-rock-paper-scissors/)

## ✨ Features

- ✅ Three clickable choice buttons (Rock, Paper, Scissors) with emoji icons
- ✅ Real-time score tracking for both Player and CPU
- ✅ Dynamic images that update to reflect each round's choices
- ✅ Win / Lose / Tie result display after every move
- ✅ "Play Again" button to fully reset the game state
- ✅ Responsive design that adapts to mobile screens

## 🎯 Technologies Used

- **HTML5** - Page structure and semantic layout
- **CSS3** - Styling, flexbox layout, hover animations, and responsive design
- **Vanilla JavaScript** - DOM manipulation, game logic, and event handling

## 📸 Screenshots

![Screenshot 1](img/screenshot-1.png)
![Screenshot 2](img/screenshot-2.png)
![Screenshot 2](img/screenshot-3.png)

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/AliG487/js-project-08-rock-paper-scissors.git

# Navigate to project folder
cd js-project-08-rock-paper-scissors

# Open in browser
# Method 1: Direct open
open index.html

# Method 2: Using Python server
python -m http.server 8000
# Visit http://localhost:8000

# Method 3: VS Code Live Server
# Right-click index.html → Open with Live Server
```

## 📖 How to Use

1. Open the game in your browser
2. Click one of the three buttons — **Rock**, **Paper**, or **Scissors**
3. The computer will randomly pick its choice
4. Both choices are displayed as images and the result is shown instantly
5. Scores update automatically — click **Play Again** to reset and start a new game

## 🎓 Key Concepts Learned

- **DOM Selection** - Querying and storing references to multiple elements using `querySelector` and `querySelectorAll`
- **Event Delegation** - Attaching click listeners to each button using `forEach` and reading the correct target with `event.currentTarget`
- **Random Number Generation** - Using `Math.random()` and `Math.floor()` to simulate the CPU's random choice
- **Object Mapping** - Using JavaScript objects as lookup tables to map choice names to image filenames

## 🔄 Challenges Faced

### Challenge: Identifying which button was clicked

Using `event.target.id` returned an empty string when clicking on the inner `<span>` elements inside the button, because the event target was the child element rather than the button itself. Switching to `event.currentTarget.id` always referred to the element the listener was attached to — the button — regardless of which child was clicked.

```javascript
btnChoice.forEach((btn) => {
  btn.addEventListener("click", choiceHandler)
})

function choiceHandler(event) {
  let userChoice = event.currentTarget.id // Always the button, not a child span
  // ...
}
```

### Challenge: Mapping CPU choice to the correct image

The CPU choice is generated as a random string (`"rock"`, `"paper"`, or `"scissors"`). To display the right image, an object was used as a lookup table that maps each choice string to its corresponding image filename.

```javascript
const computerChoices = {
  rock: "rock-comp.png",
  paper: "paper-comp.png",
  scissors: "scissors-comp.png",
}

// Usage after random CPU choice is determined:
imgCompChoice.src = `./img/${computerChoices[cpuChoice]}`
```

## 📚 Files Explained

- `index.html` - Main page structure including the scoreboard, choice buttons, image display area, result message, and reset button
- `style.css` - All visual styling including the gradient background, card layout, button hover effects, result box, and mobile responsive breakpoints
- `script.js` - Full game logic: DOM references, event listeners, CPU random choice generation, win/lose/tie decision making, score updates, and game reset

## ✅ Features Breakdown

| Feature               | Implementation                                                              |
| --------------------- | --------------------------------------------------------------------------- |
| Choice Buttons        | Three `<button>` elements with IDs used to identify the player's selection  |
| CPU Random Choice     | `Math.floor(Math.random() * 3) + 1` mapped to choice strings via a switch   |
| Dynamic Image Display | Object lookup maps choice strings to image filenames, `src` updated via DOM |
| Score Tracking        | Integer variables incremented on win and rendered via `textContent`         |
| Result Message        | Conditional logic checks all 9 possible matchups and sets result string     |
| Play Again Reset      | Resets score variables, images, and result text back to initial state       |

## 🔮 Future Improvements

1. **First to 5 Wins Mode** - End the game automatically when either player reaches 5 wins, then prompt for a full reset
2. **Game History Log** - Display a scrollable list of the last 10 rounds showing both choices and the outcome of each
3. **Animations** - Add a brief shake or countdown animation on the choice buttons before revealing the result

## 🎯 Learning Outcomes

This project helped me understand:

- ✅ How to select and manipulate multiple DOM elements dynamically
- ✅ The difference between `event.target` and `event.currentTarget` and when each matters
- ✅ How to use JavaScript objects as lookup/mapping tables
- ✅ How to generate and use random numbers to simulate computer behavior
- ✅ How to manage and reset application state using variables and DOM updates

## 📝 License

MIT License - Feel free to use this project!

## 👨‍💻 Author

**Gohar Ali**

- GitHub: [@AliG487](https://github.com/AliG487)
- Email: engr.ali487@gmail.com

---

Made with ❤️ by Gohar Ali
