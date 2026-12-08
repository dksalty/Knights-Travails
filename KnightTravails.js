export function KnightMoves(from, to) {
  const possibleMoves = [
    [1, 2],
    [2, 1],
    [2, -1],
    [1, -2],
    [-1, -2],
    [-2, -1],
    [-2, 1],
    [-1, 2],
  ];
  const fromStr = from.join();
  const toStr = to.join();
  let sum;

  const visited = new Set([fromStr]);
  const queue = [from];
  const parentMap = new Map();
  while (queue.length !== 0) {
    const currentPosition = queue.shift();
    const currentPosStr = currentPosition.join();
    let found;
    for (const move of possibleMoves) {
      sum = [currentPosition[0] + move[0], currentPosition[1] + move[1]];
      if (sum[0] <= 7 && sum[0] >= 0 && sum[1] <= 7 && sum[1] >= 0) {
        const sumStr = sum.join();
        if (!visited.has(sumStr)) {
          visited.add(sumStr);
          parentMap.set(sumStr, currentPosStr);
          if (sumStr === toStr) {
            found = true;
            break;
          }
          queue.push(sum);
        }
      }
    }
    if (found) {
      break;
    }
  }

  
  return parentMap.get(toStr);
}
console.log(KnightMoves([0, 0], [6, 5]));
