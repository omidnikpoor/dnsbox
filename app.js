let icons = document.querySelectorAll('.icon')
let copyText = document.querySelector('.copy-text')
let plusBtn = document.querySelector('.plus-btn')
let closeBtn = document.querySelector('.close-btn')
let addBtn = document.querySelector('.add-btn')
let resetBtn = document.querySelector('.reset-btn')
let addPopup = document.querySelector('.add-popup')
let deleteBtns = document.querySelectorAll('.delete')
let container = document.querySelector('.container')
let dnsContainer = document.querySelector('.dns-container')
let hintText = document.querySelector('.hint-text')

console.log(hintText)

let titleInp = document.querySelector('.title-inp')
let primaryInp = document.querySelector('.pri-inp')
let secondaryInp = document.querySelector('.sec-inp')

document.body.style.opacity = '0'
setTimeout(() => {
    document.body.style.opacity = '100'
}, 1000);



// localStorage.setItem('content2', dnsContainer.innerHTML);
// let savedContent2 = localStorage.getItem('content2');

let savedContent = localStorage.getItem('content');
if (savedContent)
{
    dnsContainer.innerHTML = savedContent
    
}


// resetBtn.addEventListener('click' , function() {

//     savedContent2 = localStorage.getItem('content2');

//     dnsContainer.innerHTML = savedContent2

//     localStorage.deleteItem('content')
//     localStorage.setItem('content' , savedContent2)

    

// })

window.onload = function() {
    let savedContent = localStorage.getItem('content');
    if (savedContent) {
        dnsContainer.innerHTML = savedContent;
        addDeleteEvents(); // خیلی مهم — دوباره رو دکمه‌های حذف event بزن
    }
};

function saveContent() {

    dnsContainer.querySelectorAll('input').forEach(inp => {
        inp.setAttribute('value', inp.value);
    });

    localStorage.setItem('content', dnsContainer.innerHTML);
}

function addDeleteEvents() {
    document.querySelectorAll('.delete').forEach(deleteBtn => {
        deleteBtn.addEventListener('click', function(e) {
            e.target.parentElement.remove();
            saveContent();
        });
    });
}












icons.forEach(icon => {
    icon.addEventListener('click' , function(e) {
        let inp = e.target.parentElement.firstElementChild
        
        inp.select();
        inp.setSelectionRange(0, 99999);

        navigator.clipboard.writeText(inp.value);

        if (copyText.classList != 'active')
        {
            copyText.classList.add('active')
            setTimeout(() => {
               copyText.classList.remove('active') 
            }, 2000);
        }
    })
})

plusBtn.addEventListener('click' , function(e) {
    titleInp.focus()

    if (addPopup.classList != 'active')
    {
        addPopup.classList.add('active')
        addPopup.style.pointerEvents = 'all'
        addPopup.style.zIndex = '100'
    }
    if (container.classList != 'filter')
    {
        container.classList.add('filter')
    }
})

closeBtn.addEventListener('click' , function(e) {
    if (addPopup.classList.contains('active') )
    {
        addPopup.style.pointerEvents = 'none'
        addPopup.style.zIndex = '-100'
        addPopup.classList.remove('active')
        
    }
    if (container.classList.contains('filter'))
    {
        container.classList.remove('filter')
    }
})

