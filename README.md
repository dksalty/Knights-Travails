# Knight Travails

A JavaScript implementation of a knight's shortest-path movement on a standard 8×8 chessboard.

This project finds the shortest possible sequence of knight moves between a starting coordinate and a destination coordinate using **Breadth-First Search (BFS)**.

## Features

- Calculates all eight possible knight moves.
- Checks board boundaries to prevent invalid positions.
- Uses a queue to implement BFS.
- Uses a Set to track visited positions and prevent revisiting squares.
- Uses a Map to record parent positions and reconstruct the shortest path.
- Returns the shortest path, including the starting and ending coordinates.
- Handles the case where the starting and ending positions are identical.

## Concepts Practiced

- Breadth-First Search (BFS)
- Graph traversal and shortest-path algorithms
- JavaScript arrays, Sets, and Maps
- Queues and loops
- Coordinate manipulation
- Path reconstruction

## Example

```js
KnightMoves([0, 0], [6, 5]);

// Output:
// You made it in 5 moves! Here's your path:
// [0, 0] [1, 2] [2, 4] [3, 6] [5, 7] [6, 5]
```

## How It Works

1. Generates the eight possible moves a knight can make.
2. Uses BFS to explore valid board positions, starting from the given coordinate.
3. Tracks visited positions to avoid unnecessary revisits.
4. Records each position's parent in a Map.
5. Stops searching when the destination is first discovered.
6. Reconstructs the shortest path by following parent relationships backward.
7. Reverses and formats the path for the final output.

## Assignment

Part of [The Odin Project – JavaScript Course](https://www.theodinproject.com/lessons/javascript-knights-travails).
