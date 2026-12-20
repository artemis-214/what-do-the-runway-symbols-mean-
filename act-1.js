const svg = document.getElementById('compass');
const ticks = document.getElementById('ticks');
const runw = document.getElementById('runway');
const hdgOut = document.getElementById('hdgOut');
const rwyOut = document.getElementById('rwyOut');
const labA =  document.getElementById('labelA');
const labB = document.getElementById('labelB');

let heading = 90; // init
let drag = false;

for (let d=0; d<360;d+=10) {
    const rad = (d-90)*Math.PI/180;
    const major = d%30 === 0;
    const r1 = major ? 170 : 180;
    const r2 = 190

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', Math.cos(rad) * r1);
    line.setAttribute('y1', Math.sin(rad) * r1);
    line.setAttribute('x2', Math.cos(rad) * r2);
    line.setAttribute('y2', Math.sin(rad) * r2);
    line.setAttribute('stroke', major ? '#00000f' : '#000000');
    line.setAttribute('stroke-width', major ? '2' : '1');
    ticks.appendChild(line);

    if (d % 90 === 0) {
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        const tr = 150;
        text.setAttribute('x', Math.cos(rad) * tr);
        text.setAttribute('y', Math.sin(rad) * tr);
        text.setAttribute('fill', '#ef4444');
        text.setAttribute('font-size', '28');
        text.setAttribute('font-weight', '1000');
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('dominant-baseline', 'middle');
        text.textContent = { 0: 'N', 90: 'E', 180: 'S', 270: 'W' }[d];
        ticks.appendChild(text);
    }
}

function headingToDesignator(deg) {
let num = Math.round(deg / 10) % 36;
if (num === 0) num = 36;
return String(num).padStart(2, '0');
}

function render() {
const endA = headingToDesignator(heading);
const endB = headingToDesignator((heading + 180) % 360);
runw.setAttribute('transform', `rotate(${heading})`);
labA.textContent = endA;
labB.textContent = endB;
hdgOut.textContent = String(Math.round(heading) % 360).padStart(3, '0') + '°';
rwyOut.textContent = `${endA} / ${endB}`;
}

function updateFromPointer(e) {
const rect = svg.getBoundingClientRect();
const cx = rect.left + rect.width / 2;
const cy = rect.top + rect.height / 2;
const angle = Math.atan2(e.clientY - cy, e.clientX - cx) * (180 / Math.PI) + 90;
heading = (angle + 360) % 360;
render();
}

svg.addEventListener('pointerdown', (e) => {
drag = true;
svg.setPointerCapture(e.pointerId);
updateFromPointer(e);
});
svg.addEventListener('pointermove', (e) => {
if (drag) updateFromPointer(e);
});
svg.addEventListener('pointerup', () => drag = false);
svg.addEventListener('pointercancel', () => drag = false);

render();