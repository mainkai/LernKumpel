// Each triple describes two neighbours and their sum.
function burgPuzzle(mode, limit, inverse, random) {
    var triangle = mode === 'triangle';
    var base = triangle ? 3 : 4;
    var sums = triangle ? [[0,1,3],[0,2,4],[1,2,5]] :
        [[0,1,4],[1,2,5],[2,3,6],[4,5,7],[5,6,8],[7,8,9]];
    var values;
    do {
        values = [];
        for (var i = 0; i < base; i++) values.push(random(Math.floor(limit / (triangle ? 2 : 5))));
        sums.forEach(function (s) { values.push(values[s[0]] + values[s[1]]); });
    } while (Math.max.apply(null, values) > limit || Math.max.apply(null, values) === 0);

    // A missing addend can always be recovered from two visible numbers.
    var steps = sums.map(function (s) { return [s[2], s[0], '+', s[1]]; });
    if (inverse && triangle) {
        var side = random(2);
        var pair = sums[side];
        var missing = random(1);
        steps = [[pair[missing], pair[2], '−', pair[1-missing]]].concat(
            steps.filter(function (s) { return s[0] !== pair[2]; }));
    } else if (inverse) {
        // Hide a base stone and the stone above it. Solve downwards from row three.
        steps = random(1) ? [[4,7,'−',5],[0,4,'−',1],[8,5,'+',6],[9,7,'+',8]] :
            [[6,8,'−',5],[3,6,'−',2],[7,4,'+',5],[9,7,'+',8]];
    }
    return { values:values, steps:steps };
}
