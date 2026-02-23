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
console.log(finalScore({ "right": 67, "wrong": 23, "skip": 10 }))
