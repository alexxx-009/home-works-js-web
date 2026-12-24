

const gmailInput = document.querySelector('#gmail_input')
const gmailButton = document.querySelector('#gmail_button')
const gmailResult = document.querySelector('#gmail_result')

const gmailRegExp = /^[a-zA-Z0-9._%+-]+@gmail\.com$/

if (gmailButton) {
    gmailButton.onclick = () => {
        if (gmailRegExp.test(gmailInput.value.trim())) {
            gmailResult.innerHTML = 'OK'
            gmailResult.style.color = 'green'
        } else {
            gmailResult.innerHTML = 'NOT OK'
            gmailResult.style.color = 'red'
        }
    }
}



const parentBlock = document.querySelector('.parent_block')
const childBlock = document.querySelector('.child_block')

let positionX = 0
let positionY = 0
const moveStep = 2

const moveBlock = () => {
    const maxX = parentBlock.clientWidth - childBlock.offsetWidth
    const maxY = parentBlock.clientHeight - childBlock.offsetHeight

    if (positionY === 0 && positionX < maxX) {
        positionX = Math.min(positionX + moveStep, maxX)   
    } else if (positionX === maxX && positionY < maxY) {
        positionY = Math.min(positionY + moveStep, maxY)    
    } else if (positionY === maxY && positionX > 0) {
        positionX = Math.max(positionX - moveStep, 0)       
    } else {
        positionY = Math.max(positionY - moveStep, 0)       
    }

    childBlock.style.left = `${positionX}px`
    childBlock.style.top = `${positionY}px`

    requestAnimationFrame(moveBlock)
}

if (parentBlock) moveBlock()



const secondsBlock = document.querySelector('#seconds')
const startButton = document.querySelector('#start')
const stopButton = document.querySelector('#stop')
const resetButton = document.querySelector('#reset')

let count = 0
let timerId = null

const startTimer = () => {
    if (timerId !== null) return    

    timerId = setInterval(() => {
        count++
        secondsBlock.innerHTML = count
    }, 1000)
}

const stopTimer = () => {
    clearInterval(timerId)
    timerId = null                  
}

const resetTimer = () => {
    stopTimer()
    count = 0
    secondsBlock.innerHTML = count
}

if (secondsBlock) {
    startButton.onclick = startTimer
    stopButton.onclick = stopTimer
    resetButton.onclick = resetTimer
}


const tabContentBlocks = document.querySelectorAll('.tab_content_block')
const tabs = document.querySelectorAll('.tab_content_item')
const tabsParent = document.querySelector('.tab_content_items')

let currentTab = 0
let sliderId = null

const showTab = (index) => {
    tabContentBlocks.forEach((block) => block.style.display = 'none')
    tabs.forEach((tab) => tab.classList.remove('tab_content_item_active'))

    tabContentBlocks[index].style.display = 'flex'
    tabs[index].classList.add('tab_content_item_active')
    currentTab = index
}

const startSlider = () => {
    clearInterval(sliderId)        
    sliderId = setInterval(() => {
        showTab((currentTab + 1) % tabs.length)
    }, 3000)
}

if (tabsParent) {
    tabsParent.onclick = (event) => {
        tabs.forEach((tab, index) => {
            if (event.target === tab) {
                showTab(index)
                startSlider()       
            }
        })
    }

    showTab(currentTab)
    startSlider()
}

const charactersList = document.querySelector('.characters-list')

const renderCharacters = (characters) => {
    characters.forEach((character) => {
        const card = document.createElement('div')
        card.classList.add('character-card')
        card.innerHTML = `
            <div class="character-photo">
                <img src="${character.person_photo}" alt="${character.name}">
            </div>
            <h4>${character.name}</h4>
            <h4>Age: ${character.age}</h4>
        `
        card.querySelector('img').onerror = (event) => {
            event.target.src = 'https://via.placeholder.com/250'
        }
        charactersList.append(card)
    })
}

const getCharacters = async () => {
    try {
        const response = await fetch('../data/characters.json')
        const data = await response.json()
        renderCharacters(data)
    } catch (error) {
        console.log(error)
    }
}

if (charactersList) getCharacters()

const getBio = async () => {
    try {
        const response = await fetch('../data/bio.json')
        const data = await response.json()
        console.log(data)
    } catch (error) {
        console.log(error)
    }
}

getBio()




const userForm = document.querySelector('#user_form')
const formResult = document.querySelector('#form_result')

const POST_URL = 'https://jsonplaceholder.typicode.com/posts'

const showMessage = (text, color) => {
    formResult.textContent = text
    formResult.style.color = color
}

const validateForm = ({ name, email, password, age, gender, agree }) => {
    if (!name.value.trim()) return 'Введите имя'
    if (!email.value.trim() || !email.validity.valid) return 'Введите правильный email'
    if (password.value.trim().length < 6) return 'Пароль должен быть не короче 6 символов'
    const years = Number(age.value)
    if (!Number.isInteger(years) || years < 1 || years > 120) return 'Введите возраст от 1 до 120'
    if (!gender.value) return 'Выберите пол'
    if (!agree.checked) return 'Дайте согласие на обработку данных'
    return ''
}

const sendData = async (type) => {
    const formData = new FormData(userForm)

    const options = type === 'json'
        ? {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(Object.fromEntries(formData))
        }
        : { method: 'POST', body: formData }

    const response = await fetch(POST_URL, options)
    if (!response.ok) throw new Error(`Ошибка сервера: ${response.status}`)
    return response.json()
}

if (userForm) {
    userForm.onsubmit = async (event) => {
        event.preventDefault()

        const error = validateForm(userForm.elements)
        if (error) return showMessage(error, 'red')

        const buttons = userForm.querySelectorAll('button')
        buttons.forEach((button) => button.disabled = true)
        showMessage('Отправка...', 'white')

        try {
            const data = await sendData(event.submitter.value)
            console.log(data)
            showMessage('Данные отправлены', 'green')
            userForm.reset()
        } catch (error) {
            console.log(error)
            showMessage('Не удалось отправить данные. Проверьте интернет и попробуйте снова', 'red')
        } finally {
            buttons.forEach((button) => button.disabled = false)
        }
    }
}