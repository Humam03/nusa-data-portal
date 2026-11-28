// Adds a viewport-aware tooltip to every chart datum that carries data-label.

export function enableChartTooltips(root = document) {
  root.querySelectorAll('.chart-frame').forEach((frame) => {
    const tooltip = document.createElement('div');
    tooltip.className = 'chart-tooltip';
    tooltip.hidden = true;
    frame.append(tooltip);

    const show = (target) => {
      if (!(target instanceof Element)) return;
      if (!target.closest('[data-label]')) return;
      const datum = target.closest('[data-label]');
      if (!datum) return;
      tooltip.textContent = `${datum.dataset.label}: ${datum.dataset.value}`;
      tooltip.hidden = false;
      const frameBox = frame.getBoundingClientRect();
      const targetBox = datum.getBoundingClientRect();
      const left = Math.min(Math.max(targetBox.left - frameBox.left + targetBox.width / 2, 76), frameBox.width - 76);
      const top = Math.max(targetBox.top - frameBox.top - 12, 8);
      tooltip.style.left = `${left}px`;
      tooltip.style.top = `${top}px`;
    };

    const hide = () => {
      tooltip.hidden = true;
    };

    frame.addEventListener('pointerover', (event) => show(event.target));
    frame.addEventListener('pointerdown', (event) => show(event.target));
    frame.addEventListener('pointermove', (event) => show(event.target));
    frame.addEventListener('focusin', (event) => show(event.target));
    frame.addEventListener('pointerleave', hide);
    frame.addEventListener('focusout', hide);
  });
}
