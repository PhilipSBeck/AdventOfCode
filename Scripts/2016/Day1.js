function Year2016Day1PartOne(value) {
    let moves = value.split(", ");

    let dirs = [
        {x:0,y:1},
        {x:1,y:0},
        {x:0,y:-1},
        {x:-1,y:0},
    ]

    pos = {x:0,y:0};
    dir = 0;
    for (let i = 0; i < moves.length; i++){
        let move = moves[i];
        if (move[0] == "R"){
            dir--;
            if (dir < 0) {
                dir = 3;
            }
        }
        else {
            dir++;
            if (dir > 3){
                dir = 0;
            }
        }

        let moveAmount = Number(move.substring(1));
        pos.x += moveAmount * dirs[dir].x;
        pos.y += moveAmount * dirs[dir].y;
    }
    
    return Math.abs(pos.x) + Math.abs(pos.y);
}

function Year2016Day1PartTwo(value) {
    let moves = value.split(", ");

    let dirs = [
        {x:0,y:1},
        {x:1,y:0},
        {x:0,y:-1},
        {x:-1,y:0},
    ]

    pos = {x:0,y:0};
    dir = 0;
    posSet = new Set([JSON.stringify(pos)])
    for (let i = 0; i < moves.length; i++){
        let move = moves[i];
        if (move[0] == "R"){
            dir--;
            if (dir < 0) {
                dir = 3;
            }
        }
        else {
            dir++;
            if (dir > 3){
                dir = 0;
            }
        }

        let moveAmount = Number(move.substring(1));
        for (let j = 0; j < moveAmount; j++){
            pos.x += dirs[dir].x;
            pos.y += dirs[dir].y;

            if (posSet.has(JSON.stringify(pos))){
                return Math.abs(pos.x) + Math.abs(pos.y);
            }

            posSet.add(JSON.stringify(pos));
        }

    }
    return -1;
}