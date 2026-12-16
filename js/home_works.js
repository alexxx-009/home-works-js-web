

const gmailInput = document.querySelector('#gmail_input')
const gmailButton = document.querySelector('#gmail_button')
const gmailResult = document.querySelector('#gmail_result')

const gmailRegExp = /^[a-zA-Z0-9._%+-]+@gmail\.com$/

if (gmailButton) {
    gmailButton.onclick = () => {
        if (gmailRegExp.test(gmailInput.value.trim())) {
            gmailResult.innerHTML = 'Почта указана верно'
            gmailResult.style.color = 'green'
        } else {
            gmailResult.innerHTML = 'Почта указана не верно'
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



function delay(value, ms, shouldFail = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            shouldFail ? reject(new Error(`Ошибка при обработке: ${value}`)) : resolve(value)
        }, ms)
    })
}

const taskOneThen = () => {
    return delay(1, 500)
        .then((first) => {
            console.log('Шаг 1:', first)
            return delay(first + 1, 500, true)
        })
        .then((second) => {
            console.log('Шаг 2:', second)
            return delay(second + 1, 500)
        })
        .then((third) => {
            console.log('Шаг 3:', third)
        })
        .catch((error) => {
            console.log('catch:', error.message)
        })
        .finally(() => {
            console.log('finally сработал')
        })
}

const taskOneAsync = async () => {
    try {
        const first = await delay(1, 500)
        console.log('Шаг 1:', first)
        const second = await delay(first + 1, 500, true)
        console.log('Шаг 2:', second)
        const third = await delay(second + 1, 500)
        console.log('Шаг 3:', third)
    } catch (error) {
        console.log('catch:', error.message)
    } finally {
        console.log('finally сработал')
    }
}

const taskTwoArray = async () => {
    const values = [10, 20, 30, 40]
    const results = []

    for (const value of values) {
        try {
            const result = await delay(value, 300, Math.random() > 0.7)
            results.push({ value: result, error: null })
        } catch (error) {
            results.push({ value, error: error.message })
        }
    }

    console.log('Результат массива:', results)
    return results
}

const taskThreeAll = async () => {
    try {
        const results = await Promise.all([
            delay('A', 300),
            delay('B', 600, true),
            delay('C', 900),
            delay('D', 1200)
        ])
        console.log('Promise.all:', results)
    } catch (error) {
        console.log('Promise.all упал на первой ошибке:', error.message)
    }
}

const taskThreeAllSettled = async () => {
    const results = await Promise.allSettled([
        delay('A', 300),
        delay('B', 600, true),
        delay('C', 900),
        delay('D', 1200)
    ])

    const succeeded = results
        .filter((item) => item.status === 'fulfilled')
        .map((item) => item.value)

    const failed = results
        .filter((item) => item.status === 'rejected')
        .map((item) => item.reason.message)

    console.log('succeeded:', succeeded)
    console.log('failed:', failed)
}

const taskThreeRace = async () => {
    try {
        const winner = await Promise.race([
            delay('Полезный результат', 2000),
            delay('Таймаут', 500, true)
        ])
        console.log('Race победитель:', winner)
    } catch (error) {
        console.log('Race закончился ошибкой:', error.message)
    }
}

const runHomework = async () => {
    console.log('--- Задача 1: then/catch/finally ---')
    await taskOneThen()

    console.log('--- Задача 2: async/await ---')
    await taskOneAsync()

    console.log('--- Задача 2: массив ---')
    await taskTwoArray()

    console.log('--- Задача 3: Promise.all ---')
    await taskThreeAll()

    console.log('--- Задача 3: Promise.allSettled ---')
    await taskThreeAllSettled()

    console.log('--- Задача 3: Promise.race ---')
    await taskThreeRace()
}

runHomework()
