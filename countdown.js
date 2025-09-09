const endDate = " 21 August 2024 10:40 PM"

document.getElementById("end-date").innerText = endDate;
const inputs = document.querySelectorAll("input")

// const clock = () => {
//     
// }

function clock () {

    const end = new Date(endDate);
    const now = new Date()
    // console.log(end);
    // console.log(now);
    const diff = (end - now)/1000;

    if(diff<0) return;
    // console.log(diff);
    inputs[0].value = Math.floor(diff / 3600 / 24);
    inputs[1].value = Math.floor((diff/3600)%24);
    inputs[2].value = Math.floor((diff/60)%60);
    inputs[3].value = Math.floor((diff)%60);
    //conver into days...
    
}
//initial call
clock();

/**
 * 1 days = 24 hrs
 * 1hr = 60mins
 * 60mins = 3600sec
 */
setInterval(() => {
    clock()
}, 1000);