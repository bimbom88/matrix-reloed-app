import './style.css';

const app = document.querySelector('#app');

const audio = new Audio('/sounds/matrix.mp3');

const lines = [
  'INITIALIZING MATRIX...',
  'CONNECTING TO MAINFRAME...',
  'ACCESSING SECURE NETWORK...',
  'DECRYPTING FILES...',
  'ACCESS GRANTED',
];

let currentLine = 0;

const terminal = document.createElement('div');
terminal.className = 'terminal';

showStartScreen();

function showStartScreen() {
  app.innerHTML = `
    <div class="start-screen">
      <h1>MATRIX </h1>

      <button class=" matrix-button start-button">
        ENTER MATRIX
      </button>
    </div>
  `;

  const startButton = document.querySelector('.start-button');

  startButton.addEventListener('click', () => {
    audio.volume = 0;
  
    audio.play()
      .then(() => {
        audio.pause();
        audio.currentTime = 0;
        audio.volume = 1;
  
        app.innerHTML = '';
        app.append(terminal);
        printLine();
      })
      .catch((error) => {
        console.log('Ошибка звука:', error);
  
        app.innerHTML = '';
        app.append(terminal);
        printLine();
      });
  });
}

function printLine() {
  if (currentLine >= lines.length) {
    setTimeout(showMatrixRainScreen, 1000);
    return;
  }

  const line = document.createElement('p');
  line.textContent = lines[currentLine];

  terminal.append(line);

  currentLine++;

  setTimeout(printLine, 1000);
}

function showMatrixRainScreen() {
  app.innerHTML = `
    <canvas id="matrix-bg"></canvas>

    <div class="matrix-message">
      <h1>WAKE UP, ВАДИК ...</h1>
      <p>THE MATRIX HAS YOU</p>
    </div>
  `;

  startMatrixRain();
}

function startMatrixRain() {
  const canvas = document.querySelector('#matrix-bg');
  const ctx = canvas.getContext('2d');

  const symbols = '01{}[]<>/\\|+-=*#@$%&';
  const fontSize = 16;

  let columns;
  let drops;
  let animationId;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    columns = Math.floor(canvas.width / fontSize);
    drops = Array(columns).fill(1);
  }

  function drawMatrix() {
    ctx.fillStyle = 'rgba(2, 7, 2, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00ff41';
    ctx.font = `${fontSize}px Courier New`;

    drops.forEach((drop, index) => {
      const text = symbols[Math.floor(Math.random() * symbols.length)];

      const x = index * fontSize;
      const y = drop * fontSize;

      ctx.fillText(text, x, y);

      if (y > canvas.height && Math.random() > 0.975) {
        drops[index] = 0;
      }

      drops[index]++;
    });

    animationId = requestAnimationFrame(drawMatrix);
  }

  resizeCanvas();
  drawMatrix();

  window.addEventListener('resize', resizeCanvas);

  setTimeout(() => {
    cancelAnimationFrame(animationId);
  
    audio.currentTime = 0;
  
    audio.play().catch((error) => {
      console.log('Ошибка воспроизведения:', error);
    });
  
    const message = document.querySelector('.matrix-message');
  
    message.innerHTML = `
      <h1>СИСТЕМА ВЗЛОМАНА</h1>
      <p>ВАДИК, ДОСТУП ПОЛУЧЕН...</p>
  
      <button class="matrix-button reboot-button">
        REBOOT
      </button>
    `;
  
    const rebootButton = document.querySelector('.reboot-button');
  
    rebootButton.addEventListener('click', () => {
      location.reload();
    });
  }, 5000);
}