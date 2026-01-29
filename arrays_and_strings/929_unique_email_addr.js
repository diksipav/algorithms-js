// /**
//  * @param {string[]} emails
//  * @return {number}
//  */
// time: O(n*m), space: O(n*m)
function numUniqueEmails(emails) {
  let emailsFormatted = emails.map((email) => {
    const [firstPart, secondPart] = email.split("@");
    return [firstPart.split("+")[0].split(".").join(""), secondPart].join("@");
  });
  return new Set(emailsFormatted).size;
}

// function numUniqueEmails(emails) {
//   let formattedEmails = {};

//   for (let i = 0; i < emails.length; i++) {
//     let localName = "";
//     let domain = "";
//     let atFound = false;
//     let plusFound = false;

//     for (let j = 0; j < emails[i].length; j++) {
//       if (emails[i][j] == "@" && !atFound) {
//         atFound = true;
//       } else if (atFound) {
//         domain += emails[i][j];
//       } else if (emails[i][j] === "+") plusFound = true;
//       else if (emails[i][j] === ".") continue;
//       else if (!plusFound) localName += emails[i][j];
//     }

//     const fullEmail = localName + "@" + domain;
//     if (!formattedEmails[fullEmail]) formattedEmails[fullEmail] = true;
//   }

//   return Object.keys(formattedEmails).length;
// }

// tests
console.log(
  '["test.email+alex@leetcode.com","test.e.mail+bob.cathy@leetcode.com","testemail+david@lee.tcode.com"]',
  numUniqueEmails([
    "test.email+alex@leetcode.com",
    "test.e.mail+bob.cathy@leetcode.com",
    "testemail+david@lee.tcode.com",
  ]),
);

console.log(
  '["a@leetcode.com","b@leetcode.com","c@leetcode.com"]',
  numUniqueEmails(["a@leetcode.com", "b@leetcode.com", "c@leetcode.com"]),
);
