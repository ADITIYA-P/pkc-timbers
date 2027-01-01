document.addEventListener('DOMContentLoaded', () => {
  const materialDropdown = document.getElementById('estimator-material');
  if (!materialDropdown) return; // page has no estimator widget

  const slider1 = document.getElementById('estimator-val-1');
  const slider2 = document.getElementById('estimator-val-2');
  const slider1Title = document.getElementById('slider-1-title');
  const slider2Title = document.getElementById('slider-2-title');
  const slider1Bubble = document.getElementById('slider-1-val-bubble');
  const slider2Bubble = document.getElementById('slider-2-val-bubble');
  const outputNumber = document.getElementById('estimator-output');
  const outputDescription = document.getElementById('estimator-description');
  const sendEstimateBtn = document.getElementById('send-estimate-btn');

  const specs = {
    blocks: {
      slider1: { title: 'Wall Length', min: 10, max: 200, val: 50, suffix: ' ft' },
      slider2: { title: 'Wall Height', min: 6, max: 20, val: 10, suffix: ' ft' },
      desc: 'Based on premium standard AAC Blocks (600mm x 200mm x 200mm / 24" x 8" x 8") incorporating average mortar joints and a standard 5% cutting waste margin.',
      calculate: (l, h) => Math.ceil((l * h) / 1.33 * 1.05),
      unit: 'Blocks'
    },
    pipes: {
      slider1: { title: 'Total Running Distance', min: 10, max: 500, val: 100, suffix: ' ft' },
      slider2: { title: 'Number of Plumbing Lines', min: 1, max: 8, val: 2, suffix: ' lines' },
      desc: 'Calculated in standard 10-foot rigid pipe units. Ideal for high-pressure PVC and CPVC cold/hot water distribution setups.',
      calculate: (d, l) => Math.ceil((d * l) / 10),
      unit: 'Pipes'
    },
    roofing: {
      slider1: { title: 'Roof Structure Length', min: 8, max: 100, val: 30, suffix: ' ft' },
      slider2: { title: 'Roof Structure Span Width', min: 6, max: 60, val: 20, suffix: ' ft' },
      desc: 'Based on premium corrugated steel/iron color coated roofing profile sheets (3.5-foot overlapping width). Includes safe overhang margins.',
      calculate: (l, w) => Math.ceil(l / 3.2) * Math.ceil(w / 10),
      unit: 'Sheets'
    },
    doors: {
      slider1: { title: 'Estimated Door Frame Openings', min: 1, max: 15, val: 4, suffix: ' openings' },
      slider2: { title: 'Approx Window Frame Openings', min: 1, max: 20, val: 6, suffix: ' openings' },
      desc: 'Standard woodwork estimation for custom seasoned Teak wood doors and bespoke wooden windows, based on standard single-door frames.',
      calculate: (d, w) => `${d} Doors & ${w} Windows`,
      unit: ''
    }
  };

  const updateEstimatorUI = () => {
    const spec = specs[materialDropdown.value];
    if (!spec) return;
    slider1.min = spec.slider1.min; slider1.max = spec.slider1.max; slider1.value = spec.slider1.val;
    slider2.min = spec.slider2.min; slider2.max = spec.slider2.max; slider2.value = spec.slider2.val;
    slider1Title.textContent = spec.slider1.title;
    slider2Title.textContent = spec.slider2.title;
    outputDescription.textContent = spec.desc;
    calculateEstimate();
  };

  const clampValue = (val, min, max, fallback) => {
    const parsed = parseInt(val, 10);
    if (!Number.isFinite(parsed)) return fallback;
    return Math.min(Math.max(parsed, min), max);
  };

  const calculateEstimate = () => {
    const selected = materialDropdown.value;
    const spec = specs[selected];
    if (!spec) return;
    const val1 = clampValue(slider1.value, spec.slider1.min, spec.slider1.max, spec.slider1.val);
    const val2 = clampValue(slider2.value, spec.slider2.min, spec.slider2.max, spec.slider2.val);
    slider1Bubble.textContent = val1 + (selected === 'doors' ? ' openings' : spec.slider1.suffix);
    slider2Bubble.textContent = val2 + (selected === 'doors' ? ' openings' : spec.slider2.suffix);
    const result = spec.calculate(val1, val2);
    outputNumber.textContent = selected === 'doors' ? result : `${result} ${spec.unit}`;
  };

  materialDropdown.addEventListener('change', updateEstimatorUI);
  slider1.addEventListener('input', calculateEstimate);
  slider2.addEventListener('input', calculateEstimate);
  updateEstimatorUI();

  if (sendEstimateBtn) {
    sendEstimateBtn.addEventListener('click', () => {
      const targetPhone = '919787311442';
      const selectedMat = materialDropdown.options[materialDropdown.selectedIndex].text;
      const message = `Hello PKC Timbers, I computed a material requirement using your online Estimator tool:\n\n` +
        `• Material Type: ${selectedMat}\n` +
        `• ${slider1Title.textContent}: ${slider1Bubble.textContent}\n` +
        `• ${slider2Title.textContent}: ${slider2Bubble.textContent}\n\n` +
        `• Estimated Requirement: *${outputNumber.textContent}*\n\n` +
        `Please provide a bulk commercial quote and availability information for this order. Thank you!`;
      window.open(`https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    });
  }
});
