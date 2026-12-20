(() => {
    function init() {
      const svg = document.getElementById('a2-scene');
      const widthSlider = document.getElementById('a2-widthSlider');
      const dispSlider = document.getElementById('a2-dispSlider');
      const blastToggle = document.getElementById('a2-blastToggle');
      const widthOut = document.getElementById('a2-widthOut');
      const dispOut = document.getElementById('a2-dispOut');
      if (!svg) return;

      const WIDTHS = [
        { ft: 60, stripes: 4, px: 104 },
        { ft: 75, stripes: 6, px: 126 },
        { ft: 100, stripes: 8, px: 152 },
        { ft: 150, stripes: 12, px: 196 },
        { ft: 200, stripes: 16, px: 236 }
      ];

      function el(tag, attrs = {}) {
        const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
        for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
        return node;
      }

      function render() {
        svg.innerHTML = '';
        const cfg = WIDTHS[Number(widthSlider.value)];
        const dispPx = Number(dispSlider.value);
        const showBlast = blastToggle.checked;

        widthOut.textContent = `${cfg.ft} ft · ${cfg.stripes} stripes`;
        dispOut.textContent = `${dispPx * 4} ft`;

        const cx = 180;
        const rwLeft = cx - cfg.px / 2;
        const rwBottom = showBlast ? 360 : 410;

        if (showBlast) {
          svg.appendChild(el('rect', {
            x: rwLeft, y: rwBottom, width: cfg.px, height: 80, fill: '#000000'
          }));
          for (let y = rwBottom + 10; y < rwBottom + 60; y += 22) {
            svg.appendChild(el('polyline', {
              points: `${rwLeft + 10},${y + 18} ${cx},${y} ${rwLeft + cfg.px - 10},${y + 18}`,
              fill: 'none', stroke: '#facc15', 'stroke-width': 4
            }));
          }
        }

        svg.appendChild(el('rect', {
          x: rwLeft, y: 1, width: cfg.px, height: rwBottom - 10, fill: '#000000'
        }));
        svg.appendChild(el('line', { x1: rwLeft + 4, y1: 1, x2: rwLeft + 4, y2: rwBottom, stroke: '#f8fafc', 'stroke-width': 2.5 }));
        svg.appendChild(el('line', { x1: rwLeft + cfg.px - 4, y1: 1, x2: rwLeft + cfg.px - 4, y2: rwBottom, stroke: '#f8fafc', 'stroke-width': 2.5 }));

        const thresholdY = rwBottom - dispPx;

        if (dispPx > 0) {
          for (let y = rwBottom - 18; y > thresholdY + 14; y -= 34) {
            svg.appendChild(el('line', { x1: cx, y1: y + 10, x2: cx, y2: y - 10, stroke: '#f8fafc', 'stroke-width': 3 }));
            svg.appendChild(el('polygon', {
              points: `${cx},${y - 16} ${cx - 8},${y - 4} ${cx + 8},${y - 4}`,
              fill: '#f8fafc'
            }));
          }
        }

        svg.appendChild(el('rect', {
          x: rwLeft, y: thresholdY - 6, width: cfg.px, height: 8, fill: '#f8fafc'
        }));

        const usableW = cfg.px - 20;
        const half = cfg.stripes / 2;
        const unit = usableW / (cfg.stripes + (cfg.stripes - 1) * 0.6 + 0.6);
        const stripeW = unit;
        const gap = unit * 0.6;
        const stripeLen = 58;
        const startY = thresholdY - 14 - stripeLen;

        for (let i = 0; i < half; i++) {
          const offset = gap + i * (stripeW + gap);
          svg.appendChild(el('rect', { x: cx + offset, y: startY, width: stripeW, height: stripeLen, fill: '#f8fafc' }));
          svg.appendChild(el('rect', { x: cx - offset - stripeW, y: startY, width: stripeW, height: stripeLen, fill: '#f8fafc' }));
        }

        const num = el('text', {
          x: cx, y: startY - 34, fill: '#f8fafc', 'font-size': 42, 'font-weight': 800,
          'text-anchor': 'middle', 'dominant-baseline': 'middle'
        });
        num.textContent = '27';
        svg.appendChild(num);

        for (let y = startY - 76; y > 16; y -= 44) {
          svg.appendChild(el('rect', { x: cx - 2, y: y - 24, width: 4, height: 24, fill: '#f8fafc' }));
        }
      }

      widthSlider.addEventListener('input', render);
      dispSlider.addEventListener('input', render);
      blastToggle.addEventListener('change', render);
      render();
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  })();