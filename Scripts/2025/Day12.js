class PresentTree {
    constructor(x,y,presents){
        this.x = x;
        this.y = y;
        this.presents = presents;
    }
}

function Year2025Day12PartOne(value) {
    let lines = value.split("\n");
    let presents = [];
    let presentTrees = []
    
    let presentNumber = 0;
    for (let line of lines){
        if(line == ""){
            continue;
        }
        else if(line.includes(":") && !line.includes("x")){
            presentNumber = parseInt(line.split(":")[0]);
            presents.push([]);
        }
        else if(line.includes(":") && line.includes("x")){
            let splitline = line.split(" ");
            let dimensions = splitline[0].split(":")[0].split("x");
            let x = parseInt(dimensions[0]);
            let y = parseInt(dimensions[1]);
            let presentNums = [];
            for(let i = 1; i < splitline.length; i++){
                presentNums = parseInt(splitline[i]);
            }
            presentTrees.push(new PresentTree(x,y,presentNums));
            continue;
        }
        else {
            presents[presentNumber].push(line);
        }
    }
    console.log(presents);
    console.log(presentTrees);
    return "undefined";
}

function Year2025Day12PartTwo(value) {
    return "There isn't a part two today you silly goose!";
}