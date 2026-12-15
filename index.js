const nums = document.querySelectorAll('.num')
const input = document.querySelector('.display')
const signs = document.querySelectorAll('.sign')
const clearing = document.querySelector('.remove-element-c')
const delonce = document.querySelector('.remove-element-r')
const equal = document.querySelector('.equal')
const dot = document.querySelector('.dot')
nums.forEach(num => {
    num.addEventListener('click', () => {
        if (
            num.textContent === '0' &&
            (input.value == '' || input.value[0] == '0')
        ) {
            input.value = '0'
            return
        } else if (input.value[0] == '0') {
            input.value = num.textContent
        } else {
            input.value += num.textContent
        }
    })
})
delonce.addEventListener('click', () => {
    const deleteOnce = input.value.slice(0, -1)
    input.value = deleteOnce
})

clearing.addEventListener('click', () => {
    const emptyString = ''
    input.value = emptyString
})

signs.forEach(sign => {
    sign.addEventListener('click', () => {
        const operators = ['+', '-', '*', '÷']

        if (input.value === '') return

        if (operators.includes(input.value.at(-1)))
            input.value = input.value.slice(0, -1)
        if (sign.textContent === '✕') {
            input.value += '*'
        } else {
            input.value += sign.textContent
        }
    })
})

equal.addEventListener('click', () => {
    try {
        if (!Number.isFinite(eval(input.value))) {
            input.value = 'error'
        } else {
            input.value = eval(input.value)
        }
    } catch {
        input.value = 'error'
    }
})

dot.addEventListener('click', () => {
    if (input.value.includes(dot.textContent)) return
    if (input.value === '') input.value += '0'
    input.value += dot.textContent
})

console.log(5 / 0)
