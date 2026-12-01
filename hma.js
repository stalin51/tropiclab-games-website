// Práctica de selección: usa el atlas actual; no simula una partida completa.
(() => {
  const board = document.querySelector('#hma-demo-board');
  if (!board) return;
  const status = document.querySelector('#hma-demo-status');
  const reset = document.querySelector('#hma-demo-reset');
  const colors = ['blue', 'red', 'green', 'yellow', 'purple', 'orange', 'blue', 'red', 'green', 'yellow', 'purple', 'blue'];
  const names = { blue: 'azul', red: 'roja', green: 'verde', yellow: 'amarilla', purple: 'morada', orange: 'naranja' };
  let activeColor = null;
  let selected = new Set();
  function buildBoard() {
    activeColor = null;
    selected = new Set();
    reset.hidden = true;
    status.textContent = 'Selecciona tres gemas azules: 0 de 3.';
    board.replaceChildren(...colors.map((color, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'hma-demo-cell';
      button.setAttribute('aria-label', `Gema ${names[color]}, fila ${Math.floor(index / 4) + 1}, columna ${index % 4 + 1}`);
      button.setAttribute('aria-pressed', 'false');
      const gem = document.createElement('span');
      gem.className = `hma-gem hma-gem--${color}`;
      gem.setAttribute('aria-hidden', 'true');
      button.append(gem);
      button.addEventListener('click', () => {
        if (selected.has(index)) return;
        const changed = activeColor !== null && activeColor !== color;
        if (activeColor !== color) {
          selected.clear();
          board.querySelectorAll('button').forEach(cell => cell.setAttribute('aria-pressed', 'false'));
          activeColor = color;
        }
        selected.add(index);
        button.setAttribute('aria-pressed', 'true');
        reset.hidden = false;
        status.textContent = `${changed ? 'Cambiaste de color: la selección empieza de nuevo. ' : ''}Gemas seleccionadas: ${selected.size} de 3.${color !== 'blue' ? ' Busca las tres azules para completar este ejemplo.' : ''}`;
        if (selected.size === 3) {
          board.querySelectorAll('button').forEach((cell, cellIndex) => {
            cell.disabled = true;
            if (selected.has(cellIndex)) cell.classList.add('is-matched');
          });
          status.textContent = '¡Match! El tercer toque elimina las tres gemas, aunque estén separadas.';
        }
      });
      return button;
    }));
  }
  reset.addEventListener('click', () => {
    buildBoard();
    board.querySelector('button').focus();
  });
  buildBoard();
})();
