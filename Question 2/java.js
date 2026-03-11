let list = document.getElementById("list");
let itemInput = document.getElementById("item");
let removedDiv = document.getElementById("removed");
let removedCount = 0;

// These are colors for list items
function updateColors() {
    let items = list.getElementsByTagName("li");
    for (let i = 0; i < items.length; i++) {
        items[i].style.backgroundColor = (i % 2 === 0) ? "white" : "yellow";
    }
}

// This add button functionality
document.getElementById("add").addEventListener("click", function() {
    let text = itemInput.value.trim();
    if (text !== "") {
        let words = text.split(" ");
        words.forEach(word => {
            let li = document.createElement("li");
            li.textContent = word;
            list.appendChild(li);
        });
        updateColors();
    }
    itemInput.value = ""; // Delete entry
});

// This remove button functionality
document.getElementById("remove").addEventListener("click", function() {
    let text = itemInput.value.trim().toLowerCase();
    if (text !== "") {
        let items = list.getElementsByTagName("li");
        for (let i = 0; i < items.length; i++) {
            if (items[i].textContent.toLowerCase() === text) {
                // Show items that were removed
                let removedItem = document.createElement("div");
                removedItem.style.color = "red";
                removedItem.style.fontWeight = "bold";
                removedItem.textContent = items[i].textContent;
                removedDiv.appendChild(removedItem);

                list.removeChild(items[i]);
                removedCount++;

                let countDisplay = document.createElement("div");
                countDisplay.style.color = "green";
                countDisplay.textContent = removedCount + " item(s) removed";
                removedDiv.appendChild(countDisplay);

                updateColors();
                break; // this remove only first entry
            }
        }
    }
    itemInput.value = ""; // clear input
});
