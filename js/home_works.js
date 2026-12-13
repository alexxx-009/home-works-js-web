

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
