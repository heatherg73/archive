// Step 1: Fill in these three consts by selecting the right nodes by their HTML ID's
const name = document.getElementById("name"); // Fill this in
const age = document.getElementById("age"); // Fill this in.
const dogYears = document.getElementById("dogyears"); // Fill this in.
// Step 2. Set the values.
name.textContent = "Heather";
age.textContent = "30";

// Step 3. Set the innerText
function showDogYears(age) {
  const numericAge = Number(age); // cast string → number
  const dogAge = numericAge * 7;
  dogYears.textContent = dogAge;
  return dogAge;
}

// Step 4. Set the parameter of showDogyears()
showDogYears(age.textContent);

// Step 5. Select all the .fake-input classes and give them the class of .real-input. This may take a little "googling" to find the solution, but that's half of what web development is all about.
const fakeInputs = document.querySelectorAll(".fake-input");
fakeInputs.forEach((node) => {
  node.classList.add("real-input");
});
