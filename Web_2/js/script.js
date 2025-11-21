document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("twinForm");
    const result = document.getElementById("result");

    function isPrime(n) {
        if (n < 2) return false;
        if (n === 2) return true;
        if (n % 2 === 0) return false;
        for (let i = 3; i * i <= n; i += 2) {
            if (n % i === 0) return false;
        }
        return true;
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const a = Number(document.getElementById("a").value);
        const b = Number(document.getElementById("b").value);

        result.className = "result";

        if (!a || !b || a < 1 || b < 1) {
            result.textContent = "Введите два натуральных числа!";
            result.classList.add("error");
            return;
        }

        const primeA = isPrime(a);
        const primeB = isPrime(b);

        if (primeA && primeB && Math.abs(a - b) === 2) {
            result.textContent = `Да, числа ${a} и ${b} являются близнецами!`;
            result.classList.add("ok");
        } else {
            result.textContent = `Нет, числа ${a} и ${b} не являются близнецами.`;
            result.classList.add("no");
        }
    });
});
