function getTarget(e) {
                        if (!e) {
                            e = window.event;
                        }
                        return e.target || e.srcElement;
                    }

var viewInfo = document.querySelector('main');
viewInfo.addEventListener('click', displayInfo, false);

function displayInfo(e) {
    var target = getTarget(e);
    if (target.tagName == "H2") {
    var tParent = target.parentNode;
    var parentDiv = tParent.children;
    console.log(parentDiv[1]);
    if (parentDiv[1].style.display == "none") {
        parentDiv[1].style.display = "block";
    } else {
        parentDiv[1].style.display = "none";
    }
}
}

var myList = document.querySelector("#codeBox ul");
var addBtn = document.getElementsByTagName('input')[0];

// STEP 1: Add trash icons to existing list items

// Get all existing list items in the codeBox
var listItems = document.querySelectorAll('#codeBox ul li');
// Get the total number of items to loop through
var totalItems = listItems.length;
// Loop through each existing list item
for (var i = 0; i < totalItems; i++) {
    // Create a new img element for the trash icon
    var trashIcon = document.createElement('img');
    // Set the source attribute to the trash can image URL
    trashIcon.setAttribute('src', 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/27019/trashcanIcon.png');
    // Add the 'listIcon' class for styling
    trashIcon.className = 'listIcon';
    // Append the trash icon to the current list item
    listItems[i].appendChild(trashIcon);
    }

    addBtn.addEventListener('click', addItem, false);

    // STEP 2: Modified addItem function to include trash icons on new items
function addItem() {
        // Prompt user for new item text
        var newItem = prompt("New Item:");
        // Create a new list item element
        var newLI = document.createElement('li');
        // Create text node with the user's input
        var newLIText = document.createTextNode(newItem);
        // Add the text to the list item
        newLI.appendChild(newLIText);
                        
        // Create trash icon for the new item
        var trashIcon = document.createElement('img');
        trashIcon.setAttribute('src', 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/27019/trashcanIcon.png');
        trashIcon.className = 'listIcon';
        // Append trash icon to the new list item
        newLI.appendChild(trashIcon);
                        
        // Add the complete list item to the list
        myList.appendChild(newLI);
    }

    // STEP 3: Add event listener to handle clicks on the list
        myList.addEventListener('click', changeProp, false);

    // STEP 3 & 4: Function to handle removing or graying out items
        function changeProp(e) {
            // Get the element that was clicked
            var target = getTarget(e);
            // Get the parent of the clicked element
            var tParent = target.parentNode;
                        
            // If the parent is a list item, user clicked the trash icon
            if (tParent.tagName == 'LI') {
            // Remove the entire list item from the list
            tParent.remove();
                        } 
        // If the target itself is a list item, user clicked the item text
        else if (target.tagName == 'LI') {
        // STEP 4: Toggle the 'selected' class to gray out or reinstate
        if (target.className == 'selected') {
            // Item is grayed out, remove the class to reinstate it
            target.className = '';
        } else {
            // Item is normal, add the class to gray it out
            target.className = 'selected';
            }
    }
}