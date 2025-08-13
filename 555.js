let box = document.querySelector(".box");
let save = document.querySelector(".save");
let inp1 = document.querySelector(".inp1");
let inp2 = document.querySelector(".inp2");
let inp3 = document.querySelector(".inp3");
let edit = document.querySelector(".edit");
let editName = document.querySelector(".editName");
let scr = document.querySelector(".scr");

let modal = document.querySelector(".modal");
let btn = document.querySelector(".btn");
let btn1 = document.querySelector(".btn1");
let cancel = document.querySelector(".cancel");
let idx=null
let user = [
  {
    name: "Yahyo",
    img: "https://cdn-icons-png.flaticon.com/512/9187/9187604.png",
    country: "Dushanbe 63 mkr",
    id: 1,
  },

  {
    name: "Talabsho",
    img: "https://cdn-icons-png.flaticon.com/512/9187/9187604.png",
    country: "Dushanbe 61 mkr",
    id: 2,
  },

  {
    name: "Murodbek",
    img: "https://cdn-icons-png.flaticon.com/512/9187/9187604.png",
    country: "Dushanbe",
    id: 3,
  },

  {
    name: "Haydarsho",
    img: "https://cdn-icons-png.flaticon.com/512/9187/9187604.png",
    country: "Dushanbe",
    id: 4,
  },
];

function deleter(id) {
  user = user.filter((e) => e.id != id);
  add(user);
}

btn.onclick = () => {
  modal.showModal();
};

cancel.onclick = () => {
  modal.close();
};

save.onclick = () => {
  let news = {
    name: inp1.value,
    img: inp2.value,
    country: inp3.value,
    id: Date.now(),
  };
  user.push(news);
  modal.close();
  add(user);
};

btn1.onclick = () => {
  user = user.map((e) => {
    if (e.id == idx) {
      return {
        ...e,
        name: editName.value,
      };
    }
    return e;
  });
  add(user);
  edit.close();
};



scr.oninput=()=>{

let cnt = user
cnt = user.filter((e)=>e.name.toLowerCase().includes(scr.value.toLowerCase()))
add(cnt)
    
}



function add(data) {
  box.innerHTML = "";

  data.forEach((e) => {
    let cont = document.createElement("div");
    cont.classList.add("cont");
    cont.style.background = e.back;

    let imge = document.createElement("img");
    imge.src = e.img;
    imge.style.width = "200px";

    let h1 = document.createElement("h1");
    h1.innerHTML = e.name;
    h1.classList.add("h1");

    let delet = document.createElement("button");
    delet.innerHTML = "Delete";
    delet.classList.add("delet");

    delet.onclick = () => {
      deleter(e.id);
    };

    let btnEdit = document.createElement("button");
    btnEdit.innerHTML = "edit";
    btnEdit.onclick = () => {
      edit.showModal();
      editName.value = e.name;
      idx = e.id;
    };

    cont.append(imge, h1, delet, btnEdit);
    box.append(cont);
  });
}

add(user);

