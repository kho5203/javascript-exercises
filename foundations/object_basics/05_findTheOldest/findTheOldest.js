const getAge = function (birth, death) {
  if (!death) {
    death = new Date().getFullYear();
  }
  return death - birth;
};

const findTheOldest = function (people) {
  const ordered = people.reduce((personOne, personTwo) => {
    const personOneAge = getAge(personOne.yearOfBirth, personOne.yearOfDeath);
    const personTwoAge = getAge(personTwo.yearOfBirth, personTwo.yearOfDeath);
    if (personOneAge > personTwoAge) {
      return personOne;
    } else {
      return personTwo;
    }
  });
  return ordered;
};
// Do not edit below this line
module.exports = findTheOldest;
