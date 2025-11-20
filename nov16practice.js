const browserVersion="Chrome";
function getBrowserVersion() {
if (browserVersion==="Chrome") {
    let browserVersion="Latest chrome update"
    console.log(browserVersion);    
}    
}
getBrowserVersion();

function launchBrowser(browsername) {
    if (browsername==="chrome") {
        console.log("Your Browser is "+ browsername);
    }
    else if(browsername==="edge"){
        console.log("Your Browser is "+ browsername);      
    }
}
launchBrowser("chrome");

function runTests(testtype){
switch (testtype) {
    case "Smoke":
        console.log("Smoke Test is completed");        
        break;
    case "Sanity":
        console.log("Smoke Test is Sanity");
        break;
    case "Regression":
        console.log("Regression test is completed");
        break;
    default: 
        console.log("Default test is completed");
        break;
}
}
runTests("Sanity");