let add=document.querySelector('#addbtn');
let savenotes=document.querySelector('#savenotes');

let popup=document.querySelector('.popup');
let notestext=document.querySelector("#notestext");












add.addEventListener("click",()=>{
popup.classList.remove('hidden');
    notestext.value="";
})

    
let editdiv=null;


savenotes.onclick=()=>{
    popup.classList.add('hidden');
    if(editdiv)
    {
        editdiv.querySelector('p').innerText=notestext.value;
        
        let datee=new Date().toLocaleDateString();
          let time=new Date().toLocaleTimeString();
          editdiv.querySelector(".date").innerText=datee;
          editdiv.querySelector(".time").innerText=time;
          editdiv=null;
        return;
    }


    

    let text=notestext.value;
    let date=new Date().toLocaleDateString();
    let time=new Date().toLocaleTimeString();
    let note=document.createElement('div');
    note.className="main";
    let notescard=document.createElement('div');
    notescard.className="notescard";

    notescard.innerHTML=`
    <p>${text}</p>
        <span class="date">${date}</span>
         <span class="time">${time}</span>

        <div class="buttons">
            <button class="edit"> Edit</button>
            <button class="delete">Delete</button>
        </div>

    `

    let container=document.querySelector('.container');
    note.appendChild(notescard)

    container.appendChild(note);

    let deletee=notescard.querySelector('.delete');
    deletee.onclick=()=>{
        note.remove();
    }
    


        let edit=notescard.querySelector('.edit');
        edit.onclick=()=>{
            popup.classList.remove('hidden');
            let neww=notescard.querySelector("p").innerText;
            notestext.value=neww;
            editdiv=notescard;


        }



    
    


    
}
