export const initTheme = () => {
    let themeBtns = document.querySelectorAll('.nav_buttons-theme')
    let savedTheme = localStorage.getItem('burgershop_theme')

    if (savedTheme === 'light') {
        document.body.classList.remove('dark-mode')
        if (themeBtns.length >= 2) {
            themeBtns[0].classList.remove('active')
            themeBtns[1].classList.add('active')
        }
    } else {
        document.body.classList.add('dark-mode')
        if (themeBtns.length >= 2) {
            themeBtns[0].classList.add('active')
            themeBtns[1].classList.remove('active')
        }
    }

    themeBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode')

            themeBtns.forEach((icon) => {
                icon.classList.toggle('active')
            })

            if (document.body.classList.contains('dark-mode')) {
                localStorage.setItem('burgershop_theme', 'dark')
            } else {
                localStorage.setItem('burgershop_theme', 'light')
            }
        })
    })
}