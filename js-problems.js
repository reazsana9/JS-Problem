// problem 00
function add(a, b) {
  const sum = a + b;
  return sum;
}

// problem 01

function newPrice(currentPrice, discount) {
  if (
    typeof currentPrice === "number" &&
    typeof discount === "number" &&
    discount > 0 &&
    discount <= 100
  ) {
    const discountPrice = (currentPrice * discount) / 100;
    const finalPrice = currentPrice - discountPrice;
    return finalPrice.toFixed(3);
  } else {
    return "Invalid";
  }
}

// problem 02
function validOtp(otp) {
  if (typeof otp === "string") {
    if (otp.startsWith("ph-") && otp.length === 8) {
      return true;
    }
    return false;
  } else {
    return "Invalid";
  }
}

// problem 03

function finalScore(omr) {
  if (typeof omr === "object" && !Array.isArray(omr)) {
    const right = omr.right;
    const wrong = omr.wrong;
    const skip = omr.skip;
    const allSum = right + wrong + skip;
    const finalScorePoint = Math.round(right - wrong / 2);
    if (allSum === 100) {
      return finalScorePoint;
    } else {
      return "Invalid";
    }
  } else {
    return "Invalid";
  }
}

// problem 04
function gonoVote(array) {
  const ha = [];
  const na = [];
  if (Array.isArray(array)) {
    for (const yesOrNo of array) {
      if (yesOrNo === "ha") {
        ha.push(yesOrNo);
      } else {
        na.push(yesOrNo);
      }
    }

    if (ha.length > na.length) {
      return true;
    } else if (ha.length === na.length) {
      return "equal";
    } else {
      return false;
    }
  } else {
    return "Invalid";
  }
}

// problem 05

function analyzeText(str) {
  const obj = {};

  if (
    typeof str === "string" &&
    str !== "" &&
    str !== " " &&
    typeof srt !== "number"
  ) {
    const longWords = str.split(" ");
    const joinStr = longWords.join("");

    let longWord = longWords[0];

    for (const singleWord of longWords) {
      if (longWord.length < singleWord.length) {
        longWord = singleWord;
      }
    }

    const longwords = longWord;
    const token = joinStr.length;
    return {
      longwords: longwords,
      token: token,
    };
  } else {
    return "Invalid";
  }
}
