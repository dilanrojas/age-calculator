const btnElement = document.getElementById("btn");
const birthdayElement = document.getElementById("birthday");
const resultElement = document.getElementById("result");

btnElement.addEventListener("click", calculateAge);

function getAge(birthdayValue) {
  const currentDate = new Date(); // 08/31/2026
  const birthdayDate = new Date(birthdayValue); // 02/11/2006

  let age = currentDate.getFullYear() - birthdayDate.getFullYear() // 2026 - 2006 = 20;
  const month = currentDate.getMonth() - birthdayDate.getMonth() // 08 - 02 = 6;

  if (
    month < 0 || // 6 < 0 <-- False
    (month === 0 && currentDate.getDate() < birthdayDate.getDate()) // 31 < 11 <-- False
  ) {
    age--;
  }

  return age;
}

function calculateAge() {
  const birthdayValue = birthdayElement.value;
  if (birthdayValue === "") {
    resultElement.innerText = "Please enter your birthday";
  } else {
    const age = getAge(birthdayValue);

    const ageMessage = `You're ${age} years old! 🎉`;
    const birthdayMessage = `Not born yet! 👶`;

    resultElement.innerText = age >= 0 ? ageMessage : birthdayMessage;
  }
}
