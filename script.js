 var ul = document.getElementById("list-container");
    var input = document.getElementById("input");

    function add() {
        if (input.value.trim() === "") return; // prevent empty tasks

        var listitem = document.createElement("li");
        listitem.innerHTML = input.value + " <button onclick='deleteitem(event)'>Delete</button>";
        ul.append(listitem);
        input.value = "";
    }

    function deleteitem(event) {
        event.target.parentElement.classList.add("fade-out");
        setTimeout(() => {
            event.target.parentElement.remove();
        }, 300);
    }