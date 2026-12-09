const gmailInput = document.getElementById('gmail_input');
const gmailButton = document.getElementById('gmail_button');
const gmailResult = document.getElementById('gmail_result');

const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

gmailButton.addEventListener('click', () => {
    const value = gmailInput.value.trim();

    if (gmailRegex.test(value)) {

        gmailResult.textContent = 'Почта указана верно';
        gmailResult.style.color = 'green';
    } else {

        gmailResult.textContent = 'Почта указана не верно';
        gmailResult.style.color = 'red';
    }
});

const parentBlock = document.querySelector('.parent_block');
const childBlock = document.querySelector('.child_block');

const step = 2;

function moveRight(position) {

    const maxLeft = parentBlock.clientWidth - childBlock.clientWidth;

    if (position >= maxLeft) {
        childBlock.style.left = `${maxLeft}px`;
        return;
    }

    childBlock.style.left = `${position}px`;

    setTimeout(() => moveRight(position + step), 16);
}

moveRight(0);