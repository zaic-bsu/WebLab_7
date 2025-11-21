document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('triangleForm');
    const resultDiv = document.getElementById('result');
    const clearBtn = document.getElementById('clearBtn');

    function parseNumber(str) {
        if (typeof str !== 'string') return NaN;
        const s = str.trim().replace(',', '.');
        if (s === '') return NaN;
        const n = Number(s);
        return Number.isFinite(n) ? n : NaN;
    }

    function triangleExists(a, b, c) {
        // должны быть положительными (строго > 0)
        if (!(a > 0 && b > 0 && c > 0)) return false;
        // сумма любых двух должна быть строго больше третьей
        return (a + b > c) && (a + c > b) && (b + c > a);
    }

    function showMessage(text, kind) {
        resultDiv.textContent = text;
        resultDiv.classList.remove('ok', 'no', 'error');
        if (kind) resultDiv.classList.add(kind);
    }

    form.addEventListener('submit', (ev) => {
        ev.preventDefault();

        const xRaw = document.getElementById('x').value;
        const yRaw = document.getElementById('y').value;
        const zRaw = document.getElementById('z').value;

        const x = parseNumber(xRaw);
        const y = parseNumber(yRaw);
        const z = parseNumber(zRaw);

        if (Number.isNaN(x) || Number.isNaN(y) || Number.isNaN(z)) {
            showMessage('Ошибка: все три значения должны быть действительными числами.', 'error');
            return;
        }

        if (!isFinite(x) || !isFinite(y) || !isFinite(z)) {
            showMessage('Ошибка: введены недопустимые числовые значения.', 'error');
            return;
        }

        if (triangleExists(x, y, z)) {
            showMessage(`Да — треугольник существует. (стороны: ${x}, ${y}, ${z})`, 'ok');
        } else {
            if (x <= 0 || y <= 0 || z <= 0) {
                showMessage('Нет - хотя бы одна сторона неположительная (<= 0).', 'no');
            } else {
                showMessage('Нет - не выполняется неравенство треугольника (сумма двух сторон должна быть больше третьей).', 'no');
            }
        }
    });

    clearBtn.addEventListener('click', () => {
        form.reset();
        showMessage('', null);
    });
});
