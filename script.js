const field1 = document.getElementById("field1")
const field2 = document.getElementById("field2")
const field3 = document.getElementById("field3")
const field4 = document.getElementById("field4")
const field5 = document.getElementById("field5")
const field6 = document.getElementById("field6")
const field7 = document.getElementById("field7")
const field8 = document.getElementById("field8")
const field9 = document.getElementById("field9")
const gewinnerfeld = document.getElementById("gewinnerfeld")
const refresh = document.getElementById("button")
let change = "X"
let game = ["", "", "", "", "", "", "", "", ""]
let winPatterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
]

function checkWinner() {
    for(let pattern of winPatterns) {
        const [a,b,c] = pattern
        if (game[a] && game[a] === game[b] && game[a] === game[c]) {
            return game[a]
        }
    }
    return game.includes("") ? null : "Unentschieden"
}

refresh.addEventListener('click', function() {
    game = ["", "", "", "", "", "", "", "", ""]
    change = "X"
    let fields = document.querySelectorAll('.field')
    fields.forEach(il => {
        il.textContent = ""
    })
    gewinnerfeld.textContent = ""
    gewinnerfeld.style = "display: none"
}) 

field1.addEventListener('click', function() {
    if (game[0] !== "") {
        return
    }
    const isWinner = checkWinner()
    if (isWinner) {
        return
    }
    field1.textContent = change
    game[0] = change
    const winner = checkWinner()
    if (winner) {
        if (winner === "Unentschieden") {
            gewinnerfeld.textContent = "Unentschieden"
            gewinnerfeld.style = "display: flex"
        } 
        else if (winner === "X" || winner === "O") {
            gewinnerfeld.textContent = "Spieler: " + winner + " hat gewonnen"
            gewinnerfeld.style = "display: flex"
        }
    } else {
        if (change == "X") {
            change = "O"
        } else {
            change = "X"
        }
    }
});
field2.addEventListener('click', function() {
    if (game[1] !== "") {
        return
    }
    const isWinner = checkWinner()
    if (isWinner) {
        return
    }
    field2.textContent = change
    game[1] = change
    const winner = checkWinner()
    if (winner) {
        if (winner === "Unentschieden") {
            gewinnerfeld.textContent = "Unentschieden"
            gewinnerfeld.style = "display: flex"
        } 
        else if (winner === "X" || winner === "O") {
            gewinnerfeld.textContent = "Spieler: " + winner + " hat gewonnen"
            gewinnerfeld.style = "display: flex"
        }
    } else {
        if (change == "X") {
            change = "O"
        } else {
            change = "X"
        }
    }
});
field3.addEventListener('click', function() {
    if (game[2] !== "") {
        return
    }
    const isWinner = checkWinner()
    if (isWinner) {
        return
    }
    field3.textContent = change
    game[2] = change
    const winner = checkWinner()
    if (winner) {
        if (winner === "Unentschieden") {
            gewinnerfeld.textContent = "Unentschieden"
            gewinnerfeld.style = "display: flex"
        } 
        else if (winner === "X" || winner === "O") {
            gewinnerfeld.textContent = "Spieler: " + winner + " hat gewonnen"
            gewinnerfeld.style = "display: flex"
        }
    } else {
        if (change == "X") {
            change = "O"
        } else {
            change = "X"
        }
    }
});
field4.addEventListener('click', function() {
    if (game[3] !== "") {
        return
    }
    const isWinner = checkWinner()
    if (isWinner) {
        return
    }
    field4.textContent = change
    game[3] = change
    const winner = checkWinner()
    if (winner) {
        if (winner === "Unentschieden") {
            gewinnerfeld.textContent = "Unentschieden"
            gewinnerfeld.style = "display: flex"
        } 
        else if (winner === "X" || winner === "O") {
            gewinnerfeld.textContent = "Spieler: " + winner + " hat gewonnen"
            gewinnerfeld.style = "display: flex"
        }
    } else {
        if (change == "X") {
            change = "O"
        } else {
            change = "X"
        }
    }
});
field5.addEventListener('click', function() {
    if (game[4] !== "") {
        return
    }
    const isWinner = checkWinner()
    if (isWinner) {
        return
    }
    field5.textContent = change
    game[4] = change
   const winner = checkWinner()
    if (winner) {
        if (winner === "Unentschieden") {
            gewinnerfeld.textContent = "Unentschieden"
            gewinnerfeld.style = "display: flex"
        } 
        else if (winner === "X" || winner === "O") {
            gewinnerfeld.textContent = "Spieler: " + winner + " hat gewonnen"
            gewinnerfeld.style = "display: flex"
        }
    } else {
        if (change == "X") {
            change = "O"
        } else {
            change = "X"
        }
    }
});
field6.addEventListener('click', function() {
    if (game[5] !== "") {
        return
    }
    const isWinner = checkWinner()
    if (isWinner) {
        return
    }
    field6.textContent = change
    game[5] = change
    const winner = checkWinner()
    if (winner) {
        if (winner === "Unentschieden") {
            gewinnerfeld.textContent = "Unentschieden"
            gewinnerfeld.style = "display: flex"
        } 
        else if (winner === "X" || winner === "O") {
            gewinnerfeld.textContent = "Spieler: " + winner + " hat gewonnen"
            gewinnerfeld.style = "display: flex"
        }
    } else {
        if (change == "X") {
            change = "O"
        } else {
            change = "X"
        }
    }
});
field7.addEventListener('click', function() {
    if (game[6] !== "") {
        return
    }
    const isWinner = checkWinner()
    if (isWinner) {
        return
    }
    field7.textContent = change
    game[6] = change
    const winner = checkWinner()
    if (winner) {
        if (winner === "Unentschieden") {
            gewinnerfeld.textContent = "Unentschieden"
            gewinnerfeld.style = "display: flex"
        } 
        else if (winner === "X" || winner === "O") {
            gewinnerfeld.textContent = "Spieler: " + winner + " hat gewonnen"
            gewinnerfeld.style = "display: flex"
        }
    } else {
        if (change == "X") {
            change = "O"
        } else {
            change = "X"
        }
    }
});
field8.addEventListener('click', function() {
    if (game[7] !== "") {
        return
    }
    const isWinner = checkWinner()
    if (isWinner) {
        return
    }
    field8.textContent = change
    game[7] = change
    const winner = checkWinner()
    if (winner) {
        if (winner === "Unentschieden") {
            gewinnerfeld.textContent = "Unentschieden"
            gewinnerfeld.style = "display: flex"
        } 
        else if (winner === "X" || winner === "O") {
            gewinnerfeld.textContent = "Spieler: " + winner + " hat gewonnen"
            gewinnerfeld.style = "display: flex"
        }
    } else {
        if (change == "X") {
            change = "O"
        } else {
            change = "X"
        }
    }
});
field9.addEventListener('click', function() {
    if (game[8] !== "") {
        return
    }
    const isWinner = checkWinner()
    if (isWinner) {
        return
    }
    field9.textContent = change
    game[8] = change
    const winner = checkWinner()
    if (winner) {
        if (winner === "Unentschieden") {
            gewinnerfeld.textContent = "Unentschieden"
            gewinnerfeld.style = "display: flex"
        } 
        else if (winner === "X" || winner === "O") {
            gewinnerfeld.textContent = "Spieler: " + winner + " hat gewonnen"
            gewinnerfeld.style = "display: flex"
        }
    } else {
        if (change == "X") {
            change = "O"
        } else {
            change = "X"
        }
    }
});