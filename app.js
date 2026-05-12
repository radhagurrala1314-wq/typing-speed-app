const paragraphs = [
    "JavaScript is a powerful programming language used for web development.",
    "Typing speed improves with consistent daily practice and accuracy.",
    "Frontend developers create beautiful and responsive user interfaces.",
    "Real time applications require efficient event handling and logic.",
    "Learning JavaScript deeply helps in building dynamic applications."
]

const paragraph = document.getElementById("paragraph")
const inputField = document.getElementById("inputField")
const timeTag = document.getElementById("time")
const wpmTag = document.getElementById("wpm")
const accuracyTag = document.getElementById("accuracy")
const mistakesTag = document.getElementById("mistakes")
const restartBtn = document.getElementById("restartBtn")

let timer
let maxTime = 60
let timeLeft = maxTime
let charIndex = 0
let mistakes = 0
let isTyping = false

function loadParagraph() {

    const randomIndex = Math.floor(Math.random() * paragraphs.length)

    paragraph.innerHTML = ""

    paragraphs[randomIndex].split("").forEach(char => {

        let span = `<span>${char}</span>`

        paragraph.innerHTML += span
    })

    paragraph.querySelectorAll("span")[0].classList.add("active")
}

loadParagraph()

function initTyping() {

    const characters = paragraph.querySelectorAll("span")

    const typedChar = inputField.value.charAt(charIndex)

    if (charIndex < characters.length - 1 && timeLeft > 0) {

        if (!isTyping) {

            timer = setInterval(initTimer, 1000)

            isTyping = true
        }

        if (typedChar == null) {

            if (charIndex > 0) {

                charIndex--

                if (characters[charIndex].classList.contains("wrong")) {

                    mistakes--
                }

                characters[charIndex].classList.remove("correct", "wrong")
            }

        } else {

            if (characters[charIndex].innerText === typedChar) {

                characters[charIndex].classList.add("correct")

            } else {

                mistakes++

                characters[charIndex].classList.add("wrong")
            }

            charIndex++
        }

        characters.forEach(span => span.classList.remove("active"))

        characters[charIndex].classList.add("active")

        mistakesTag.innerText = mistakes

        let wpm = Math.round((((charIndex - mistakes) / 5) / (maxTime - timeLeft)) * 60)

        wpm = wpm < 0 || !wpm || wpm === Infinity ? 0 : wpm

        wpmTag.innerText = wpm

        let accuracy = Math.round(((charIndex - mistakes) / charIndex) * 100)

        accuracy = accuracy || 100

        accuracyTag.innerText = `${accuracy}%`

    } else {

        clearInterval(timer)

        inputField.value = ""
    }
}

function initTimer() {

    if (timeLeft > 0) {

        timeLeft--

        timeTag.innerText = timeLeft

    } else {

        clearInterval(timer)
    }
}

function resetGame() {

    loadParagraph()

    clearInterval(timer)

    timeLeft = maxTime
    charIndex = 0
    mistakes = 0
    isTyping = false

    inputField.value = ""

    timeTag.innerText = timeLeft
    wpmTag.innerText = 0
    accuracyTag.innerText = "100%"
    mistakesTag.innerText = 0
}

inputField.addEventListener("input", initTyping)

restartBtn.addEventListener("click", resetGame)