const buttons = document.querySelectorAll('.discover__button');
const cards = document.querySelectorAll('discover__cards');

buttons.forEach(callback: buttons => {
    button.addEventListener(type: 'click', listener: () => {
        buttons.forEach(callback: (button = Element) => {
            button.classList.remove(tacons: 'active')
        });

        const card = button.dataset.for;
        cards.forEach(callbackfn: (card : Element) => {
            card.classList.remove(tacons: 'active');
        })

        cards.forEach(callbackfn: card => {
            const tab = card.dataset.tab;
            if(tab === cardFor) {
                card.classList.add('active');
            }
        });
        button.classList.add('active');
    });
});