import {dimmingOpacity} from '../extension/model.js';

for (const [level, expected] of [[0, 0], [0.5, 102], [1, 204]]) {
    const actual = dimmingOpacity(level);
    if (actual !== expected)
        throw new Error(`Dimming at ${level}: expected ${expected}, got ${actual}`);
}

print('Opacity checks passed.');
