function Item({ item, onUpdateItem }) {

  function handleAddToCartClick() {
    fetch(`http://localhost:4000/items/${item.id}`,
      {
        method :  'PATCH',
        headers : {
          'Content-type' : 'application/json'
        },
        body : JSON.stringify({isInCart : !item.isInCart}),
      }
    )
    .then((response) => {
      if (!response.ok){
        throw new Error('Error occurred:')
      }else{
        return response.json()
      }
    })
    .then(updatedItem => {
      onUpdateItem(updatedItem)
    })
    .catch((error) => console.log('Fetching failed', error))
  }

  return (
    <li className={item.isInCart ? "in-cart" : ""}>
      <span>{item.name}</span>
      <span className="category">{item.category}</span>
      <button className={item.isInCart ? "remove" : "add"} onClick={handleAddToCartClick}>
        {item.isInCart ? "Remove From" : "Add to"} Cart
      </button>
      <button className="remove">Delete</button>
    </li>
  );
}

export default Item;
