let birth = document.getElementById("birth-month");
let current = document.getElementById("current-month");
let result = document.getElementById("result");
function show(){
if(!birth.value || !current.value){
    alert('please fill all fields')
    return;
}

    
 let age = current.value - birth.value;
  result.style.display = "block";
    result.innerHTML = "Your age is " + age;
}