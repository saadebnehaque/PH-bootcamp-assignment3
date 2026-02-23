
//Problem-01: New Price for Eid Sale
function newPrice(currentPrice, discount) {
    if (typeof currentPrice !== 'number' || typeof discount !== 'number') {
        return "Invalid";
    }
    if (discount < 0 || discount > 100) {
        return "Invalid";
    }
    const discountRate = discount / 100;
    const discountAmmount = currentPrice * discountRate;
    let finalPrice = currentPrice - discountAmmount;
    finalPrice = finalPrice.toFixed(3);
    return finalPrice;
}

//Problem-02: OTP Validation for Zapshift
function validOtp(otp) {
    // Your code here
     if (typeof otp !== 'string') {
        return "Invalid";
    }
    if (otp.startsWith("ph-") && otp.length === 8) {
        return true;
    } else
        return false;
}

//Problem-03: BCS Final Score Calculator
function finalScore(omr) {
    if (typeof omr !== 'object') {
        return "Invalid";
    }
    const right = omr.right;
    const wrong = omr.wrong;
    const skip = omr.skip;
    if (typeof right !== 'number' || typeof wrong !== 'number' || typeof skip !== 'number') {
        return "Invalid";
    }
    if (right + wrong + skip !== 100) {
        return "Invalid";
    }
    const minusMark = wrong * .5;
    const score = right - minusMark;
    const roundScore = Math.round(score)
    return roundScore;

}

//Problem-04: Upcoming Gono Vote
function gonoVote(array) {
    //write your code here
    if (!Array.isArray(array)) {
        return "Invalid";
    }
    let haVote = 0;
    let naVote = 0;
    for (let vote of array) {
        if (vote === "ha") {
            haVote++;
        } else if (vote === "na") {
            naVote++;
        }
    }
    if (haVote > naVote) {
        return true;
    } else if (naVote > haVote) {
        return false;
    } else {
        return "equal";
    }
}

//Problem-05: Text Analyzer for an AI Company
function analyzeText(str) {
    if (typeof str !== 'string' || str.trim().length === 0) {
        return "Invalid";
    }


    const tokenCount = str.split(" ").join("").length;

    const words = str.split(" ");
    let longestWord = words[0];

    for (let i = 1; i < words.length; i++) {
        if (words[i].length > longestWord.length) {
            longestWord = words[i];
        }
    }

    return {
        longwords: longestWord,
        token: tokenCount
    }
}
