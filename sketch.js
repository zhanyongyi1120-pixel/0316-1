let input;
let slider;
let button;
let bouncing = false;
let sel;
let iframe;

function setup() {
  createCanvas(windowWidth, windowHeight);
  input = createInput('');
  input.position(20, 20); 
  input.size(200, 50);
  input.style('font-size', '30px');
  input.style('color', '#1D3557');

  slider = createSlider(15, 80, 50, 1);
  slider.position(240, 45);
  slider.size(100, 20);

  button = createButton('跳動');
  button.position(360, 45);
  button.mousePressed(() => { bouncing = !bouncing; });

  sel = createSelect();
  sel.position(480, 45);
  sel.option('選擇網站');
  sel.option('淡江大學請假區');
  sel.option('淡江大學');
  sel.option('淡江大學較科系');
  sel.changed(mySelectEvent);

  iframe = createElement('iframe');
  iframe.position(width * 1/6, height * 1/6);
  iframe.size(width * 2/3, height * 2/3);
  iframe.attribute('src', '');

  textSize(30);
  textAlign(LEFT, BASELINE);
}

function mySelectEvent() {
  let item = sel.value();
  if (item === '淡江大學請假區') {
    iframe.attribute('src', 'https://leave.sis.tku.edu.tw/');
  } else if (item === '淡江大學') {
    iframe.attribute('src', 'https://www.tku.edu.tw/');
  } else if (item === '淡江大學較科系') {
    iframe.attribute('src', 'https://www.et.tku.edu.tw/');
  }
}

function draw() {
  background('#450920');
  let txt = input.value();
  let fontSize = slider.value();
  textSize(fontSize);
  fill('#e8b4bc');
  if (txt.length > 0) {
    let tw = textWidth(txt);
    let verticalSpacing = fontSize + 10;
    for (let y = 100; y < height; y += verticalSpacing) {
      let rowIndex = Math.floor((y - 100) / verticalSpacing);
      for (let x = 0; x < width; x += tw + 40) {
        let colIndex = Math.floor(x / (tw + 40));
        let amplitudeY = 5 + Math.sin(frameCount * 0.02 + rowIndex * 0.5) * 3;
        let amplitudeX = 5 + Math.sin(frameCount * 0.02 + colIndex * 0.5) * 3;
        let offsetY = bouncing ? Math.sin(frameCount * 0.05 + rowIndex * 1.0) * amplitudeY : 0;
        let offsetX = bouncing ? Math.sin(frameCount * 0.05 + colIndex * 0.3) * amplitudeX : 0;
        text(txt, x + offsetX, y + fontSize / 2 + offsetY);
      }
    }
  }
}
