const width = 100;
const height = 100;
const radius = 50;

const svg = d3.select("#circle-container")
    .append("svg")
    .attr("width", width)
    .attr("height", height);

svg.append("line")
    .attr("x1", 0)
    .attr("y1", height / 2)
    .attr("x2", width)
    .attr("y2", height / 2)
    .attr("stroke", "black")
    .attr("stroke-width", 1);

svg.append("line")
    .attr("x1", width / 2)
    .attr("y1", 0)
    .attr("x2", width / 2)
    .attr("y2", height)
    .attr("stroke", "black")
    .attr("stroke-width", 1);

svg.append("circle")
    .attr("cx", width / 2)
    .attr("cy", height / 2)
    .attr("r", radius)
    .attr("fill", "grey");
