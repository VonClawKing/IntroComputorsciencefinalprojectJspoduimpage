// Getters 
// storage gets 
let stringfromlocal = localStorage.getItem("localstoragestring");
console.log(stringfromlocal);
// input gets
let score = document.getElementById("score");
let names = document.getElementById("playername");
// element gets (other than inputs)
let scoreboardptag = document.getElementById("scoreboardtext");

//  Seters / deffiners 
// deffines newplayerdata
let newplayerdata = "";

function getandcombinevalues() {

    // Get the values of the DOM
    let scorefromhtml = score.value;
    let namefromhtml = names.value;
    //(ASK IF I NEED) let scoreboardptag = document.getElementById("scoreboardtext");
    let scoreboardptag = document.getElementById("scoreboardtext");
 

    // PRINTS VALUES
    console.log("playername = " + scorefromhtml);
    console.log("score = " + namefromhtml);


    // Ask Mr. Spare if newplayerdata can be done with a just let and then combine
    // Combines names + score into a single string that follows this format: Name-Score 
    newplayerdata = namefromhtml + "-" + scorefromhtml;
        // PRINT newplayerdata
        console.log("newplayerdata = " + newplayerdata);


    // Creates a new <p> element
    let newptag = document.createElement("p");
    // Adds it to the scoreboard area
    document.getElementById("scoreboarddiv").appendChild(newptag);
    // Sets newptags text to newplayerdata.
    newptag.innerHTML = newplayerdata;

    // Clear the form inputs after each submission.
    scorefromhtml = ""
    namefromhtml = ""

}

function saveallvalues() {
    // Saves newplayerdata
        // gets newplayerdata and Delineates with \n 
        // Ask Mr. Spare if changes happen outside of the function to
        newplayerdatainsaveallvaluesfunction = newplayerdata + "\n"


    if (localStorage.getItem("localstoragestring") != null) {

        // Saves (newplayerdata + "\n") to localStorage
        localStorage.setItem("localstoragestring", newplayerdatainsaveallvaluesfunction);

        // PRINTS localstoragestring after storing
        console.log(localStorage.getItem("localstoragestring"));

    }

    else {
        newplayerdata = localStorage.getItem("localstoragestring") + newplayerdata
    }
}

//Load button
function loadallvalues() {
    let scorefromhtml = score.value;
    let namefromhtml = names.value;

    newdata = scorefromhtml + namefromhtml

    let current_userdata = ""
    let newptag = ""

    if (localStorage.getItem("localstoragestring") != null) {

        newplayerdata = localStorage.getItem("localstoragestring");

        // Creates a new <p> element, sets its text to that string.
        newptag = document.createElement("p");
        // Adds it to the scoreboard area
        document.getElementById("loadedscores").appendChild(newptag);
        // Adds the new record to a string variable that keeps all the player data.
        newptag.innerHTML = newplayerdata;
        // Get values from button
        console.log("newnewplayerdata var = " + newplayerdata);
    }

    else {
        alert("DATANOTAVAILABLE")
    }

localStorage.setItem("userdata", current_userdata + newdata + "\n");

}
 


// Sets localstoragestring to null
function clearallvalues() {
    console.log("You have cleared your values");
    localStorage.setItem("localstoragestring", null);

}



// Add event listeners
document.getElementById("submitbutton").addEventListener("click", getandcombinevalues);
// 
document.getElementById("clearbutton").addEventListener("click", clearallvalues);
//
document.getElementById("savebutton").addEventListener("click", saveallvalues);
// 
document.getElementById("loadbutton").addEventListener("click", loadallvalues);


// for (i = 0, i > newplayerdatalist, i++) {
    // console.log(newplayerdata[i])
    // 
    // 
    // 
    // }


