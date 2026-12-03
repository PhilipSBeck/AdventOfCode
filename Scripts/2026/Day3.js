function Year2026Day3PartOne(value) {
    let lines = value.split("\n");

    let count = 0;
    for (let i = 0; i < lines.length - 1; i++){
        let line = lines[i];
        for (let j = 0; j < line.length - 1;j++){
            if (line[j] == "#"){
                for (let k = j+1; k < line.length; k++){
                    if (line[k] == "#"){
                        let  dist = k-j;
                        if (i + dist < lines.length && lines[i+dist][j] == "#" && lines[i+dist][k] == "#"){
                            count++;
                        }
                    }

                }
            }
        }
    }
    return count;
}

function Year2026Day3PartTwo(value) {
    let lines = value.split("\n");

    let count = 0;
    for (let i = 0; i < lines.length - 1; i++){
        let line = lines[i];
        for (let j = 0; j < line.length - 1;j++){
            if (line[j] == "#"){
                for (let x = j + 1;x < line.length; x++){
                    for(let y = i; y < lines.length; y++){
                        if (lines[y][x] == "#"){
                            let xDistance = x-j;
                            let yDistance = y-i;
                            let x3 = x - yDistance;
                            let y3 = y + xDistance;
                            let x4 = x3 - xDistance;
                            let y4 = y3 - yDistance;
                            if (x3 >= 0 && y3 < lines.length && lines[y3][x3] == "#" 
                                && x4 >= 0 && lines[y4][x4] == "#"){
                                count++;
                            }

                        }
                    }
                }
            }
        }
    }
    return count;
}