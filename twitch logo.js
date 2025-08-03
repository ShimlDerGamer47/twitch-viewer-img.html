document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
  const fontVarName = "--font-family";
  const colorVarName = "--color";
  const robotoBold = getComputedStyle(html)
    .getPropertyValue(fontVarName)
    .trim();
  const defaultColor = getComputedStyle(html)
    .getPropertyValue(colorVarName)
    .trim();
  const body = document.body;

  body.style.fontFamily = robotoBold;

  function imgSecurityToken() {
    const elems = [
      document.getElementById("logoImgContainerId"),
      document.getElementById("twitchLogoImgId")
    ].filter(Boolean);

    const events = ["copy", "keydown", "dragstart"];
    elems.forEach((el) => {
      events.forEach((ev) =>
        el.addEventListener(ev, (e) => e.preventDefault())
      );
      Object.assign(el.style, {
        userSelect: "none",
        cursor: "default",
        pointerEvents: "none"
      });
    });
  }
  imgSecurityToken();

  function applyTokens() {
    const container = document.getElementById("logoImgContainerId");
    const img = document.getElementById("twitchLogoImgId");
    if (!container || !img) return;

    container.style.fontFamily = robotoBold;
    img.style.fontFamily = robotoBold;

    const params = new URLSearchParams(window.location.search);
    const colorParam = params.get("color") || defaultColor;
    img.style.color = colorParam;
  }
  applyTokens();

  function updateImagePortrait() {
    const container = document.getElementById("logoImgContainerId");
    const img = document.getElementById("twitchLogoImgId");
    if (!container || !img) return;

    const dpr = window.devicePixelRatio || 1;
    const H = container.clientHeight * dpr;
    const W = Math.floor((H * 9) / 16);

    img.style.aspectRatio = `${W}/${Math.floor(H)}`;
  }
  updateImagePortrait();

  function debounce(fn, delay = 100) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  }

  window.addEventListener("resize", debounce(updateImagePortrait));
});
