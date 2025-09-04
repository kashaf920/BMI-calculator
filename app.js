var weight =70
var height =1.76
var bmi = weight / (height * height)
console.log("bmi===>,bmi")
function bmiHandler(){
console.log("test")
var weight = document.getElementById("weight").value
var height = document.getElementById("height").value
var resultShow = document.getElementById("resultShow")
var bmi =weight /(height * height)
var result =bmi.toFixed(1)
console.log("result")
//  resultShow.innerHTML ="Good"
if (weight=="" ||height==""){
    alert("All fields are required")
    return
}
if (result <18.5){
resultShow.innerHTML = `your BMI is ${result} (underweight)`
resultShow.style.color="blue"
}
else if(result>=18.5 && result<=24.9){
    resultShow.innerHTML = `your BMI is ${result} (Healthy weight)`
    resultShow.style.color ="green"
}
else if (result >=25 && result<=29.9){
resultShow.innerHTML = `Your BMI is ${result} (over weight)`
    resultShow.style.color ="red"
}

else if(result >=30 && result <=39.9){

    resultShow.innerHTML =`Your BMI is  ${result} (obesity)`
    resultShow.style.color ="red"
}
else {
    resultShow.innerHTML =`Your BMI is ${result} (severe obesity)`
    resultShow.style.color ="red"
}
}