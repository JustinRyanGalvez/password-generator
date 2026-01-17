function getPasswordLength() {
  const length = document.getElementById("length");
  const passwordLength = Number(length.value);
  if (!passwordLength) return alert("Input is invalid.");
  if (passwordLength > 100)
    return alert(
      "You got bigger issues if you need a password with more than 100 characters..."
    );
  return Number(length.value);
}

function getCheckBoxes() {
  // This is the idea, but we want to make this more dynamic in case we add new checkboxes
  //   const lowercase = document.getElementById("lowercase");
  //   const lower = lowercase.value;

  //   const uppercase = document.getElementById("uppercase");
  //   const upper = uppercase.value;

  //   const specialChar = document.getElementById("specialchar");
  //   const special = specialChar.value;

  //   const numbers = document.getElementById("numbers");
  //   const num = num.value;

  const ids = ["lowercase", "uppercase", "specialchars", "numbers"];
  const properties = {};
  for (const id of ids) {
    //This line is optional but looks cleaner vvvvv
    const elements = document.getElementById(id);
    properties[id] = elements.checked;
  }

  return properties;
}

//Can create function for each, but unique way to write same thing to grab all chars in one function
//The reason it is defaulted to true is in case the user does not specify a criteria it automatically pulls lowercase as the only option
function getChars(lowercase = true) {
  //Think of this as an if statement, if true start = 97, else start at 65
  const start = lowercase ? 97 : 65;
  let chars = [];

  for (let i = start; i < start + 26; i++) {
    //This grabs the ASCII values of uppercase or lowercase letters and pushes them into an array
    chars.push(String.fromCharCode(i));
  }

  return chars;
}

// function getUpperCaseChars() {
//   const a = 65;
//   let chars = [];

//   for (i = a; i < a + 26; i++) {
//     chars.push(String.fromCharCode(i));
//   }

//   return chars;
// }

//We don’t add a parameter to getNumbers() because it always returns the same list—digits 0 through 9—so it doesn’t need extra information.
function getNumbers() {
  let nums = [];
  for (let i = 0; i < 10; i++) {
    nums.push(i);
  }

  return nums;
}

//These do not need to be reran and therefore can be placed in the global scope
const lowercase = getChars(true);
const uppercase = getChars(false);
const numbers = getNumbers();
const special = ["!", "@", "#", "$", "-", "_", "(", ")", "*", "&", "%"];

let randNum = (min, max) => Math.floor(Math.random() * (max - min)) + min;

function generatePassword() {
  const length = getPasswordLength();
  const properties = getCheckBoxes();

  //Creating array with all possible chars we can pull our random password from dependent on checkboxes selected
  const characters = [];
  //Doing this without the "..." will create nested arrays instead of copying over the values from the array itself. Can do without elipses but needs the .flat code below
  if (properties.lowercase) characters.push(...lowercase);
  if (properties.uppercase) characters.push(...uppercase);
  if (properties.specialchars) characters.push(...special);
  if (properties.numbers) characters.push(...numbers);

  if (characters.length === 0) {
    return alert("You must select at least one set of characters");
  }
  //When pushing chars into characters, it adds a new aray. The code below "flattens" them into 1 surface level array [lowercase, uppercase, etc.] instead of chars = [[lowercase], [uppercase], etc]

  // const flattenArray = characters.flat(1);
  // console.log(flattenArray);
  // console.log(flattenArray.length);
  let password = [];

  for (i = 0; i < length; i++) {
    const random = randNum(0, characters.length);
    const randomChar = characters[random];
    password.push(randomChar);
  }

  //Makes password into a string to take out commas since password is an array
  const passwordString = password.join("");

  document.getElementById("hooray").innerHTML =
    "<p><strong> Success! Here is your generated password: </strong></p>";

  document.getElementById("password").innerHTML = passwordString;
}

function copyToClipboard() {
  //Grabs password
  const copyText = document.getElementById("password").innerHTML;

  //Alert if generated password is empty
  if (!copyText) return alert("Nothing to copy!");

  //Copies to clipboard
  navigator.clipboard.writeText(copyText);

  alert("Copied the text: " + copyText);
}
