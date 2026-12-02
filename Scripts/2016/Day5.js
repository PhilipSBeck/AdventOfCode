function Year2016Day5PartOne(value) {
    num = 0;
    password = "";
    while (password.length < 8) {
        let hash = MD5(value + num);
        let fiveZeros = true;
        for(let i = 0; i < 5; i++){
            if (hash[i] != 0){
                fiveZeros = false;
                break;
            }
        }
        if (fiveZeros){
            console.log("Found at " + num);
            password += hash[5];
        }
        num++;
    }
    return password;
}

function Year2016Day5PartTwo(value) {
    num = 0;
    password = ["-","-","-","-","-","-","-","-"];
    count = 0;
    while (count < 8) {
        let hash = MD5(value + num);
        let fiveZeros = true;
        for(let i = 0; i < 5; i++){
            if (hash[i] != 0){
                fiveZeros = false;
                break;
            }
        }
        if (fiveZeros){
            console.log("Found at " + num + " " + hash);
            let pos = parseInt(hash[5]);
            if (pos != NaN && pos < 8 && password[pos] == "-") {
                password[pos] = hash[6];
                console.log("New Password = " + password.join(""));
                count++;
            }
        }
        num++;
    }
    passwordString = password.join("")
    return passwordString;
}