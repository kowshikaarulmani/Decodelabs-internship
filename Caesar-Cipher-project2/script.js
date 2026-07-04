function caesarCipher(text, shift) {
    let result = "";

    for (let i = 0; i < text.length; i++) {
        let char = text[i];

        if (char >= 'A' && char <= 'Z') {
            let code = char.charCodeAt(0);
            result += String.fromCharCode(((code - 65 + shift + 26) % 26) + 65);
        }
        else if (char >= 'a' && char <= 'z') {
            let code = char.charCodeAt(0);
            result += String.fromCharCode(((code - 97 + shift + 26) % 26) + 97);
        }
        else {
            result += char;
        }
    }

    return result;
}

function encrypt() {
    let text = document.getElementById("text").value;
    let key = parseInt(document.getElementById("key").value);

    if (isNaN(key)) {
        alert("Please enter a valid key.");
        return;
    }

    document.getElementById("result").value = caesarCipher(text, key);
}

function decrypt() {
    let text = document.getElementById("text").value;
    let key = parseInt(document.getElementById("key").value);

    if (isNaN(key)) {
        alert("Please enter a valid key.");
        return;
    }

    document.getElementById("result").value = caesarCipher(text, -key);
}