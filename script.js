const vowels = "OEAIU"
const consonants = "SPKBCDFGHJLMNQRTVWXYZ"


function translate(message, decoding = false) {

    let result = ""

    for (let letter of message) {

        let upperLetter = letter.toUpperCase()

        let alphabet = ""
        let shift = 0

        if (vowels.includes(upperLetter)) {

            alphabet = vowels
            shift = 3

        }

        else if (consonants.includes(upperLetter)) {

            alphabet = consonants
            shift = 2

        }

        else {

            result += letter

        }


        if (vowels.includes(upperLetter) || consonants.includes(upperLetter)) {

            if (decoding == true) {

                shift = -shift

            }

            let position = alphabet.indexOf(upperLetter)

            let newPosition = ((position + shift) % alphabet.length + alphabet.length) % alphabet.length

            let newLetter = alphabet[newPosition]


            if (letter == letter.toLowerCase()) {

                newLetter = newLetter.toLowerCase()

            }

            result += newLetter

        }

    }

    return result

}



document.getElementById("translateButton").addEventListener("click", function() {

    let message = document.getElementById("inputText").value

    let translated = translate(message)

    document.getElementById("outputText").textContent = translated

})



document.getElementById("decodeButton").addEventListener("click", function() {

    let message = document.getElementById("inputText").value

    let decoded = translate(message, true)

    document.getElementById("outputText").textContent = decoded

})



document.getElementById("copyButton").addEventListener("click", async function() {

    let text = document.getElementById("outputText").textContent

    let button = document.getElementById("copyButton")

    try {

        await navigator.clipboard.writeText(text)

        button.textContent = "copied!"

        setTimeout(function() {

            button.textContent = "copy"

        }, 2000)

    }

    catch {

        button.textContent = "unable to copy"

    }

})
