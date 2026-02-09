function getCombinedText() {
  const name = document.getElementById("fullName").value.toUpperCase();
  const year = document.getElementById("yearLevel").value;
  const course = document.getElementById("course").value.toUpperCase();

  return `${name} | ${year} | ${course}`;
}

function validateInputs(year, key) {
  if (year < 1 || year > 4) {
    alert("Year Level must be between 1 and 4.");
    return false;
  }

  if (key < 1 || key > 25) {
    alert("Key N must be between 1 and 25.");
    return false;
  }

  return true;
}

function caesarCipher(text, shift) {
  let result = "";

  for (let i = 0; i < text.length; i++) {
    let charCode = text.charCodeAt(i);

    if (charCode >= 65 && charCode <= 90) {
      let encryptedChar = ((charCode - 65 + shift) % 26) + 65;
      result += String.fromCharCode(encryptedChar);
    } else {
      result += text[i];
    }
  }

  return result;
}

function encryptText() {
  const year = parseInt(document.getElementById("yearLevel").value);
  const key = parseInt(document.getElementById("key").value);
  const plainText = getCombinedText();

  if (!validateInputs(year, key)) return;

  document.getElementById("plaintext").textContent = plainText;
  document.getElementById("result").textContent = caesarCipher(plainText, key);
}

function decryptText() {
  const key = parseInt(document.getElementById("key").value);
  const cipherText = document.getElementById("result").textContent;

  if (key < 1 || key > 25) {
    alert("Key N must be between 1 and 25.");
    return;
  }

  document.getElementById("plaintext").textContent = cipherText;
  document.getElementById("result").textContent = caesarCipher(cipherText, 26 - key);
}
