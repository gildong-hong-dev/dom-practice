// 26. 12 13
// 버튼 누르면 숫자가 1씩 올라가는 카운터 (+, -, 리셋)

let cnt = 0
let cntText = document.querySelector('.cnt');

function render() {
    cntText.textContent = cnt;
}

render()

document.querySelector('.plus').addEventListener('click', function () {
    cnt++;
    render();
})

document.querySelector('.minus').addEventListener('click', function () {
    if (cnt > 0) {
        cnt--;
    }
    render();
})

document.querySelector('.reset').addEventListener('click', function () {
    cnt = 0;
    render();
})


// 버튼 누르면 배경색이 바뀌는 페이지 (랜덤 색)
let randomColor = document.querySelector('.randomColor');


function createColor() {
    return Math.floor(Math.random() * 256);
    // Math.floor(Math.random() * (max - min + 1)) + min 이렇게 쓰는게 안전하다함
}

document.querySelector('.changeColor').addEventListener('click', function () {
    let r = createColor();
    let g = createColor();
    let b = createColor();

    if (r + g + b < 300) {
        randomColor.style.color = `rgb(255, 255, 255)`
    } else randomColor.style.color = `rgb(0, 0, 0)`

    document.querySelector('body').style.backgroundColor = `rgb(${r}, ${g}, ${b})`
    randomColor.textContent = `${r}, ${g}, ${b}`;
})


//입력창에 글을 쓰면 아래에 실시간으로 똑같이 표시
let outputText = document.querySelector('.outputText');
let inputText = document.querySelector('.inputText');

function inputTextRender(value) {
    if (value.length > 0) {
        outputText.textContent = `${value} 텍스트 길이 : ${value.length}`
    } else
        outputText.textContent = `여기에 표시됩니다.`;
}

inputTextRender(``);

document.querySelector('.inputText').addEventListener('input', function (e) {
    inputTextRender(e.target.value);
})


// 할 일 추가 기능


function inputRender(value) {
    document.querySelector('.homeworkInput').value = value;
}

function addTodo() {
    let inputQuery = document.querySelector('.homeworkInput');
    let listElement;

    if (inputQuery.value.trim() != '') {
        listElement = document.createElement('li');
        listElement.textContent = inputQuery.value;
        document.querySelector('.homework ul').append(listElement);
    }
    inputRender('');
}

document.querySelector('.homeworkInput').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        addTodo();
    }
})
document.querySelector('.homeworkBtn').addEventListener('click', function () {
    addTodo();
})