function updateInventory(inventory, shipment) {
  // inventory is empty
  if (inventory.length == 0){
    inventory = Array.from(shipment);
  } // number of elements in shipment array is equals or greater than number of elements in inventory array
  else if ((inventory.length == shipment.length) || (shipment.length > inventory.length)){
    let idx = 0;

    while (idx < shipment.length){
      let idx2 = 0;

      while (idx2 < inventory.length){
        // shipment item found in inventory
        if (shipment[idx][1] == inventory[idx2][1]){
          let qty = inventory[idx2][0] + shipment[idx][0];
          inventory[idx2][0] = qty;
          idx2 = inventory.length;
        }
        idx2 = idx2 + 1;
      }

      // shipment item not found in inventory
      if (idx2 == inventory.length){
        inventory.push(shipment[idx]);
      }

      idx = idx + 1;
    }
  }

  return inventory;
}
