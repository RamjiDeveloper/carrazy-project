document.querySelectorAll('.flower-container').forEach(el => {
    el.innerHTML = `<div class="flower-top">
    <div class="flower-petal flower-petal_1"></div>
    <div class="flower-petal flower-petal_2"></div>
    <div class="flower-petal flower-petal_3"></div>
    <div class="flower-petal flower-petal_4"></div>
    <div class="flower-petal flower-petal_5"></div>
    <div class="flower-petal flower-petal_6"></div>
    <div class="flower-petal flower-petal_7"></div>
    <div class="flower-petal flower-petal_8"></div>
    <div class="flower-circle"></div>
    <div class="flower-light flower-light_1"></div>
    <div class="flower-light flower-light_2"></div>
    <div class="flower-light flower-light_3"></div>
    <div class="flower-light flower-light_4"></div>
    <div class="flower-light flower-light_5"></div>
    <div class="flower-light flower-light_6"></div>
    <div class="flower-light flower-light_7"></div>
    <div class="flower-light flower-light_8"></div>
    </div>
    <div class="flower-bottom">
    <div class="flower-stem"></div>
    <div class="flower-leaf flower-leaf_1"></div>
    <div class="flower-leaf flower-leaf_2"></div>
    <div class="flower-leaf flower-leaf_3"></div>
    <div class="flower-leaf flower-leaf_4"></div>
    <div class="flower-leaf flower-leaf_5"></div>
    <div class="flower-leaf flower-leaf_6"></div>

    <div class="flower-grass flower-grass_1"></div>
    <div class="flower-grass flower-grass_2"></div>
    <div class="flower-grass flower-grass_3"></div>
    <div class="flower-grass flower-grass_4"></div>
    </div>
    `;
});
const flowers = Array.from(document.querySelectorAll('.flower-container'));
const animatedClass = 'animate';

flowers[0].classList.add(animatedClass);

setTimeout(() => {
    for (let i = 1; i <= 2 && i < flowers.length; i++) {
        flowers[i].classList.add(animatedClass);
    }
    let remaining = flowers.slice(3);
    const interval = setInterval(() => {
        if (remaining.length === 0){
            clearInterval(interval);
            return;
        }

        const randomIndex = Math.floor(Math.random() * remaining.length);
        const el = remaining.splice(randomIndex, 1)[0];
        el.classList.add(animatedClass);
    }, 500)
}, 3000)