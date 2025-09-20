function ageCalculate() {
  var input = document.getElementById("userInp");
  console.log("input ==>", input.value);
  var currentDate = new Date();
  var dob = new Date(input.value);
  var age = currentDate.getFullYear() - dob.getFullYear();
  var output = document.getElementById("output");
  output.innerText = "You are " + age + " years old!";
}