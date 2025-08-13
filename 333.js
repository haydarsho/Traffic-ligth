let div1 = document.querySelector(".div1")
let div2 = document.createElement("div")
let user = document.createElement("h1")
user.innerText = "User Managment"
user.style.color = "white"
div2.style.borderRadius="15px"
div2.style.display = "flex"
div2.style.justifyContent = "space-between"
div2.style.alignItems = "center"
div2.style.padding = "10px"
div2.append(user)
div1.append(div2)
div2.style.width = "max"
div2.style.background = "blue"
div2.style.height = "60px"
let b1 = document.createElement("button")
let b2 = document.createElement("button")
b1.style.borderRadius="7px"
b2.style.borderRadius="7px"
b1.style.border="none"
b2.style.border="none"
b1.style.boxShadow="5px 5px 5px rgba(0, 0, 0, 0.5)"
b2.style.boxShadow="5px 5px 5px rgba(0, 0, 0, 0.5)"
b1.style.padding= "7px"
b1.innerHTML = "📄Exoprt to Exel"
b2.innerHTML = "➕Add new user"
let div3= document.createElement("div")
div3.style.display = "flex"
div3.style.gap = "20px"
div3.append(b1,b2)
div2.append(div3)

let user2 = [

{

id : "#",
name : "Name",
Date : "Date Create",
role : "Role",
statuse : "Statuse",
action : "Action",

},

{

id : "1",
name : "Ysufe",
Date : "02/11/2009",
role : "admin",
statuse : "🟢active",
action : "⚙️ ❌",

},


{

id : "2",
name : "Yahyo",
date : "01/07/2007",
role : "Ustod",
statuse : "🟢active",
action : "⚙️ ❌",

},

{

id : "3",
name : "Alisa",
date : "15/11/2009",
role : "Student",
statuse : "🟢active",
action : "⚙️ ❌",

},

{

id : "4",
name : "Talab",
date : "11/09/2008",
role : "Student",
statuse : "🟢active",
action : "⚙️ ❌",

},

{

id : "5",
name : "Miles",
date : "12/08/2003",
role : "Student",
statuse : "🟢active",
action : "⚙️ ❌",

},
]



user2.forEach((element) => {
    let dive = document.createElement("div")

    dive.style.display = "flex";
dive.style.alignItems = "center"
dive.style.gap = "190px"


    let div4 = document.createElement("h2")
    div4.innerHTML = element.id

    let div5 = document.createElement("h2")
    div5.innerHTML = element.name 

    let div6 = document.createElement("h2")
    div6.innerHTML = element.date
    
    let div7 = document.createElement("h2")
    div7.innerHTML = element.role

    let div8 = document.createElement("h2")
    div8.innerHTML = element.statuse

    let div9 = document.createElement("h2")
    div9.innerHTML = element.action 

    dive.append(div4,div5,div6,div7,div8,div9)
    div1.append(dive)

});

let div11  = document.createElement("div")

let h2 = document.createElement("h2")
h2.innerText="Showing 5 out of 25 entries"
h2.style.paddingTop="50px"

let h3 = document.createElement("h2")
h3.innerText="previous  [1 - 2 - 3️⃣ - 4 - 5]  Next"
h3.style.paddingTop="50px"

div11.append(h2,h3)
div11.style.display="flex"
div11.style.gap="800px"

div1.append(div11)

