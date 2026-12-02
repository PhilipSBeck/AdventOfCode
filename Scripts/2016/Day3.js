function Year2016Day3PartOne(value) {
    let lines = value.split("\n");

    let total = 0;
    for (let i = 0; i < lines.length; i++){
        let triangle = lines[i].split(/\s+/);
        triangle.shift();
        triangle.sort((a,b) => a - b);
        
        if (triangle[2] < Number(triangle[0]) + Number(triangle[1])){
            total++;
        }
    }
    return total;
}

function Year2016Day3PartTwo(value) {
    let lines = value.split("\n");

    let total = 0;
    let triangles = [[],[],[]];

    for (let i = 0; i < lines.length; i++){
        let row = lines[i].split(/\s+/);
        row.shift();

        for (let j = 0; j < row.length; j++){
            triangles[j].push(row[j]);
        }

        if (i % 3 == 2){
            for (let j = 0; j < triangles.length; j++){
                triangles[j].sort((a,b) => a - b);
                if (triangles[j][2] < Number(triangles[j][0]) + Number(triangles[j][1])){
                    total++;
                }
            }

            triangles = [[],[],[]];
        }
    }
    return total;
}