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
    // ul에다가 체크박스 넣기
    if (inputQuery.value.trim() != '') {
        listElement = document.createElement('li');
        listElement.innerHTML = `<input type="checkbox" class="todo-check""><span class="todo-text"></span><button class="todo-delete">삭제 버튼</button>`;


        document.querySelector('.homework ul').append(listElement);
        listElement.querySelector('span').textContent = inputQuery.value;
        // Uncaught TypeError: Cannot set properties of null (setting 'textContent') 해당 이유는 만들어지지 않았는데 텍스트를 넣으려고 해서 오류 발생 아래에서 씀
        // 근데 버그 하나 하나 만들면 이전게 삭제가 댐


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

document.querySelector('.homework ul').addEventListener('click', function (e) {
    // 내가 누른 요소에서 부터 부모 요소인 li를 찾아 나선다는거
    // 부모만 보는 게 아니라 자기 자신부터 시작해서 위로 올라가
    let contentLi = e.target.closest('li');
    console.log(e.target.classList.contains('todo-delete'));

    if (e.target.type === 'checkbox') {
        contentLi.classList.toggle('done');
        console.log(e.target.closest('li'));
    } else if
        (e.target.classList.contains('todo-delete') === true) {
        contentLi.remove();
        console.log(e.target.closest('li'));
    }

})

//  DOM 6번 탭 메뉴 구현
// 자 버튼 3개에다가 이벤트 달아두고 innerHTML을 붙인다 
const locate = document.querySelector('.info');
const buttons = document.querySelectorAll('.tab');

const contents = {
    productInfo: `<span>상품명 : 기계식 키보드</span><span>가격 : 120,000원</span>`,
    productReview: `<span>★★★★★ 타건감이 좋습니다.</span>`,
    postInfo: `<span>배송비 : 3000원</span><span>배송기간 : 2~3일</span>`
};

locate.innerHTML = contents['productInfo'];
buttons[0].classList.add('active');

function renderTab(content) {
    locate.innerHTML = contents[content];
}


buttons.forEach(function (button) {
    button.addEventListener('click', function (event) {
        // 1. 모든 버튼 active 제거
        buttons.forEach(function (tab) {
            tab.classList.remove('active');
        })
        // 2. 클릭한 버튼에 active 추가
        event.currentTarget.classList.add('active');
        // 3. 컨텐츠 출력
        renderTab(event.currentTarget.dataset.tab);
    });
});


// DOM 7번과제


function updateCounter() {
    let textarea = document.querySelector('#countingTest');
    let textlength = textarea.value.length;
    let registBnt = document.querySelector('#regist')

    document.querySelector('.counting').textContent = `(${textlength} / 100)`;

    if (textlength > 100) {
        document.querySelector('#countingTest').style.color = 'red';
        document.querySelector('.warning').textContent = '글자 수를 초과했습니다.'
        registBnt.disabled = true;

    } else {
        document.querySelector('#countingTest').style.color = 'black';
        document.querySelector('.warning').textContent = ''
        registBnt.disabled = false;
    }

    // 현재 입력값의 길이 확인 O
    // 글자 수 표시 O
    // 색상 변경 O
    // 경고 문구 변경 O
    // 등록 버튼 상태 변경 O
}



document.querySelector('#countingTest').addEventListener('input', updateCounter)


document.querySelector('.ResetText').addEventListener('click', function (e) {
    document.querySelector('#countingTest').value = '';
    updateCounter();
})

// 8번 과제 아코디언 메뉴

let questions = document.querySelectorAll('.question');
let answers = document.querySelectorAll('.answer');


questions.forEach(function (question) {
    question.addEventListener('click', function (e) {
        const faq = e.target.closest('.faq');
        faq.classList.toggle('active');

        // question.classList.toggle('active');
        // faq.querySelector('.answer').classList.toggle("active");
    })
})



// shippingInfo[0].addEventListener('click', function () {
//     displayInfo(0)
// })
// shippingInfo[3].addEventListener('click', function () {
//     displayInfo(1)
// })

// shippingInfo[6].addEventListener('click', function () {
//     displayInfo(2)
// })

/*
const products = [
    { name: '키보드', price: 30000 },
    { name: '마우스', price: 20000 },
    { name: '모니터', price: 150000 }
];
let sum = 0;
products.forEach((element, index) => {
    console.log(`${index + 1}번 상품 ${products[index].name}`);
    sum += products[index].price;
});
console.log(`총 금액 ${sum}원`);
*/

let sum = 0;
const products = [
    { name: '키보드', price: 30000, count: 2 },
    { name: '마우스', price: 20000, count: 3 },
    { name: '모니터', price: 150000, count: 1 }
];

/*
products.sort(function (a, b) {
    return a.count - b.count;
});
*/


function calculatePrice(product) {
    return product.price * product.count;
}

products.forEach((product, index) => {
    const price = calculatePrice(product);
    console.log(`${index + 1}번 ${product.name} - ${price}원`)
    sum += price;

});
console.log(`총 구매 금액 ${sum}원`);

const Products = [
    { id: 1, name: '키보드', price: 30000 },
    { id: 2, name: '마우스', price: 20000 },
    { id: 3, name: '모니터', price: 150000 }
];

const disconutedProducts = Products.map(function (Product, index) {
    let copy = [...Products]

    copy[index] = {
        ...Product,
        price: Product.price * 0.9
    }
    return copy;
})

//console.log(disconutedProducts);

let totalStudentScore = 0;

const students = [
    { id: 1, name: '김철수', score: 85 },
    { id: 2, name: '이영희', score: 60 },
    { id: 3, name: '박민수', score: 95 },
    { id: 4, name: '최지원', score: 40 }
];

students.forEach(student => {
    totalStudentScore += student.score;
    console.log(`${student.name} : ${student.score}점`)
});
console.log('총점 : ' + totalStudentScore);
console.log('평균 : ' + totalStudentScore / students.length);


let newArr = students.map(function (student) {
    let copy = {
        ...student,
        score: student.score + 5
    };

    return copy
})

console.log(newArr);


let filterArr = students.filter(function (student) {
    return student.score >= (totalStudentScore / students.length);
})
console.log(filterArr);

let findArr = students.find(function (student) {
    return student.id === 3
})

console.log(findArr);

let mixArr = filterArr.map(function (student) {
    return student.name;
})

console.log(mixArr);


const posts = [
    { id: 1, title: '자바스크립트 복습', like: 0 },
    { id: 2, title: '강남 우동 맛집', like: 3 },
    { id: 3, title: '리액트 공부 시작', like: 5 }
];

// let selectedId = null;

function selectPost(id) {
    // selectedId = selectedId === id ? null : id;
}

selectPost(2);

let selectedPost = posts.find(function (post) {
    // return post.id === selectedId;
})

// console.log(selectedPost.title + '\n' + selectedPost.like);


const employees = [
    { id: 101, name: '김철수', salary: 300 },
    { id: 205, name: '이영희', salary: 350 },
    { id: 307, name: '박민수', salary: 400 }
];

const selectedId = 205;


const updatedEmployees = employees.map(function (employee) {
    if (employee.id === selectedId) {
        let empCopy = {
            ...employee,
            salary: employee.salary + 50
        };
        return empCopy
    }
    return employee;
})


const items = [
    { id: 1, name: '키보드', price: 30000, stock: 5 },
    { id: 2, name: '마우스', price: 20000, stock: 0 },
    { id: 3, name: '모니터', price: 150000, stock: 3 },
    { id: 4, name: '스피커', price: 50000, stock: 0 }
];
// 그래서 이걸 왜 map으로 순회를 해야하는거지
const isStock = items.filter(function (item) {
    return item.stock !== 0;
}).map(function (stock) {
    let copy = {
        ...stock,
        price: stock.price * 0.9
    };
    return copy;
})

const characters = [
    { id: 101, name: '전사', level: 10, exp: 50 },
    { id: 205, name: '마법사', level: 15, exp: 90 },
    { id: 307, name: '궁수', level: 20, exp: 30 }
];

const targetId = 307;

const inCharacters = characters.map(function (character) {
    let copy = {};
    if (character.id === targetId) {
        copy = {
            ...character,
            exp: character.exp + 20
        };
        if (copy.exp >= 100) {
            copy.level += 1;
            copy.exp -= 100;
        }
        return copy;
    }


    return character;
})

const players = [
    { id: 101, name: '전사', hp: 70, maxHp: 100 },
    { id: 205, name: '마법사', hp: 40, maxHp: 80 },
    { id: 307, name: '궁수', hp: 90, maxHp: 120 }
];

const selectedPlayerId = 101;

const copyPlayers = players.map(function (player) {
    if (player.id === selectedPlayerId) {
        let selectedPlayer = {
            ...player,
            hp: player.hp + 50
        };
        return selectedPlayer;

    }
    return player;
}).map(function (player) {
    if (player.hp > player.maxHp) {
        let overHpPlayer = {
            ...player,
            hp: player.maxHp
        };
        return overHpPlayer;
    }
    return player;
})


const isHeal = players.map(function (player) {
    let isHealPlayer = {
        ...player,
        hp: player.hp + 20
    };
    return isHealPlayer;
}).map(function(player) {
        if (player.hp > player.maxHp) {
        let overHpPlayer = {
            ...player,
            hp: player.maxHp
        };
        return overHpPlayer;
    }
    return player;
})