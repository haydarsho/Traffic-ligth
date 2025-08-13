let box = document.querySelector(".box")
let save = document.querySelector(".save")
let inp1 = document.querySelector(".inp1")
let inp2 = document.querySelector(".inp2")
let inp3 = document.querySelector(".inp3")
let inp4 = document.querySelector(".inp4")
let inp5 = document.querySelector(".inp5")
let inp6 = document.querySelector(".inp6")
let inp7 = document.querySelector(".inp7")
let user = [

{

name : "Yahyo",
img : "https://cdn-icons-png.flaticon.com/512/9187/9187604.png",
country : "Dushanbe 63 mkr",
id: 1,
back : "green",
age: "18",
work: "Student Softclub",
soft : "in 5th course",

},

{

name : "Talabsho",
img : "https://cdn-icons-png.flaticon.com/512/9187/9187604.png",
country : "Dushanbe 61 mkr",
id: 2,
back : "brown",
age: "16",
work: "Student Softclub",
soft : "in 5th course",

},

{

name : "Murodbek",
img : "https://cdn-icons-png.flaticon.com/512/9187/9187604.png",
country : "Dushanbe",
id: 3,
back : "yellow",
age: "20",
work: "Teacher Softclub",
soft : "completed Softclub",


},

{

name : "Haydarsho",
img : "https://cdn-icons-png.flaticon.com/512/9187/9187604.png",
country : "Dushanbe",
id: 4,
back : "red",
age: "15",
work: "Student Softclub",
soft : "in 5th course",

},

]




function deleter(id){
    user=user.filter((e)=>e.id != id)
    add(user)
}

save.onclick=()=>{
let news ={

name:inp1.value,
img:inp2.value,
country:inp3.value,
back:inp4.value,
age:inp5.value,
work:inp6.value,
soft:inp7.value,
id:Date.now()

}
user.push(news)
add(user)

}
let info = document.createElement("button")
info.innerHTML = "❗️"
info.classList.add("info")

info.onclick = () => {
    let h2 = document.createElement("h3")
    h2.innerHTML = "Hello I'm living in " + e.country + ", I'm 16 years old, I work in a car wash near Avengers tower."
    cont.appendChild(h2)
}




function add(data) {
    box.innerHTML = ""

    data.forEach((e) => {
        let cont = document.createElement("div")
        cont.classList.add("cont")
        cont.style.background = e.back

        let imge = document.createElement("img")
        imge.src = e.img
        imge.style.width = "200px"

        let h1 = document.createElement("h1")
        h1.innerHTML = e.name
        h1.classList.add("h1")

        let delet = document.createElement("button")
        delet.innerHTML = "Delete"
        delet.classList.add("delet")

        let info = document.createElement("button")
        info.innerHTML = "❗️"
        info.classList.add("info")

       
        delet.onclick = () => {
            deleter(e.id)
        }
        info.onclick = () => {
           
            if (!cont.querySelector("h3")) {
                let h2 = document.createElement("h3")
                h2.classList.add("h2")
                h2.innerHTML = `Hello my name is ${e.name} i'm living in ${e.country}, i'm ${e.age} years old, i'm ${e.work}, i'm ${e.soft}`
                cont.appendChild(h2)
            }
        }
        cont.append(imge, h1, info, delet)
        box.append(cont)
    })
}

add(user)














