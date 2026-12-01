function Year2026Day1(value, largest){
    let lines = value.split("\n");

    lines.sort()
    
    let countedLines = []
    let currentNum = {num: lines[0], count: 1}
    for (let i = 1; i < lines.length; i++) {
        let line = lines[i];
        if (line == currentNum.num){
            currentNum.count++;
        }
        else {
            countedLines.push(currentNum);
            currentNum = {num: line, count: 1}
        }
    }
    countedLines.push(currentNum);

    if (largest){
        countedLines.sort((a, b) => b.count - a.count);
    }
    else{
        countedLines.sort((a, b) => a.count - b.count);
    }

    let result = 1;
    for (let i = 0; i < 3; i++){
        result *= countedLines[i].num;
    }
    return result;
}

function Year2026Day1PartOne(value) {
    return Year2026Day1(value, true);
}

function Year2026Day1PartTwo(value) {
    return Year2026Day1(value, false);
}