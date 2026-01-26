const inputItem = document.getElementById('inputItem'); //input ID
const addButton = document.getElementById('addButton'); //button ID
const shoppingCart = document.getElementById('shoppingCart'); //unorder list ID


//empty shopping list that items can be added into
let shoppingList = [];

function getList() {
    shoppingCart.textContent = '';

    if (shoppingList.length === 0) {
        const emptyMessage = document.createElement('li');
        emptyMessage.className = 'empty-message'; //gives the messages a class so I can make it pretty in CSS
        emptyMessage.textContent = 'You have no items on your list!'; //message that is displayed when there are no items in cart 
        shoppingCart.appendChild(emptyMessage);
        return;
    }
    shoppingList.forEach((item, index) => {
        const onList = document.createElement('li');
        //I used this in my form practice homework! Span just makes it so that it takes up only as much space as the content within!
        const span = document.createElement('span');
        span.textContent = item;
        
        //adds the delete button when the user types an item...originally thought this was supposed to be outside the getlist() 
        const deleteButton = document.createElement('button');
        deleteButton.className = 'deleteIt'; //again, need to give it a class if I want to do anything with it in CSS
        deleteButton.textContent = 'Delete';
        deleteButton.addEventListener('click', function() {
            deleteItem(index);
        });

        onList.appendChild(span);
        onList.appendChild(deleteButton);
        shoppingCart.appendChild(onList);
    });
}

function addItem() {
    const typedItem = inputItem.value; //gives this variable the value of what the user is typing
    if (typedItem === '') {
        return; //handels if there is an empty string, nothing will be added
    };
    shoppingList.push(typedItem);
    inputItem.value = ''; //returns value of the users input to an empty string, so the user can type anotehr item
    getList();
}

function deleteItem(index) {
    shoppingList.splice(index, 1); //removes the item at THAT index once
    getList();
}


addButton.addEventListener('click', addItem);//if user clicks add button
inputItem.addEventListener('keydown', function() { //if user hits enter key (says the internet)
    if (event.key === 'Enter') {
        addItem();
    }
})

getList();