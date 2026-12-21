function convertToKgs(lbs) {
  const kgs = (lbs * 0.453592).toFixed(2);

  const poundUnit = lbs == 1 ? "pound" : "pounds";

  const kgUnit = Number(kgs) == 1 ? "kilogram" : "kilograms";

  return `${lbs} ${poundUnit} equals ${kgs} ${kgUnit}.`;
}
