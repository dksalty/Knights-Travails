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
  if (fromStr === toStr) {
    return [from];
  }
  const path = [];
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
  let current = toStr;
  while (current !== fromStr) {
    path.push(current);
    current = parentMap.get(current);
  }
  path.push(fromStr);
  const stringToNumbers = path.map((item) => item.split(",").map(Number));
  const shortestPath = stringToNumbers.reverse();
  const pathFormatted = shortestPath
    .map((inner) => `[${inner.join(", ")}]`)
    .join(" ");
  return `You made it in ${stringToNumbers.length - 1} moves! Here's your path: ${pathFormatted}`;
}
console.log(KnightMoves([0, 0], [7, 7]));
