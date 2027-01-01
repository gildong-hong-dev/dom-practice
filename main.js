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

// const characters = [
//     { id: 101, name: '전사', level: 10, exp: 50 },
//     { id: 205, name: '마법사', level: 15, exp: 90 },
//     { id: 307, name: '궁수', level: 20, exp: 30 }
// ];

// const targetId = 307;

// const inCharacters = characters.map(function (character) {
//     let copy = {};
//     if (character.id === targetId) {
//         copy = {
//             ...character,
//             exp: character.exp + 20
//         };
//         if (copy.exp >= 100) {
//             copy.level += 1;
//             copy.exp -= 100;
//         }
//         return copy;
//     }


//     return character;
// })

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

const menus = [
    { id: 1, name: '아메리카노', price: 4000, count: 2 },
    { id: 2, name: '카페라떼', price: 5000, count: 3 },
    { id: 3, name: '케이크', price: 6500, count: 1 }
];

/* 각 펑션 구성을 보면 calcMenuPrice 이게 최종 가격이라고 생각해야하나
 calcTotalmenu 매뉴 카운트랑 가격을 다 합한거  
 calcDiscount 는 할인 쪽 이니까  calcTotal - > calcMenu - >discount -> calcMenu -> calcTotal 
 이순 으로 해야하나
 정리를 해보자 total 총가격을 매길거임 MenuPrice 품목당 가격을 볼거임 price * count 
 discount는 total이 리턴하는 총 수치가 25000이 넘는다면 아래 펑션 리턴을 돌려주면 될듯
 
 
 */
function calculateTotalPrice(menus) {
    let totalPrice = 0;
    menus.forEach(menu => {
        totalPrice += calculateMenuPrice(menu)
    });

    return totalPrice

}

function calculateMenuPrice(menu) {
    return menu.price * menu.count;
}


function calculateDiscount(totalPrice) {
    if (totalPrice >= 25000)
        return totalPrice * 0.1;
    return 0;
}

const totalPrice = calculateTotalPrice(menus);
const discount = calculateDiscount(totalPrice);
const finalPrice = totalPrice - discount;

console.log(`총 주문 금액 ${totalPrice}원`);
console.log(`할인금액 ${discount}원`);
console.log(`총 주문 금액 ${finalPrice}원`)




const characters = [
    { id: 1, name: '전사', attack: 100 },
    { id: 2, name: '마법사', attack: 150 },
    { id: 3, name: '궁수', attack: 120 }
];



function normalAttack(attack) {
    return attack;
}

function criticalAttack(attack) {
    return attack * 2;
}

function skillAttack(attack) {
    return attack * 1.5;
}

function calculateDamage(character, callback) {
    return callback(character.attack);
}

characters.forEach(character => {
    console.log(character.name);

    console.log(`일반 공격 : ${calculateDamage(character, normalAttack)}`);
    console.log(`치명타 공격 : ${calculateDamage(character, criticalAttack)}`);
    console.log(`스킬 공격 : ${calculateDamage(character, skillAttack)}`);

    console.log('');
});


let money = 10000;
let copyMoney = money;

copyMoney += 5000;

const wallet = {
    money: 10000
};

const copyWallet = wallet;

copyWallet.money += 5000;

console.log(money);
console.log(copyMoney);
// 얕은 복사라 그런가봄
console.log(wallet);
console.log(copyWallet);

/* 일단 여기에다가 답은 쓰자면  선언한 변수는 하나는 일반 변수 하나는 옵젝 변수인데 
일반변수는 내장된 변수 값으로 비교를 하겠지만 옵젝 변수로 만든건 해당 값을 가지고 있는 주소값을 가지고
있기 때문에 후자는 얕은 복사를 하고 있어서 내부 값이 변하더라도 방향이 바뀐게 아니라 
같다고 나오는것*/


const weapons = [
    { id: 1, name: '검', damage: 100 },
    { id: 2, name: '활', damage: 80 },
    { id: 3, name: '지팡이', damage: 120 }
];

const copiedWeapons = [...weapons];

copiedWeapons[0].damage += 50;

console.log(weapons);
console.log(copiedWeapons);

