const accordeonItems = document.getElementsByClassName('accordion-header')

for(let i = 0; i < accordeonItems.length; i++ ) {
    accordeonItems[i].addEventListener('click', function() {
        this.classList.toggle('active');
        let panel = this.nextElementSibling;
        if(panel.style.display == 'block') {
            panel.style.display = 'none';
        } else {
            panel.style.display = 'block';
        }
    });
}

