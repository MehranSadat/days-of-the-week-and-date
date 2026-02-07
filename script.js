let dayDom = document.querySelector('#day')
let dateDom = document.querySelector('#date')
let systemDate = new Date()
console.log(systemDate);
let day = systemDate.getDay()
console.log(day);
let nDate = systemDate.toLocaleString()
console.log(nDate);

switch(day){
    case 0:
        day = 'Sunday'
        break
    case 1:
        day = 'Monday'
        break
    case 2:
        day = 'Tuesday'
        break
    case 3:
        day = "Wednesday"
        break
    case  4:
        day = 'Thrsday'
        break
    case 5:
        day = 'Friday'
        break
    case 7:
        day = 'Saturday'

}

dayDom.innerHTML=day
dateDom.innerHTML=nDate
