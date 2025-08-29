import { useState } from 'react';
import './InventorySection.css';

const InventorySection = () => {
  const [currency, setCurrency] = useState({
    silver: 0,
    gold: 0,
    other: []
  });

  const [customCurrency, setCustomCurrency] = useState('');

  const [containers, setContainers] = useState([
    {
      id: 'readied',
      name: 'Readied Items',
      description: 'Quickly accessible items that count toward Readied encumbrance',
      items: []
    },
    {
      id: 'stowed',
      name: 'Stowed Items',
      description: 'Items in backpack or bags that count toward Stowed encumbrance',
      items: []
    }
  ]);

  const [encumbrance, setEncumbrance] = useState({
    readiedItems: 0,
    readiedMax: 4,
    stowedItems: 0,
    stowedMax: 10
  });

  const addCustomCurrency = () => {
    if (!customCurrency.trim()) return;
    setCurrency(prev => ({
      ...prev,
      other: [...prev.other, { name: customCurrency, amount: 0 }]
    }));
    setCustomCurrency('');
  };

  const updateCurrency = (type, value) => {
    if (type === 'silver' || type === 'gold') {
      setCurrency(prev => ({
        ...prev,
        [type]: parseInt(value) || 0
      }));
    } else {
      setCurrency(prev => ({
        ...prev,
        other: prev.other.map(c => 
          c.name === type ? { ...c, amount: parseInt(value) || 0 } : c
        )
      }));
    }
  };

  const removeCustomCurrency = (currencyName) => {
    setCurrency(prev => ({
      ...prev,
      other: prev.other.filter(c => c.name !== currencyName)
    }));
  };

  const addContainer = () => {
    const newContainer = {
      id: Date.now().toString(),
      name: 'New Container',
      description: 'Description...',
      items: []
    };
    setContainers(prev => [...prev, newContainer]);
  };

  const updateContainer = (containerId, field, value) => {
    setContainers(prev => prev.map(container => 
      container.id === containerId
        ? { ...container, [field]: value }
        : container
    ));
  };

  const removeContainer = (containerId) => {
    if (containerId === 'readied' || containerId === 'stowed') return;
    setContainers(prev => prev.filter(c => c.id !== containerId));
  };

  const addItem = (containerId) => {
    const newItem = {
      id: Date.now().toString(),
      name: '',
      quantity: 1,
      encumbrance: containerId === 'readied' ? 1 : 1,
      notes: ''
    };

    setContainers(prev => prev.map(container =>
      container.id === containerId
        ? { ...container, items: [...container.items, newItem] }
        : container
    ));

    updateEncumbrance();
  };

  const updateItem = (containerId, itemId, field, value) => {
    setContainers(prev => prev.map(container =>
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
    ));

    updateEncumbrance();
  };

  const removeItem = (containerId, itemId) => {
    setContainers(prev => prev.map(container =>
      container.id === containerId
        ? { ...container, items: container.items.filter(item => item.id !== itemId) }
        : container
    ));

    updateEncumbrance();
  };

  const updateEncumbrance = () => {
    const readiedContainer = containers.find(c => c.id === 'readied');
    const stowedContainer = containers.find(c => c.id === 'stowed');

    const readiedTotal = readiedContainer?.items.reduce((sum, item) => 
      sum + (item.encumbrance * item.quantity), 0) || 0;

    const stowedTotal = stowedContainer?.items.reduce((sum, item) => 
      sum + (item.encumbrance * item.quantity), 0) || 0;

    setEncumbrance(prev => ({
      ...prev,
      readiedItems: readiedTotal,
      stowedItems: stowedTotal
    }));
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
              value={currency.silver}
              onChange={(e) => updateCurrency('silver', e.target.value)}
            />
          </div>
          <div className="currency-item">
            <label>Gold Pieces:</label>
            <input
              type="number"
              value={currency.gold}
              onChange={(e) => updateCurrency('gold', e.target.value)}
            />
          </div>
          {currency.other.map((c) => (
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
              <span className={encumbrance.readiedItems > encumbrance.readiedMax ? 'exceeded' : ''}>
                {encumbrance.readiedItems}
              </span>
              <span>/</span>
              <input
                type="number"
                value={encumbrance.readiedMax}
                onChange={(e) => setEncumbrance(prev => ({
                  ...prev,
                  readiedMax: parseInt(e.target.value) || 0
                }))}
              />
            </div>
          </div>
          <div className="encumbrance-item">
            <label>Stowed Items:</label>
            <div className="encumbrance-tracker">
              <span className={encumbrance.stowedItems > encumbrance.stowedMax ? 'exceeded' : ''}>
                {encumbrance.stowedItems}
              </span>
              <span>/</span>
              <input
                type="number"
                value={encumbrance.stowedMax}
                onChange={(e) => setEncumbrance(prev => ({
                  ...prev,
                  stowedMax: parseInt(e.target.value) || 0
                }))}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="containers">
        <h3>Containers & Items</h3>
        {containers.map((container) => (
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
