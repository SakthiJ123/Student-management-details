const api = "http://localhost:5000";

async function loadStudents() {
    const res = await fetch(`${api}/students`);
    const data = await res.json();

    const list = document.getElementById("list");
    list.innerHTML = "";

    data.forEach(student => {
        list.innerHTML += `
        <li>
            ${student.name} - ${student.age} - ${student.course}
            <button onclick="deleteStudent('${student._id}')">Delete</button>
            <button onclick="editStudent('${student._id}', '${student.name}', '${student.age}', '${student.course}')">Edit</button>
        </li>`;
    });
}

async function addStudent() {
    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const course = document.getElementById("course").value;

    await fetch(`${api}/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, age, course })
    });

    loadStudents();
}

async function deleteStudent(id) {
    await fetch(`${api}/delete/${id}`, { method: "DELETE" });
    loadStudents();
}

function editStudent(id, name, age, course) {
    document.getElementById("name").value = name;
    document.getElementById("age").value = age;
    document.getElementById("course").value = course;

    const btn = document.querySelector("button");
    btn.innerText = "Update";
    btn.onclick = async () => {
        await fetch(`${api}/update/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: document.getElementById("name").value,
                age: document.getElementById("age").value,
                course: document.getElementById("course").value
            })
        });

        btn.innerText = "Add";
        btn.onclick = addStudent;
        loadStudents();
    };
}

loadStudents();
