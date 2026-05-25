const itemsDb = [
    { name: 'premiere', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Adobe_Premiere_Pro_CC_icon.svg/960px-Adobe_Premiere_Pro_CC_icon.svg.png' },
    { name: 'resolve', url: 'https://static.vecteezy.com/system/resources/thumbnails/067/941/730/small_2x/davinci-resolve-logo-davinci-resolve-icon-transparent-background-free-png.png' },
    { name: 'photoshop', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Adobe_Photoshop_CC_icon.svg/960px-Adobe_Photoshop_CC_icon.svg.png' },
    { name: 'capcut', url: 'https://static.vecteezy.com/system/resources/thumbnails/067/065/640/small_2x/capcut-logo-square-rounded-capcut-logo-capcut-logo-free-download-free-png.png' }
];

document.getElementById('btn-item-search').addEventListener('click', () => {
    const query = document.getElementById('item-search').value.toLowerCase().trim();
    const resultDiv = document.getElementById('item-result');
    const found = itemsDb.find(item => item.name === query);
    
    if (found) {
        resultDiv.innerHTML = `<img src="${found.url}" alt="${found.name}" width="150" style="border-radius:10px;">`;
    } else {
        resultDiv.innerHTML = `<p style="color:red;">Предмет не знайдено.</p>`;
    }
});

const regionsMap = {
    'AK':'Автономна Республіка Крим', 'KK':'Автономна Республіка Крим', 'AB':'Вінницька область', 'KB':'Вінницька область',
    'AC':'Волинська область', 'KC':'Волинська область', 'AE':'Дніпропетровська область', 'KE':'Дніпропетровська область',
    'AH':'Донецька область', 'KH':'Донецька область', 'AM':'Житомирська область', 'KM':'Житомирська область',
    'AO':'Закарпатська область', 'KO':'Закарпатська область', 'AP':'Запорізька область', 'KP':'Запорізька область',
    'AT':'Івано-Франківська область', 'KT':'Івано-Франківська область', 'AI':'Київська область', 'KI':'Київська область',
    'AA':'м. Київ', 'KA':'м. Київ', 'BA':'Кіровоградська область', 'HA':'Кіровоградська область',
    'BB':'Луганська область', 'HB':'Луганська область', 'BC':'Львівська область', 'HC':'Львівська область',
    'BE':'Миколаївська область', 'HE':'Миколаївська область', 'BH':'Одеська область', 'HH':'Одеська область',
    'BI':'Полтавська область', 'HI':'Полтавська область', 'BK':'Рівненська область', 'HK':'Рівненська область',
    'BM':'Сумська область', 'HM':'Сумська область', 'BO':'Тернопільська область', 'HO':'Тернопільська область',
    'AX':'Харківська область', 'KX':'Харківська область', 'BT':'Херсонська область', 'HT':'Херсонська область',
    'BX':'Хмельницька область', 'HX':'Хмельницька область', 'CA':'Черкаська область', 'IA':'Черкаська область',
    'CB':'Чернігівська область', 'IB':'Чернігівська область', 'CE':'Чернівецька область', 'IE':'Чернівецька область',
    'CH':'м. Севастополь', 'IH':'м. Севастополь'
};

document.getElementById('btn-plate-search').addEventListener('click', () => {
    let plate = document.getElementById('plate-input').value.trim().toUpperCase();
    let resultP = document.getElementById('plate-result');
    
    if(plate.length >= 2) {
        let code = plate.substring(0, 2);
        let region = regionsMap[code];
        if(region) {
            resultP.innerText = `Регіон реєстрації: ${region}`;
            resultP.style.color = '#3498db';
        } else {
            resultP.innerText = `Невідомий код області: ${code}`;
            resultP.style.color = 'red';
        }
    } else {
        resultP.innerText = 'Введіть коректний номер (мінімум 2 літери).';
        resultP.style.color = 'red';
    }
});

document.getElementById('btn-calc-del').addEventListener('click', () => {
    let price = parseFloat(document.getElementById('del-price').value) || 0;
    let weight = parseFloat(document.getElementById('del-weight').value) || 0;
    let insurance = document.getElementById('del-insurance').checked;
    let resultText = document.getElementById('del-result');
    
    if (weight <= 0) {
        resultText.innerText = 'Введіть коректну масу.';
        resultText.style.color = 'red';
        return;
    }

    let deliveryPrice = 0;
    if (weight <= 2) deliveryPrice = 40;
    else if (weight <= 10) deliveryPrice = 60;
    else if (weight <= 30) deliveryPrice = 80;
    else {
        resultText.innerText = 'Маса перевищує 30 кг. Доставка неможлива.';
        resultText.style.color = 'red';
        return;
    }

    let total = deliveryPrice;
    if (insurance && price > 0) {
        total += (price * 0.02);
    }

    resultText.style.color = '#2ecc71';
    resultText.innerText = `Загальна вартість доставки: ${total.toFixed(2)} грн`;
});

function generateMathProblem() {
    document.getElementById('math-num1').innerText = Math.floor(Math.random() * 20) + 1;
    document.getElementById('math-num2').innerText = Math.floor(Math.random() * 20) + 1;
    document.getElementById('math-answer').value = '';
    document.getElementById('math-result').innerText = '';
}

generateMathProblem();

document.getElementById('btn-math-check').addEventListener('click', () => {
    let n1 = parseInt(document.getElementById('math-num1').innerText);
    let n2 = parseInt(document.getElementById('math-num2').innerText);
    let ans = parseInt(document.getElementById('math-answer').value);
    let resSpan = document.getElementById('math-result');

    if (isNaN(ans)) {
        resSpan.innerText = 'Введіть число';
        resSpan.style.color = 'orange';
        return;
    }

    if (ans === (n1 + n2)) {
        resSpan.innerText = 'Ok';
        resSpan.style.color = 'green';
        setTimeout(generateMathProblem, 1500);
    } else {
        resSpan.innerText = 'Error';
        resSpan.style.color = 'red';
    }
});