console.log(weapons === copiedWeapons);
console.log(weapons[0] === copiedWeapons[0]);
console.log(weapons[1] === copiedWeapons[1]);
/* weapons === copiedWeapons 여기서 부터 보면  원본은 그대로인 상태에서 복사본 하나를 얕은 복사로
하나 뜬건데 거기에다가 damage를 해당 객체에 추가시켜서 방향을 바꿔서 앞 두 const변수가 같지 않고
false가 뜸 그리고 내부 변수 방향까진 바뀐건 아니라(추측) 해당 내부 객체 변수까지 달리 하려면
 copiedWeapons = {...copiedWeapons[index], copiedWeapons[index].damage += 50;}으로 적어서
 만들면 될듯*/


const armors = [
    { id: 101, name: '가죽 갑옷', defense: 30 },
    { id: 205, name: '철 갑옷', defense: 50 },
    { id: 307, name: '기사 갑옷', defense: 80 }
];

const targetArmorId = 205;

const upgradedArmors = armors.map(function (armor) {
    if (armor.id === targetArmorId) {
        return {
            ...armor,
            defense: armor.defense + 5
        };
    }
    return armor;
})


const hero = {
    id: 1,
    name: '전사',
    level: 10,
    stats: {
        hp: 100,
        mp: 50,
        attack: 30
    }
};

const upgradedHero = {
    ...hero,
    level: hero.level + 1,
    stats: {
        ...hero.stats,
        hp: hero.stats.hp + 20,
        attack: hero.stats.attack + 20
    }
}


const equipments = [
    {
        id: 1,
        name: '초보자 검',
        enhancement: 2,
        stats: {
            attack: 30,
            speed: 10
        }
    },
    {
        id: 2,
        name: '기사의 검',
        enhancement: 4,
        stats: {
            attack: 60,
            speed: 15
        }
    },
    {
        id: 3,
        name: '전설의 검',
        enhancement: 5,
        stats: {
            attack: 100,
            speed: 20
        }
    }
];

function enhanceEquipment(equipments, targetId) {

    const upgradeEquipment = equipments.map(function (equipment) {
        if (equipment.id === targetId && equipment.enhancement < 5) {
            return {
                ...equipment,
                enhancement: equipment.enhancement + 1,
                stats: {
                    ...equipment.stats,
                    attack: equipment.stats.attack + 10,
                    speed: equipment.stats.speed + 2,
                }
            }
        }
        return equipment;
    })
    return upgradeEquipment;
}


const enhancedEquipment = enhanceEquipment(equipments, 2)



const books = [
    { id: 101, title: '자바스크립트 입문', price: 30000, stock: 5 },
    { id: 205, title: '리액트 기초', price: 40000, stock: 0 },
    { id: 307, title: 'Node.js 실전', price: 35000, stock: 3 },
    { id: 412, title: 'MySQL 활용', price: 25000, stock: 8 },
    { id: 508, title: '네트워크 기초', price: 20000, stock: 0 }
];

function getAvailableBooks(books) {
    return books.filter(function (book) {
        return book.stock >= 1;

    })
}

function applyDiscount(books) {
    let discount = books.map(function (book) {
        if (book.price < 30000) {
            return {
                ...book,
                discountPrice: book.price * 0.9
            }
        } else return {
            ...book,
            discountPrice: book.price * 0.8
        }
    })
    return discount;
}

function findBookById(books, targetId) {
    return books.find(function (book) {
        return book.id === targetId;
    })
}


const availableBooks = getAvailableBooks(books);
const discountedBooks = applyDiscount(availableBooks);
const selectedBook = findBookById(discountedBooks, 307);

console.log(`구매 가능한 도서 ${availableBooks.length}권`);
console.log('');
discountedBooks.forEach(filterBook => {
    console.log(`${filterBook.title} : ${filterBook.price} -> ${filterBook.discountPrice}`);
});
console.log('');
console.log('검색 결과');
if (selectedBook) {
    console.log(selectedBook.title);
    console.log(`할인가 : ${selectedBook.discountPrice}원`);
} else console.log('검색 결과가 없습니다.');


// for (let i = 0; i <= inStoke.length; i++) {
//     console.log(`${inStoke[i].title}`);
//     console.log(`할인가 : ${inStoke[i].discountPrice}`);
// }

