function Year2016Day4PartOne(value) {
    let lines = value.split("\n");

    let total = 0;

    for (let i = 0; i < lines.length; i++){
        let splitLine = lines[i].split("-");
        let letters = []
        for (let j = 0; j < splitLine.length - 1; j++){
            letters = letters.concat(splitLine[j].split(""));
        }
        letters.sort();

        let countedLetters = []
        let currentLetter = {"letter": letters[0], count: 1}
        for (let i = 1; i < letters.length; i++) {
            let letter = letters[i];
            if (letter == currentLetter.letter){
                currentLetter.count++;
            }
            else {
                countedLetters.push(currentLetter);
                currentLetter = {"letter": letter, count: 1}
            }
        }
        countedLetters.push(currentLetter);

        countedLetters.sort((a,b) => {
            if(a.count != b.count){
                return b.count - a.count;
            }
            return a.letter.charCodeAt(0) - b.letter.charCodeAt(0);
        });

        let IDAndChecksum = splitLine[splitLine.length-1].split(/\[|\]/);
        let ID = Number(IDAndChecksum[0]);
        let checksum = IDAndChecksum[1];

        let valid = true;
        for (let j = 0; j < 5; j++){
            if(countedLetters[j].letter != checksum[j]){
                valid = false;
                break;
            }
        }

        if (valid){
            total += ID;
        }
    }

    return total;
}

function Year2016Day4PartTwo(value) {

    let lines = value.split("\n");

    let validLines = [];
    for (let i = 0; i < lines.length; i++){
        let splitLine = lines[i].split("-");
        let letters = []
        for (let j = 0; j < splitLine.length - 1; j++){
            letters = letters.concat(splitLine[j].split(""));
        }
        letters.sort();

        let countedLetters = []
        let currentLetter = {"letter": letters[0], count: 1}
        for (let i = 1; i < letters.length; i++) {
            let letter = letters[i];
            if (letter == currentLetter.letter){
                currentLetter.count++;
            }
            else {
                countedLetters.push(currentLetter);
                currentLetter = {"letter": letter, count: 1}
            }
        }
        countedLetters.push(currentLetter);

        countedLetters.sort((a,b) => {
            if(a.count != b.count){
                return b.count - a.count;
            }
            return a.letter.charCodeAt(0) - b.letter.charCodeAt(0);
        });

        let IDAndChecksum = splitLine[splitLine.length-1].split(/\[|\]/);
        let ID = Number(IDAndChecksum[0]);
        let checksum = IDAndChecksum[1];

        let valid = true;
        for (let j = 0; j < 5; j++){
            if(countedLetters[j].letter != checksum[j]){
                valid = false;
                break;
            }
        }

        if (valid){
            let code = "";
            for (let j = 0; j < splitLine.length - 1; j++){
                code += splitLine[j];
                if (j < splitLine.length - 2){
                    code += "-";
                }
            }
            validLines.push({"code": code, "shift": ID});
        }
    }

    // Do the caesar cipher
    for (let i = 0; i < validLines.length; i++){
        let line = validLines[i];
        let shift = line.shift % 26;
        let shiftedLine = "";
        for (let j = 0; j < line.code.length; j++){
            let char = line.code[j];
            if (char == "-"){
                shiftedLine += char;
            }
            else {
                charCode = char.charCodeAt(0);
                charCode += shift;
                if (charCode > 122){
                    charCode -= 26;
                }
                shiftedLine += String.fromCharCode(charCode);
            }
            if (shiftedLine == "northpole-object-storage")
            {
                return line.shift;
            }
        }
    }
    return -1;
}