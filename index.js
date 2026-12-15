const nums = document.querySelectorAll('.num')
const input = document.querySelector('.display')
const signs = document.querySelectorAll('.sign')
const clearing = document.querySelector('.remove-element-c')
const delonce = document.querySelector('.remove-element-r')
const equal = document.querySelector('.equal')
const dot = document.querySelector('.dot')

const operators = ['+', '-', '*', '/']

input.readOnly = true

function getCurrentNumber() {
    return input.value.split(/[+\-*/]/).at(-1)
}

nums.forEach(num => {
    num.addEventListener('click', () => {
        if (input.value === 'error') input.value = ''

        const currentNumber = getCurrentNumber()

        if (currentNumber === '0') {
            input.value = input.value.slice(0, -1)
            input.value += num.textContent
        } else {
            input.value += num.textContent
        }
    })
})

delonce.addEventListener('click', () => {
    input.value = input.value.slice(0, -1)
})

clearing.addEventListener('click', () => {
    input.value = ''
})

signs.forEach(sign => {
    sign.addEventListener('click', () => {
        if (input.value === '' || input.value === 'error') return

        if (operators.includes(input.value.at(-1))) {
            input.value = input.value.slice(0, -1)
        }

        if (sign.textContent === '✕') {
            input.value += '*'
        } else if (sign.textContent === '÷') {
            input.value += '/'
        } else {
            input.value += sign.textContent
        }
    })
})

equal.addEventListener('click', () => {
    if (input.value === '') return

    try {
        const result = eval(input.value)

        if (!Number.isFinite(result)) {
            input.value = 'error'
        } else {
            input.value = result
        }
    } catch {
        input.value = 'error'
    }
})

dot.addEventListener('click', () => {
    if (input.value === 'error') input.value = ''

    const currentNumber = getCurrentNumber()

    if (currentNumber.includes('.')) return

    if (currentNumber === '') {
        input.value += '0'
    }

    input.value += '.'
})
