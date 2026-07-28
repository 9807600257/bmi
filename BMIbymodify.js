document.getElementById("calcBMI").addEventListener("click",function(event){
    event.preventDefault();
    let wt=document.getElementById("weight").value;
    let ht=document.getElementById("height").value;

    let bmi=wt/(ht*ht);
     let description="";
if(isNaN(ht)||isNaN(wt)|| ht< 0 ||wt<0){
    alert("Invalid input ! please enter a valid input for BMI")
}else{
    if(bmi>=30){
        description=" obese";
}else if(bmi>=25) {
description="Overweight";
}else if(bmi>=18.5){
    description="Normal weight"
}else if(bmi<18){
    description="Underweight";
}
alert("your Bmi is" + bmi + "with "+ description);
}
})