// this is my logic which is wrong but i will fix it later
// console.log("sohail Khan");
// const button = document.querySelector("button");
// const weight = document.getElementById("weight");
// const height = document.getElementById("height");

// button.addEventListener("click", () => {
//   const Weight = weight.value;
//   const Height = height.value;
//   const BMI= weight.value/(height.value*height.value);
//   console.log(BMI);
//   const result = document.getElementById("results");


// }

// )
// teacher logic

const form = document.querySelector("form");
// this usecase will give you empty
// const height = document.querySelector("#height").value;

form.addEventListener('submit',(e)=>{
  e.preventDefault()

  const weight= parseInt(document.querySelector('#weight').value)
  const height = parseInt(document.querySelector('#height').value)
  const result= document.querySelector('#results')

if(height===" "|| height<0 || isNaN(height)){
  result.innerHTML= 'plz give  a valid inputs $(height)';
}else if(weight===" "|| weight<0 || isNaN(weight)){
  result.innerHTML= 'plz give  a valid inputs $(weight)';
}else {
    const bmi = (weight / ((height * height) / 10000)).toFixed(2);
    //show the result
    results.innerHTML = `<span>${bmi}</span>`;

}
});
