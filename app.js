const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

let letter = null;

app.get('/letter', (req, res) => {
    res.render('form', { error: null, name: '', age: '', wish: '' });
});

app.post('/submit', (req, res) => {
    const { name, age, wish } = req.body;
    
    if (!name || !age || !wish) {
        return res.render('form', { 
            error: 'Все поля обязательны!', 
            name, age, wish 
        });
    }
    
    if (age < 3 || age > 12) {
        return res.render('form', { 
            error: 'Возраст от 3 до 12 лет!', 
            name, age, wish 
        });
    }
    
    if (wish.length > 200) {
        return res.render('form', { 
            error: 'Желание не больше 200 символов!', 
            name, age, wish 
        });
    }
    
    letter = { name, age, wish };
    res.redirect('/result');
});

app.get('/result', (req, res) => {
    if (!letter) return res.redirect('/letter');
    res.render('result', { letter });
});

app.get('/', (req, res) => res.redirect('/letter'));

app.listen(3000);