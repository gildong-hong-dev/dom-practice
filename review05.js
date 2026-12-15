
// 그니까요 할려고 한건 input 내용 받아와서 미리 만들어져 있는 데에다가 집어넣기 
// 떄문에 일단 iuput을 받아오면
function toDO() {
    let List = document.createElement('li');
    let contentText = document.querySelector('.homeworkInput');

    if (contentText.value.trim() != '') {
        List.innerHTML = `<input type="checkbox"><span class = "listSpan"></span><button class = "listDelete">삭제</button>`;
        List.querySelector('span').textContent = contentText.value;
        document.querySelector('.homework ul').append(List);
    }

    contentText.value = '';

}


//해당 내용을 가져왔으니 이제 어디에 구조를 만들것이냐

document.querySelector('.homeworkInput').addEventListener('keydown', function (element) {
    if (element.key === 'Enter') {
        toDO();
    }

})

document.querySelector('.homeworkBtn').addEventListener('click', function () {
    toDO();
})


document.querySelector('.homework ul').addEventListener('click', function (e) {
    if (e.target.classList.contains('listDelete')) {
        e.target.closest('li').remove();
    }
    if (e.target.type === 'checkbox') {
        e.target.closest('li').classList.toggle('done');
    }


})

