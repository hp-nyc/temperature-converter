function convertToCelsius(Fahrenheit) {
  let Celsius = (Fahrenheit - 32) / 1.8;
  return Celsius;
}

// console.log(convertToCelsius(150));

function describeTemperature(Fahrenheit) {
  const Celsius = convertToCelsius(Fahrenheit);
  let description = ``;
  if (Celsius < 0) {
    description = `very cold`;
  } else if (Celsius < 20) {
    description = `cold`;
  } else if (Celsius < 30) {
    description = `warm`;
  } else if (Celsius < 40) {
    description = `hot`;
  } else {
    description = `very hot`;
  }
  return description;
}

// console.log(describeTemperature(150));

const temperature = prompt(`What is the temperature in Fahrenheit?`);

const numberTemperature = Number(temperature);

const promptToCelsius = convertToCelsius(numberTemperature).toFixed(2);

const promptToDescription = describeTemperature(numberTemperature);

const reply = `${numberTemperature} Fahrenheit is equivalent to ${promptToCelsius} Celsius, which is ${promptToDescription}.`;

console.log(reply);
