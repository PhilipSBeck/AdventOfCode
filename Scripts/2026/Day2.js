function Year2026Day2GenerateDistances(pattern){
    distances = {}

    for (let i = 0; i < pattern.length; i++){
        distances[pattern[i]] = {};
        for(let j = 0; j < pattern.length; j++){
            let count = 1;
            let pos = i + 1;
            if (pos >= pattern.length){
                    pos = 0;
            }
            while(true){
                if (pattern[pos] == pattern[j]){
                    distances[pattern[i]][pattern[j]] = count;
                    break;
                }
                count++;
                pos++;
                if (pos >= pattern.length){
                    pos = 0;
                }
            }
        }
    }
    return distances;
}

function Year2026Day2PartOne(value) {
    let distances = Year2026Day2GenerateDistances("roygbv");

    let distance = 0;
    let currentLetter = "r";
    for (let i = 0; i < value.length; i++){
        distance += distances[currentLetter][value[i]];
        currentLetter = value[i];
    }

    return distance;
}

function Year2026Day2PartTwo(value) {
    let distances = Year2026Day2GenerateDistances("roygbv");

    let order = {
        "r": 1,
        "v": 2,
        "b": 3,
        "g": 4,
        "y": 5,
        "o": 6,
    }

    let letters = value.split("");
    letters.sort((a,b) => order[a] - order[b]);

    let distance = 0;
    let currentLetter = "r";
    for (let i = 0; i < letters.length; i++){
        distance += distances[currentLetter][letters[i]];
        currentLetter = letters[i];
    }

    return distance;
}