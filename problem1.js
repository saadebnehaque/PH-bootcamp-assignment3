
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
