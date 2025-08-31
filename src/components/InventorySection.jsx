import { useState } from 'react';
import './InventorySection.css';

const InventorySection = ({ inventory, onInventoryChange }) => {
  const [customCurrency, setCustomCurrency] = useState('');

  const addCustomCurrency = () => {
    if (!customCurrency.trim()) return;
    const newInventory = {
      ...inventory,
      currency: {
        ...inventory.currency,
        other: [...inventory.currency.other, { name: customCurrency, amount: 0 }]
      }
    };
    onInventoryChange(newInventory);
    setCustomCurrency('');
  };

  const updateCurrency = (type, value) => {
    let newCurrency;
    if (type === 'silver' || type === 'gold') {
      newCurrency = {
        ...inventory.currency,
        [type]: parseInt(value) || 0
      };
    } else {
      newCurrency = {
        ...inventory.currency,
        other: inventory.currency.other.map(c => 
          c.name === type ? { ...c, amount: parseInt(value) || 0 } : c
        )
      };
    }
    
    const newInventory = {
      ...inventory,
      currency: newCurrency
    };
    onInventoryChange(newInventory);
  };

  const removeCustomCurrency = (currencyName) => {
    const newInventory = {
      ...inventory,
      currency: {
        ...inventory.currency,
        other: inventory.currency.other.filter(c => c.name !== currencyName)
      }
    };
    onInventoryChange(newInventory);
  };

  const addContainer = () => {
    const newContainer = {
      id: Date.now().toString(),
      name: 'New Container',
      description: 'Description...',
      items: []
    };
    const newInventory = {
      ...inventory,
      containers: [...inventory.containers, newContainer]
    };
    onInventoryChange(newInventory);
  };

  const updateContainer = (containerId, field, value) => {
    const newInventory = {
      ...inventory,
      containers: inventory.containers.map(container => 
        container.id === containerId
          ? { ...container, [field]: value }
          : container
      )
    };
    onInventoryChange(newInventory);
  };

  const removeContainer = (containerId) => {
    if (containerId === 'readied' || containerId === 'stowed') return;
    const newInventory = {
      ...inventory,
      containers: inventory.containers.filter(c => c.id !== containerId)
    };
    onInventoryChange(newInventory);
  };

  const addItem = (containerId) => {
    const newItem = {
      id: Date.now().toString(),
      name: '',
      quantity: 1,
      encumbrance: containerId === 'readied' ? 1 : 1,
      notes: ''
    };

    const newInventory = {
      ...inventory,
      containers: inventory.containers.map(container =>
        container.id === containerId
          ? { ...container, items: [...container.items, newItem] }
          : container
      )
    };
    onInventoryChange(newInventory);
    updateEncumbrance(newInventory);
  };

  const updateItem = (containerId, itemId, field, value) => {
    const newInventory = {
      ...inventory,
      containers: inventory.containers.map(container =>
        container.id === containerId
          ? {
              ...container,
              items: container.items.map(item =>
                item.id === itemId
                  ? { ...item, [field]: field === 'quantity' || field === 'encumbrance' ? parseInt(value) || 0 : value }
                  : item
              )
            }
          : container
      )
    };
    onInventoryChange(newInventory);
    updateEncumbrance(newInventory);
  };

  const removeItem = (containerId, itemId) => {
    const newInventory = {
      ...inventory,
      containers: inventory.containers.map(container =>
        container.id === containerId
          ? { ...container, items: container.items.filter(item => item.id !== itemId) }
          : container
      )
    };
    onInventoryChange(newInventory);
    updateEncumbrance(newInventory);
  };

  const updateEncumbrance = (inventoryData = inventory) => {
    const readiedContainer = inventoryData.containers.find(c => c.id === 'readied');
    const stowedContainer = inventoryData.containers.find(c => c.id === 'stowed');

    const readiedTotal = readiedContainer?.items.reduce((sum, item) => 
      sum + (item.encumbrance * item.quantity), 0) || 0;

    const stowedTotal = stowedContainer?.items.reduce((sum, item) => 
      sum + (item.encumbrance * item.quantity), 0) || 0;

    const newInventory = {
      ...inventoryData,
      encumbrance: {
        ...inventoryData.encumbrance,
        readiedItems: readiedTotal,
        stowedItems: stowedTotal
      }
    };
    onInventoryChange(newInventory);
  };

  const updateEncumbranceMax = (type, value) => {
    const newInventory = {
      ...inventory,
      encumbrance: {
        ...inventory.encumbrance,
        [type]: parseInt(value) || 0
      }
    };
    onInventoryChange(newInventory);
  };

  return (
    <div className="inventory-section">
      <section className="currency">
        <h3>Currency</h3>
        <div className="currency-grid">
          <div className="currency-item">
            <label>Silver Pieces:</label>
            <input
              type="number"
              value={inventory.currency.silver}
              onChange={(e) => updateCurrency('silver', e.target.value)}
            />
          </div>
          <div className="currency-item">
            <label>Gold Pieces:</label>
            <input
              type="number"
              value={inventory.currency.gold}
              onChange={(e) => updateCurrency('gold', e.target.value)}
            />
          </div>
          {inventory.currency.other.map((c) => (
            <div key={c.name} className="currency-item">
              <div className="custom-currency-header">
                <label>{c.name}:</label>
                <button 
                  type="button" 
                  onClick={() => removeCustomCurrency(c.name)}
                  className="remove-currency"
                >
                  ×
                </button>
              </div>
              <input
                type="number"
                value={c.amount}
                onChange={(e) => updateCurrency(c.name, e.target.value)}
              />
            </div>
          ))}
        </div>
        <div className="add-currency">
          <input
            type="text"
            value={customCurrency}
            onChange={(e) => setCustomCurrency(e.target.value)}
            placeholder="New currency type..."
          />
          <button type="button" onClick={addCustomCurrency}>Add Currency</button>
        </div>
      </section>

      <section className="encumbrance">
        <h3>Encumbrance</h3>
        <div className="encumbrance-grid">
          <div className="encumbrance-item">
            <label>Readied Items:</label>
            <div className="encumbrance-tracker">
              <span className={inventory.encumbrance.readiedItems > inventory.encumbrance.readiedMax ? 'exceeded' : ''}>
                {inventory.encumbrance.readiedItems}
              </span>
              <span>/</span>
              <input
                type="number"
                value={inventory.encumbrance.readiedMax}
                onChange={(e) => updateEncumbranceMax('readiedMax', e.target.value)}
              />
            </div>
          </div>
          <div className="encumbrance-item">
            <label>Stowed Items:</label>
            <div className="encumbrance-tracker">
              <span className={inventory.encumbrance.stowedItems > inventory.encumbrance.stowedMax ? 'exceeded' : ''}>
                {inventory.encumbrance.stowedItems}
              </span>
              <span>/</span>
              <input
                type="number"
                value={inventory.encumbrance.stowedMax}
                onChange={(e) => updateEncumbranceMax('stowedMax', e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="containers">
        <h3>Containers & Items</h3>
        {inventory.containers.map((container) => (
          <div key={container.id} className="container-box">
            <div className="container-header">
              {container.id === 'readied' || container.id === 'stowed' ? (
                <h4>{container.name}</h4>
              ) : (
                <input
                  type="text"
                  value={container.name}
                  onChange={(e) => updateContainer(container.id, 'name', e.target.value)}
                  className="container-name"
                />
              )}
              {container.id !== 'readied' && container.id !== 'stowed' && (
                <button
                  type="button"
                  onClick={() => removeContainer(container.id)}
                  className="remove-container"
                >
                  ×
                </button>
              )}
            </div>
            
            {container.id !== 'readied' && container.id !== 'stowed' && (
              <input
                type="text"
                value={container.description}
                onChange={(e) => updateContainer(container.id, 'description', e.target.value)}
                className="container-description"
                placeholder="Container description..."
              />
            )}

            <div className="items-list">
              {container.items.map((item) => (
                <div key={item.id} className="item-entry">
                  <div className="item-main">
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => updateItem(container.id, item.id, 'name', e.target.value)}
                      placeholder="Item name"
                      className="item-name"
                    />
                    <div className="item-numbers">
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => updateItem(container.id, item.id, 'quantity', e.target.value)}
                        className="item-quantity"
                        min="1"
                      />
                      <input
                        type="number"
                        value={item.encumbrance}
                        onChange={(e) => updateItem(container.id, item.id, 'encumbrance', e.target.value)}
                        className="item-encumbrance"
                        min="0"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(container.id, item.id)}
                      className="remove-item"
                    >
                      ×
                    </button>
                  </div>
                  <input
                    type="text"
                    value={item.notes}
                    onChange={(e) => updateItem(container.id, item.id, 'notes', e.target.value)}
                    placeholder="Item notes..."
                    className="item-notes"
                  />
                </div>
              ))}
            </div>
            
            <button
              type="button"
              onClick={() => addItem(container.id)}
              className="add-item"
            >
              Add Item
            </button>
          </div>
        ))}
        
        <button
          type="button"
          onClick={addContainer}
          className="add-container"
        >
          Add Container
        </button>
      </section>
    </div>
  );
};

export default InventorySection;