// let forSale = inStoke.map(Stoke => {
//     console.log(`${Stoke.title}`);
//     console.log(`할인가 : ${Stoke.discountPrice}`);
// });

const member = [
    { id: 101, name: '김철수', grade: 'Silver', point: 80 },
    { id: 205, name: '이영희', grade: 'Silver', point: 40 },
    { id: 307, name: '박민수', grade: 'Gold', point: 150 }
];

function addPoint(members, targetId) {
    const copy = members.map(function (member) {
        if (targetId !== member.id) return member;

        const newPoint = member.point + 30;

        if (newPoint >= 100) {
            return {
                ...member,
                point: newPoint,
                grade: 'Gold'
            };
        }
        return {
            ...member,
            point: newPoint
        };
    })

    return copy

}

// const updatedMembers = addPoint(members, 205);


const members = [
    { id: 101, name: '김철수', salary: 3000000, years: 2 },
    { id: 205, name: '이영희', salary: 4000000, years: 5 },
    { id: 307, name: '박민수', salary: 3500000, years: 3 },
    { id: 412, name: '최지원', salary: 5000000, years: 7 },
    { id: 508, name: '정현우', salary: 2800000, years: 1 }
];


function getSeniorMembers(members) {
    const seniorMember = members.filter(function (member) {
        return member.years >= 3;
    })
    return seniorMember
}


function increaseSalary(seniorMember) {
    const increaseSalary = seniorMember.map(function (member) {
        return {
            ...member,
            salary: Math.round(member.salary * 1.1)
        };
    })
    return increaseSalary;
}

function calculateTotalSalary(seniorMember) {
    let totalCalc = 0;
    seniorMember.forEach(member => {
        totalCalc += member.salary;
    });

    return totalCalc;

}

function findMember(seniorMember, targetId) {
    const findTarget = seniorMember.find(function (member) {
        return member.id === targetId
    })

    return findTarget;
}

//근속 연수 3년이상 찾기
const seniorMember = getSeniorMembers(members);

// 전달받은 직원들 급여 10% 인상
const selectedMember = increaseSalary(seniorMember);

// 전체 급여 합계 반환
let totalCalc = calculateTotalSalary(selectedMember);

//Id에 해당하는 직원 검색
const findTarget = findMember(selectedMember, 307)

// 19분 24초 걸림


console.log(`급여 인상 대상 ${seniorMember.length}명`);

selectedMember.forEach(member => {
    console.log(member.name + ' : ' + member.salary.toLocaleString('ko-KR'));
});
console.log('인상 대상 직원 급여 합계 : ' + totalCalc.toLocaleString('ko-KR') + '원');
console.log('검색 결과');
console.log(findTarget.name + ' : ' + findTarget.salary.toLocaleString('ko-KR') + '원');





const monsters = [
    {
        id: 11,
        name: '슬라임',
        stats: { hp: 50, defense: 5 },
        isDead: false
    },
    {
        id: 22,
        name: '고블린',
        stats: { hp: 80, defense: 10 },
        isDead: false
    },
    {
        id: 33,
        name: '드래곤',
        stats: { hp: 200, defense: 30 },
        isDead: false
    }
];

function attackMonster(monsters, targetId, damage) {
    const copy = monsters.map(function (monster) {
        let trueDamage = damage - monster.stats.defense;

        if (trueDamage <= 0) {
            return monster;
        }

        if (monster.id !== targetId) return monster;
        if (monster.stats.hp <= 0) return monster;
        if (monster.stats.hp - trueDamage <= 0) {
            return {
                ...monster,
                stats: {
                    ...monster.stats,
                    hp: 0
                },
                isDead: true
            };
        }

        return {
            ...monster,
            stats: {
                ...monster.stats,
                hp: monster.stats.hp - trueDamage
            }
        };
    })
    return copy;
}

const result1 = attackMonster(monsters, 22, 50);
const result2 = attackMonster(result1, 22, 60);

// console.log(result1);
// console.log(result2);

console.log(monsters === result1);
console.log(monsters[0] === result1[0]);
console.log(monsters[1] === result1[1]);
console.log(monsters[1].stats === result1[1].stats);

// 11분 21초 걸림
