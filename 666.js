let div1 = document.querySelector(".div1");

let user2 = [
    { id: "1", name: "Ada Merino", contact: "+1(936)315-7811", age: "53", status: "Rejected" },
    { id: "2", name: "Anges Grifin", contact: "+1(435)465-3456", age: "22", status: "Verified" },
    { id: "3", name: "Amy Patty", contact: "+1(906)456-6789", age: "65", status: "Verified" },
    { id: "4", name: "Andrew Brown", contact: "+1(379)988-4357", age: "23", status: "Rejected" },
];


let modal = document.createElement("div");
modal.style.position = "fixed";
modal.style.top = "0";
modal.style.left = "0";
modal.style.width = "100vw";
modal.style.height = "100vh";
modal.style.backgroundColor = "rgba(0,0,0,0.5)";
modal.style.display = "none";
modal.style.justifyContent = "center";
modal.style.alignItems = "center";
modal.style.zIndex = "10000";


let modal2 = document.createElement("div");
modal2.style.backgroundColor = "white";
modal2.style.padding = "20px";
modal2.style.borderRadius = "15px";
modal2.style.width = "350px";
modal2.style.boxShadow = "0 2px 10px rgba(0,0,0,0.3)";
modal.appendChild(modal2);

document.body.appendChild(modal);

function modal3(title, user3 = null) {
    modal.style.display = "flex";
    modal2.innerHTML = "";

    let h2 = document.createElement("h2");
    h2.innerText = title;
    modal2.appendChild(h2);

   
    let modal5 = document.createElement("modal5");
    modal5.style.display = "flex";
    modal5.style.flexDirection = "column";
    modal5.style.gap = "10px";

    let fields = ["name", "contact", "age", "status"];
    let inputs = {};

    fields.forEach(field => {
        let modal4 = document.createElement("modal4");
        modal4.innerText = field.charAt(0).toUpperCase() + field.slice(1);

        let input = document.createElement("input");
        input.type = "text";
        input.required = true;
        input.style.width = "100%";
        input.style.padding = "5px";
        input.style.borderRadius = "5px";
        input.style.border = "1px solid #ccc";

        if (user3 !== null) {
            input.value = user2[user3][field];
        }

        inputs[field] = input;
        modal4.appendChild(input);
        modal5.appendChild(modal4);
    });

    
    let cont = document.createElement("div");
    cont.style.display = "flex";
    cont.style.justifyContent = "flex-end";
    cont.style.gap = "10px";
    cont.style.marginTop = "15px";

    let cancel = document.createElement("button");
    cancel.type = "button";
    cancel.innerText = "Cancel";
    cancel.onclick = () => modal.style.display = "none";

    let save = document.createElement("button");
    save.type = "submit";
    save.innerText = user3 === null ? "Add" : "Save";

    cont.append(cancel, save);
    modal5.appendChild(cont);

    modal5.onsubmit = (e) => {
        e.preventDefault();
        let news = {};
        for (let field of fields) {
            news[field] = inputs[field].value.trim();
        }
        if (user3 === null) {
            let news2 = (user2.length + 1).toString();
            user2.push({ id: news2, ...newsr });
        } else {
            user2[user3] = { id: user2[user3].id, ...news };
        }
        modal.style.display = "none";
        add1();
    };

    modal2.appendChild(modal5);
}

function add1() {
    div1.innerHTML = "";

    let div2 = document.createElement("div");
    div2.className = "div4";
    div2.style.display = "grid";
    div2.style.gridTemplateColumns = "50px 250px 200px 100px 120px 200px"; // чуть увеличил для фото+имя
    div2.style.fontWeight = "bold";
    div2.style.padding = "10px 0";
    div2.style.background = "#f0f0f0";
    div2.style.width = "830px";
    div2.style.marginBottom = "10px";

    ["ID", "Name", "Contact", "Age", "Status", "Actions"].forEach(text => {
        let div3 = document.createElement("div");
        div3.innerText = text;
        div2.append(div3);
    });
    div1.append(div2);

    user2.forEach((user, index) => {
        let div4 = document.createElement("div");
        div4.className = "div4";
        div4.style.display = "grid";
        div4.style.gridTemplateColumns = "50px 250px 200px 100px 120px 200px";
        div4.style.alignItems = "center";
        div4.style.padding = "20px 0";
        div4.style.borderBottom = "1px solid #ddd";
        div4.style.width = "830px";

        let id = document.createElement("div");
        id.innerText = user.id;

      
        let name = document.createElement("div");
        name.style.display = "flex";
        name.style.alignItems = "center";
        name.style.gap = "10px";

        let img = document.createElement("img");
        img.src = "https://img.freepik.com/free-vector/user-circles-set_78370-4704.jpg?semt=ais_hybrid&w=740&q=80";
        img.style.width = "40px";
        img.style.height = "40px";
        img.style.borderRadius = "50%";
        img.alt = "User photo";

        let name2 = document.createElement("span");
        name2.innerText = user.name;

        name.append(img, name2);

        let contact = document.createElement("div");
        contact.innerText = user.contact;

        let age = document.createElement("div");
        age.innerText = user.age;

        let status = document.createElement("div");
        status.innerText = user.status;

        let actions = document.createElement("div");
        actions.style.display = "flex";
        actions.style.gap = "5px";

        let edit2 = document.createElement("button");
        edit2.innerText = "✏️";
        edit2.title = "Edit";
        edit2.onclick = () => modal3("Edit User", index);

        let delete2 = document.createElement("button");
        delete2.innerText = "🗑️";
        delete2.title = "Delete";
        delete2.onclick = () => {
            user2.splice(index, 1);
            add1();
        };

        let add2 = document.createElement("button");
        add2.innerText = "➕";
        add2.title = "Add New";
        add2.onclick = () => modal3("Add New User", null);

        actions.append(edit2, delete2, add2);
        div4.append(id, name, contact, age, status, actions);
        div1.append(div4);
    });
}


add1();
