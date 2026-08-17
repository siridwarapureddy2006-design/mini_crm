const API = "http://localhost:5000";

// Add Lead
function addLead() {
    fetch(API + "/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: name.value,
            email: email.value,
            status: status.value
        })
    }).then(() => loadLeads());
}

// Load Leads
function loadLeads() {
    fetch(API + "/leads")
        .then(res => res.json())
        .then(data => {
            list.innerHTML = "";
            data.forEach(l => {
                list.innerHTML += `
                    <li>
                        ${l.name} - ${l.status}
                        <button onclick="deleteLead('${l._id}')">Delete</button>
                    </li>`;
            });
        });
}

// Delete
function deleteLead(id) {
    fetch(API + "/delete/" + id, { method: "DELETE" })
        .then(() => loadLeads());
}

loadLeads();