export function KnightMoves(from, to){
const possibleMoves = [
    [1, 2],
    [2, 1],
    [2,-1],
    [1,-2],
    [-1,-2],
    [-2,-1],
    [-2, 1],
    [-1, 2]
] 
const fromStr = from.join()
let sum
const visited = new Set([fromStr])
const queue = [from]
}
while(queue.length !== 0){
const currentPosition = queue.shift()
 const currentPositionStr = currentPosition.join()
 const moves = []
 if(!visited.has(currentPositionStr)){
 visited.add(currentPositionStr)
 }
 for(const move of possibleMoves){
    
sum =  [currentPosition[0] + move[0], currentPosition[1] + move[1]]
if(sum[0] <= 7 && sum[0] >= 0 && sum[1] <= 7 && sum[1] >= 0 ){
    moves.push(sum)
}
 if(currentPosition === to){

 }
 for(const coords of moves){
queue.push(coords)
 }

}
return moves
}
console.log(KnightMoves([0,0],[6,5]))


