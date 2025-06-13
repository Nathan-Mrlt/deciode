export function formatDate(dateToFormat) {
  const date = new Date(dateToFormat);

  const day = date.getDate();
  const monthNumber = date.getMonth();
  let month;
  const year = date.getFullYear();

  switch (monthNumber) {
    case 0:
      month = "janvier";
      break;
    case 1:
      month = "février";
      break;
    case 2:
      month = "mars";
      break;
    case 3:
      month = "avril";
      break;
    case 4:
      month = "mai";
      break;
    case 5:
      month = "juin";
      break;
    case 6:
      month = "juillet";
      break;
    case 7:
      month = "août";
      break;
    case 8:
      month = "septembre";
      break;
    case 9:
      month = "octobre";
      break;
    case 10:
      month = "novembre";
      break;
    case 11:
      month = "décembre";
  }

  return `${day} ${month} ${year}`;
}