addBtn.addEventListener('click' , function(e) {

    titleInp.focus()
        if (titleInp.value.length <= 0 || primaryInp.value.length <= 0 || secondaryInp.value.length <= 0)
        
    {
        hintText.style.opacity = '100'
        setTimeout(() => {
        hintText.style.opacity = '0'
        }, 2000);
    }

    else {

    let dnsBox = document.createElement('div')
    dnsBox.className = 'dns-box'

    let deleteIcon = document.createElement('div')
    deleteIcon.className = 'delete'
    deleteIcon.innerText = 'x'

    deleteIcon.addEventListener('click' , function(e) {

    let parent = e.target.parentElement
    parent.remove()

    })

    let title = document.createElement('div')
    title.innerText = titleInp.value
    title.className = 'box-title title'

    let inputContainer = document.createElement('div')
    inputContainer.className = 'input-container'

    let priBoxInp = document.createElement('div')
    priBoxInp.className = 'box-input'

    let inpTitlePri = document.createElement('div')
    inpTitlePri.innerText = 'Primary DNS'
    inpTitlePri.className = 'input-title sub'

    let inpTitleSec = document.createElement('div')
    inpTitleSec.innerText = 'Secondary DNS'
    inpTitleSec.className = 'input-title sub'

    let inpPri = document.createElement('div')
    inpPri.className = 'inp'

    let inpSec = document.createElement('div')
    inpSec.className = 'inp'

    let priInput = document.createElement('input')
    priInput.value = primaryInp.value

    let secInput = document.createElement('input')
    secInput.value = secondaryInp.value

    let imgPri = document.createElement('img')
    imgPri.src = 'copy-icon.svg'
    imgPri.className = 'icon'
    imgPri.addEventListener('click' , function(e) {
        let inpText2 = e.target.parentElement.firstElementChild
        
        inpText2.select();
        inpText2.setSelectionRange(0, 99999);

        navigator.clipboard.writeText(inpText2.value);

        if (copyText.classList != 'active')
        {
            copyText.classList.add('active')
            setTimeout(() => {
               copyText.classList.remove('active') 
            }, 2000);
        }
    })

    let imgSec = document.createElement('img')
    imgSec.src = 'copy-icon.svg'
    imgSec.className = 'icon'
    imgSec.addEventListener('click' , function(e) {
        let inpText = e.target.parentElement.firstElementChild
        
        inpText.select();
        inpText.setSelectionRange(0, 99999);

        navigator.clipboard.writeText(inpText.value);

        if (copyText.classList != 'active')
        {
            copyText.classList.add('active')
            setTimeout(() => {
               copyText.classList.remove('active') 
            }, 2000);
        }
    })

    let secBoxInp = document.createElement('div')
    secBoxInp.className = 'box-input'

    dnsBox.append(title)
    dnsBox.append(deleteIcon)
    dnsBox.append(inputContainer)
    inputContainer.append(priBoxInp)
    inputContainer.append(secBoxInp)
    priBoxInp.append(inpTitlePri)
    priBoxInp.append(inpPri)
    inpPri.append(priInput)
    inpPri.append(imgPri)
    secBoxInp.append(inpTitleSec)
    secBoxInp.append(inpSec)
    inpSec.append(secInput)
    inpSec.append(imgSec)

    dnsContainer.append(dnsBox)
    addDeleteEvents()
    saveContent()

    primaryInp.value = ''
    secondaryInp.value = ''
    titleInp.value = ''



    // Close
    if (addPopup.classList.contains('active') )
    {
        addPopup.style.pointerEvents = 'none'
        addPopup.style.zIndex = '-100'
        addPopup.classList.remove('active')
        
    }
    if (container.classList.contains('filter'))
    {
        container.classList.remove('filter')
    }

    // localStorage.setItem('content', dnsContainer.innerHTML);
    // savedContent = localStorage.getItem('content');
    // dnsContainer.innerHTML = savedContent
    saveContent()

}
    
})



dnsContainer.addEventListener('click', function(e) {
    if (e.target.classList.contains('delete')) {
        e.target.parentElement.remove()
        localStorage.setItem('content', dnsContainer.innerHTML)
    }
});

dnsContainer.addEventListener('click', function(e) {
    if (e.target.classList.contains('icon'))
    {
        let copyElem = e.target
        let inp = e.target.parentElement.firstElementChild

        inp.select()
        inp.setSelectionRange(0, 99999)

        navigator.clipboard.writeText(inp.value);

        if (copyText.classList != 'active')
        {
            copyText.classList.add('active')
            setTimeout(() => {
               copyText.classList.remove('active') 
            }, 2000)
        }


    }
})




