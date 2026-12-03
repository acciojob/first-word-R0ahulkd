function firstWord(s) {
  // your code here
	if (s == "") {
		return "";
	}
	let str = s.trim();

	let words = str.split(" ");
	return words[0];
}

// Do not change the code below

// const s = prompt("Enter String:");
// alert(firstWord(s));