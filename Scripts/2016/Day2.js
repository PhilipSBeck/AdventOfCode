function Year2016Day2PartOne(value) {
    let lines = value.split("\n");
    let pad = [
        ["7","8","9"],
        ["4","5","6"],
        ["1","2","3"],
    ]

    let code = "";
    let x = 1;
    let y = 1;
    for (let i = 0; i < lines.length; i++){
        let path = lines[i];
        for (let j = 0; j < path.length; j++){
            switch (path[j]){
                case "U":
                    y = Math.min(2, y + 1);
                    break;
                case "D":
                    y = Math.max(0, y - 1);
                    break;
                case "R":
                    x = Math.min(2, x + 1);
                    break;
                case "L":
                    x = Math.max(0, x - 1);
                    break;
            }
        }
        console.log(x + " " + y);
        code += pad[y][x];
    }
    return code;
}

function Year2016Day2PartTwo(value) {
    let lines = value.split("\n");
    let pad = [
        ["-","-","D","-","-"],
        ["-","A","B","C","-"],
        ["5","6","7","8","9"],
        ["-","2","3","4","-"],
        ["-","-","1","-","-"],
    ]

    let code = "";
    let x = 0;
    let y = 2;
    for (let i = 0; i < lines.length; i++){
        let path = lines[i];
        for (let j = 0; j < path.length; j++){
            switch (path[j]){
                case "U":
                    if (y < 4 && pad[y + 1][x] != "-"){
                        y++;
                    }
                    break;
                case "D": 
                    if (y > 0 && pad[y - 1][x] != "-"){
                        y--;
                    }
                    break;
                case "R":
                    if (x < 4 && pad[y][x + 1] != "-"){
                        x++;
                    }
                    break;
                case "L":
                    if (x > 0 && pad[y][x - 1] != "-"){
                        x--;
                    }
                    break;
            }
            console.log(path[j] + " " + x + " " + y);
        }
        code += pad[y][x];
    }
    return code;
}