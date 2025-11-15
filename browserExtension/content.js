// import {BASE_URL} from "./config.js";
const BASE_URL = "https://finch-new-totally.ngrok-free.app";

async function main(){
    let candidateInfo = getCandidateInfo();
    console.log("Candidate Info:", candidateInfo);
    await sendDataToLLM(candidateInfo);
}

function getCandidateInfo(){
    let sectionList = document.querySelectorAll('.pv-profile-card');
    let parsedExperience = [];
    sectionList.forEach( (element) => {
        let content = element.children[1].innerText
        content = content.split("\n")[0];
        
        if (content !== "Experiencia" ){return;}

        let experiencesList = element.children[element.children.length -1].children[0].children;
        //experiencesList[0].children[0].children[1].children[0]. //header de la xp laboral
        for (let expElement of experiencesList){
            let multiPositionExp = expElement.children[0].children[1].children[0].children[0].children.length <= 3;
            let companyName;
            let longevity;
            let location;
            let positionName;
            let contractType;
            let innerLongevity;
            let innerLocation;
            let jobdesc;
            if (multiPositionExp){
                companyName = expElement.children[0].children[1].children[0].children[0].children[0].innerText.split("\n")[0];
                contractType = expElement.children[0].children[1].children[0].children[0].children[1].innerText.split("\n")[0].split(" · ")[0];
                location = expElement.children[0].children[1].children[0].children[0].children[2].innerText.split("\n")[0];

                let innerExperiencesList = experiencesList[0].children[0].children[1].children[1].children[0].children // lista de las xps
                for (let jobPosition of innerExperiencesList){
                    let innerInfo = jobPosition.children[1].children[1].children[0].children[0]
                    positionName = innerInfo.children[0].children[0].innerText.split("\n")[0];
                    innerLongevity = innerInfo.children[1].children[0].innerText;
                    innerLocation = innerInfo.children[2] ? innerInfo.children[2].children[0].innerText : "";
                    jobdesc = jobPosition.children[1].children[1].children[1].children[0].children[0].children[0].children[0].children[0].children[0].children[0].children[0].children[0].children[0].innerText
                    parsedExperience.push({
                        companyName : companyName,
                        contractType : contractType,
                        positionName : positionName,
                        longevity : innerLongevity,
                        location : innerLocation,
                        description : jobdesc
                    });
                }
            }else{
                let innerInfo = expElement.children[0].children[1].children[0].children[0]
                positionName = innerInfo.children[0].innerText.split("\n")[0];
                companyName = innerInfo.children[1].innerText.split("\n")[0].split(" · ")[0];
                contractType = innerInfo.children[1].innerText.split("\n")[0].split(" · ")[1];
                longevity = innerInfo.children[2].innerText.split("\n")[0];
                location = innerInfo.children[3] ? innerInfo.children[3].innerText.split("\n")[0]: "";
                jobdesc = experiencesList[1].children[0].children[1].children[1].children[0].children[0].innerText;
                parsedExperience.push({
                    companyName : companyName,
                    contractType : contractType,
                    positionName : positionName,
                    longevity : longevity,
                    location : location,
                    description : jobdesc
                });
            }

            
        }
        console.log("Experiencias parseadas => ",parsedExperience);
    });

    return parsedExperience;
}

async function sendDataToLLM(candidateInfo){
    const res = await fetch(BASE_URL+"/candidate-info", {
        method: "POST",
        headers: {
        "Content-Type": "application/json"
        },
        body: JSON.stringify({experiences: candidateInfo})
    });

    const data = await res.json();
    console.log("Response from backend:", data);
}

chrome.runtime.onMessage.addListener((msg) => {
    main();
});
