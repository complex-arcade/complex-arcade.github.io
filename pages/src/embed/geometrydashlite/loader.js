function createLoader() {
  if (document.getElementById('loader')) return;

  const loader = document.createElement('div');
  loader.id = 'loader';
  loader.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url('image/loading.png');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: white;
    font-family: Arial, sans-serif;
    font-size: 24px;
    z-index: 9999;
    transition: opacity 0.5s ease;
  `;
  loader.innerHTML = `
    <span id="loader-message" style="margin-bottom: 20px; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);"></span>
    <div>
      <i class="fas fa-circle-notch fa-spin" style="font-size: 3vw; color: white; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);"></i>
    </div>
  `;
  document.body.prepend(loader);
}

const messages = [
  "This is the first message",
  "Loading... please wait",
  "boi ts so tuff 😂✌️",
  "big yahu",
  "rip skylink 😭",
  "i want bocchi season two NOW!",
  "miku, teto, yellow one",
  "dsc.gg/complexarcade",
  "if my eyes turn run, red! 😈😈",
  "instagram is not for beginners",
  "join the discord!",
  "u sus 👈👀",
  "sata andagi 😀😀",
  "son im crine 😭✌️",
  "shinji 😭",
  "packgod lowkey corny twin 😂✌️",
  "bendy was a little devil thing",
  "hemmy 💔",
  "you should listen to 505 by Arctic Monkeys",
  "9.1 Project was my last google site.",
  "is axzyte elite ball knowledge?",
  "gacha life was so peak for its time",
  "w faps",
  "tickle me sterling",
  "you don't miss old roblox, you miss being happy. - Flamingo",
  "viggle ai top 3 inventions oat",
  "rocket monkeys bottom 5 media oat",
];

function showLoaderMessage() {
  const loaderMsg = document.getElementById('loader-message');
  if (loaderMsg) {
    loaderMsg.textContent = messages[Math.floor(Math.random() * messages.length)];
  }
}

window.addEventListener('DOMContentLoaded', () => {
  createLoader();
  showLoaderMessage();
});

window.addEventListener('load', function() {
  setTimeout(function() {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.style.opacity = '0';
      loader.addEventListener('transitionend', () => {
        loader.remove();
      });
    }
  }, 900);
});

