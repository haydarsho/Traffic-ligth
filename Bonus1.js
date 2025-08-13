let box = document.querySelector(".box");
let dialog1 = document.querySelector(".dialog1");
let Client = document.querySelector(".Client");
let inp1 = document.querySelector(".inp1");
let inp2 = document.querySelector(".inp2");
let inp3 = document.querySelector(".inp3");
let save = document.querySelector(".save");
let sel = document.querySelector(".sel");

let user = [
  {
    name: "Yahyo",
    age: "16",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9Xb-IQGY3AY3zA7i1CjKsXg53Eyn4ls2IGHrm9vQi_fhdG8BHBNyrJOXQ9zISGL0W8No&usqp=CAU",
    id: 1,
    
  },

  {
    name: "Murodbek",
    age: "20",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9Xb-IQGY3AY3zA7i1CjKsXg53Eyn4ls2IGHrm9vQi_fhdG8BHBNyrJOXQ9zISGL0W8No&usqp=CAU",
    id: 2,
    
  },

  {
    name: "Talabsho",
    age: "18",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9Xb-IQGY3AY3zA7i1CjKsXg53Eyn4ls2IGHrm9vQi_fhdG8BHBNyrJOXQ9zISGL0W8No&usqp=CAU",
    id: 3,
    
  },

  {
    name: "Haydarsho",
    age: "17",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9Xb-IQGY3AY3zA7i1CjKsXg53Eyn4ls2IGHrm9vQi_fhdG8BHBNyrJOXQ9zISGL0W8No&usqp=CAU",
    id: 4,
    
  },

   {
    name: "Musab",
    age: "35",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9Xb-IQGY3AY3zA7i1CjKsXg53Eyn4ls2IGHrm9vQi_fhdG8BHBNyrJOXQ9zISGL0W8No&usqp=CAU",
    id: 5,
    
  },

   {
    name: "Musin",
    age: "11",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9Xb-IQGY3AY3zA7i1CjKsXg53Eyn4ls2IGHrm9vQi_fhdG8BHBNyrJOXQ9zISGL0W8No&usqp=CAU",
    id: 6,
    
  },

   {
    name: "Jake",
    age: "10",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9Xb-IQGY3AY3zA7i1CjKsXg53Eyn4ls2IGHrm9vQi_fhdG8BHBNyrJOXQ9zISGL0W8No&usqp=CAU",
    id: 7,
    
  },

   {
    name: "Abuali",
    age: "20",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9Xb-IQGY3AY3zA7i1CjKsXg53Eyn4ls2IGHrm9vQi_fhdG8BHBNyrJOXQ9zISGL0W8No&usqp=CAU",
    id: 8,
    
  },

   {
    name: "Shrek",
    age: "55",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9Xb-IQGY3AY3zA7i1CjKsXg53Eyn4ls2IGHrm9vQi_fhdG8BHBNyrJOXQ9zISGL0W8No&usqp=CAU",
    id: 9,
    
  },

   {
    name: "Babnik",
    age: "33",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9Xb-IQGY3AY3zA7i1CjKsXg53Eyn4ls2IGHrm9vQi_fhdG8BHBNyrJOXQ9zISGL0W8No&usqp=CAU",
    id: 10,
    
  },

   {
    name: "Liker",
    age: "5",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9Xb-IQGY3AY3zA7i1CjKsXg53Eyn4ls2IGHrm9vQi_fhdG8BHBNyrJOXQ9zISGL0W8No&usqp=CAU",
    id: 11,
  
  },

   {
    name: "Saitama",
    age: "4",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9Xb-IQGY3AY3zA7i1CjKsXg53Eyn4ls2IGHrm9vQi_fhdG8BHBNyrJOXQ9zISGL0W8No&usqp=CAU",
    id: 12,
    
  },

   {
    name: "Messi",
    age: "41",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9Xb-IQGY3AY3zA7i1CjKsXg53Eyn4ls2IGHrm9vQi_fhdG8BHBNyrJOXQ9zISGL0W8No&usqp=CAU",
    id: 13,
    
  },

   {
    name: "Numon",
    age: "34",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9Xb-IQGY3AY3zA7i1CjKsXg53Eyn4ls2IGHrm9vQi_fhdG8BHBNyrJOXQ9zISGL0W8No&usqp=CAU",
    id: 14,
    
  },

   {
    name: "Hulk",
    age: "11",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9Xb-IQGY3AY3zA7i1CjKsXg53Eyn4ls2IGHrm9vQi_fhdG8BHBNyrJOXQ9zISGL0W8No&usqp=CAU",
    id: 15,
   
  },

   {
    name: "Opomsok",
    age: "19",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9Xb-IQGY3AY3zA7i1CjKsXg53Eyn4ls2IGHrm9vQi_fhdG8BHBNyrJOXQ9zISGL0W8No&usqp=CAU",
    id: 16,
    
  },
 
];


let cnt = null;

function deleter(id) {
  user = user.filter((e) => e.id != id);
  add(user);
}

Client.onclick = () => {
  cnt = null;
  inp1.value = "";
  inp2.value = "";
  inp3.value = "";
 
  dialog1.showModal();
};

save.onclick = () => {
  let cnt1 = parseInt(inp2.value);

  if (cnt1 < 18) {
    alert("You can not");
    return;
  }

  if (cnt) {
    
    user = user.map((e) =>
      e.id === cnt
        ? {
            ...e,
            name: inp1.value,
            age: cnt1,
            img: inp3.value,
          
          }
        : e
    );
  } else {
    
    let news = {
      name: inp1.value,
      age: cnt1,
      img: inp3.value,

      id: Date.now(),
    };
    user.push(news);
  }

  add(user);
  dialog1.close();
  cnt = null;
};

function add1(id) {
  let edit1 = user.find((e) => e.id === id);
  if (!edit1) return;

  cnt = id;

  inp1.value = edit1.name;
  inp2.value = edit1.age;
  inp3.value = edit1.img;


  dialog1.showModal();
}

function add(data) {
  box.innerHTML = "";
  data.forEach((e) => {
    let cont = document.createElement("div");
    cont.classList.add("cont");

    if (parseInt(e.age) >= 18) {
      cont.style.border = "4px solid green";
    } else {
      cont.style.border = "4px solid red";
    }

  
    let edabit = document.createElement("button");
    edabit.innerHTML = "Edit";
    edabit.style.position = "absolute";
    edabit.style.top = "5px";
    edabit.style.left = "5px";
    edabit.onclick = () => add1(e.id);

   
    cont.style.position = "relative";

    let h1 = document.createElement("h2");
    h1.innerHTML = e.name;

    let img = document.createElement("img");
    img.src = e.img;
    img.classList.add("img1");

    let age = document.createElement("p");
    age.innerHTML = "Age: " + e.age;

    let delet = document.createElement("button");
    delet.innerHTML = "❌";
    delet.classList.add("delet");
    delet.onclick = () => deleter(e.id);

    cont.append(edabit, img, h1, age, delet);
    box.append(cont);
  });
}

add(user);
