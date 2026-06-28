function findUniq(arr) {
  let bank = {}
  // Count the numbers
  for (let num of arr){
    if (num in bank){
      bank[num] += 1;
    } else {
      bank[num] = 1;
    }
  }
  // Check for number that appeared only once
  for (const key of Object.keys(bank)){
    if (bank[key] == 1){
      return Number(key);
    }
  }
}
