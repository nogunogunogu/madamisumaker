const timeSelect = document.getElementById("time")

for(let h=0;h<24;h++){
  for(let m=0;m<60;m+=15){

    const hh = String(h).padStart(2,'0')
    const mm = String(m).padStart(2,'0')

    const option = document.createElement("option")
    option.value = hh+":"+mm
    option.textContent = hh+":"+mm

    timeSelect.appendChild(option)
  }
}

function addCharacter(){

 const name = document.getElementById("name").value
 const job = document.getElementById("job").value

 const li = document.createElement("li")
 li.textContent = name + "（"+job+"）"

 document.getElementById("charList").appendChild(li)

}

function addEvent(){

 const time = document.getElementById("time").value
 const event = document.getElementById("event").value

 const li = document.createElement("li")
 li.textContent = time + " : " + event

 document.getElementById("timeline").appendChild(li)

}